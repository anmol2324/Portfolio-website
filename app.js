// Shared Portfolio Application Module

export const PROJECTS = [
  {
    id: '1',
    title: 'Gourmet Haven — Restaurant Website',
    category: 'dev',
    categoryLabel: 'Web App',
    featured: true,
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    metric: 'Live on Vercel · Virtual Queuing & AI Mood Pre-Ordering',
    desc: 'Fine dining restaurant web hub featuring virtual queuing, AI mood-based pre-ordering, interactive menu sections, and responsive dark-lounge styling.',
    challenge: 'Designing a cohesive dark fine-dining interface that combines interactive AI mood pre-ordering, virtual queue booking, and responsive menu browsing.',
    solution: 'Built with Next.js, TypeScript, JavaScript, and Tailwind CSS using modular UI components and deployed live on Vercel.',
    github: 'https://github.com/anmol2324/Restaurant-Website',
    demo: 'https://restaurant-website-yeah.vercel.app/',
    svg: `<svg class="project-svg" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="#090E1A"/>
      <rect x="70" y="54" width="660" height="342" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="2"/>
      <rect x="70" y="54" width="660" height="44" rx="16" fill="#131D33"/>
      <circle cx="102" cy="76" r="5" fill="#EF4444"/><circle cx="122" cy="76" r="5" fill="#F59E0B"/><circle cx="142" cy="76" r="5" fill="#10B981"/>
      <rect x="180" y="66" width="240" height="20" rx="6" fill="#1E293B"/>
      <rect x="104" y="124" width="356" height="236" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <rect x="128" y="148" width="160" height="14" rx="4" fill="#F59E0B" opacity="0.9"/>
      <rect x="128" y="176" width="280" height="10" rx="4" fill="#334155"/>
      <rect x="128" y="198" width="240" height="10" rx="4" fill="#334155"/>
      <rect x="128" y="232" width="142" height="58" rx="8" fill="#131C31" stroke="#F59E0B" stroke-opacity="0.45"/>
      <rect x="286" y="232" width="142" height="58" rx="8" fill="#131C31" stroke="#22D3EE" stroke-opacity="0.4"/>
      <rect x="128" y="308" width="124" height="32" rx="8" fill="url(#r1)"/>
      <rect x="484" y="124" width="212" height="236" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <circle cx="590" cy="176" r="24" fill="#8B5CF6" fill-opacity="0.2" stroke="#8B5CF6" stroke-width="2"/>
      <rect x="510" y="220" width="160" height="34" rx="8" fill="#131C31" stroke="#8B5CF6" stroke-opacity="0.4"/>
      <rect x="510" y="268" width="160" height="34" rx="8" fill="#131C31" stroke="#22D3EE" stroke-opacity="0.4"/>
      <rect x="510" y="316" width="104" height="24" rx="6" fill="#10B981" fill-opacity="0.2"/>
      <defs><linearGradient id="r1" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse"><stop stop-color="#F59E0B"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs>
    </svg>`
  },
  {
    id: '2',
    title: 'Developer Portfolio Website',
    category: 'design',
    categoryLabel: 'HTML / CSS / JS',
    featured: true,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vite'],
    metric: 'Live on Vercel · Multi-Page Build & Bookmarks',
    desc: 'Personal multi-page portfolio featuring responsive Bento layouts, category filtering, case study modals, and localStorage project bookmarking.',
    challenge: 'Ensuring all sub-pages bundle cleanly on Vercel while keeping projects readable in raw HTML without waiting for JavaScript.',
    solution: 'Configured Vite multi-page Rollup entry points, authored semantic HTML cards enhanced progressively by modular JS, and built print-ready resume styles.',
    github: 'https://github.com/anmol2324/Portfolio-website',
    demo: 'https://portfolio-website-ten-lake-27.vercel.app',
    svg: `<svg class="project-svg" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="#090E1A"/>
      <rect x="88" y="64" width="624" height="322" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="2"/>
      <rect x="118" y="96" width="564" height="36" rx="8" fill="#131D33"/>
      <rect x="136" y="108" width="76" height="12" rx="4" fill="#8B5CF6"/>
      <rect x="468" y="108" width="44" height="10" rx="4" fill="#334155"/>
      <rect x="524" y="108" width="44" height="10" rx="4" fill="#334155"/>
      <rect x="580" y="108" width="44" height="10" rx="4" fill="#334155"/>
      <rect x="118" y="154" width="320" height="198" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <rect x="142" y="182" width="190" height="18" rx="4" fill="#F8FAFC"/>
      <rect x="142" y="214" width="250" height="10" rx="4" fill="#475569"/>
      <rect x="142" y="236" width="220" height="10" rx="4" fill="#475569"/>
      <rect x="142" y="274" width="112" height="34" rx="8" fill="#8B5CF6"/>
      <rect x="268" y="274" width="102" height="34" rx="8" fill="#1E293B" stroke="#334155"/>
      <rect x="458" y="154" width="224" height="198" rx="12" fill="#0B1120" stroke="#8B5CF6" stroke-opacity="0.4"/>
      <rect x="484" y="182" width="52" height="52" rx="12" fill="#8B5CF6" fill-opacity="0.2" stroke="#22D3EE" stroke-width="2"/>
      <rect x="550" y="190" width="104" height="12" rx="4" fill="#F8FAFC"/>
      <rect x="550" y="212" width="84" height="9" rx="4" fill="#22D3EE"/>
      <rect x="484" y="258" width="80" height="26" rx="6" fill="#131C31"/>
      <rect x="574" y="258" width="80" height="26" rx="6" fill="#131C31"/>
      <rect x="484" y="298" width="170" height="26" rx="6" fill="#131C31"/>
    </svg>`
  }
];

