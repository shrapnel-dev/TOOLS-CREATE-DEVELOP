import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeState, decodeState } from '../../../public/assets/js/core/share.js';

test('حالة عربية raw roundtrip', async () => {
  const value = await encodeState({ text: 'مرحبا', count: 2 }, { compress: false });
  assert.deepEqual(await decodeState(value), { text: 'مرحبا', count: 2 });
});

test('حالة مضغوطة roundtrip', async () => {
  const value = await encodeState({ text: 'أ'.repeat(100), count: 2 });
  assert.deepEqual(await decodeState(value), { text: 'أ'.repeat(100), count: 2 });
});

test('حالة كبيرة مرفوضة', async () => {
  await assert.rejects(() => encodeState({ text: 'x'.repeat(3000) }, { compress: false }));
});
