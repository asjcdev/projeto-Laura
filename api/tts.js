'use strict';

const DEFAULT_VOICE_ID = 'FGY2WhTYpPnrIDTdsKH5';
const DEFAULT_MODEL_ID = 'eleven_multilingual_v2';
const VOICE_ID_REGEX = /^[A-Za-z0-9]{10,40}$/;
const ALLOWED_MODELS = new Set(['eleven_multilingual_v2', 'eleven_flash_v2_5', 'eleven_turbo_v2_5']);
const MAX_TEXT_LENGTH = 400;

function parseBody(req) {
  if (!req || req.body == null) return {};
  if (typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch (_) {
      return {};
    }
  }
  return {};
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ detail: { message: 'Método não permitido. Use POST.' } });
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      detail: { message: 'ELEVENLABS_API_KEY não configurada na Vercel.' }
    });
  }

  const body = parseBody(req);
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  if (!text) {
    return res.status(400).json({ detail: { message: 'Texto obrigatório.' } });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({
      detail: { message: `Texto muito longo (máximo ${MAX_TEXT_LENGTH} caracteres).` }
    });
  }

  const rawVoiceId =
    typeof body.voiceId === 'string' && body.voiceId.trim()
      ? body.voiceId.trim()
      : process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID;
  const voiceId = VOICE_ID_REGEX.test(rawVoiceId) ? rawVoiceId : DEFAULT_VOICE_ID;

  const rawModel = typeof body.modelId === 'string' ? body.modelId.trim() : '';
  const modelId = ALLOWED_MODELS.has(rawModel) ? rawModel : DEFAULT_MODEL_ID;

  const stability =
    body.voiceSettings && typeof body.voiceSettings.stability === 'number'
      ? Math.min(1, Math.max(0, body.voiceSettings.stability))
      : 0.72;
  const similarityBoost =
    body.voiceSettings && typeof body.voiceSettings.similarity_boost === 'number'
      ? Math.min(1, Math.max(0, body.voiceSettings.similarity_boost))
      : 0.8;
  const style =
    body.voiceSettings && typeof body.voiceSettings.style === 'number'
      ? Math.min(1, Math.max(0, body.voiceSettings.style))
      : 0.0;
  const useSpeakerBoost =
    body.voiceSettings && typeof body.voiceSettings.use_speaker_boost === 'boolean'
      ? body.voiceSettings.use_speaker_boost
      : true;
  const speed =
    body.voiceSettings && typeof body.voiceSettings.speed === 'number'
      ? Math.min(1.2, Math.max(0.7, body.voiceSettings.speed))
      : 0.95;

  const seed =
    typeof body.seed === 'number' && Number.isFinite(body.seed)
      ? Math.min(4294967295, Math.max(0, Math.floor(body.seed)))
      : 42;
  const previousText =
    typeof body.previousText === 'string' && body.previousText.trim()
      ? body.previousText.trim().slice(0, 300)
      : '';

  const upstreamPayload = {
    text,
    model_id: modelId,
    seed,
    voice_settings: {
      stability,
      similarity_boost: similarityBoost,
      style,
      use_speaker_boost: useSpeakerBoost,
      speed
    }
  };
  if (previousText) {
    upstreamPayload.previous_text = previousText;
  }

  try {
    const upstream = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg'
        },
        body: JSON.stringify(upstreamPayload)
      }
    );

    if (!upstream.ok) {
      const errText = await upstream.text();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      return res.status(upstream.status).send(errText || JSON.stringify({ detail: { message: `HTTP ${upstream.status}` } }));
    }

    const audioBuffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
    return res.status(200).send(audioBuffer);
  } catch (err) {
    return res.status(502).json({
      detail: { message: err && err.message ? err.message : 'Erro ao conectar à ElevenLabs.' }
    });
  }
};
