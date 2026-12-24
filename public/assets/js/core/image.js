export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function bytesToBase64(bytes) {
  let binary = '';
  for (let index = 0; index < bytes.length; index += 1) binary += String.fromCharCode(bytes[index]);
  return btoa(binary);
}

export function base64ToBytes(value) {
  const binary = atob(String(value).replace(/^data:[^;]+;base64,/, '').replace(/\s/g, ''));
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

export async function fileToBase64(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = file.type || 'application/octet-stream';
  return `data:${type};base64,${bytesToBase64(bytes)}`;
}

export async function loadImage(file) {
  if (typeof createImageBitmap === 'function') {
    try { return await createImageBitmap(file); } catch (error) { }
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export function drawToCanvas(image, width = image.width, height = image.height) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('متصفحك لا يدعم معالجة الصور.');
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export function canvasBlob(canvas, type = 'image/png', quality) {
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('تعذر إنشاء صورة الناتج.')), type, quality));
}

export function pixelsFromImage(image) {
  const canvas = drawToCanvas(image);
  const context = canvas.getContext('2d');
  const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
  return { width: canvas.width, height: canvas.height, data: [...data] };
}

export function imageFromPixels(pixels) {
  const canvas = document.createElement('canvas');
  canvas.width = pixels.width;
  canvas.height = pixels.height;
  const context = canvas.getContext('2d');
  context.putImageData(new ImageData(new Uint8ClampedArray(pixels.data), pixels.width, pixels.height), 0, 0);
  return canvas;
}

export function transformPixels(pixels, transform) {
  if (!pixels || !Array.isArray(pixels.data) || pixels.data.length !== pixels.width * pixels.height * 4) throw new Error('بيانات البكسل غير صالحة.');
  const data = pixels.data.slice();
  for (let index = 0; index < data.length; index += 4) transform(data, index);
  return { ...pixels, data };
}

export function grayscalePixels(pixels, amount = 1) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric) || numeric < 0 || numeric > 1) throw new Error('شدة التدرج الرمادي يجب أن تكون بين 0 و 1.');
  const strength = clamp(numeric, 0, 1);
  return transformPixels(pixels, (data, index) => {
    const gray = data[index] * 0.299 + data[index + 1] * 0.587 + data[index + 2] * 0.114;
    data[index] = Math.round(data[index] + (gray - data[index]) * strength);
    data[index + 1] = Math.round(data[index + 1] + (gray - data[index + 1]) * strength);
    data[index + 2] = Math.round(data[index + 2] + (gray - data[index + 2]) * strength);
  });
}

export function brightnessContrastPixels(pixels, brightness = 0, contrast = 0) {
  const brightValue = Number(brightness);
  const contrastValue = Number(contrast);
  if (!Number.isFinite(brightValue) || !Number.isFinite(contrastValue) || Math.abs(brightValue) > 100 || Math.abs(contrastValue) > 100) throw new Error('السطوع والتباين يجب أن يكونا بين -100 و 100.');
  const bright = clamp(brightValue, -100, 100) * 2.55;
  const cont = clamp(contrastValue, -100, 100);
  const factor = (259 * (cont + 255)) / (255 * (259 - cont));
  return transformPixels(pixels, (data, index) => {
    for (let channel = 0; channel < 3; channel += 1) data[index + channel] = clamp(Math.round(factor * (data[index + channel] - 128) + 128 + bright), 0, 255);
  });
}

