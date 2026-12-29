'use strict';

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ detail: { message: 'Método não permitido. Use GET.' } });
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      detail: { message: 'ELEVENLABS_API_KEY não configurada na Vercel.' }
    });
  }

  try {
    const upstream = await fetch('https://api.elevenlabs.io/v1/voices', {
      method: 'GET',
      headers: {
        'xi-api-key': apiKey,
        Accept: 'application/json'
      }
    });

    if (!upstream.ok) {
      const errText = await upstream.text();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      return res.status(upstream.status).send(errText || JSON.stringify({ detail: { message: `HTTP ${upstream.status}` } }));
    }

    const data = await upstream.json();
    const voices = Array.isArray(data.voices)
      ? data.voices.map((v) => ({
          voice_id: v.voice_id,
          name: v.name,
          category: v.category || '',
          labels: v.labels || {}
        }))
      : [];

    res.setHeader('Cache-Control', 'private, max-age=300');
    return res.status(200).json({ voices });
  } catch (err) {
    return res.status(502).json({
      detail: { message: err && err.message ? err.message : 'Erro ao listar vozes da ElevenLabs.' }
    });
  }
};
