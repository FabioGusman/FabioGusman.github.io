const data = window.PORTFOLIO_DATA || {};
const profile = data.profile || {};
const skills = data.skills || [];
const projects = data.projects || [];
const education = data.education || [];
const organizations = data.organizations || [];

const state = {
  activeCategory: 'Semua',
  activeProjectId: null,
  lightboxIndex: 0,
};

const SKILL_ICONS = {
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.4l-1.9-5.8L4 10.7l6.1-1.9z"></path></svg>',
};

const GITHUB_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>';

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderProfile() {
  document.getElementById('brandInitials').textContent = profile.initials || 'FG';
  document.getElementById('heroBadge').textContent = profile.badge || '';
  document.getElementById('heroName').textContent = profile.name || 'Fabio Gusman';
  document.getElementById('heroHeadline').textContent = profile.headline || '';
  document.getElementById('heroSummary').textContent = profile.heroSummary || '';

  document.getElementById('statGpa').innerHTML = `${escapeHtml(profile.gpa || '3.63')}<small>/${escapeHtml(profile.gpaMax || '4.00')}</small>`;
  document.getElementById('statProjects').textContent = String(projects.length);
  document.getElementById('statSkills').textContent = String(skills.length);

  if (profile.cvFile) {
    document.getElementById('navCvBtn').href = profile.cvFile;
    document.getElementById('heroCvBtn').href = profile.cvFile;
  }

  const heroGithubBtn = document.getElementById('heroGithubBtn');
  if (profile.github) {
    heroGithubBtn.href = profile.github;
    heroGithubBtn.classList.remove('hidden');
  }

  const photoImg = document.getElementById('profilePhotoImg');
  const fallback = document.getElementById('profileFallback');
  if (profile.photo) {
    photoImg.src = profile.photo;
    photoImg.classList.remove('hidden');
    fallback.classList.add('hidden');
  } else {
    document.getElementById('profileInitials').textContent = profile.initials || 'FG';
    document.getElementById('profileLocationTag').textContent = profile.location || '';
  }

  document.getElementById('profileCardName').textContent = profile.name || '';
  document.getElementById('profileMajor').textContent = `${profile.major || ''} • ${profile.university || ''}`;

  const metaItems = [
    {
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
      html: `<span>${escapeHtml(profile.location)}</span>`,
    },
    {
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
      html: `<a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>`,
    },
    {
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
      html: `<a href="https://wa.me/${escapeHtml(profile.whatsapp)}" target="_blank" rel="noopener">${escapeHtml(profile.phone)}</a>`,
    },
    {
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
      html: `<a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener">${escapeHtml(profile.linkedinLabel)}</a>`,
    },
  ];

  if (profile.github) {
    metaItems.push({
      icon: GITHUB_ICON,
      html: `<a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener">${escapeHtml(profile.githubLabel || profile.github)}</a>`,
    });
  }

  document.getElementById('profileMetaList').innerHTML = metaItems
    .map((item) => `<li>${item.icon}${item.html}</li>`)
    .join('');

  document.getElementById('aboutLead').textContent = profile.aboutLead || '';
  document.getElementById('aboutBody').textContent = profile.aboutBody || '';

  document.getElementById('footerYear').textContent = String(new Date().getFullYear());
  document.getElementById('footerName').textContent = profile.name || 'Fabio Gusman';

  const footerLinks = [
    `<a href="mailto:${escapeHtml(profile.email)}">Email</a>`,
    `<a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
  ];
  if (profile.github) {
    footerLinks.push(`<a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener">GitHub</a>`);
  }
  document.getElementById('footerLinks').innerHTML = footerLinks.join('');
}

function renderSkills() {
  document.getElementById('skillsGrid').innerHTML = skills
    .map(
      (skill) => `
      <article class="skill-card">
        <div class="skill-icon-wrap">${SKILL_ICONS[skill.icon] || SKILL_ICONS.code}</div>
        <h3>${escapeHtml(skill.title)}</h3>
        <p>${escapeHtml(skill.description)}</p>
        <div class="tag-list">
          ${(skill.items || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
        </div>
      </article>
    `
    )
    .join('');
}

