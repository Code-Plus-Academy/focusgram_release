const APK_PATH = /^\/apps\/android\/(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\/focusgram-\1\.apk$/;
const APK_TYPE = 'application/vnd.android.package-archive';
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

function baseHeaders() {
  return new Headers({
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': CACHE_CONTROL,
    'Content-Type': APK_TYPE,
    'Content-Disposition': 'attachment',
    'Cross-Origin-Resource-Policy': 'cross-origin',
  });
}

function notFound() {
  return new Response('APK release not found', {
    status: 404,
    headers: new Headers({
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
      'Content-Type': 'text/plain; charset=utf-8',
    }),
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD', 'X-Robots-Tag': 'noindex, nofollow' },
      });
    }

    const match = url.pathname.match(APK_PATH);
    if (!match) return notFound();
    if (!env.FOCUSGRAM_APK_BUCKET) return new Response('Release storage is not configured', { status: 503, headers: { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' } });

    const version = match[1];
    const key = `apps/android/${version}/focusgram-${version}.apk`;
    const object = request.method === 'HEAD'
      ? await env.FOCUSGRAM_APK_BUCKET.head(key)
      : await env.FOCUSGRAM_APK_BUCKET.get(key, request.headers.has('Range') ? { range: request.headers } : undefined);
    if (!object) return notFound();

    const headers = baseHeaders();
    if (object.httpEtag) headers.set('ETag', object.httpEtag);
    if (object.uploaded) headers.set('Last-Modified', object.uploaded.toUTCString());
    if (request.method === 'HEAD') {
      headers.set('Content-Length', String(object.size));
      headers.set('Content-Disposition', `attachment; filename="focusgram-${version}.apk"`);
      return new Response(null, { status: 200, headers });
    }

    let status = 200;
    if (object.range) {
      const { offset, length } = object.range;
      headers.set('Content-Range', `bytes ${offset}-${offset + length - 1}/${object.size}`);
      headers.set('Content-Length', String(length));
      status = 206;
    } else {
      headers.set('Content-Length', String(object.size));
    }
    headers.set('Content-Disposition', `attachment; filename="focusgram-${version}.apk"`);
    return new Response(object.body, { status, headers });
  },
};
