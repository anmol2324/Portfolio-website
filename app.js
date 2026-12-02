// Shared Portfolio Application Module

export const PROJECTS = [
  {
    id: '1',
    title: 'Synthetix AI',
    category: 'ai',
    categoryLabel: 'AI / ML',
    featured: true,
    tags: ['AI/ML', 'Python', 'Next.js'],
    metric: '~140ms inference · 98.4% valid SVG output',
    desc: 'Deep learning platform translating natural language prompts into clean, editable vector illustrations and UI templates in real time.',
    challenge: 'Raw token generation often produces malformed SVG paths or broken viewBoxes when streamed to a browser.',
    solution: 'Built a constrained grammar decoder in Python paired with an incremental Next.js streaming canvas and AST validator.',
    github: 'https://github.com/anmol2324',
    svg: `<svg class="project-svg" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="#090E1A"/>
      <rect x="70" y="54" width="660" height="342" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="2"/>
      <rect x="70" y="54" width="660" height="44" rx="16" fill="#131D33"/>
      <circle cx="102" cy="76" r="5" fill="#EF4444"/><circle cx="122" cy="76" r="5" fill="#F59E0B"/><circle cx="142" cy="76" r="5" fill="#10B981"/>
      <rect x="180" y="66" width="260" height="20" rx="6" fill="#1E293B"/>
      <rect x="104" y="128" width="240" height="232" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <rect x="124" y="150" width="140" height="12" rx="4" fill="#8B5CF6" opacity="0.85"/>
      <rect x="124" y="176" width="196" height="10" rx="4" fill="#334155"/>
      <rect x="124" y="198" width="174" height="10" rx="4" fill="#334155"/>
      <rect x="124" y="232" width="196" height="48" rx="8" fill="#131C31" stroke="#8B5CF6" stroke-opacity="0.4"/>
      <rect x="138" y="250" width="110" height="10" rx="4" fill="#22D3EE" opacity="0.8"/>
      <rect x="124" y="302" width="96" height="32" rx="8" fill="url(#s1)"/>
      <rect x="372" y="128" width="324" height="232" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <circle cx="534" cy="244" r="76" stroke="url(#s1)" stroke-width="2.5" stroke-dasharray="8 6"/>
      <circle cx="534" cy="244" r="42" fill="#8B5CF6" fill-opacity="0.14" stroke="#22D3EE" stroke-width="2"/>
      <path d="M482 244H586M534 192V296" stroke="#22D3EE" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <circle cx="534" cy="244" r="8" fill="#22D3EE"/>
      <defs><linearGradient id="s1" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse"><stop stop-color="#8B5CF6"/><stop offset="1" stop-color="#22D3EE"/></linearGradient></defs>
    </svg>`
  },
  {
    id: '2',
    title: 'Aether DB',
    category: 'dev',
    categoryLabel: 'Full Stack',
    featured: true,
    tags: ['Node.js', 'GraphQL', 'WebSockets'],
    metric: '< 0.8ms p99 reads · ACID transactions',
    desc: 'Distributed schema-less memory database featuring sub-millisecond read latency, write-ahead persistence, and reactive GraphQL streams.',
    challenge: 'Maintaining strict transaction isolation across concurrent WebSocket clients without blocking the Node.js event loop.',
    solution: 'Implemented optimistic concurrency control with snapshot isolation and batched binary WAL flushes.',
    github: 'https://github.com/anmol2324',
    svg: `<svg class="project-svg" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="#090E1A"/>
      <rect x="70" y="54" width="660" height="342" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="2"/>
      <rect x="104" y="92" width="180" height="266" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <circle cx="194" cy="154" r="24" fill="#8B5CF6" fill-opacity="0.18" stroke="#8B5CF6" stroke-width="2"/>
      <circle cx="152" cy="244" r="20" fill="#22D3EE" fill-opacity="0.18" stroke="#22D3EE" stroke-width="2"/>
      <circle cx="236" cy="244" r="20" fill="#10B981" fill-opacity="0.18" stroke="#10B981" stroke-width="2"/>
      <path d="M180 174L160 226M208 174L228 226M172 244H216" stroke="#475569" stroke-width="2"/>
      <rect x="128" y="302" width="132" height="30" rx="6" fill="#10B981" fill-opacity="0.12" stroke="#10B981" stroke-opacity="0.4"/>
      <rect x="308" y="92" width="388" height="124" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <path d="M332 184L388 158L444 170L500 132L556 146L612 118L668 126" stroke="#22D3EE" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="308" y="234" width="388" height="124" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <rect x="334" y="262" width="210" height="10" rx="4" fill="#C4B5FD"/>
      <rect x="334" y="286" width="290" height="10" rx="4" fill="#334155"/>
      <rect x="334" y="310" width="250" height="10" rx="4" fill="#334155"/>
    </svg>`
  },
  {
    id: '3',
    title: 'Nova Design System',
    category: 'design',
    categoryLabel: 'UI/UX Design',
    featured: false,
    tags: ['Design System', 'Figma', 'Tailwind'],
    metric: '48 accessible components · WCAG 2.1 AA',
    desc: 'Token-driven atomic component library engineered for high-contrast dark & light interfaces with zero runtime style overhead.',
    challenge: 'Keeping design tokens synchronized across Figma variables and multi-framework frontend packages.',
    solution: 'Automated a W3C design-token build pipeline compiling Figma JSON exports into typed CSS variables and Tailwind presets.',
    github: 'https://github.com/anmol2324',
    svg: `<svg class="project-svg" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="#090E1A"/>
      <rect x="88" y="64" width="624" height="322" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="2"/>
      <rect x="124" y="102" width="120" height="72" rx="10" fill="#8B5CF6"/>
      <rect x="260" y="102" width="120" height="72" rx="10" fill="#22D3EE"/>
      <rect x="396" y="102" width="120" height="72" rx="10" fill="#10B981"/>
      <rect x="532" y="102" width="144" height="72" rx="10" fill="#1E293B" stroke="#334155"/>
      <rect x="124" y="198" width="266" height="148" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <rect x="148" y="224" width="150" height="14" rx="4" fill="#F8FAFC"/>
      <rect x="148" y="252" width="210" height="10" rx="4" fill="#475569"/>
      <rect x="148" y="286" width="108" height="34" rx="8" fill="#8B5CF6"/>
      <rect x="268" y="286" width="96" height="34" rx="8" fill="#1E293B" stroke="#334155"/>
      <rect x="414" y="198" width="262" height="148" rx="12" fill="#0B1120" stroke="#1E293B"/>
      <rect x="440" y="226" width="210" height="22" rx="6" fill="#131C31" stroke="#22D3EE" stroke-opacity="0.5"/>
      <rect x="440" y="264" width="210" height="22" rx="6" fill="#131C31" stroke="#334155"/>
      <rect x="440" y="302" width="120" height="20" rx="6" fill="#22D3EE" fill-opacity="0.2"/>
    </svg>`
  },
  {
    id: '4',
    title: 'Cognitive Vision',
    category: 'ai',
    categoryLabel: 'AI / ML',
    featured: false,
    tags: ['PyTorch', 'Computer Vision', 'C++'],
    metric: '62 FPS on edge CPU · INT8 quantized',
    desc: 'Real-time spatial object detection and segmentation engine powered by custom lightweight CNN kernels running on embedded CPUs.',
    challenge: 'Running multi-class segmentation models at >60 FPS without dedicated GPU hardware.',
    solution: 'Pruned depthwise-separable blocks and exported an INT8 quantized ONNX graph executed via C++ SIMD threads.',
    github: 'https://github.com/anmol2324',
    svg: `<svg class="project-svg" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="#090E1A"/>
      <rect x="88" y="64" width="624" height="322" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="2"/>
      <rect x="130" y="106" width="260" height="238" rx="10" fill="#0B1120" stroke="#22D3EE" stroke-dasharray="8 5" stroke-width="2"/>
      <circle cx="260" cy="225" r="56" stroke="#22D3EE" stroke-width="2" opacity="0.6"/>
      <path d="M130 132V106H156M364 106H390V132M130 318V344H156M364 344H390V318" stroke="#22D3EE" stroke-width="3"/>
      <rect x="424" y="106" width="246" height="110" rx="10" fill="#0B1120" stroke="#1E293B"/>
      <circle cx="547" cy="161" r="34" stroke="#8B5CF6" stroke-width="3"/>
      <circle cx="547" cy="161" r="14" fill="#F43F5E" opacity="0.8"/>
      <rect x="424" y="234" width="246" height="110" rx="10" fill="#0B1120" stroke="#1E293B"/>
      <rect x="448" y="260" width="160" height="10" rx="4" fill="#10B981"/>
      <rect x="448" y="284" width="196" height="10" rx="4" fill="#334155"/>
      <rect x="448" y="308" width="130" height="10" rx="4" fill="#8B5CF6"/>
    </svg>`
  },
  {
    id: '5',
    title: 'Vortex Web Server',
    category: 'dev',
    categoryLabel: 'Full Stack',
    featured: false,
    tags: ['Go', 'Docker', 'Systems'],
    metric: '120k req/s · 14MB scratch container',
    desc: 'Zero-dependency HTTP/2 reverse proxy and static edge server written in Go with zero-downtime reloads and automatic TLS.',
    challenge: 'Avoiding dropped in-flight connections during live upstream routing table updates.',
    solution: 'Designed an atomic RCU route-table swap paired with graceful socket draining and Prometheus metrics.',
    github: 'https://github.com/anmol2324',
    svg: `<svg class="project-svg" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="#090E1A"/>
      <rect x="88" y="64" width="624" height="322" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="2"/>
      <rect x="128" y="176" width="124" height="98" rx="10" fill="#0B1120" stroke="#8B5CF6" stroke-width="2"/>
      <rect x="338" y="114" width="144" height="78" rx="10" fill="#0B1120" stroke="#22D3EE" stroke-width="2"/>
      <rect x="338" y="258" width="144" height="78" rx="10" fill="#0B1120" stroke="#10B981" stroke-width="2"/>
      <rect x="556" y="176" width="116" height="98" rx="10" fill="#0B1120" stroke="#334155" stroke-width="2"/>
      <path d="M252 214L338 154M252 236L338 296M482 154L556 214M482 296L556 236" stroke="#64748B" stroke-width="2.5" stroke-dasharray="5 4"/>
      <circle cx="190" cy="225" r="14" fill="#8B5CF6"/>
      <circle cx="410" cy="153" r="10" fill="#22D3EE"/>
      <circle cx="410" cy="297" r="10" fill="#10B981"/>
    </svg>`
  },
  {
    id: '6',
    title: 'Zenith Editor',
    category: 'design',
    categoryLabel: 'UI/UX Design',
    featured: false,
    tags: ['React', 'HTML5 Canvas', 'CRDT'],
    metric: '60 FPS canvas layers · Local-first sync',
    desc: 'Browser-based collaborative markdown and diagramming studio combining live AST preview with hardware-accelerated Canvas overlays.',
    challenge: 'Synchronizing smooth freehand vector strokes with structured markdown blocks without input lag.',
    solution: 'Decoupled the 60Hz Canvas render loop from React state using offscreen layers and CRDT delta logs.',
    github: 'https://github.com/anmol2324',
    svg: `<svg class="project-svg" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="#090E1A"/>
      <rect x="88" y="64" width="624" height="322" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="2"/>
      <rect x="116" y="96" width="270" height="258" rx="10" fill="#0B1120" stroke="#1E293B"/>
      <rect x="140" y="126" width="130" height="12" rx="4" fill="#8B5CF6"/>
      <rect x="140" y="156" width="210" height="9" rx="4" fill="#334155"/>
      <rect x="140" y="178" width="190" height="9" rx="4" fill="#334155"/>
      <rect x="140" y="214" width="210" height="70" rx="8" fill="#131C31"/>
      <rect x="414" y="96" width="270" height="258" rx="10" fill="#0B1120" stroke="#1E293B"/>
      <rect x="448" y="138" width="90" height="60" rx="8" fill="#8B5CF6" fill-opacity="0.2" stroke="#8B5CF6" stroke-width="2"/>
      <rect x="562" y="228" width="90" height="60" rx="8" fill="#22D3EE" fill-opacity="0.2" stroke="#22D3EE" stroke-width="2"/>
      <path d="M538 168C570 168 544 258 562 258" stroke="#22D3EE" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  }
];

const STORAGE_KEY = 'savedProjects';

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

export function toggleSaveProject(id) {
  const ids = getSavedIds();
  const project = PROJECTS.find(p => p.id === id);
  const exists = ids.includes(id);
  const next = exists ? ids.filter(item => item !== id) : [...ids, id];
  saveProjectObjects(next);

  document.querySelectorAll(`[data-save-btn="${id}"]`).forEach(btn => {
    btn.classList.toggle('saved', !exists);
    btn.setAttribute('aria-pressed', String(!exists));
  });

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
            Case Study
          </button>
          <a href="${project.github}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
            GitHub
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
            <button type="button" class="project-link" data-open-modal="${project.id}">
              Architecture
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <a href="${project.github}" target="_blank" rel="noopener" class="project-link">
              Code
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
            <h4>Engineering Challenge</h4>
            <p id="modalChallenge"></p>
          </div>
          <div class="modal-highlight-box">
            <h4>Architecture & Outcome</h4>
            <p id="modalSolution"></p>
          </div>
        </div>
        <div class="modal-actions">
          <div class="project-metric-pill" id="modalMetric" style="margin-bottom: 0;"></div>
          <div style="display: flex; gap: 0.75rem; align-items: center;">
            <a href="#" target="_blank" rel="noopener" class="btn btn-primary btn-sm" id="modalGithub">View on GitHub</a>
            <button type="button" class="btn btn-secondary btn-sm" id="modalCloseBtn">Close</button>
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
  backdrop.querySelector('#modalGithub').href = project.github;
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
    const words = ['Full Stack Engineer', 'AI Systems Builder', 'UI/UX Architect', 'Problem Solver'];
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

  // Hero workbench tabs
  const tabs = document.querySelectorAll('[data-wb-tab]');
  const panes = document.querySelectorAll('[data-wb-pane]');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-wb-tab');
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      panes.forEach(p => p.classList.toggle('active', p.getAttribute('data-wb-pane') === target));
    });
  });

  // Featured grid on home
  const featuredGrid = document.getElementById('featuredGrid');
  if (featuredGrid) {
    const savedIds = getSavedIds();
    featuredGrid.innerHTML = PROJECTS.filter(p => p.featured).map(p => createProjectCardHTML(p, savedIds)).join('');
  }
}

function initProjectsPage() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const savedIds = getSavedIds();
  grid.innerHTML = PROJECTS.map(p => createProjectCardHTML(p, savedIds)).join('');

  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('projectSearch');
  const emptyFilter = document.getElementById('emptyFilterState');
  let activeFilter = 'all';
  let query = '';

  const applyFilters = () => {
    const cards = grid.querySelectorAll('[data-project-id]');
    let visibleCount = 0;
    cards.forEach(card => {
      const proj = PROJECTS.find(p => p.id === card.getAttribute('data-project-id'));
      const catMatch = activeFilter === 'all' || proj.category === activeFilter;
      const text = `${proj.title} ${proj.desc} ${proj.tags.join(' ')}`.toLowerCase();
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

function initContactPage() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('hello@anmol.dev');
        showToast('Copied hello@anmol.dev to clipboard');
      } catch {
        showToast('Email: hello@anmol.dev');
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
    const submitBtn = document.getElementById('formSubmitBtn');

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      statusSuccess.style.display = 'none';
      statusLoading.style.display = 'flex';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';

      setTimeout(() => {
        statusLoading.style.display = 'none';
        statusSuccess.style.display = 'flex';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        contactForm.reset();
        chips.forEach(c => c.classList.remove('active'));
        showToast('Message prepared! I will get back to you soon.');
      }, 900);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndNav();
  initScrollReveal();
  initHeroInteractions();
  initProjectsPage();
  initSavedPage();
  initResumePage();
  initContactPage();
  updateSavedBadges();

  // Global delegated handlers for Save buttons & Case Study modals
  document.addEventListener('click', e => {
    const saveBtn = e.target.closest('[data-save-btn]');
    if (saveBtn) {
      toggleSaveProject(saveBtn.getAttribute('data-save-btn'));
      return;
    }
    const modalBtn = e.target.closest('[data-open-modal]');
    if (modalBtn) {
      openProjectModal(modalBtn.getAttribute('data-open-modal'));
    }
  });
});
