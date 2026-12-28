export async function onRequestPost({ request, env }) {
  const { provider, accessToken, action, payload } = await request.json();
  const base = provider === 'trakt' ? 'https://api.trakt.tv' : 'https://ducklog.feifeiduck.cn/api';
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${accessToken}`,
    'trakt-api-version': '2',
    'trakt-api-key': provider === 'trakt' ? env.TRAKT_CLIENT_ID : env.DUCKLOG_CLIENT_ID
  };
  const target = action === 'pull' ? `${base}/sync/last_activities` : `${base}/sync/history`;
  const resp = await fetch(target, {
    method: action === 'pull' ? 'GET' : 'POST',
    headers,
    body: action === 'pull' ? undefined : JSON.stringify(payload)
  });
  return new Response(await resp.text(), {
    headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }
  });
}
