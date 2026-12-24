const MAX_STATE_BYTES = 2048;

function toBase64Url(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(value) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

export async function encodeState(values, { compress = true } = {}) {
  const json = JSON.stringify(values);
  let bytes = new TextEncoder().encode(json);
  let prefix = 'r';
  if (compress && typeof CompressionStream === 'function') {
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    prefix = 'z';
  }
  if (bytes.length > MAX_STATE_BYTES) throw new Error('حالة المشاركة تتجاوز 2KB. قلّل المدخلات ثم أعد المحاولة.');
  return prefix + toBase64Url(bytes);
}

export async function decodeState(value) {
  const text = String(value || '');
  if (!/^[rz][A-Za-z0-9_-]+$/.test(text)) throw new Error('رابط الحالة غير صالح.');
  const prefix = text[0];
  let bytes = fromBase64Url(text.slice(1));
  if (prefix === 'z') {
    if (typeof DecompressionStream !== 'function') throw new Error('متصفحك لا يدعم فك حالة مضغوطة.');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  }
  const values = JSON.parse(new TextDecoder().decode(bytes));
  if (!values || typeof values !== 'object' || Array.isArray(values)) throw new Error('بيانات الحالة غير صالحة.');
  return values;
}

export function collectFormState(root) {
  const values = {};
  for (const control of root.querySelectorAll('input:not([type="file"]):not([readonly]), textarea:not([readonly]), select')) {
    if (!control.id || control.disabled) continue;
    values[control.id] = control.type === 'checkbox' ? control.checked : control.value;
  }
  return values;
}

export async function createSharedLink(slug, root) {
  const state = await encodeState(collectFormState(root));
  return `${window.location.origin}/tools/${slug}?state=${state}`;
}

export async function restoreFormState(root, controls) {
  if (root.dataset.shareState !== 'true') return false;
  const value = new URL(window.location.href).searchParams.get('state');
  if (!value) return false;
  try {
    const values = await decodeState(value);
    for (const [id, control] of controls) {
      if (!(id in values)) continue;
      if (control.type === 'checkbox') control.checked = Boolean(values[id]);
      else control.value = values[id];
    }
    return true;
  } catch (error) {
    return false;
  }
}
