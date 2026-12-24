function readUInt16(view, offset, little) {
  return little ? view.getUint16(offset, true) : view.getUint16(offset, false);
}

function readUInt32(view, offset, little) {
  return little ? view.getUint32(offset, true) : view.getUint32(offset, false);
}

function readAscii(view, offset, length) {
  let value = '';
  for (let index = 0; index < length; index += 1) {
    const code = view.getUint8(offset + index);
    if (code === 0) break;
    value += String.fromCharCode(code);
  }
  return value;
}

const tags = {
  0x010f: 'Make', 0x0110: 'Model', 0x0112: 'Orientation', 0x011a: 'XResolution',
  0x011b: 'YResolution', 0x0128: 'ResolutionUnit', 0x0132: 'DateTime',
  0x8827: 'ISOSpeedRatings', 0x9003: 'DateTimeOriginal', 0x9204: 'ExposureTime',
  0x9209: 'FNumber', 0x920a: 'ExposureProgram', 0x9207: 'MeteringMode',
  0x9209: 'FNumber', 0xa002: 'PixelXDimension', 0xa003: 'PixelYDimension',
  0xa401: 'CustomRendered', 0x9204: 'ExposureTime',
};

function readValue(view, offset, type, count, little, tiffStart) {
  const sizes = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
  const size = sizes[type] || 1;
  const total = size * count;
  const valueOffset = total <= 4 ? offset : tiffStart + readUInt32(view, offset, little);
  if (type === 2) return readAscii(view, valueOffset, count);
  if (type === 3 && count === 1) return readUInt16(view, valueOffset, little);
  if (type === 4 && count === 1) return readUInt32(view, valueOffset, little);
  if (type === 5 && count === 1) {
    const numerator = readUInt32(view, valueOffset, little);
    const denominator = readUInt32(view, valueOffset + 4, little);
    return denominator ? Number((numerator / denominator).toFixed(4)) : null;
  }
  if (type === 1 || type === 7) return [...new Uint8Array(view.buffer, view.byteOffset + valueOffset, count)];
  return null;
}

export function parseExif(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint16(0, false) !== 0xffd8) throw new Error('ملف EXIF يجب أن يكون JPEG.');
  let offset = 2;
  while (offset + 4 <= view.byteLength) {
    if (view.getUint8(offset) !== 0xff) { offset += 1; continue; }
    const marker = view.getUint8(offset + 1);
    const length = view.getUint16(offset + 2, false);
    if (marker === 0xe1 && readAscii(view, offset + 4, 6) === 'Exif') {
      const tiffStart = offset + 10;
      const little = readUInt16(view, tiffStart, false) === 0x4949;
      if (readUInt16(view, tiffStart + 2, little) !== 42) throw new Error('بنية EXIF غير صالحة.');
      const directory = tiffStart + readUInt32(view, tiffStart + 4, little);
      const count = readUInt16(view, directory, little);
      const result = {};
      for (let index = 0; index < count; index += 1) {
        const entry = directory + 2 + index * 12;
        const tag = readUInt16(view, entry, little);
        const type = readUInt16(view, entry + 2, little);
        const items = readUInt32(view, entry + 4, little);
        const name = tags[tag] || (tag >= 0x8800 && tag <= 0x88ff ? 'GPS' : `Tag0x${tag.toString(16)}`);
        if (name === 'GPS' && !result.includeGps) continue;
        const value = readValue(view, entry + 8, type, items, little, tiffStart);
        if (value !== null && value !== undefined) result[name] = value;
      }
      return result;
    }
    if (marker === 0xda || marker === 0xd9) break;
    offset += 2 + length;
  }
  return {};
}

export function publicExif(exif, includeGps = false) {
  const result = { ...exif };
  delete result.includeGps;
  if (!includeGps) {
    for (const key of Object.keys(result)) if (/GPS|Latitude|Longitude|Altitude/i.test(key)) delete result[key];
  }
  return result;
}