const STORAGE_KEY = 'savedProjects';
const PUBLIC_EMAIL = 'anmolkapil438@gmail.com';

export function getSavedIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return raw.map(item => (typeof item === 'string' ? item : item.id));
  } catch {
    return [];
  }
}

function saveProjectObjects(ids) {
  const uniqueIds = [...new Set(ids)];
  const records = uniqueIds
    .map(id => PROJECTS.find(p => p.id === id))
    .filter(Boolean)
    .map(p => ({ id: p.id, title: p.title, tags: p.tags.join(', '), desc: p.desc }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-dot"></span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.2s ease';
    setTimeout(() => toast.remove(), 220);
  }, 2400);
}

export function updateSavedBadges() {
  const count = getSavedIds().length;
  document.querySelectorAll('[data-saved-count]').forEach(el => {
    el.textContent = count;
    el.classList.toggle('visible', count > 0);
  });
}

function syncSaveButtonStates() {
  const savedIds = getSavedIds();
  document.querySelectorAll('[data-save-btn]').forEach(btn => {
    const id = btn.getAttribute('data-save-btn');
    const isSaved = savedIds.includes(id);
    btn.classList.toggle('saved', isSaved);
    btn.setAttribute('aria-pressed', String(isSaved));
  });
}

export function toggleSaveProject(id) {
  const ids = getSavedIds();
  const project = PROJECTS.find(p => p.id === id);
  const exists = ids.includes(id);
  const next = exists ? ids.filter(item => item !== id) : [...ids, id];
  saveProjectObjects(next);

  syncSaveButtonStates();
  updateSavedBadges();
  if (project) {
    showToast(exists ? `Removed "${project.title}" from Saved` : `Saved "${project.title}" to bookmarks`);
  }
  return !exists;
}

