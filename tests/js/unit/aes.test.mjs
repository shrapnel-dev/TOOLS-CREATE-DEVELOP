import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aesEncrypt, aesDecrypt } from '../../../public/assets/js/core/aes.js';

test('AES-GCM roundtrip عربي ولاتيني', async () => {
  const plain = 'مرحبا Hello 👋';
  const encrypted = await aesEncrypt(plain, 'my-secret-password');
  assert.notEqual(encrypted, plain);
  const decrypted = await aesDecrypt(encrypted, 'my-secret-password');
  assert.equal(decrypted, plain);
});

test('AES-GCM كلمة سر خاطئة تفشل', async () => {
  const encrypted = await aesEncrypt('secret text', 'correct-password');
  await assert.rejects(() => aesDecrypt(encrypted, 'wrong-password'));
});