export function saturationHuePixels(pixels, saturation = 0, hue = 0) {
  const saturationValue = Number(saturation);
  const hueValue = Number(hue);
  if (!Number.isFinite(saturationValue) || !Number.isFinite(hueValue) || Math.abs(saturationValue) > 100 || Math.abs(hueValue) > 180) throw new Error('التشبع يجب أن يكون -100..100 والصبغة -180..180.');
  const saturationFactor = clamp(1 + saturationValue / 100, 0, 3);
  const hueShift = ((hueValue % 360) + 360) % 360;
  return transformPixels(pixels, (data, index) => {
    const r = data[index] / 255;
    const g = data[index + 1] / 255;
    const b = data[index + 2] / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    const l = (max + min) / 2;
    const d = max - min;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d !== 0) {
      if (max === r) h = 60 * (((g - b) / d) % 6);
      else if (max === g) h = 60 * ((b - r) / d + 2);
      else h = 60 * ((r - g) / d + 4);
    }
    h = (h + hueShift + 360) % 360;
    const nextS = clamp(s * saturationFactor, 0, 1);
    const c = (1 - Math.abs(2 * l - 1)) * nextS;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;
    let rgb = [0, 0, 0];
    if (h < 60) rgb = [c, x, 0];
    else if (h < 120) rgb = [x, c, 0];
    else if (h < 180) rgb = [0, c, x];
    else if (h < 240) rgb = [0, x, c];
    else if (h < 300) rgb = [x, 0, c];
    else rgb = [c, 0, x];
    data[index] = Math.round(clamp((rgb[0] + m) * 255, 0, 255));
    data[index + 1] = Math.round(clamp((rgb[1] + m) * 255, 0, 255));
    data[index + 2] = Math.round(clamp((rgb[2] + m) * 255, 0, 255));
  });
}

export function extractPalette(pixels, count = 6) {
  if (!pixels || !pixels.data?.length) throw new Error('لا توجد بكسلات لاستخراج الألوان.');
  const buckets = new Map();
  const step = Math.max(4, Math.floor(pixels.data.length / 4000 / 4) * 4);
  for (let index = 0; index < pixels.data.length; index += step) {
    if (pixels.data[index + 3] < 128) continue;
    const r = Math.round(pixels.data[index] / 32) * 32;
    const g = Math.round(pixels.data[index + 1] / 32) * 32;
    const b = Math.round(pixels.data[index + 2] / 32) * 32;
    const colorKey = [r, g, b].join(',');
    buckets.set(colorKey, (buckets.get(colorKey) || 0) + 1);
  }
  return [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, clamp(Number(count), 1, 10)).map(([color]) => '#' + color.split(',').map((value) => clamp(Number(value), 0, 255).toString(16).padStart(2, '0')).join('').toUpperCase());
}

export function parseDimensions(width, height, sourceWidth, sourceHeight, keepRatio = true) {
  const sourceW = Number(sourceWidth);
  const sourceH = Number(sourceHeight);
  if (sourceW <= 0 || sourceH <= 0) throw new Error('أبعاد الصورة الأصلية غير صالحة.');
  let w = width === '' || width === null || width === undefined ? 0 : Number(width);
  let h = height === '' || height === null || height === undefined ? 0 : Number(height);
  if (w <= 0 && h <= 0) throw new Error('أدخل عرضاً أو ارتفاعاً جديداً.');
  if (keepRatio) {
    if (w <= 0) w = sourceW * (h / sourceH);
    if (h <= 0) h = sourceH * (w / sourceW);
  }
  if (w <= 0 || h <= 0 || w > 10000 || h > 10000) throw new Error('الأبعاد الجديدة خارج الحد المسموح (1-10000px).');
  return { width: Math.round(w), height: Math.round(h) };
}

export function blurPixels(pixels, radius = 2) {
  const numeric = Number(radius);
  if (!Number.isFinite(numeric) || numeric < 0 || numeric > 20) throw new Error('نصف قطر التمويه يجب أن يكون بين 0 و 20.');
  const r = Math.max(0, Math.min(20, Math.round(numeric)));
  if (r === 0) return { ...pixels, data: pixels.data.slice() };
  const { width, height, data } = pixels;
  const output = new Array(data.length).fill(0);
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const sums = [0, 0, 0, 0];
    let count = 0;
    for (let dy = -r; dy <= r; dy += 1) for (let dx = -r; dx <= r; dx += 1) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const index = (ny * width + nx) * 4;
      for (let channel = 0; channel < 4; channel += 1) sums[channel] += data[index + channel];
      count += 1;
    }
    const target = (y * width + x) * 4;
    for (let channel = 0; channel < 4; channel += 1) output[target + channel] = Math.round(sums[channel] / count);
  }
  return { width, height, data: output };
}
