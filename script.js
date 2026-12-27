// ===== SAYFA HARİTASI TANIMI =====
// Her sayfanın komşuları: yön + hedef + kısa açıklama
const mapData = {
  'home': {
    dirs: {
      'right': { target: 'about',    ico: '👤', lbl: 'Hakkımda', tip: 'Ben kimim, neler yapıyorum' }
    }
  },
  'about': {
    dirs: {
      'left':  { target: 'home',     ico: '🏠', lbl: 'Ana Sayfa', tip: 'Giriş sayfasına dön' },
      'right': { target: 'projects', ico: '🚀', lbl: 'Projeler',  tip: 'Geliştirdiğim çalışmalar' }
    }
  },
  'projects': {
    dirs: {
      'left':  { target: 'about', ico: '👤', lbl: 'Hakkımda', tip: 'Ben kimim, neler yapıyorum' },
      'right': { target: 'blog',   ico: '📝', lbl: 'Blog',    tip: 'Yazılarım ve düşüncelerim' }
    }
  },
  'blog': {
    dirs: {
      'left':       { target: 'projects',    ico: '🚀', lbl: 'Projeler',   tip: 'Geliştirdiğim çalışmalar' },
      'right':      { target: 'contact',     ico: '✉️', lbl: 'İletişim',   tip: 'Bana ulaş' },
      'down':       { target: 'blog-post-1', ico: '⚡', lbl: 'Modern Web', tip: 'Modern web geliştirme ipuçları' },
      'down-right': { target: 'blog-post-2', ico: '🎨', lbl: 'CSS Anim.',  tip: 'CSS animasyonlarına giriş' }
    }
  },
  'blog-post-1': {
    dirs: {
      'up':   { target: 'blog',        ico: '📝', lbl: 'Blog',        tip: 'Tüm yazılar' },
      'up-right': { target: 'blog-post-2', ico: '🎨', lbl: 'CSS Anim.', tip: 'CSS animasyonlarına giriş' }
    }
  },
  'blog-post-2': {
    dirs: {
      'up':   { target: 'blog',        ico: '📝', lbl: 'Blog',        tip: 'Tüm yazılar' },
      'up-left': { target: 'blog-post-1', ico: '⚡', lbl: 'Modern Web', tip: 'Modern web geliştirme ipuçları' }
    }
  },
  'contact': {
    dirs: {
      'left':  { target: 'blog',    ico: '📝', lbl: 'Blog',      tip: 'Yazılarım ve düşüncelerim' },
      'right': { target: 'home',    ico: '🏠', lbl: 'Ana Sayfa', tip: 'Giriş sayfasına dön' }
    }
  }
};

// Sayfa meta bilgileri (merkez kutu için)
const pageMeta = {
  'home':        { ico: '🏠', lbl: 'Ana Sayfa' },
  'about':       { ico: '👤', lbl: 'Hakkımda' },
  'projects':    { ico: '🚀', lbl: 'Projeler' },
  'blog':        { ico: '📝', lbl: 'Blog' },
  'blog-post-1': { ico: '⚡', lbl: 'Modern Web' },
  'blog-post-2': { ico: '🎨', lbl: 'CSS Anim.' },
  'contact':     { ico: '✉️', lbl: 'İletişim' }
};

const pageLabels = {
  'home': 'Ana Sayfa',
  'about': 'Hakkımda',
  'projects': 'Projeler',
  'blog': 'Blog',
  'blog-post-1': 'Blog / Modern Web',
  'blog-post-2': 'Blog / CSS Animasyonları',
  'contact': 'İletişim'
};

const pageOrder = ['home', 'about', 'projects', 'blog', 'contact'];

const navMap = {
  'home': 'home', 'about': 'about', 'projects': 'projects',
  'blog': 'blog', 'blog-post-1': 'blog', 'blog-post-2': 'blog',
  'contact': 'contact'
};

let currentPage = 'home';
let isTransitioning = false;

const overlay = document.getElementById('overlay');
const currentLabel = document.getElementById('currentLabel');

