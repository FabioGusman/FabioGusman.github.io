const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const PROFILE_FILE = path.join(DATA_DIR, 'profile.json');
const MAX_BODY_BYTES = 30 * 1024 * 1024; // 30 MB

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const SEED_PROJECTS = [
  {
    id: 'vibevoyage-ai',
    title: 'VibeVoyage AI – Sistem Rekomendasi Wisata & Kuliner Berbasis AI',
    category: 'AI & Data',
    period: 'May 2026 - Jun 2026',
    role: 'Proyek Mandiri',
    summary:
      'Aplikasi rekomendasi wisata dan kuliner berbasis Artificial Intelligence dengan pendekatan Retrieval-Augmented Generation (RAG), Semantic Search, dan Guardrails keamanan.',
    highlights: [
      'Mengimplementasikan Semantic Search menggunakan Sentence Transformers dan Vector Similarity Search untuk mengambil informasi wisata dan kuliner yang relevan.',
      'Mengintegrasikan Anthropic Claude API sebagai LLM untuk menghasilkan rekomendasi dan itinerary dalam format JSON terstruktur.',
      'Menerapkan mekanisme keamanan (Guardrails) termasuk perlindungan data pribadi dan validasi jawaban untuk mengurangi risiko halusinasi AI.',
      'Membangun aplikasi web menggunakan Python dan Flask dengan fitur registrasi, login, dan antarmuka rekomendasi interaktif.',
    ],
    tags: [
      'Python',
      'Flask',
      'RAG',
      'Sentence Transformers',
      'Vector Search',
      'Claude API',
      'Pandas',
      'NumPy',
      'SQLite',
    ],
    demoUrl: '',
    repoUrl: '',
    photos: [],
    isFeatured: true,
    createdAt: '2026-06-01T00:00:00.000Z',
  },
  {
    id: 'gymprogress',
    title: 'GymProgress – Workout Progress Tracking Application',
    category: 'Mobile App',
    period: 'May 2026 - Jun 2026',
    role: 'Proyek Mandiri • Mobile App Development',
    summary:
      'Aplikasi mobile berbasis Flutter untuk mencatat, memantau, dan mengevaluasi progres latihan gym pengguna dengan navigasi terstruktur.',
    highlights: [
      'Mengembangkan aplikasi mobile untuk mencatat dan memantau progres latihan gym pengguna.',
      'Membangun antarmuka aplikasi yang responsif dan modern menggunakan Flutter.',
      'Mengimplementasikan fitur pencatatan aktivitas serta perkembangan latihan harian.',
      'Merancang tampilan aplikasi agar mudah digunakan dengan alur navigasi yang terstruktur.',
    ],
    tags: ['Flutter', 'Dart', 'Mobile UI/UX', 'State Management'],
    demoUrl: '',
    repoUrl: '',
    photos: [],
    isFeatured: true,
    createdAt: '2026-05-15T00:00:00.000Z',
  },
  {
    id: 'acc-p2p-lending',
    title: 'ACC – Website Platform P2P Lending',
    category: 'Web Development',
    period: 'May 2025 - Jul 2025',
    role: 'Proyek Kelompok • Web Development & Database',
    summary:
      'Website platform Peer-to-Peer (P2P) Lending yang menghubungkan peminjam dan pemberi dana dengan rancangan database relasional MySQL.',
    highlights: [
      'Mengembangkan website platform Peer-to-Peer (P2P) Lending yang menghubungkan peminjam dengan pemberi dana.',
      'Membangun antarmuka dan logika web menggunakan PHP, HTML, dan CSS.',
      'Mengelola database menggunakan MySQL melalui XAMPP.',
      'Merancang dan mengimplementasikan struktur database berdasarkan Entity Relationship Diagram (ERD).',
    ],
    tags: ['PHP', 'HTML', 'CSS', 'MySQL', 'XAMPP', 'ERD'],
    demoUrl: '',
    repoUrl: '',
    photos: [],
    isFeatured: false,
    createdAt: '2025-07-01T00:00:00.000Z',
  },
  {
    id: 'belanjacepat-uiux',
    title: 'BelanjaCepat – E-Commerce Application UI/UX Design',
    category: 'UI/UX Design',
    period: 'Nov 2024 - Jan 2025',
    role: 'Group Project • UI/UX Designer',
    summary:
      'Perancangan antarmuka aplikasi e-commerce yang sederhana dan ramah pengguna mulai dari pencarian produk hingga proses checkout menggunakan Figma.',
    highlights: [
      'Merancang antarmuka aplikasi e-commerce yang simpel dan user-friendly.',
      'Membuat wireframe dan high-fidelity prototype menggunakan Figma.',
      'Menyusun user flow lengkap dari pencarian produk hingga proses checkout.',
      'Berkolaborasi bersama anggota tim selama proses desain aplikasi.',
    ],
    tags: ['Figma', 'Wireframing', 'Prototyping', 'User Flow', 'UI/UX'],
    demoUrl: '',
    repoUrl: '',
    photos: [],
    isFeatured: false,
    createdAt: '2025-01-15T00:00:00.000Z',
  },
];