function renderProjects() {
  const filtered =
    state.activeCategory === 'Semua'
      ? projects
      : projects.filter((p) => p.category === state.activeCategory);

  document.getElementById('projectsGrid').innerHTML = filtered
    .map((p) => {
      const photos = p.photos || [];
      const cover = photos[0];
      const coverHtml = cover
        ? `<img src="${escapeHtml(cover.src)}" alt="${escapeHtml(p.title)}" loading="lazy" />`
        : `<div class="project-banner">
            <div class="project-banner-top">
              <span class="banner-cat">${escapeHtml(p.category)}</span>
              <span class="banner-period">${escapeHtml(p.period)}</span>
            </div>
            <div class="banner-title">${escapeHtml(p.title)}</div>
          </div>`;

      const photoBadge =
        photos.length > 0 ? `<span class="photo-count-pill">${photos.length} Foto</span>` : '';

      const tags = p.tags || [];
      const visibleTags = tags.slice(0, 5).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');
      const extraTag = tags.length > 5 ? `<span class="tag">+${tags.length - 5}</span>` : '';

      const githubBtn = p.githubUrl
        ? `<a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${GITHUB_ICON}<span>GitHub</span></a>`
        : `<button type="button" class="btn btn-ghost btn-sm" data-open-detail="${escapeHtml(p.id)}" title="Tambahkan link GitHub di data.js">${GITHUB_ICON}<span>GitHub</span></button>`;
      const demoBtn = p.demoUrl
        ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">Demo</a>`
        : '';

      return `
        <article class="project-card">
          <div class="project-cover" data-open-detail="${escapeHtml(p.id)}">
            ${coverHtml}
            ${photoBadge}
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span>${escapeHtml(p.role || p.category)}</span>
              <span class="project-period">${escapeHtml(p.period)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <div class="tag-list">${visibleTags}${extraTag}</div>
            <div class="project-actions">
              <button class="btn btn-secondary btn-sm" type="button" data-open-detail="${escapeHtml(p.id)}">
                ${photos.length > 0 ? 'Detail & Foto' : 'Lihat Detail'}
              </button>
              <div class="project-links-group">
                ${githubBtn}
                ${demoBtn}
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
  for (const p of projects) {
    (p.photos || []).forEach((ph, idx) => {
      allPhotos.push({
        projectId: p.id,
        projectTitle: p.title,
        photoIndex: idx,
        src: ph.src,
        caption: ph.caption || p.title,
      });
    });
  }

  const grid = document.getElementById('galleryGrid');
  if (allPhotos.length === 0) {
    grid.innerHTML = `
      <div class="gallery-empty-note">
        <span>Galeri foto akan tampil otomatis setelah kamu menaruh gambar proyek di folder <code>assets/projects/</code> dan menambahkannya ke daftar <code>photos</code> di <code>data.js</code>.</span>
      </div>
    `;
    return;
  }

  grid.innerHTML = allPhotos
    .map(
      (item) => `
      <div class="gallery-item" data-open-detail="${escapeHtml(item.projectId)}" data-photo-index="${item.photoIndex}" tabindex="0">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
        <div class="gallery-overlay">
          <strong>${escapeHtml(item.projectTitle)}</strong>
          <span>${escapeHtml(item.caption)}</span>
        </div>
      </div>
    `
    )
    .join('');
}

function renderBackground() {
  document.getElementById('educationTimeline').innerHTML = education
    .map(
      (ed) => `
      <article class="timeline-card">
        <div class="timeline-dot"></div>
        <span class="timeline-date">${escapeHtml(ed.period)}</span>
        <h4>${escapeHtml(ed.institution)}</h4>
        <p class="timeline-role">${escapeHtml(ed.title)}</p>
        ${ed.note ? `<p class="timeline-note">${escapeHtml(ed.note)}</p>` : ''}
      </article>
    `
    )
    .join('');

  document.getElementById('organizationTimeline').innerHTML = organizations
    .map(
      (org) => `
      <article class="timeline-card">
        <div class="timeline-dot"></div>
        <span class="timeline-date">${escapeHtml(org.period)}</span>
        <h4>${escapeHtml(org.name)}</h4>
        <p class="timeline-role">${escapeHtml(org.role)}</p>
        ${org.note ? `<p class="timeline-note">${escapeHtml(org.note)}</p>` : ''}
      </article>
    `
    )
    .join('');
}

function renderContacts() {
  const cards = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
    },
    {
      label: 'WhatsApp / Telepon',
      value: profile.phone,
      href: `https://wa.me/${profile.whatsapp}`,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: profile.linkedinLabel,
      href: profile.linkedin,
      external: true,
    },
  ];

  if (profile.github) {
    cards.push({
      label: 'GitHub',
      value: profile.githubLabel || profile.github,
      href: profile.github,
      external: true,
    });
  }

  document.getElementById('contactCards').innerHTML = cards
    .map(
      (c) => `
      <a href="${escapeHtml(c.href)}" ${c.external ? 'target="_blank" rel="noopener"' : ''} class="contact-card">
        <span class="contact-label">${escapeHtml(c.label)}</span>
        <strong>${escapeHtml(c.value)}</strong>
      </a>
    `
    )
    .join('');
}

