export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { q, key, type = 'search', ids, channelIds, ...rest } = req.query;
  if (!key) return res.status(400).json({ error: 'Missing API key' });

  try {
    let url;
    if (type === 'search') {
      const p = new URLSearchParams({ part:'snippet', q, type:'video', maxResults:'20', key, ...rest });
      url = `https://www.googleapis.com/youtube/v3/search?${p}`;
    } else if (type === 'videos') {
      url = `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails,snippet&id=${ids}&key=${key}`;
    } else if (type === 'channels') {
      url = `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${channelIds}&key=${key}`;
    }
    const r = await fetch(url);
    const data = await r.json();
    res.status(r.status).json(data);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
}
