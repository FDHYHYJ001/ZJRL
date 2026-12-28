export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const path = url.searchParams.get('path') || '/trending/all/week';
  const tmdbRes = await fetch(
    `https://api.themoviedb.org/3${path}?api_key=${env.TMDB_API_KEY}&language=zh-CN`,
    { cf: { cacheTtl: 1800, cacheEverything: true } }
  );
  return new Response(tmdbRes.body, {
    headers: {
      'content-type': 'application/json',
      'access-control-allow-origin': '*'
    }
  });
}
