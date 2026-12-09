const DEFAULT_PROJECTS = [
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
    tags: ['Python', 'Flask', 'RAG', 'Sentence Transformers', 'Vector Search', 'Claude API', 'Pandas', 'NumPy', 'SQLite'],
    demoUrl: '',
    repoUrl: '',
    photos: [],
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
    createdAt: '2025-01-15T00:00:00.000Z',
  },
];

// IndexedDB helper for offline/file:// mode
const DB_NAME = 'FabioPortfolioDB';
const DB_VERSION = 1;

function openLocalDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('projects')) {
        db.createObjectStore('projects', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('meta')) {
        db.createObjectStore('meta', { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGetAllProjects() {
  const db = await openLocalDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('projects', 'readonly');
    const req = tx.objectStore('projects').getAll();
    req.onsuccess = () => {
      const list = req.result || [];
      if (list.length === 0) {
        resolve(null);
      } else {
        list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        resolve(list);
      }
    };
    req.onerror = () => reject(req.error);
  });
}

async function idbSaveProject(project) {
  const db = await openLocalDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('projects', 'readwrite');
    tx.objectStore('projects').put(project);
    tx.oncomplete = () => resolve(project);
    tx.onerror = () => reject(tx.error);
  });
}

async function idbDeleteProject(id) {
  const db = await openLocalDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('projects', 'readwrite');
    tx.objectStore('projects').delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbGetMeta(key) {
  const db = await openLocalDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('meta', 'readonly');
    const req = tx.objectStore('meta').get(key);
    req.onsuccess = () => resolve(req.result ? req.result.value : null);
    req.onerror = () => reject(req.error);
  });
}

async function idbSetMeta(key, value) {
  const db = await openLocalDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('meta', 'readwrite');
    tx.objectStore('meta').put({ key, value });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

const state = {
  mode: 'local', // 'server' or 'local'
  projects: [],
  profilePhotoUrl: '',
  activeCategory: 'Semua',
  searchQuery: '',
  draftPhotos: [], // { kind: 'existing'|'new', url?, dataUrl?, caption }
  activeDetailProjectId: null,
  lightboxIndex: 0,
};

const els = {
  storageBadge: document.getElementById('storageBadge'),
  storageBadgeText: document.getElementById('storageBadgeText'),
  themeToggle: document.getElementById('themeToggle'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  navLinks: document.getElementById('navLinks'),
  statProjectCount: document.getElementById('statProjectCount'),
  statPhotoCount: document.getElementById('statPhotoCount'),
  profilePhotoImg: document.getElementById('profilePhotoImg'),
  profilePhotoFallback: document.getElementById('profilePhotoFallback'),
  profilePhotoInput: document.getElementById('profilePhotoInput'),
  removeProfilePhotoBtn: document.getElementById('removeProfilePhotoBtn'),
  projectsGrid: document.getElementById('projectsGrid'),
  galleryContainer: document.getElementById('galleryContainer'),
  categoryFilters: document.getElementById('categoryFilters'),
  projectSearch: document.getElementById('projectSearch'),
  projectModal: document.getElementById('projectModal'),
  projectModalTitle: document.getElementById('projectModalTitle'),
  projectForm: document.getElementById('projectForm'),
  editProjectId: document.getElementById('editProjectId'),
  projectTitle: document.getElementById('projectTitle'),
  projectCategory: document.getElementById('projectCategory'),
  projectPeriod: document.getElementById('projectPeriod'),
  projectRole: document.getElementById('projectRole'),
  projectSummary: document.getElementById('projectSummary'),
  projectHighlights: document.getElementById('projectHighlights'),
  projectTags: document.getElementById('projectTags'),
  projectDemoUrl: document.getElementById('projectDemoUrl'),
  projectRepoUrl: document.getElementById('projectRepoUrl'),
  dropzone: document.getElementById('dropzone'),
  projectPhotosInput: document.getElementById('projectPhotosInput'),
  photoPreviewGrid: document.getElementById('photoPreviewGrid'),
  submitProjectBtn: document.getElementById('submitProjectBtn'),
  detailModal: document.getElementById('detailModal'),
  detailCategory: document.getElementById('detailCategory'),
  detailModalTitle: document.getElementById('detailModalTitle'),
  detailMeta: document.getElementById('detailMeta'),
  detailSummary: document.getElementById('detailSummary'),
  detailHighlightsWrap: document.getElementById('detailHighlightsWrap'),
  detailHighlights: document.getElementById('detailHighlights'),
  detailTags: document.getElementById('detailTags'),
  detailLinks: document.getElementById('detailLinks'),
  lightboxMainImg: document.getElementById('lightboxMainImg'),
  lightboxEmpty: document.getElementById('lightboxEmpty'),
  lightboxPrevBtn: document.getElementById('lightboxPrevBtn'),
  lightboxNextBtn: document.getElementById('lightboxNextBtn'),
  lightboxCaption: document.getElementById('lightboxCaption'),
  lightboxThumbs: document.getElementById('lightboxThumbs'),
  toast: document.getElementById('toast'),
};

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 3200);
}

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeAssetUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  if (raw.startsWith('/uploads/')) return raw.slice(1);
  return raw;
}