export function createProjectCardHTML(project, savedIds) {
  const isSaved = savedIds.includes(project.id);
  const tagsMarkup = project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('');
  return `
    <article class="glass-panel project-card reveal is-visible" data-category="${project.category}" data-project-id="${project.id}">
      <div class="project-img">
        ${project.svg}
        <div class="project-overlay">
          <button type="button" class="btn btn-primary btn-sm" data-open-modal="${project.id}">
            Details
          </button>
          <a href="${project.demo}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
            Live Site
          </a>
        </div>
      </div>
      <div class="project-body">
        <div class="project-tags">${tagsMarkup}</div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.desc}</p>
        <div class="project-metric-pill">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          ${project.metric}
        </div>
        <div class="project-footer">
          <div class="project-actions">
            <a href="${project.demo}" target="_blank" rel="noopener" class="project-link">
              Live Demo
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
            <a href="${project.github}" target="_blank" rel="noopener" class="project-link">
              GitHub
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
          <button type="button" class="btn-save ${isSaved ? 'saved' : ''}" data-save-btn="${project.id}" aria-label="Save ${project.title}" aria-pressed="${isSaved}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function ensureModal() {
  let backdrop = document.getElementById('projectModal');
  if (backdrop) return backdrop;

  backdrop = document.createElement('div');
  backdrop.id = 'projectModal';
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.innerHTML = `
    <div class="modal-dialog">
      <div class="modal-visual" id="modalVisual"></div>
      <div class="modal-content">
        <div class="project-tags" id="modalTags"></div>
        <h2 class="modal-title" id="modalTitle"></h2>
        <p class="modal-summary" id="modalSummary"></p>
        <div class="modal-highlights">
          <div class="modal-highlight-box">
            <h4>Goal &amp; Scope</h4>
            <p id="modalChallenge"></p>
          </div>
          <div class="modal-highlight-box">
            <h4>Implementation</h4>
            <p id="modalSolution"></p>
          </div>
        </div>
        <div class="modal-actions">
          <div class="project-metric-pill" id="modalMetric" style="margin-bottom: 0;"></div>
          <div style="display: flex; gap: 0.65rem; align-items: center; flex-wrap: wrap;">
            <a href="#" target="_blank" rel="noopener" class="btn btn-primary btn-sm" id="modalDemo">Live Demo</a>
            <a href="#" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" id="modalGithub">GitHub</a>
            <button type="button" class="btn btn-ghost btn-sm" id="modalCloseBtn">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const close = () => backdrop.classList.remove('open');
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) close();
  });
  backdrop.querySelector('#modalCloseBtn').addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  return backdrop;
}

export function openProjectModal(id) {
  const project = PROJECTS.find(p => p.id === id);
  if (!project) return;
  const backdrop = ensureModal();
  backdrop.querySelector('#modalVisual').innerHTML = `
    ${project.svg}
    <button type="button" class="modal-close" aria-label="Close modal">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  `;
  backdrop.querySelector('.modal-close').addEventListener('click', () => backdrop.classList.remove('open'));
  backdrop.querySelector('#modalTags').innerHTML = project.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
  backdrop.querySelector('#modalTitle').textContent = project.title;
  backdrop.querySelector('#modalSummary').textContent = project.desc;
  backdrop.querySelector('#modalChallenge').textContent = project.challenge;
  backdrop.querySelector('#modalSolution').textContent = project.solution;
  backdrop.querySelector('#modalMetric').textContent = project.metric;
  backdrop.querySelector('#modalDemo').href = project.demo;
  backdrop.querySelector('#modalGithub').href = project.github;
  backdrop.classList.add('open');
}

