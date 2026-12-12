const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// In-memory LDR photobooth rooms
const rooms = new Map();

function cleanOldRooms() {
  const cutoff = Date.now() - 2 * 60 * 60 * 1000;
  for (const [code, room] of rooms.entries()) {
    if (room.updatedAt < cutoff) rooms.delete(code);
  }
}

function makeRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 5 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const pathname = parsedUrl.pathname;

  // ==================== LDR ROOM API ====================
  if (pathname.startsWith('/api/room/')) {
    cleanOldRooms();
    try {
      if (pathname === '/api/room/create' && req.method === 'POST') {
        const body = await readJsonBody(req);
        let code = makeRoomCode();
        while (rooms.has(code)) code = makeRoomCode();
        const clientId = 'u_' + Math.random().toString(36).slice(2, 10);
        const room = {
          code,
          members: { [clientId]: Date.now() },
          shotCount: Number(body.shotCount) || 4,
          selectedFrameId: body.selectedFrameId || 'korean-photobooth-classic',
          countdownTarget: 0,
          roundId: 0,
          slots: [], // array of { clientId, dataUrl, ts }
          updatedAt: Date.now()
        };
        rooms.set(code, room);
        return sendJson(res, 200, { ok: true, code, clientId, room });
      }

      if (pathname === '/api/room/join' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const code = String(body.code || '').trim().toUpperCase();
        const room = rooms.get(code);
        if (!room) return sendJson(res, 404, { ok: false, error: 'Room not found' });
        const clientId = body.clientId || 'u_' + Math.random().toString(36).slice(2, 10);
        room.members[clientId] = Date.now();
        room.updatedAt = Date.now();
        return sendJson(res, 200, { ok: true, code, clientId, room });
      }

      if (pathname === '/api/room/state' && req.method === 'GET') {
        const code = String(parsedUrl.searchParams.get('code') || '').trim().toUpperCase();
        const clientId = parsedUrl.searchParams.get('clientId') || '';
        const room = rooms.get(code);
        if (!room) return sendJson(res, 404, { ok: false, error: 'Room not found' });
        const now = Date.now();
        if (clientId) room.members[clientId] = now;
        // Prune members inactive > 20s
        for (const [id, ts] of Object.entries(room.members)) {
          if (now - ts > 20000) delete room.members[id];
        }
        return sendJson(res, 200, {
          ok: true,
          serverNow: now,
          memberCount: Object.keys(room.members).length,
          room
        });
      }

      if (pathname === '/api/room/trigger' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const code = String(body.code || '').trim().toUpperCase();
        const room = rooms.get(code);
        if (!room) return sendJson(res, 404, { ok: false, error: 'Room not found' });
        room.roundId += 1;
        room.countdownTarget = Date.now() + 3400;
        if (body.selectedFrameId) room.selectedFrameId = body.selectedFrameId;
        if (body.shotCount) room.shotCount = Number(body.shotCount);
        room.updatedAt = Date.now();
        return sendJson(res, 200, { ok: true, roundId: room.roundId, countdownTarget: room.countdownTarget });
      }

      if (pathname === '/api/room/photo' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const code = String(body.code || '').trim().toUpperCase();
        const room = rooms.get(code);
        if (!room) return sendJson(res, 404, { ok: false, error: 'Room not found' });
        if (body.dataUrl && room.slots.length < 4) {
          room.slots.push({ clientId: body.clientId || 'guest', dataUrl: body.dataUrl, ts: Date.now() });
        }
        room.updatedAt = Date.now();
        return sendJson(res, 200, { ok: true, slotsCount: room.slots.length });
      }

      if (pathname === '/api/room/reset' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const code = String(body.code || '').trim().toUpperCase();
        const room = rooms.get(code);
        if (!room) return sendJson(res, 404, { ok: false, error: 'Room not found' });
        room.slots = [];
        room.countdownTarget = 0;
        room.updatedAt = Date.now();
        return sendJson(res, 200, { ok: true });
      }

      return sendJson(res, 404, { ok: false, error: 'Unknown API endpoint' });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  // ==================== STATIC FILE SERVING ====================
  let filePath = path.join(ROOT, pathname === '/' ? 'index.html' : pathname);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`FUNFRAME STUDIO running at http://127.0.0.1:${PORT}`);
});