function resizeImageToDataUrl(file, maxDimension = 1600, quality = 0.86) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const originalDataUrl = reader.result;
      if (file.type === 'image/gif' || file.size < 450 * 1024) {
        resolve(originalDataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        if (scale === 1 && file.size < 1.5 * 1024 * 1024) {
          resolve(originalDataUrl);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outType, quality));
      };
      img.onerror = () => resolve(originalDataUrl);
      img.src = originalDataUrl;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

async function detectServerMode() {
  if (window.location.protocol === 'file:') {
    return false;
  }
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    return res.ok;
  } catch {
    return false;
  }
}

async function loadStaticPublishedData() {
  if (window.location.protocol === 'file:') {
    return null;
  }
  try {
    const [projRes, profRes] = await Promise.all([
      fetch('./data/projects.json', { cache: 'no-store' }),
      fetch('./data/profile.json', { cache: 'no-store' }),
    ]);
    const projects = projRes.ok ? await projRes.json() : null;
    const profile = profRes.ok ? await profRes.json() : null;
    return {
      projects: Array.isArray(projects) ? projects : null,
      profilePhotoUrl: profile && profile.photoUrl ? normalizeAssetUrl(profile.photoUrl) : '',
    };
  } catch {
    return null;
  }
}

async function loadInitialData() {
  const isServer = await detectServerMode();
  state.mode = isServer ? 'server' : 'local';

  els.storageBadge.classList.toggle('is-server', isServer);
  els.storageBadge.classList.toggle('is-local', !isServer);

  if (isServer) {
    els.storageBadgeText.textContent = 'Server Aktif (Auto-Save Disk)';
    const [projRes, profRes] = await Promise.all([
      fetch('/api/projects', { cache: 'no-store' }),
      fetch('/api/profile', { cache: 'no-store' }),
    ]);
    const projJson = await projRes.json();
    const profJson = await profRes.json();
    state.projects = projJson.projects || [];
    state.profilePhotoUrl = normalizeAssetUrl(profJson.photoUrl || '');
  } else {
    const staticData = await loadStaticPublishedData();
    els.storageBadgeText.textContent = staticData
      ? 'Mode Statis (GitHub Pages / Web)'
      : 'Mode Browser Lokal';

    const localProjects = await idbGetAllProjects();
    if (staticData && staticData.projects) {
      const mergedMap = new Map();
      for (const proj of staticData.projects) {
        mergedMap.set(proj.id, proj);
      }
      if (localProjects) {
        for (const localProj of localProjects) {
          mergedMap.set(localProj.id, localProj);
        }
      }
      state.projects = Array.from(mergedMap.values()).sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    } else if (localProjects) {
      state.projects = localProjects;
    } else {
      state.projects = [...DEFAULT_PROJECTS];
    }

    const localProfilePhoto = await idbGetMeta('profilePhotoUrl');
    state.profilePhotoUrl = normalizeAssetUrl(
      localProfilePhoto || (staticData ? staticData.profilePhotoUrl : '')
    );
  }

  renderAll();
}

function renderProfilePhoto() {
  if (state.profilePhotoUrl) {
    els.profilePhotoImg.src = state.profilePhotoUrl;
    els.profilePhotoImg.classList.remove('hidden');
    els.profilePhotoFallback.classList.add('hidden');
    els.removeProfilePhotoBtn.classList.remove('hidden');
  } else {
    els.profilePhotoImg.removeAttribute('src');
    els.profilePhotoImg.classList.add('hidden');
    els.profilePhotoFallback.classList.remove('hidden');
    els.removeProfilePhotoBtn.classList.add('hidden');
  }
}