function ensureCertificateLightbox() {
  let backdrop = document.getElementById('certificateLightbox');
  if (backdrop) return backdrop;

  backdrop = document.createElement('div');
  backdrop.id = 'certificateLightbox';
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Pinnacle Labs Certificate of Internship');
  backdrop.innerHTML = `
    <div class="cert-lightbox-dialog">
      <div class="cert-lightbox-header">
        <div class="cert-lightbox-title-wrap">
          <h3 style="font-size: 1.08rem;">Pinnacle Labs — Certificate of Internship</h3>
          <span class="project-metric-pill" style="margin-bottom: 0;">ID: PL/2026/MAYP7/172</span>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="certLightboxClose" aria-label="Close certificate lightbox">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="cert-lightbox-frame">
        <iframe src="/Pinnacle_Labs_Certificate.pdf#toolbar=0&navpanes=0&view=FitH" title="Pinnacle Labs Certificate of Internship"></iframe>
      </div>
      <div class="cert-lightbox-footer">
        <span style="font-size: 0.84rem; color: var(--text-secondary);">
          Web Development Virtual Internship · May 11 – June 10, 2026 · Issued June 17, 2026
        </span>
        <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
          <a href="/Pinnacle_Labs_Certificate.pdf" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Open PDF</a>
          <a href="/Pinnacle_Labs_Certificate.pdf" download="Pinnacle_Labs_Certificate.pdf" class="btn btn-secondary btn-sm">Download</a>
          <a href="https://pinnaclelabs.tech/verify" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Verify Online</a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const close = () => backdrop.classList.remove('open');
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) close();
  });
  backdrop.querySelector('#certLightboxClose').addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  return backdrop;
}

export function openCertificateLightbox() {
  const backdrop = ensureCertificateLightbox();
  backdrop.classList.add('open');
}

function initHeaderAndNav() {
  const header = document.getElementById('mainHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    let backdrop = document.getElementById('navBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'navBackdrop';
      backdrop.className = 'nav-backdrop';
      document.body.appendChild(backdrop);
    }
    const setOpen = open => {
      navMenu.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuToggle.addEventListener('click', () => setOpen(!navMenu.classList.contains('open')));
    backdrop.addEventListener('click', () => setOpen(false));
    navMenu.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') setOpen(false);
    });
  }
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

function initHeroInteractions() {
  const typingSpan = document.getElementById('typingText');
  if (typingSpan) {
    const words = [
      'B.Tech CSE Student',
      'Aspiring Full-Stack Developer',
      'Aspiring AI Engineer',
      'Web Developer'
    ];
    let wordIndex = 0;
    let charIndex = words[0].length;
    let isDeleting = true;

    const tick = () => {
      const current = words[wordIndex];
      charIndex += isDeleting ? -1 : 1;
      typingSpan.textContent = current.substring(0, charIndex);

      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        setTimeout(tick, 1800);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 320);
      } else {
        setTimeout(tick, isDeleting ? 42 : 78);
      }
    };
    setTimeout(tick, 1600);
  }

  const tabs = document.querySelectorAll('[data-wb-tab]');
  const panes = document.querySelectorAll('[data-wb-pane]');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-wb-tab');
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      panes.forEach(p => p.classList.toggle('active', p.getAttribute('data-wb-pane') === target));
    });
  });
}

function initProjectsPage() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('projectSearch');
  const emptyFilter = document.getElementById('emptyFilterState');
  let activeFilter = 'all';
  let query = '';

  const applyFilters = () => {
    const cards = grid.querySelectorAll('[data-project-id]');
    let visibleCount = 0;
    cards.forEach(card => {
      const id = card.getAttribute('data-project-id');
      const category = card.getAttribute('data-category');
      const proj = PROJECTS.find(p => p.id === id);
      const catMatch = activeFilter === 'all' || category === activeFilter;
      const text = proj
        ? `${proj.title} ${proj.desc} ${proj.tags.join(' ')}`.toLowerCase()
        : card.textContent.toLowerCase();
      const searchMatch = !query || text.includes(query);
      const show = catMatch && searchMatch;
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCount++;
    });
    if (emptyFilter) emptyFilter.style.display = visibleCount === 0 ? 'block' : 'none';
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      query = e.target.value.trim().toLowerCase();
      applyFilters();
    });
  }
}

function initSavedPage() {
  const savedGrid = document.getElementById('savedGrid');
  if (!savedGrid) return;

  const emptyState = document.getElementById('emptyState');
  const countPill = document.getElementById('savedCountPill');
  const clearBtn = document.getElementById('clearSavedBtn');

  const render = () => {
    const savedIds = getSavedIds();
    const items = PROJECTS.filter(p => savedIds.includes(p.id));
    if (countPill) countPill.textContent = `${items.length} ${items.length === 1 ? 'project' : 'projects'} saved`;
    if (clearBtn) clearBtn.style.display = items.length ? 'inline-flex' : 'none';

    if (items.length === 0) {
      emptyState.style.display = 'block';
      savedGrid.style.display = 'none';
      savedGrid.innerHTML = '';
    } else {
      emptyState.style.display = 'none';
      savedGrid.style.display = 'grid';
      savedGrid.innerHTML = items.map(p => createProjectCardHTML(p, savedIds)).join('');
    }
  };

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      updateSavedBadges();
      render();
      showToast('Cleared all saved projects');
    });
  }

  savedGrid.addEventListener('click', e => {
    const saveBtn = e.target.closest('[data-save-btn]');
    if (saveBtn) {
      setTimeout(render, 0);
    }
  });

  render();
}

function initResumePage() {
  const fills = document.querySelectorAll('.skill-bar-fill');
  if (!fills.length) return;
  setTimeout(() => {
    fills.forEach(fill => {
      fill.style.width = `${fill.getAttribute('data-percent')}%`;
    });
  }, 200);
}

function initThemeToggle() {
  const THEME_KEY = 'portfolioTheme';
  const root = document.documentElement;
  const saved = localStorage.getItem(THEME_KEY);
  const initial = saved === 'light' || saved === 'dark' ? saved : 'dark';
  root.setAttribute('data-theme', initial);

  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    showToast(`Switched to ${next === 'light' ? 'Light' : 'Dark'} mode`);
  });
}

function initContactPage() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PUBLIC_EMAIL);
        showToast(`Copied ${PUBLIC_EMAIL} to clipboard`);
      } catch {
        showToast(`Email: ${PUBLIC_EMAIL}`);
      }
    });
  }

  const chips = document.querySelectorAll('.inquiry-chip');
  const subjectInput = document.getElementById('formSubject');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      if (subjectInput && !subjectInput.value.trim()) {
        subjectInput.value = `${chip.textContent.trim()} Inquiry`;
      }
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const statusLoading = document.getElementById('formStatusLoading');
    const statusSuccess = document.getElementById('formStatusSuccess');
    const statusError = document.getElementById('formStatusError');
    const successText = document.getElementById('formSuccessText');
    const errorText = document.getElementById('formErrorText');
    const submitBtn = document.getElementById('formSubmitBtn');

    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const name = document.getElementById('formName')?.value.trim() || '';
      const email = document.getElementById('formEmail')?.value.trim() || '';
      const subject = document.getElementById('formSubject')?.value.trim() || 'Portfolio Inquiry';
      const message = document.getElementById('formMessage')?.value.trim() || '';

      statusSuccess.style.display = 'none';
      if (statusError) statusError.style.display = 'none';
      statusLoading.style.display = 'flex';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        const data = await response.json().catch(() => ({}));

        if (!response.ok || !data.ok) {
          throw new Error(data.error || 'Failed to send message.');
        }

        statusLoading.style.display = 'none';
        if (successText) {
          const storeLabel = Array.isArray(data.storedIn) ? data.storedIn.join(', ') : 'server';
          successText.textContent = `Message saved (${storeLabel} · ref ${data.id.slice(0, 8)}). Thank you for reaching out!`;
        }
        statusSuccess.style.display = 'flex';
        contactForm.reset();
        chips.forEach(c => c.classList.remove('active'));
        showToast('Message sent successfully');
      } catch (err) {
        statusLoading.style.display = 'none';
        if (errorText) {
          errorText.textContent = `${err.message} You can also email ${PUBLIC_EMAIL} directly.`;
        }
        if (statusError) statusError.style.display = 'flex';
        showToast('Unable to reach backend — check details or email directly');
      } finally {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initHeaderAndNav();
  initScrollReveal();
  initHeroInteractions();
  initProjectsPage();
  initSavedPage();
  initResumePage();
  initContactPage();
  syncSaveButtonStates();
  updateSavedBadges();

  document.addEventListener('click', e => {
    const saveBtn = e.target.closest('[data-save-btn]');
    if (saveBtn) {
      toggleSaveProject(saveBtn.getAttribute('data-save-btn'));
      return;
    }
    const certBtn = e.target.closest('[data-open-cert]');
    if (certBtn) {
      openCertificateLightbox();
      return;
    }
    const modalBtn = e.target.closest('[data-open-modal]');
    if (modalBtn) {
      openProjectModal(modalBtn.getAttribute('data-open-modal'));
    }
  });
});