function ensureStorage() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  if (!fs.existsSync(PROJECTS_FILE)) {
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(SEED_PROJECTS, null, 2), 'utf8');
  }
  if (!fs.existsSync(PROFILE_FILE)) {
    fs.writeFileSync(PROFILE_FILE, JSON.stringify({ photoUrl: '' }, null, 2), 'utf8');
  }
}

function readProjects() {
  ensureStorage();
  try {
    const raw = fs.readFileSync(PROJECTS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeProjects(projects) {
  ensureStorage();
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2), 'utf8');
}

function readProfile() {
  ensureStorage();
  try {
    return JSON.parse(fs.readFileSync(PROFILE_FILE, 'utf8'));
  } catch {
    return { photoUrl: '' };
  }
}

function writeProfile(profile) {
  ensureStorage();
  fs.writeFileSync(PROFILE_FILE, JSON.stringify(profile, null, 2), 'utf8');
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Ukuran upload melebihi batas maksimal 30 MB.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('Format JSON tidak valid.'));
      }
    });
    req.on('error', reject);
  });
}

function saveDataUrlImage(dataUrl, prefix) {
  if (typeof dataUrl !== 'string') {
    throw new Error('Data gambar tidak valid.');
  }
  const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl.trim());
  if (!match) {
    throw new Error('Format gambar harus PNG, JPG, WEBP, atau GIF.');
  }
  const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 10 * 1024 * 1024) {
    throw new Error('Ukuran satu foto maksimal 10 MB.');
  }
  const safePrefix = String(prefix || 'img').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'img';
  const filename = `${safePrefix}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
  const targetPath = path.join(UPLOADS_DIR, filename);
  fs.writeFileSync(targetPath, buffer);
  return `uploads/${filename}`;
}

function deleteUploadByUrl(urlPath) {
  if (typeof urlPath !== 'string') return;
  const normalized = urlPath.replace(/^\/+/, '');
  if (!normalized.startsWith('uploads/')) return;
  const filename = path.basename(normalized);
  const fullPath = path.join(UPLOADS_DIR, filename);
  if (fullPath.startsWith(UPLOADS_DIR) && fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}

function sanitizeUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function normalizeProjectPayload(body, existingId) {
  const title = String(body.title || '').trim();
  if (!title) {
    throw new Error('Judul proyek wajib diisi.');
  }
  const category = String(body.category || 'Web Development').trim();
  const period = String(body.period || new Date().getFullYear()).trim();
  const role = String(body.role || 'Proyek Mandiri').trim();
  const summary = String(body.summary || '').trim();
  const highlights = Array.isArray(body.highlights)
    ? body.highlights.map((h) => String(h).trim()).filter(Boolean)
    : [];
  const tags = Array.isArray(body.tags)
    ? body.tags.map((t) => String(t).trim()).filter(Boolean)
    : String(body.tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

  const id = existingId || `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'project'}-${crypto.randomBytes(3).toString('hex')}`;

  const savedPhotos = [];
  if (Array.isArray(body.existingPhotos)) {
    for (const photo of body.existingPhotos) {
      if (photo && typeof photo.url === 'string') {
        const cleanUrl = photo.url.replace(/^\/+/, '');
        if (cleanUrl.startsWith('uploads/')) {
          savedPhotos.push({
            url: cleanUrl,
            caption: String(photo.caption || '').trim(),
          });
        }
      }
    }
  }
  if (Array.isArray(body.newPhotos)) {
    for (const item of body.newPhotos) {
      if (item && item.dataUrl) {
        const url = saveDataUrlImage(item.dataUrl, id);
        savedPhotos.push({
          url,
          caption: String(item.caption || '').trim(),
        });
      }
    }
  }

  return {
    id,
    title,
    category,
    period,
    role,
    summary,
    highlights,
    tags,
    demoUrl: sanitizeUrl(body.demoUrl),
    repoUrl: sanitizeUrl(body.repoUrl),
    photos: savedPhotos,
    isFeatured: Boolean(body.isFeatured),
  };
}

function serveStatic(req, res, pathname) {
  const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(ROOT_DIR, relPath);
  const allowedRoots = [ROOT_DIR];

  if (!allowedRoots.some((root) => resolved.startsWith(root + path.sep) || resolved === root)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // Block direct access to server code or raw data json if needed
  const base = path.basename(resolved);
  if (base === 'server.js' || base === 'package.json' || resolved.startsWith(DATA_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(resolved, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(resolved).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(urlObj.pathname);

  try {
    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, { ok: true, mode: 'server' });
    }

    if (pathname === '/api/profile' && req.method === 'GET') {
      return sendJson(res, 200, readProfile());
    }

    if (pathname === '/api/profile/photo' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const current = readProfile();
      if (current.photoUrl) {
        deleteUploadByUrl(current.photoUrl);
      }
      const photoUrl = saveDataUrlImage(body.dataUrl, 'profile');
      const updated = { photoUrl };
      writeProfile(updated);
      return sendJson(res, 200, updated);
    }

    if (pathname === '/api/profile/photo' && req.method === 'DELETE') {
      const current = readProfile();
      if (current.photoUrl) {
        deleteUploadByUrl(current.photoUrl);
      }
      const updated = { photoUrl: '' };
      writeProfile(updated);
      return sendJson(res, 200, updated);
    }

    if (pathname === '/api/projects' && req.method === 'GET') {
      return sendJson(res, 200, { projects: readProjects() });
    }

    if (pathname === '/api/projects' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const projects = readProjects();
      const project = {
        ...normalizeProjectPayload(body),
        createdAt: new Date().toISOString(),
      };
      projects.unshift(project);
      writeProjects(projects);
      return sendJson(res, 201, { project });
    }

    const projectMatch = /^\/api\/projects\/([a-zA-Z0-9_-]+)$/.exec(pathname);
    if (projectMatch) {
      const projectId = projectMatch[1];
      const projects = readProjects();
      const index = projects.findIndex((p) => p.id === projectId);

      if (index === -1) {
        return sendJson(res, 404, { error: 'Proyek tidak ditemukan.' });
      }

      if (req.method === 'PUT') {
        const body = await readJsonBody(req);
        const oldPhotos = projects[index].photos || [];
        const updatedCore = normalizeProjectPayload(body, projectId);
        const keptUrls = new Set(updatedCore.photos.map((p) => p.url));
        for (const oldPhoto of oldPhotos) {
          if (!keptUrls.has(oldPhoto.url)) {
            deleteUploadByUrl(oldPhoto.url);
          }
        }
        const updated = {
          ...projects[index],
          ...updatedCore,
          updatedAt: new Date().toISOString(),
        };
        projects[index] = updated;
        writeProjects(projects);
        return sendJson(res, 200, { project: updated });
      }

      if (req.method === 'DELETE') {
        const [removed] = projects.splice(index, 1);
        for (const photo of removed.photos || []) {
          deleteUploadByUrl(photo.url);
        }
        writeProjects(projects);
        return sendJson(res, 200, { ok: true });
      }
    }

    if (pathname.startsWith('/api/')) {
      return sendJson(res, 404, { error: 'Endpoint tidak ditemukan.' });
    }

    serveStatic(req, res, pathname);
  } catch (err) {
    sendJson(res, 400, { error: err.message || 'Terjadi kesalahan pada server.' });
  }
});

ensureStorage();
server.listen(PORT, () => {
  console.log(`Portofolio Fabio Gusman berjalan di http://localhost:${PORT}`);
});
