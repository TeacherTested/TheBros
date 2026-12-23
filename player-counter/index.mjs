const db = process.env.DATABASE_URL;
const api = 'https://' + new URL(db).hostname.replace(/^[^.]+/, 'api') + '/sql';
const site = 'https://teachertested.github.io';
const headers = { 'Access-Control-Allow-Origin': site, 'Cache-Control': 'no-store' };
export default {
  async fetch(req) {
    let params = [null, null, false];
    if (req.method === 'POST') {
      if (req.headers.get('origin') !== site) return new Response('Forbidden', { status: 403, headers });
      try {
        const b = JSON.parse((await req.text()).slice(0, 300));
        params = [String(b.id), String(b.game), !!b.leaving];
      } catch { return new Response('Bad request', { status: 400, headers }); }
    }
    const r = await fetch(api, {
      method: 'POST',
      headers: { 'Neon-Connection-String': db },
      body: JSON.stringify({ query: 'select player_counts($1, $2, $3::boolean) as c', params }),
    });
    if (!r.ok) {
      console.error(r.status, await r.text());
      return new Response('Unavailable', { status: 503, headers });
    }
    return Response.json((await r.json()).rows[0].c, { headers });
  },
};
