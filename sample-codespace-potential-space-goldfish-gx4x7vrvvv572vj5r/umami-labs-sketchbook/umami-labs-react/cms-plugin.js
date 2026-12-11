/**
 * Tiny content API for the admin panel, served by Vite itself
 * (works with `npm run dev` and `npm run preview`, no extra server needed).
 *
 *   GET    /api/content   → saved content (or {})
 *   PUT    /api/content   → save content       (needs x-admin-token)
 *   DELETE /api/content   → reset to defaults  (needs x-admin-token)
 *   POST   /api/login     → { token }
 *
 * Saved content lives in cms-data/content.json and is also baked into
 * `npm run build`, so a static deploy ships with the latest edits.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const VIRTUAL = 'virtual:cms-content';
const RESOLVED = '\0' + VIRTUAL;

export default function cmsPlugin(options = {}) {
  const root = process.cwd();
  const dir = path.resolve(root, 'cms-data');
  const file = path.join(dir, 'content.json');
  const email = (process.env.ADMIN_EMAIL || options.email || 'admin@umamilabs.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || options.password || 'umami@2026';
  const tokens = new Set();

  const read = () => {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return {}; }
  };

  const send = (res, status, data) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(data));
  };

  const body = (req) => new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 20e6) reject(new Error('too large')); });
    req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });

  const middleware = async (req, res, next) => {
    const url = (req.url || '').split('?')[0];
    if (!url.startsWith('/api/')) return next();
    try {
      if (url === '/api/login' && req.method === 'POST') {
        const b = await body(req);
        if (String(b.email || '').trim().toLowerCase() === email && b.password === password) {
          const token = crypto.randomBytes(24).toString('hex');
          tokens.add(token);
          return send(res, 200, { token });
        }
        return send(res, 401, { error: 'Wrong email or password.' });
      }
      if (url === '/api/content') {
        if (req.method === 'GET') return send(res, 200, read());
        if (!tokens.has(req.headers['x-admin-token'])) return send(res, 401, { error: 'Not logged in.' });
        if (req.method === 'PUT') {
          const b = await body(req);
          fs.mkdirSync(dir, { recursive: true });
          const tmp = file + '.tmp';
          fs.writeFileSync(tmp, JSON.stringify(b, null, 2));
          fs.renameSync(tmp, file);
          return send(res, 200, { ok: true });
        }
        if (req.method === 'DELETE') {
          if (fs.existsSync(file)) fs.unlinkSync(file);
          return send(res, 200, { ok: true });
        }
      }
      return send(res, 404, { error: 'Not found' });
    } catch (e) {
      return send(res, 400, { error: e.message || 'Bad request' });
    }
  };

  return {
    name: 'umami-cms',
    resolveId(id) { return id === VIRTUAL ? RESOLVED : null; },
    load(id) {
      if (id !== RESOLVED) return null;
      const data = read();
      return `export default ${Object.keys(data).length ? JSON.stringify(data) : 'null'};`;
    },
    configureServer(server) { server.middlewares.use(middleware); },
    configurePreviewServer(server) { server.middlewares.use(middleware); },
  };
}
