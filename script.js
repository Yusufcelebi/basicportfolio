// ===== SAYFA ETİKETLERİ =====
const pageLabels = {
  'home': 'Ana Sayfa',
  'about': 'Hakkımda',
  'projects': 'Projeler',
  'blog': 'Blog',
  'blog-post-1': 'Blog / Modern Web',
  'blog-post-2': 'Blog / CSS Animasyonları',
  'contact': 'İletişim'
};

// Klavye yön tuşları için sıra
const pageOrder = ['home', 'about', 'projects', 'blog', 'contact'];

// Üst menü sekme eşleşmesi (blog detayları 'blog' sekmesine bağlıdır)
const navMap = {
  'home': 'home',
  'about': 'about',
  'projects': 'projects',
  'blog': 'blog',
  'blog-post-1': 'blog',
  'blog-post-2': 'blog',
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
  const targetEl = document.querySelector(`.page[data-page="${target}"]`);
  if (!currentEl || !targetEl) return;

  isTransitioning = true;

  // Yumuşak overlay
  overlay.classList.add('show');

  setTimeout(() => {
    // Eski sayfayı gizle
    currentEl.classList.remove('active');

    // Yeni sayfayı aktif et
    targetEl.classList.add('active');
    targetEl.scrollTop = 0;

    // Overlay'i kapat
    setTimeout(() => {
      overlay.classList.remove('show');
    }, 120);

    // Durum güncelle
    currentPage = target;
    currentLabel.textContent = pageLabels[target] || target;
    updateNav();
    updateSitemap();

    setTimeout(() => { isTransitioning = false; }, 500);
  }, 180);
}

// ===== NAV AKTİF DURUM =====
function updateNav() {
  const activeNav = navMap[currentPage];
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === activeNav);
  });
}

// ===== SİTE HARİTASI AKTİF DURUM =====
function updateSitemap() {
  document.querySelectorAll('.sitemap-node').forEach(node => {
    node.classList.toggle('active', node.dataset.nav === currentPage);
  });
}

// ===== NAV TIKLAMALARI =====
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    goTo(link.dataset.nav);
  });
});

// ===== SİTE HARİTASI TIKLAMALARI =====
document.querySelectorAll('.sitemap-node').forEach(node => {
  node.addEventListener('click', () => {
    goTo(node.dataset.nav);
  });
});

// ===== SİTE HARİTASI AÇ/KAPAT =====
const sitemapToggle = document.getElementById('sitemapToggle');
const sitemap = document.getElementById('sitemap');
sitemapToggle.addEventListener('click', () => {
  sitemap.classList.toggle('collapsed');
});

// ===== KLAVYE NAVİGASYONU =====
document.addEventListener('keydown', (e) => {
  // Input içindeyse karışma
  if (e.target.matches('input, textarea, select')) return;

  const idx = pageOrder.indexOf(currentPage);

  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    const next = pageOrder[Math.min(idx + 1, pageOrder.length - 1)];
    if (next !== currentPage) goTo(next);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    const prev = pageOrder[Math.max(idx - 1, 0)];
    if (prev !== currentPage) goTo(prev);
  }
});

// ===== TEMA SİSTEMİ =====
const themeBtn = document.getElementById('themeBtn');
const themeMenu = document.getElementById('themeMenu');
const themeOptions = document.querySelectorAll('.theme-option');
const themeIcons = { dark: '🌙', light: '☀️', sunset: '🌅', ocean: '🌊' };

// Kayıtlı temayı uygula
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeBtn.textContent = themeIcons[theme] || '🌙';
  themeOptions.forEach(opt => {
    opt.classList.toggle('active', opt.dataset.theme === theme);
  });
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

// Menü dışına tıklayınca kapat
document.addEventListener('click', (e) => {
  if (!themeMenu.contains(e.target) && !themeBtn.contains(e.target)) {
    themeMenu.classList.remove('open');
  }
});

// ===== BAŞLANGIÇ =====
updateNav();
updateSitemap();