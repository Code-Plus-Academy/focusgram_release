import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../../workers/apk-downloads/src/index.js';

function makeEnv({ object = true, range = false } = {}) {
  const calls = [];
  const bucket = {
    async head(key) {
      calls.push({ method: 'head', key });
      return object ? { size: 1280, httpEtag: '"test-etag"', uploaded: new Date('2026-12-01T10:00:00Z') } : null;
    },
    async get(key, options) {
      calls.push({ method: 'get', key, options });
      if (!object) return null;
      return {
        size: 1280,
        range: range && options ? { offset: 0, length: 128 } : null,
        httpEtag: '"test-etag"',
        uploaded: new Date('2026-12-01T10:00:00Z'),
        body: 'apk-bytes',
      };
    },
  };
  return { env: { FOCUSGRAM_APK_BUCKET: bucket }, calls };
}

test('serves only an immutable versioned APK path and adds crawler/security headers', async () => {
  const { env, calls } = makeEnv();
  const response = await worker.fetch(new Request('https://cdn.codeplusacademy.in/apps/android/2.4.1/focusgram-2.4.1.apk'), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('X-Robots-Tag'), 'noindex, nofollow');
  assert.equal(response.headers.get('Content-Type'), 'application/vnd.android.package-archive');
  assert.equal(response.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(response.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');
  assert.equal(response.headers.get('Content-Disposition'), 'attachment; filename="focusgram-2.4.1.apk"');
  assert.equal(calls[0].key, 'apps/android/2.4.1/focusgram-2.4.1.apk');
  assert.equal(await response.text(), 'apk-bytes');
});

test('supports HEAD and byte range requests for download resumption', async () => {
  const headMock = makeEnv();
  const head = await worker.fetch(new Request('https://cdn.codeplusacademy.in/apps/android/2.4.1/focusgram-2.4.1.apk', { method: 'HEAD' }), headMock.env);
  assert.equal(head.status, 200);
  assert.equal(head.headers.get('Content-Length'), '1280');
  assert.equal(headMock.calls[0].method, 'head');

  const rangeMock = makeEnv({ range: true });
  const range = await worker.fetch(new Request('https://cdn.codeplusacademy.in/apps/android/2.4.1/focusgram-2.4.1.apk', { headers: { Range: 'bytes=0-127' } }), rangeMock.env);
  assert.equal(range.status, 206);
  assert.equal(range.headers.get('Content-Range'), 'bytes 0-127/1280');
  assert.equal(range.headers.get('Content-Length'), '128');
});

test('does not expose missing or arbitrary object keys', async () => {
  const missingMock = makeEnv({ object: false });
  const missing = await worker.fetch(new Request('https://cdn.codeplusacademy.in/apps/android/2.4.1/focusgram-2.4.1.apk'), missingMock.env);
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get('X-Robots-Tag'), 'noindex, nofollow');

  const invalidMock = makeEnv();
  const invalid = await worker.fetch(new Request('https://cdn.codeplusacademy.in/apps/focusgram-latest.apk'), invalidMock.env);
  assert.equal(invalid.status, 404);
  assert.equal(invalidMock.calls.length, 0);
});

test('rejects methods other than GET and HEAD', async () => {
  const { env } = makeEnv();
  const response = await worker.fetch(new Request('https://cdn.codeplusacademy.in/apps/android/2.4.1/focusgram-2.4.1.apk', { method: 'POST' }), env);
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('Allow'), 'GET, HEAD');
});
