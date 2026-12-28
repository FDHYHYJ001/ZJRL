export async function onRequest({ request, env }) {
  const url = new URL(request.url);

  // 1. 图片代理：/api/tmdb?img=%2Fw500%2Fabc.jpg
  const imgPath = url.searchParams.get('img');
  if (imgPath) {
    if (!imgPath.startsWith('/')) {
      return new Response('Bad image path', { status: 400 });
    }
    const imgResp = await fetch(`https://image.tmdb.org/t/p${imgPath}`, {
      cf: { cacheTtl: 86400, cacheEverything: true }
    });
    if (!imgResp.ok) {
      return new Response('Image fetch failed', { status: imgResp.status });
    }
    return new Response(imgResp.body, {
      headers: {
        'content-type': imgResp.headers.get('content-type') || 'image/jpeg',
        'cache-control': 'public, max-age=86400, s-maxage=86400',
        'access-control-allow-origin': '*'
      }
    });
  }

  // 2. API Key 检查
  if (!env.TMDB_API_KEY) {
    return new Response(JSON.stringify({ error: 'TMDB_API_KEY_MISSING' }), {
      status: 500,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'access-control-allow-origin': '*'
      }
    });
  }

  // 3. API 代理：/api/tmdb?path=/trending/all/week&page=1
  const path = url.searchParams.get('path') || '/trending/all/week';
  const page = url.searchParams.get('page') || '1';
  if (!path.startsWith('/')) {
    return new Response(JSON.stringify({ error: 'INVALID_PATH' }), {
      status: 400,
      headers: { 'content-type': 'application/json; charset=utf-8' }
    });
  }

  const tmdbUrl = new URL(`https://api.themoviedb.org/3${path}`);
  tmdbUrl.searchParams.set('api_key', env.TMDB_API_KEY);
  tmdbUrl.searchParams.set('language', 'zh-CN');
  tmdbUrl.searchParams.set('page', page);

  // 透传 append_to_response 等额外参数
  for (const [k, v] of url.searchParams.entries()) {
    if (!['path', 'page', 'img'].includes(k)) {
      tmdbUrl.searchParams.set(k, v);
    }
  }

  const tmdbResp = await fetch(tmdbUrl.toString(), {
    cf: { cacheTtl: 1800, cacheEverything: true }
  });

  if (!tmdbResp.ok) {
    return new Response(JSON.stringify({ error: `TMDB_ERROR_${tmdbResp.status}` }), {
      status: tmdbResp.status,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'access-control-allow-origin': '*'
      }
    });
  }

  return new Response(tmdbResp.body, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=1800, s-maxage=1800',
      'access-control-allow-origin': '*'
    }
  });
}