// ===== SAYFA GEÇİŞİ =====
function goTo(target) {
  if (isTransitioning || target === currentPage) return;
  const currentEl = document.querySelector(`.page[data-page="${currentPage}"]`);
  const targetEl  = document.querySelector(`.page[data-page="${target}"]`);
  if (!currentEl || !targetEl) return;

  isTransitioning = true;
  overlay.classList.add('show');

  setTimeout(() => {
    currentEl.classList.remove('active');
    targetEl.classList.add('active');
    targetEl.scrollTop = 0;

    setTimeout(() => overlay.classList.remove('show'), 120);

    currentPage = target;
    currentLabel.textContent = pageLabels[target] || target;
    updateNav();
    renderMap();  // harita yeniden çizilir

    setTimeout(() => { isTransitioning = false; }, 500);
  }, 180);
}

// ===== NAV =====
function updateNav() {
  const active = navMap[currentPage];
  document.querySelectorAll('.nav-links a').forEach(l => {
    l.classList.toggle('active', l.dataset.nav === active);
  });
}

// ===== HARİTAYI ÇİZ =====
function renderMap() {
  const grid = document.getElementById('mapGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const meta = pageMeta[currentPage];
  const dirs = (mapData[currentPage] && mapData[currentPage].dirs) || {};

  // Köşeler boşsa işaretle (dashed görünüm için)
  const allDirs = ['up','left','right','down','up-left','up-right','down-left','down-right'];

  // Merkez
  const center = document.createElement('div');
  center.className = 'map-center';
  center.innerHTML = `<span class="ico">${meta.ico}</span><span>${meta.lbl}</span>`;
  grid.appendChild(center);

  // Komşular
  allDirs.forEach(dir => {
    if (dirs[dir]) {
      const d = dirs[dir];
      const node = document.createElement('button');
      node.className = 'map-node';
      node.dataset.dir = dir;
      node.innerHTML = `
        <span class="ico">${d.ico}</span>
        <span class="lbl">${d.lbl}</span>
        <span class="tip">${d.tip}</span>
      `;
      node.addEventListener('click', () => goTo(d.target));
      grid.appendChild(node);
    }
  });

  // Header'daki "şu an" bilgisi
  const nowLabel = document.getElementById('mapNow');
  if (nowLabel) nowLabel.textContent = pageLabels[currentPage] || currentPage;

  // Aktif nav vurgusu
  updateNav();
}

// ===== NAV TIKLAMALARI =====
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    goTo(link.dataset.nav);
  });
});

// ===== KLAVYE =====
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  const idx = pageOrder.indexOf(currentPage);
  // Klavye sadece ana sayfalar arasında gezsin
  if (idx === -1) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    const next = pageOrder[Math.min(idx + 1, pageOrder.length - 1)];
    if (next !== currentPage) goTo(next);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    const prev = pageOrder[Math.max(idx - 1, 0)];
    if (prev !== currentPage) goTo(prev);
  }
});

// ===== HARİTA AÇ/KAPAT =====
document.getElementById('mapToggle')?.addEventListener('click', () => {
  document.getElementById('mapPanel').classList.toggle('collapsed');
});

// ===== TEMA =====
const themeBtn = document.getElementById('themeBtn');
const themeMenu = document.getElementById('themeMenu');
const themeOptions = document.querySelectorAll('.theme-option');
const themeIcons = { dark: '🌙', light: '☀️', sunset: '🌅', ocean: '🌊' };

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeBtn.textContent = themeIcons[theme] || '🌙';
  themeOptions.forEach(opt => opt.classList.toggle('active', opt.dataset.theme === theme));
  localStorage.setItem('portfolio-theme', theme);
}

themeBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  themeMenu.classList.toggle('open');
});

themeOptions.forEach(opt => {
  opt.addEventListener('click', () => {
    applyTheme(opt.dataset.theme);
    themeMenu.classList.remove('open');
  });
});

document.addEventListener('click', (e) => {
  if (!themeMenu.contains(e.target) && !themeBtn.contains(e.target)) {
    themeMenu.classList.remove('open');
  }
});

// ===== BAŞLANGIÇ =====
updateNav();
renderMap();
