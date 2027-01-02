'use strict';

const crypto = require('crypto');

module.exports = function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Método não permitido. Use GET.' });
  }

  const forwarded = req.headers && req.headers['x-forwarded-for'];
  const firstForwarded =
    typeof forwarded === 'string' && forwarded.trim()
      ? forwarded.split(',')[0].trim()
      : '';
  const realIp =
    req.headers && typeof req.headers['x-real-ip'] === 'string'
      ? req.headers['x-real-ip'].trim()
      : '';
  const socketIp =
    req.socket && typeof req.socket.remoteAddress === 'string'
      ? req.socket.remoteAddress.trim()
      : '';

  const ip = firstForwarded || realIp || socketIp || 'unknown';
  const ipHash = crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({ ok: true, ipHash });
};