function openDetailModal(projectId, photoIndex = 0) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  state.activeProjectId = projectId;
  state.lightboxIndex = photoIndex;

  document.getElementById('detailCategory').textContent = project.category;
  document.getElementById('detailModalTitle').textContent = project.title;
  document.getElementById('detailMeta').textContent = `${project.role || ''} • ${project.period || ''}`;
  document.getElementById('detailSummary').textContent = project.summary || '';

  const highlights = project.highlights || [];
  document.getElementById('detailHighlightsWrap').classList.toggle('hidden', highlights.length === 0);
  document.getElementById('detailHighlights').innerHTML = highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
  document.getElementById('detailTags').innerHTML = (project.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');

  const links = [];
  if (project.githubUrl) {
    links.push(`<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${GITHUB_ICON}<span>Lihat di GitHub</span></a>`);
  } else {
    links.push(`<span class="detail-github-hint">${GITHUB_ICON}<span>Link GitHub belum diisi — isi <code>githubUrl</code> di <code>data.js</code></span></span>`);
  }
  if (project.demoUrl) {
    links.push(`<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Lihat Live Demo</a>`);
  }
  document.getElementById('detailLinks').innerHTML = links.join('');

  renderLightbox(project);
  document.getElementById('detailModal').classList.remove('hidden');
}

function renderLightbox(project) {
  const photos = project.photos || [];
  const mainImg = document.getElementById('lightboxMainImg');
  const emptyBox = document.getElementById('lightboxEmpty');
  const prevBtn = document.getElementById('lightboxPrevBtn');
  const nextBtn = document.getElementById('lightboxNextBtn');
  const captionBox = document.getElementById('lightboxCaption');
  const thumbsBox = document.getElementById('lightboxThumbs');

  if (photos.length === 0) {
    mainImg.classList.add('hidden');
    emptyBox.classList.remove('hidden');
    document.getElementById('lightboxEmptyCategory').textContent = project.category;
    document.getElementById('lightboxEmptyTitle').textContent = project.title;
    prevBtn.classList.add('hidden');
    nextBtn.classList.add('hidden');
    captionBox.classList.add('hidden');
    thumbsBox.innerHTML = '';
    return;
  }

  if (state.lightboxIndex >= photos.length) state.lightboxIndex = 0;
  if (state.lightboxIndex < 0) state.lightboxIndex = photos.length - 1;

  const current = photos[state.lightboxIndex];
  emptyBox.classList.add('hidden');
  mainImg.src = current.src;
  mainImg.classList.remove('hidden');

  const multi = photos.length > 1;
  prevBtn.classList.toggle('hidden', !multi);
  nextBtn.classList.toggle('hidden', !multi);

  if (current.caption) {
    captionBox.textContent = current.caption;
    captionBox.classList.remove('hidden');
  } else {
    captionBox.classList.add('hidden');
  }

  thumbsBox.innerHTML = photos
    .map(
      (ph, idx) => `
      <button type="button" class="lightbox-thumb ${idx === state.lightboxIndex ? 'active' : ''}" data-thumb-index="${idx}">
        <img src="${escapeHtml(ph.src)}" alt="Thumbnail ${idx + 1}" />
      </button>
    `
    )
    .join('');
}

function closeDetailModal() {
  document.getElementById('detailModal').classList.add('hidden');
  state.activeProjectId = null;
}

function initTheme() {
  const saved = localStorage.getItem('fabio_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('fabio_theme', next);
  });
}

function bindEvents() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') navLinks.classList.remove('open');
  });

  document.getElementById('categoryFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    document.querySelectorAll('.filter-pill').forEach((el) => el.classList.remove('active'));
    btn.classList.add('active');
    state.activeCategory = btn.dataset.category;
    renderProjects();
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-detail]');
    if (!trigger) return;
    const id = trigger.dataset.openDetail;
    const photoIdx = Number(trigger.dataset.photoIndex || 0);
    openDetailModal(id, photoIdx);
  });

  const modal = document.getElementById('detailModal');
  document.getElementById('closeDetailModalBtn').addEventListener('click', closeDetailModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeDetailModal();
  });

  document.getElementById('lightboxPrevBtn').addEventListener('click', () => {
    const p = projects.find((item) => item.id === state.activeProjectId);
    if (!p) return;
    state.lightboxIndex -= 1;
    renderLightbox(p);
  });

  document.getElementById('lightboxNextBtn').addEventListener('click', () => {
    const p = projects.find((item) => item.id === state.activeProjectId);
    if (!p) return;
    state.lightboxIndex += 1;
    renderLightbox(p);
  });

  document.getElementById('lightboxThumbs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-thumb-index]');
    if (!btn) return;
    const p = projects.find((item) => item.id === state.activeProjectId);
    if (!p) return;
    state.lightboxIndex = Number(btn.dataset.thumbIndex);
    renderLightbox(p);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeDetailModal();
    }
    if (!modal.classList.contains('hidden')) {
      const p = projects.find((item) => item.id === state.activeProjectId);
      if (p && (p.photos || []).length > 1) {
        if (e.key === 'ArrowLeft') {
          state.lightboxIndex -= 1;
          renderLightbox(p);
        } else if (e.key === 'ArrowRight') {
          state.lightboxIndex += 1;
          renderLightbox(p);
        }
      }
    }
  });
}

initTheme();
renderProfile();
renderSkills();
renderProjects();
renderGallery();
renderBackground();
renderContacts();
bindEvents();