function renderStats() {
  const totalProjects = state.projects.length;
  const totalPhotos = state.projects.reduce((acc, p) => acc + (p.photos ? p.photos.length : 0), 0);
  els.statProjectCount.textContent = String(totalProjects);
  els.statPhotoCount.textContent = String(totalPhotos);
}

function getFilteredProjects() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.projects.filter((p) => {
    const matchCategory = state.activeCategory === 'Semua' || p.category === state.activeCategory;
    if (!matchCategory) return false;
    if (!q) return true;
    const haystack = [p.title, p.category, p.role, p.summary, ...(p.tags || [])].join(' ').toLowerCase();
    return haystack.includes(q);
  });
}

function renderProjects() {
  const list = getFilteredProjects();
  if (list.length === 0) {
    els.projectsGrid.innerHTML = `
      <div class="empty-state">
        <h3>Tidak ada proyek yang cocok</h3>
        <p>Coba ubah filter kategori, kata kunci pencarian, atau upload proyek baru.</p>
        <button class="btn btn-primary" type="button" onclick="openProjectModal()">+ Upload Proyek Baru</button>
      </div>
    `;
    return;
  }

  els.projectsGrid.innerHTML = list
    .map((p) => {
      const photos = p.photos || [];
      const cover = photos[0];
      const coverHtml = cover
        ? `<img src="${escapeHtml(normalizeAssetUrl(cover.url))}" alt="${escapeHtml(p.title)}" loading="lazy" />`
        : `<div class="project-cover-placeholder">
            <div class="placeholder-top">
              <span class="placeholder-cat">${escapeHtml(p.category)}</span>
              <span class="placeholder-sub">${escapeHtml(p.period)}</span>
            </div>
            <div>
              <div class="placeholder-title">${escapeHtml(p.title)}</div>
              <div class="placeholder-sub">Belum ada foto — klik Edit untuk tambah screenshot</div>
            </div>
          </div>`;

      const tagsHtml = (p.tags || [])
        .slice(0, 6)
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join('');

      return `
        <article class="project-card" data-id="${escapeHtml(p.id)}">
          <div class="project-cover" data-action="detail" data-id="${escapeHtml(p.id)}">
            ${coverHtml}
            <span class="photo-count-pill">📷 ${photos.length} Foto</span>
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span>${escapeHtml(p.role || p.category)}</span>
              <span class="project-period">${escapeHtml(p.period)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <div class="tag-list">${tagsHtml}</div>
            <div class="project-actions">
              <button class="btn btn-secondary btn-sm" type="button" data-action="detail" data-id="${escapeHtml(p.id)}">
                Detail &amp; Foto
              </button>
              <div class="project-action-group">
                <button class="btn btn-ghost btn-sm" type="button" data-action="edit" data-id="${escapeHtml(p.id)}">
                  + Foto / Edit
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderGallery() {
  const allPhotos = [];
  for (const project of state.projects) {
    const photos = project.photos || [];
    photos.forEach((photo, idx) => {
      allPhotos.push({
        projectId: project.id,
        projectTitle: project.title,
        category: project.category,
        photoIndex: idx,
        url: normalizeAssetUrl(photo.url),
        caption: photo.caption || project.title,
      });
    });
  }

  if (allPhotos.length === 0) {
    els.galleryContainer.innerHTML = `
      <div class="empty-state">
        <h3>Belum Ada Foto Hasil Proyek</h3>
        <p>Unggah screenshot aplikasi, mockup Figma, atau dokumentasi proyek kamu agar tampil di galeri visual ini.</p>
        <button class="btn btn-primary" type="button" onclick="openProjectModal()">+ Upload Proyek &amp; Foto</button>
      </div>
    `;
    return;
  }

  els.galleryContainer.innerHTML = allPhotos
    .map(
      (item) => `
      <div class="gallery-item" data-action="open-photo" data-id="${escapeHtml(item.projectId)}" data-index="${item.photoIndex}" tabindex="0">
        <img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
        <div class="gallery-overlay">
          <strong>${escapeHtml(item.projectTitle)}</strong>
          <span>${escapeHtml(item.caption)}</span>
        </div>
      </div>
    `
    )
    .join('');
}

function renderAll() {
  renderProfilePhoto();
  renderStats();
  renderProjects();
  renderGallery();
}

function renderDraftPhotos() {
  if (state.draftPhotos.length === 0) {
    els.photoPreviewGrid.innerHTML = '';
    return;
  }
  els.photoPreviewGrid.innerHTML = state.draftPhotos
    .map((photo, idx) => {
      const src = photo.kind === 'existing' ? normalizeAssetUrl(photo.url) : photo.dataUrl;
      return `
        <div class="preview-item">
          <div class="preview-thumb-wrap">
            <img src="${escapeHtml(src)}" alt="Preview foto ${idx + 1}" />
            ${idx === 0 ? '<span class="cover-badge">Cover</span>' : ''}
            <button type="button" class="preview-remove-btn" data-remove-draft="${idx}" title="Hapus foto">&times;</button>
          </div>
          <div class="preview-controls">
            <input type="text" placeholder="Keterangan foto (opsional)" value="${escapeHtml(photo.caption)}" data-caption-draft="${idx}" />
            ${idx > 0 ? `<button type="button" class="preview-cover-btn" data-make-cover="${idx}">Jadikan Cover</button>` : ''}
          </div>
        </div>
      `;
    })
    .join('');
}

window.openProjectModal = function openProjectModal(projectId = null) {
  const existing = projectId ? state.projects.find((p) => p.id === projectId) : null;
  els.editProjectId.value = existing ? existing.id : '';
  els.projectModalTitle.textContent = existing ? 'Edit Proyek & Upload Foto' : 'Upload Proyek Baru';
  els.submitProjectBtn.textContent = existing ? 'Simpan Perubahan' : 'Simpan Proyek';

  els.projectTitle.value = existing ? existing.title : '';
  els.projectCategory.value = existing ? existing.category : 'Web Development';
  els.projectPeriod.value = existing ? existing.period : '';
  els.projectRole.value = existing ? existing.role : 'Proyek Mandiri';
  els.projectSummary.value = existing ? existing.summary : '';
  els.projectHighlights.value = existing ? (existing.highlights || []).join('\n') : '';
  els.projectTags.value = existing ? (existing.tags || []).join(', ') : '';
  els.projectDemoUrl.value = existing ? existing.demoUrl || '' : '';
  els.projectRepoUrl.value = existing ? existing.repoUrl || '' : '';

  state.draftPhotos = existing
    ? (existing.photos || []).map((ph) => ({
        kind: 'existing',
        url: ph.url,
        caption: ph.caption || '',
      }))
    : [];

  renderDraftPhotos();
  els.projectModal.classList.remove('hidden');
  els.projectTitle.focus();
};

function closeProjectModal() {
  els.projectModal.classList.add('hidden');
  els.projectForm.reset();
  state.draftPhotos = [];
  renderDraftPhotos();
}

async function handleSelectedPhotoFiles(fileList) {
  const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
  if (files.length === 0) {
    showToast('Pilih file gambar (PNG, JPG, WEBP, atau GIF).');
    return;
  }
  for (const file of files) {
    const dataUrl = await resizeImageToDataUrl(file);
    state.draftPhotos.push({
      kind: 'new',
      dataUrl,
      caption: '',
    });
  }
  renderDraftPhotos();
  showToast(`${files.length} foto ditambahkan ke antrean upload.`);
}

async function saveProjectForm(e) {
  e.preventDefault();
  const editId = els.editProjectId.value.trim();
  const title = els.projectTitle.value.trim();
  if (!title) {
    showToast('Judul proyek wajib diisi.');
    return;
  }

  els.submitProjectBtn.disabled = true;
  els.submitProjectBtn.textContent = 'Menyimpan...';

  const highlights = els.projectHighlights.value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const tags = els.projectTags.value
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  try {
    if (state.mode === 'server') {
      const payload = {
        title,
        category: els.projectCategory.value,
        period: els.projectPeriod.value.trim() || String(new Date().getFullYear()),
        role: els.projectRole.value.trim() || 'Proyek Mandiri',
        summary: els.projectSummary.value.trim(),
        highlights,
        tags,
        demoUrl: els.projectDemoUrl.value.trim(),
        repoUrl: els.projectRepoUrl.value.trim(),
        existingPhotos: state.draftPhotos
          .filter((p) => p.kind === 'existing')
          .map((p) => ({ url: p.url, caption: p.caption })),
        newPhotos: state.draftPhotos
          .filter((p) => p.kind === 'new')
          .map((p) => ({ dataUrl: p.dataUrl, caption: p.caption })),
      };

      const url = editId ? `/api/projects/${encodeURIComponent(editId)}` : '/api/projects';
      const method = editId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Gagal menyimpan proyek.');

      if (editId) {
        const idx = state.projects.findIndex((p) => p.id === editId);
        if (idx !== -1) state.projects[idx] = json.project;
      } else {
        state.projects.unshift(json.project);
      }
    } else {
      const photos = state.draftPhotos.map((p) => ({
        url: p.kind === 'existing' ? p.url : p.dataUrl,
        caption: p.caption,
      }));
      const id = editId || `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 28)}-${Date.now()}`;
      const existing = editId ? state.projects.find((p) => p.id === editId) : null;
      const project = {
        id,
        title,
        category: els.projectCategory.value,
        period: els.projectPeriod.value.trim() || String(new Date().getFullYear()),
        role: els.projectRole.value.trim() || 'Proyek Mandiri',
        summary: els.projectSummary.value.trim(),
        highlights,
        tags,
        demoUrl: els.projectDemoUrl.value.trim(),
        repoUrl: els.projectRepoUrl.value.trim(),
        photos,
        createdAt: existing?.createdAt || new Date().toISOString(),
      };
      await idbSaveProject(project);
      if (editId) {
        const idx = state.projects.findIndex((p) => p.id === editId);
        if (idx !== -1) state.projects[idx] = project;
      } else {
        state.projects.unshift(project);
      }
    }

    renderAll();
    closeProjectModal();
    showToast(editId ? 'Proyek berhasil diperbarui!' : 'Proyek baru berhasil diupload!');
  } catch (err) {
    showToast(err.message || 'Terjadi kesalahan saat menyimpan.');
  } finally {
    els.submitProjectBtn.disabled = false;
    els.submitProjectBtn.textContent = editId ? 'Simpan Perubahan' : 'Simpan Proyek';
  }
}

function openDetailModal(projectId, photoIndex = 0) {
  const project = state.projects.find((p) => p.id === projectId);
  if (!project) return;
  state.activeDetailProjectId = projectId;
  state.lightboxIndex = photoIndex;

  els.detailCategory.textContent = project.category;
  els.detailModalTitle.textContent = project.title;
  els.detailMeta.textContent = `${project.role || ''} • ${project.period || ''}`;
  els.detailSummary.textContent = project.summary || 'Tidak ada ringkasan.';

  const highlights = project.highlights || [];
  els.detailHighlightsWrap.classList.toggle('hidden', highlights.length === 0);
  els.detailHighlights.innerHTML = highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');

  els.detailTags.innerHTML = (project.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');

  const links = [];
  if (project.demoUrl) {
    links.push(`<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Lihat Live Demo</a>`);
  }
  if (project.repoUrl) {
    links.push(`<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Repository / Desain</a>`);
  }
  els.detailLinks.innerHTML = links.join('');

  renderLightbox(project);
  els.detailModal.classList.remove('hidden');
}

function renderLightbox(project) {
  const photos = project.photos || [];
  if (photos.length === 0) {
    els.lightboxMainImg.classList.add('hidden');
    els.lightboxEmpty.classList.remove('hidden');
    els.lightboxPrevBtn.classList.add('hidden');
    els.lightboxNextBtn.classList.add('hidden');
    els.lightboxCaption.classList.add('hidden');
    els.lightboxThumbs.innerHTML = '';
    return;
  }

  if (state.lightboxIndex >= photos.length) state.lightboxIndex = 0;
  if (state.lightboxIndex < 0) state.lightboxIndex = photos.length - 1;

  const current = photos[state.lightboxIndex];
  els.lightboxEmpty.classList.add('hidden');
  els.lightboxMainImg.src = normalizeAssetUrl(current.url);
  els.lightboxMainImg.classList.remove('hidden');

  const multi = photos.length > 1;
  els.lightboxPrevBtn.classList.toggle('hidden', !multi);
  els.lightboxNextBtn.classList.toggle('hidden', !multi);

  if (current.caption) {
    els.lightboxCaption.textContent = current.caption;
    els.lightboxCaption.classList.remove('hidden');
  } else {
    els.lightboxCaption.classList.add('hidden');
  }

  els.lightboxThumbs.innerHTML = photos
    .map(
      (ph, idx) => `
      <button type="button" class="lightbox-thumb ${idx === state.lightboxIndex ? 'active' : ''}" data-thumb-index="${idx}">
        <img src="${escapeHtml(normalizeAssetUrl(ph.url))}" alt="Thumbnail ${idx + 1}" />
      </button>
    `
    )
    .join('');
}

function closeDetailModal() {
  els.detailModal.classList.add('hidden');
  state.activeDetailProjectId = null;
}

async function deleteActiveProject() {
  const id = state.activeDetailProjectId;
  if (!id) return;
  const target = state.projects.find((p) => p.id === id);
  if (!target) return;
  if (!window.confirm(`Hapus proyek "${target.title}" beserta fotonya?`)) return;

  try {
    if (state.mode === 'server') {
      const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Gagal menghapus proyek.');
    } else {
      await idbDeleteProject(id);
    }
    state.projects = state.projects.filter((p) => p.id !== id);
    closeDetailModal();
    renderAll();
    showToast('Proyek berhasil dihapus.');
  } catch (err) {
    showToast(err.message || 'Gagal menghapus proyek.');
  }
}

async function handleProfilePhotoChange(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const dataUrl = await resizeImageToDataUrl(file, 900, 0.9);
  if (state.mode === 'server') {
    const res = await fetch('/api/profile/photo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dataUrl }),
    });
    const json = await res.json();
    if (!res.ok) {
      showToast(json.error || 'Gagal mengunggah foto profil.');
      return;
    }
    state.profilePhotoUrl = normalizeAssetUrl(json.photoUrl);
  } else {
    await idbSetMeta('profilePhotoUrl', dataUrl);
    state.profilePhotoUrl = dataUrl;
  }
  renderProfilePhoto();
  showToast('Foto profil berhasil diperbarui!');
}

async function resetProfilePhoto() {
  if (state.mode === 'server') {
    await fetch('/api/profile/photo', { method: 'DELETE' });
  } else {
    await idbSetMeta('profilePhotoUrl', '');
  }
  state.profilePhotoUrl = '';
  renderProfilePhoto();
  showToast('Foto profil direset.');
}

function initTheme() {
  const saved = localStorage.getItem('fabio_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  els.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('fabio_theme', next);
  });
}

function bindEvents() {
  document.getElementById('footerYear').textContent = String(new Date().getFullYear());

  els.mobileMenuBtn.addEventListener('click', () => {
    els.navLinks.classList.toggle('open');
  });

  els.navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      els.navLinks.classList.remove('open');
    }
  });

  ['openUploadBtnNav', 'openUploadBtnHero', 'openUploadBtnSection', 'quickPhotoUploadBtn'].forEach((id) => {
    document.getElementById(id).addEventListener('click', () => openProjectModal());
  });

  document.getElementById('closeProjectModalBtn').addEventListener('click', closeProjectModal);
  document.getElementById('cancelProjectModalBtn').addEventListener('click', closeProjectModal);
  document.getElementById('closeDetailModalBtn').addEventListener('click', closeDetailModal);

  els.projectModal.addEventListener('click', (e) => {
    if (e.target === els.projectModal) closeProjectModal();
  });
  els.detailModal.addEventListener('click', (e) => {
    if (e.target === els.detailModal) closeDetailModal();
  });

  els.categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    document.querySelectorAll('.filter-pill').forEach((el) => el.classList.remove('active'));
    btn.classList.add('active');
    state.activeCategory = btn.dataset.category;
    renderProjects();
  });

  els.projectSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProjects();
  });

  els.projectsGrid.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id = target.dataset.id;
    if (action === 'detail') openDetailModal(id, 0);
    if (action === 'edit') openProjectModal(id);
  });

  els.galleryContainer.addEventListener('click', (e) => {
    const item = e.target.closest('[data-action="open-photo"]');
    if (!item) return;
    openDetailModal(item.dataset.id, Number(item.dataset.index || 0));
  });

  // Dropzone events
  els.dropzone.addEventListener('click', () => els.projectPhotosInput.click());
  els.dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      els.projectPhotosInput.click();
    }
  });
  els.dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    els.dropzone.classList.add('dragover');
  });
  els.dropzone.addEventListener('dragleave', () => {
    els.dropzone.classList.remove('dragover');
  });
  els.dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    els.dropzone.classList.remove('dragover');
    handleSelectedPhotoFiles(e.dataTransfer.files);
  });
  els.projectPhotosInput.addEventListener('change', (e) => {
    handleSelectedPhotoFiles(e.target.files);
    e.target.value = '';
  });

  els.photoPreviewGrid.addEventListener('click', (e) => {
    const removeIdx = e.target.dataset.removeDraft;
    if (removeIdx !== undefined) {
      state.draftPhotos.splice(Number(removeIdx), 1);
      renderDraftPhotos();
      return;
    }
    const coverIdx = e.target.dataset.makeCover;
    if (coverIdx !== undefined) {
      const idx = Number(coverIdx);
      const [picked] = state.draftPhotos.splice(idx, 1);
      state.draftPhotos.unshift(picked);
      renderDraftPhotos();
    }
  });

  els.photoPreviewGrid.addEventListener('input', (e) => {
    const captionIdx = e.target.dataset.captionDraft;
    if (captionIdx !== undefined) {
      state.draftPhotos[Number(captionIdx)].caption = e.target.value;
    }
  });

  els.projectForm.addEventListener('submit', saveProjectForm);

  // Detail modal buttons
  document.getElementById('detailEditBtn').addEventListener('click', () => {
    const id = state.activeDetailProjectId;
    closeDetailModal();
    if (id) openProjectModal(id);
  });
  document.getElementById('lightboxAddPhotoBtn').addEventListener('click', () => {
    const id = state.activeDetailProjectId;
    closeDetailModal();
    if (id) openProjectModal(id);
  });
  document.getElementById('detailDeleteBtn').addEventListener('click', deleteActiveProject);

  els.lightboxPrevBtn.addEventListener('click', () => {
    const project = state.projects.find((p) => p.id === state.activeDetailProjectId);
    if (!project) return;
    state.lightboxIndex -= 1;
    renderLightbox(project);
  });
  els.lightboxNextBtn.addEventListener('click', () => {
    const project = state.projects.find((p) => p.id === state.activeDetailProjectId);
    if (!project) return;
    state.lightboxIndex += 1;
    renderLightbox(project);
  });
  els.lightboxThumbs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-thumb-index]');
    if (!btn) return;
    const project = state.projects.find((p) => p.id === state.activeDetailProjectId);
    if (!project) return;
    state.lightboxIndex = Number(btn.dataset.thumbIndex);
    renderLightbox(project);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.projectModal.classList.contains('hidden')) closeProjectModal();
      if (!els.detailModal.classList.contains('hidden')) closeDetailModal();
    }
    if (!els.detailModal.classList.contains('hidden')) {
      const project = state.projects.find((p) => p.id === state.activeDetailProjectId);
      if (project && (project.photos || []).length > 1) {
        if (e.key === 'ArrowLeft') {
          state.lightboxIndex -= 1;
          renderLightbox(project);
        } else if (e.key === 'ArrowRight') {
          state.lightboxIndex += 1;
          renderLightbox(project);
        }
      }
    }
  });

  // Profile photo
  els.profilePhotoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleProfilePhotoChange(file);
    e.target.value = '';
  });
  els.removeProfilePhotoBtn.addEventListener('click', resetProfilePhoto);

  // Backup Export / Import
  document.getElementById('exportBackupBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ projects: state.projects }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'fabio-portfolio-backup.json';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById('importBackupInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!Array.isArray(parsed.projects)) throw new Error('Format backup tidak valid.');
      for (const proj of parsed.projects) {
        if (state.mode === 'local') {
          await idbSaveProject(proj);
        }
      }
      if (state.mode === 'local') {
        state.projects = parsed.projects;
        renderAll();
        showToast('Data proyek berhasil diimpor.');
      } else {
        showToast('Impor JSON langsung didukung pada Mode Browser Lokal.');
      }
    } catch (err) {
      showToast(err.message || 'Gagal mengimpor file JSON.');
    }
    e.target.value = '';
  });
}

initTheme();
bindEvents();
loadInitialData();
