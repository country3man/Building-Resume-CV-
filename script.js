/* ==================== 5-SECOND COVER LOADER + 3-IMAGE SEQUENTIAL LOADING ==================== */
function startWelcomeImagesLoading() {
  const cards = [
    document.getElementById('welcomeImgCard0'),
    document.getElementById('welcomeImgCard1'),
    document.getElementById('welcomeImgCard2')
  ];
  cards.forEach((card, idx) => {
    if (!card || card.dataset.started) return;
    card.dataset.started = 'true';
    const img = card.querySelector('img');
    setTimeout(() => {
      img.onload = () => card.classList.add('loaded');
      img.onerror = () => card.classList.add('loaded');
      img.src = img.dataset.src;
      setTimeout(() => card.classList.add('loaded'), 1200);
    }, idx * 450);
  });
}

(function initCoverLoader() {
  const DURATION_MS = 5000;
  const coverScreen = document.getElementById('cover-screen');
  const progressFill = document.getElementById('progressFill');
  const loadingText = document.getElementById('loadingText');
  const skipBtn = document.getElementById('skipCoverBtn');
  const startTime = performance.now();
  let dismissed = false;

  function closeCover() {
    if (dismissed) return;
    dismissed = true;
    coverScreen.classList.add('fade-out');
    setTimeout(() => {
      coverScreen.classList.add('hidden');
      startWelcomeImagesLoading();
    }, 450);
  }

  skipBtn.addEventListener('click', closeCover);

  function updateLoader(now) {
    if (dismissed) return;
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / DURATION_MS, 1);
    const percent = Math.round(progress * 100);

    progressFill.style.width = percent + '%';
    const dots = '.'.repeat((Math.floor(elapsed / 400) % 3) + 1);
    loadingText.textContent = `Loading${dots} ${percent}%`;

    if (progress < 1) {
      requestAnimationFrame(updateLoader);
    } else {
      closeCover();
    }
  }

  requestAnimationFrame(updateLoader);
})();

/* ==================== INLINE VIDEO PLAYER ==================== */
const DEFAULT_VIDEO_URL = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
const watchVideoLink = document.getElementById('watchVideoLink');
const inlineVideoBox = document.getElementById('inlineVideoBox');
const videoPlayerWrap = document.getElementById('videoPlayerWrap');
const customVideoUrlInput = document.getElementById('customVideoUrlInput');

function extractYouTubeId(url) {
  const match = String(url || '').match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

function playInlineVideo(url) {
  const targetUrl = (url || DEFAULT_VIDEO_URL).trim();
  const ytId = extractYouTubeId(targetUrl);
  if (ytId) {
    videoPlayerWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  } else {
    videoPlayerWrap.innerHTML = `<video controls autoplay playsinline src="${escapeHtml(targetUrl)}">Your browser does not support HTML5 video.</video>`;
  }
  inlineVideoBox.classList.remove('hidden');
}

watchVideoLink.addEventListener('click', (e) => {
  e.preventDefault();
  playInlineVideo(customVideoUrlInput.value || DEFAULT_VIDEO_URL);
});

document.getElementById('applyVideoUrlBtn').addEventListener('click', () => {
  playInlineVideo(customVideoUrlInput.value || DEFAULT_VIDEO_URL);
});

document.getElementById('closeVideoBtn').addEventListener('click', () => {
  videoPlayerWrap.innerHTML = '';
  inlineVideoBox.classList.add('hidden');
});

/* ==================== 50 CV TEMPLATES GENERATOR ==================== */
const COLOR_PRESETS = {
  blue:    { name: 'Classic Blue',    banner: '#1d4ed8', bannerEnd: '#3b82f6', sidebarBg: '#dbeafe', heading: '#1d4ed8', accent: '#2563eb', bodyText: '#000000', sidebarText: '#000000', tableRow: '#eff6ff', font: '"Calibri", Arial, sans-serif' },
  orange:  { name: 'Sunset Orange',   banner: '#c2410c', bannerEnd: '#ea580c', sidebarBg: '#fde8d7', heading: '#9a3412', accent: '#c2410c', bodyText: '#000000', sidebarText: '#000000', tableRow: '#f5ebe0', font: '"Calibri", Arial, sans-serif' },
  red:     { name: 'Crimson Pro',     banner: '#991b1b', bannerEnd: '#dc2626', sidebarBg: '#fee2e2', heading: '#991b1b', accent: '#dc2626', bodyText: '#000000', sidebarText: '#000000', tableRow: '#f5e6e6', font: 'Georgia, serif' },
  green:   { name: 'Emerald Edge',    banner: '#065f46', bannerEnd: '#059669', sidebarBg: '#d1fae5', heading: '#065f46', accent: '#047857', bodyText: '#000000', sidebarText: '#000000', tableRow: '#e6f4ee', font: '"Segoe UI", Arial, sans-serif' },
  dark:    { name: 'Executive Slate', banner: '#1e293b', bannerEnd: '#334155', sidebarBg: '#e2e8f0', heading: '#1e293b', accent: '#334155', bodyText: '#000000', sidebarText: '#000000', tableRow: '#e2e8f0', font: 'Arial, sans-serif' },
  purple:  { name: 'Royal Violet',    banner: '#5b21b6', bannerEnd: '#7c3aed', sidebarBg: '#ede9fe', heading: '#5b21b6', accent: '#7c3aed', bodyText: '#000000', sidebarText: '#000000', tableRow: '#ede9fe', font: '"Trebuchet MS", sans-serif' },
  teal:    { name: 'Ocean Teal',      banner: '#115e59', bannerEnd: '#0d9488', sidebarBg: '#ccfbf1', heading: '#115e59', accent: '#0f766e', bodyText: '#000000', sidebarText: '#000000', tableRow: '#e6fffa', font: 'Verdana, sans-serif' },
  amber:   { name: 'Golden Amber',    banner: '#92400e', bannerEnd: '#d97706', sidebarBg: '#fef3c7', heading: '#92400e', accent: '#b45309', bodyText: '#000000', sidebarText: '#000000', tableRow: '#fef3c7', font: 'Georgia, serif' },
  rose:    { name: 'Rose Modern',     banner: '#9f1239', bannerEnd: '#e11d48', sidebarBg: '#ffe4e6', heading: '#9f1239', accent: '#be123c', bodyText: '#000000', sidebarText: '#000000', tableRow: '#ffe4e6', font: '"Segoe UI", sans-serif' },
  indigo:  { name: 'Tech Indigo',     banner: '#312e81', bannerEnd: '#4f46e5', sidebarBg: '#e0e7ff', heading: '#312e81', accent: '#4338ca', bodyText: '#000000', sidebarText: '#000000', tableRow: '#e0e7ff', font: '"Calibri", sans-serif' }
};

const LAYOUT_VARIANTS = [
  { key: 'left-curved',   label: 'Curved Sidebar',  suffix: 'Curve' },
  { key: 'left-straight', label: 'Classic Sidebar', suffix: 'Classic' },
  { key: 'right-sidebar', label: 'Right Sidebar',   suffix: 'Reverse' },
  { key: 'top-header',    label: 'Top Banner',      suffix: 'Banner' },
  { key: 'modern-split',  label: 'Modern Split',    suffix: 'Modern' }
];

const TEMPLATES = [];
(function build50Templates() {
  const paletteKeys = Object.keys(COLOR_PRESETS);
  let num = 1;
  LAYOUT_VARIANTS.forEach((layout) => {
    paletteKeys.forEach((pKey) => {
      const pal = COLOR_PRESETS[pKey];
      TEMPLATES.push({
        id: `tpl_${num}`,
        number: num,
        name: `${num}. ${pal.name} ${layout.suffix}`,
        layoutType: layout.key,
        layoutLabel: layout.label,
        presetKey: pKey,
        colors: {
          banner: pal.banner,
          bannerEnd: pal.bannerEnd,
          sidebarBg: pal.sidebarBg,
          heading: pal.heading,
          accent: pal.accent,
          bodyText: pal.bodyText,
          sidebarText: pal.sidebarText,
          tableRow: pal.tableRow
        },
        fontFamily: pal.font
      });
      num++;
    });
  });
})();

const PHOTO_GRADIENTS = {
  red: ['#ef4444', '#b91c1c', '#450a0a'],
  orange: ['#fb923c', '#c2410c', '#431407'],
  white: ['#ffffff', '#f1f5f9', '#cbd5e1'],
  blue: ['#60a5fa', '#1d4ed8', '#172554']
};

/* ==================== BLANK TEMPLATE STATE ==================== */
const STORAGE_KEY = 'resume_builder_50tpl_v6';
const SECTION_META = [
  { id: 'photo', label: '1. Photo & Header' },
  { id: 'personal', label: '2. Personal Details' },
  { id: 'contact', label: '3. Contact Details' },
  { id: 'skills', label: '4. Skills, Languages & Hobbies' },
  { id: 'profile', label: '5. Profile Summary' },
  { id: 'education', label: '6. Education' },
  { id: 'employment', label: '7. Employment' },
  { id: 'internships', label: '8. Internships' },
  { id: 'achievement', label: '9. Achievement' },
  { id: 'references', label: '10. References' },
  { id: 'organise', label: '11. Organise Pages & CV Colors' }
];

const DEFAULT_SECTION_LAYOUT = [
  { id: 'profile', title: 'Profile', page: 1, visible: true, custom: false },
  { id: 'education', title: 'Education', page: 1, visible: true, custom: false },
  { id: 'employment', title: 'Employment', page: 1, visible: true, custom: false },
  { id: 'internships', title: 'Internships', page: 1, visible: true, custom: false },
  { id: 'achievement', title: 'Achievement', page: 2, visible: true, custom: false },
  { id: 'references', title: 'References', page: 2, visible: true, custom: false }
];

const BLANK_DATA = {
  templateId: 'tpl_1',
  layoutType: 'left-curved',
  fontFamily: '"Calibri", "Segoe UI", Arial, sans-serif',
  themePreset: 'blue',
  colors: { ...COLOR_PRESETS.blue },
  pageCount: 2,
  sectionLayout: DEFAULT_SECTION_LAYOUT,
  customSections: {},
  resumeTitle: 'Resume',
  headerTags: [],
  rawPhotoUrl: '',
  photoUrl: '',
  photoBg: 'blue',
  photoReplaceBg: true,
  bgTolerance: 48,
  givenName: '',
  surname: '',
  dob: '',
  maritalStatus: '',
  district: '',
  province: '',
  religion: '',
  personalExtras: [],
  postalAddress: '',
  phone1: '',
  phone2: '',
  contactExtras: [],
  skills: [''],
  languages: [''],
  hobbies: [''],
  sidebarGroups: [],
  profileSummary: '',
  profileExtras: [],
  education: [{ institution: '', year: '', qualification: '' }],
  employmentRole: '',
  employment: [{ company: '', duration: '', intro: '', duties: '' }],
  internships: [{ role: '', organization: '', duration: '', bullets: '' }],
  achievements: [{ title: '', description: '' }],
  refIntro: 'Below is my reference please contact to know more information about me;',
  references: [{ name: '', title: '', org: '', phone: '', email: '' }]
};

let resumeData = loadData();
let activeSection = 'photo';
let activeTemplateFilter = 'all';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const merged = Object.assign(clone(BLANK_DATA), parsed);
      merged.colors = Object.assign({ ...COLOR_PRESETS.blue }, parsed.colors || {});
      if (!Array.isArray(merged.sectionLayout) || !merged.sectionLayout.length) {
        merged.sectionLayout = clone(DEFAULT_SECTION_LAYOUT);
      }
      if (!merged.pageCount || merged.pageCount < 2) merged.pageCount = 2;
      return merged;
    }
  } catch (e) {
    // Ignore storage errors
  }
  return clone(BLANK_DATA);
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
  } catch (e) {
    // Ignore storage quota errors
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function linesToArray(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ==================== SLIDE-OUT MENU DRAWER ==================== */
const sectionDrawer = document.getElementById('sectionDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');

function openDrawer() {
  sectionDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
}

function closeDrawer() {
  sectionDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
}

document.getElementById('menuToggleBtn').addEventListener('click', openDrawer);
document.getElementById('welcomeOpenMenuBtn').addEventListener('click', openDrawer);
document.getElementById('openSectionsBtn').addEventListener('click', openDrawer);
document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});

/* ==================== 50 TEMPLATES VIEW ==================== */
function buildMiniThumbnail(tpl) {
  const c = tpl.colors;
  if (tpl.layoutType === 'top-header') {
    return `
      <div class="tpl-thumb">
        <div class="tpl-mini-banner" style="background: linear-gradient(135deg, ${c.banner}, ${c.bannerEnd});">
          <div class="tpl-mini-avatar"></div>
          <span>${escapeHtml(tpl.name.split('.')[1] || 'Resume')}</span>
        </div>
        <div class="tpl-mini-split">
          <div class="tpl-mini-side" style="background:${c.sidebarBg};">
            <div class="tpl-mini-head" style="background:${c.heading}; width:80%;"></div>
            <div class="tpl-mini-line"></div>
            <div class="tpl-mini-line short"></div>
            <div class="tpl-mini-line"></div>
          </div>
          <div class="tpl-mini-main">
            <div class="tpl-mini-head" style="background:${c.heading};"></div>
            <div class="tpl-mini-line"></div>
            <div class="tpl-mini-line"></div>
            <div class="tpl-mini-head" style="background:${c.accent};"></div>
            <div class="tpl-mini-line short"></div>
            <div class="tpl-mini-line"></div>
          </div>
        </div>
      </div>`;
  }

  if (tpl.layoutType === 'right-sidebar') {
    return `
      <div class="tpl-thumb">
        <div class="tpl-mini-split">
          <div class="tpl-mini-main">
            <div class="tpl-mini-head" style="background:${c.heading};"></div>
            <div class="tpl-mini-line"></div>
            <div class="tpl-mini-line"></div>
            <div class="tpl-mini-head" style="background:${c.accent};"></div>
            <div class="tpl-mini-line"></div>
            <div class="tpl-mini-line short"></div>
            <div class="tpl-mini-head" style="background:${c.heading};"></div>
            <div class="tpl-mini-line"></div>
          </div>
          <div class="tpl-mini-side" style="background:${c.sidebarBg}; padding:0;">
            <div style="width:100%; height:34px; background:linear-gradient(135deg, ${c.banner}, ${c.bannerEnd}); display:flex; align-items:flex-end; justify-content:center; padding-bottom:4px;">
              <div class="tpl-mini-avatar" style="margin-bottom:-12px;"></div>
            </div>
            <div style="padding:14px 6px 6px 6px; width:100%; display:flex; flex-direction:column; gap:5px;">
              <div class="tpl-mini-line"></div>
              <div class="tpl-mini-line short"></div>
              <div class="tpl-mini-line"></div>
            </div>
          </div>
        </div>
      </div>`;
  }

  const curveStyle = tpl.layoutType === 'left-curved'
    ? 'border-bottom-left-radius:50% 10px; border-bottom-right-radius:50% 10px;'
    : '';
  const isModern = tpl.layoutType === 'modern-split';

  return `
    <div class="tpl-thumb" style="${isModern ? `border-top: 6px solid ${c.banner};` : ''}">
      <div class="tpl-mini-split">
        <div class="tpl-mini-side" style="background:${c.sidebarBg}; padding:0;">
          ${
            isModern
              ? `<div style="padding-top:10px;"><div class="tpl-mini-avatar" style="border-color:${c.banner};"></div></div>`
              : `<div style="width:100%; height:34px; background:linear-gradient(135deg, ${c.banner}, ${c.bannerEnd}); ${curveStyle} display:flex; align-items:flex-end; justify-content:center;">
                  <div class="tpl-mini-avatar" style="margin-bottom:-10px;"></div>
                </div>`
          }
          <div style="padding:14px 6px 6px 6px; width:100%; display:flex; flex-direction:column; gap:5px;">
            <div class="tpl-mini-head" style="background:${c.heading}; width:75%;"></div>
            <div class="tpl-mini-line"></div>
            <div class="tpl-mini-line short"></div>
            <div class="tpl-mini-line"></div>
          </div>
        </div>
        <div class="tpl-mini-main">
          <div class="tpl-mini-head" style="background:${c.heading};"></div>
          <div class="tpl-mini-line"></div>
          <div class="tpl-mini-line"></div>
          <div class="tpl-mini-head" style="background:${c.accent};"></div>
          <div class="tpl-mini-line"></div>
          <div class="tpl-mini-line short"></div>
          <div class="tpl-mini-head" style="background:${c.heading};"></div>
          <div class="tpl-mini-line"></div>
        </div>
      </div>
    </div>`;
}

function renderTemplatesGallery() {
  const grid = document.getElementById('templatesGrid');
  const query = (document.getElementById('templateSearchInput').value || '').trim().toLowerCase();
  grid.innerHTML = '';

  const filtered = TEMPLATES.filter((t) => {
    const matchLayout = activeTemplateFilter === 'all' || t.layoutType === activeTemplateFilter;
    const matchSearch = !query || t.name.toLowerCase().includes(query) || t.layoutLabel.toLowerCase().includes(query);
    return matchLayout && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = '<p class="empty-hint">No templates matched your search.</p>';
    return;
  }

  filtered.forEach((tpl) => {
    const card = document.createElement('div');
    card.className = `tpl-card ${resumeData.templateId === tpl.id ? 'selected' : ''}`;
    card.innerHTML = `
      ${buildMiniThumbnail(tpl)}
      <div class="tpl-meta">
        <span class="tpl-name">${escapeHtml(tpl.name)}</span>
        <span class="tpl-tag">${escapeHtml(tpl.layoutLabel)}</span>
      </div>
      <button type="button" class="btn btn-blue btn-sm full-width">
        ${resumeData.templateId === tpl.id ? '✓ Selected — Edit CV' : 'Use This Template'}
      </button>
    `;

    card.addEventListener('click', () => {
      resumeData.templateId = tpl.id;
      resumeData.layoutType = tpl.layoutType;
      resumeData.fontFamily = tpl.fontFamily;
      resumeData.themePreset = tpl.presetKey;
      resumeData.colors = { ...tpl.colors };
      saveData();
      syncColorInputs();
      showToast(`Template "${tpl.name}" selected! Now enter your CV info.`);
      openEditor('photo');
    });

    grid.appendChild(card);
  });
}

document.querySelectorAll('#templateFilterTabs .filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeTemplateFilter = tab.dataset.layout;
    document.querySelectorAll('#templateFilterTabs .filter-tab').forEach((t) => t.classList.toggle('active', t === tab));
    renderTemplatesGallery();
  });
});

document.getElementById('templateSearchInput').addEventListener('input', renderTemplatesGallery);

/* ==================== VIEW & SECTION NAVIGATION ==================== */
function setActiveNav(sectionKey) {
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.section === sectionKey);
  });
}

function openWelcome() {
  document.getElementById('preview-view').classList.add('hidden');
  document.getElementById('templates-view').classList.add('hidden');
  document.getElementById('editor-view').classList.add('hidden');
  document.getElementById('appHeader').classList.remove('hidden');
  document.getElementById('welcome-view').classList.remove('hidden');
  setActiveNav('welcome');
  closeDrawer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openTemplates() {
  renderTemplatesGallery();
  document.getElementById('preview-view').classList.add('hidden');
  document.getElementById('welcome-view').classList.add('hidden');
  document.getElementById('editor-view').classList.add('hidden');
  document.getElementById('appHeader').classList.remove('hidden');
  document.getElementById('templates-view').classList.remove('hidden');
  setActiveNav('templates');
  closeDrawer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchSection(sectionId) {
  activeSection = sectionId;
  setActiveNav(sectionId);

  document.querySelectorAll('.form-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === 'panel-' + sectionId);
  });

  const idx = SECTION_META.findIndex((s) => s.id === sectionId);
  const meta = SECTION_META[idx];
  document.getElementById('sectionBadge').textContent = `Section ${idx + 1} of ${SECTION_META.length}: ${meta.label.replace(/^\d+\.\s*/, '')}`;
  document.getElementById('prevSectionBtn').disabled = idx <= 0;
  document.getElementById('nextSectionBtn').disabled = idx >= SECTION_META.length - 1;

  if (sectionId === 'organise') {
    renderOrganisePanel();
  }
}

function openEditor(sectionId) {
  if (sectionId) switchSection(sectionId);
  document.getElementById('preview-view').classList.add('hidden');
  document.getElementById('welcome-view').classList.add('hidden');
  document.getElementById('templates-view').classList.add('hidden');
  document.getElementById('appHeader').classList.remove('hidden');
  document.getElementById('editor-view').classList.remove('hidden');
  closeDrawer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.section;
    if (target === 'welcome') openWelcome();
    else if (target === 'templates') openTemplates();
    else openEditor(target);
  });
});

document.getElementById('welcomeTemplatesBtn').addEventListener('click', openTemplates);
document.getElementById('openTemplatesFromEditorBtn').addEventListener('click', openTemplates);
document.getElementById('previewTemplatesBtn').addEventListener('click', openTemplates);
document.getElementById('templatesBackBtn').addEventListener('click', openWelcome);
document.getElementById('startBuildingBtn').addEventListener('click', () => openEditor('photo'));
document.getElementById('previewOrganiseBtn').addEventListener('click', () => openEditor('organise'));
document.getElementById('backHomeBtn').addEventListener('click', openWelcome);

document.getElementById('prevSectionBtn').addEventListener('click', () => {
  const idx = SECTION_META.findIndex((s) => s.id === activeSection);
  if (idx > 0) switchSection(SECTION_META[idx - 1].id);
});

document.getElementById('nextSectionBtn').addEventListener('click', () => {
  const idx = SECTION_META.findIndex((s) => s.id === activeSection);
  if (idx < SECTION_META.length - 1) switchSection(SECTION_META[idx + 1].id);
});

/* ==================== SIMPLE INPUT BINDINGS ==================== */
const SIMPLE_FIELDS = [
  'resumeTitle',
  'givenName',
  'surname',
  'dob',
  'maritalStatus',
  'district',
  'province',
  'religion',
  'postalAddress',
  'phone1',
  'phone2',
  'profileSummary',
  'employmentRole',
  'refIntro'
];

SIMPLE_FIELDS.forEach((key) => {
  const el = document.getElementById(key);
  if (!el) return;
  el.addEventListener('input', (e) => {
    resumeData[key] = e.target.value;
    saveData();
  });
});

/* ==================== PHOTO UPLOAD & GRADIENT BACKGROUND SWAP ==================== */
const NEUTRAL_AVATAR_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' fill='transparent'/><circle cx='60' cy='44' r='20' fill='rgba(255,255,255,0.9)'/><path d='M24 106c0-20 16-34 36-34s36 14 36 34' fill='rgba(255,255,255,0.9)'/></svg>";

function getPhotoBgCss(bgKey) {
  const stops = PHOTO_GRADIENTS[bgKey] || PHOTO_GRADIENTS.blue;
  return `radial-gradient(circle, ${stops[0]} 0%, ${stops[1]} 58%, ${stops[2]} 100%)`;
}

function updatePhotoBgButtonsUI() {
  document.querySelectorAll('#photoBgButtons .grad-choice').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.bg === resumeData.photoBg);
  });
  const circle = document.getElementById('editorPhotoCircle');
  circle.style.background = resumeData.photoBg === 'original' ? '#e2e8f0' : getPhotoBgCss(resumeData.photoBg);
}

function updatePhotoPreview() {
  const previewImg = document.getElementById('editorPhotoPreview');
  const coverImg = document.getElementById('coverAvatarImg');
  previewImg.src = resumeData.photoUrl || NEUTRAL_AVATAR_SVG;
  if (resumeData.photoUrl) {
    coverImg.src = resumeData.photoUrl;
  }
  updatePhotoBgButtonsUI();
}

function applyPhotoGradientBackground() {
  if (!resumeData.rawPhotoUrl) {
    resumeData.photoUrl = '';
    updatePhotoPreview();
    saveData();
    return;
  }

  if (resumeData.photoBg === 'original' || !resumeData.photoReplaceBg) {
    resumeData.photoUrl = resumeData.rawPhotoUrl;
    updatePhotoPreview();
    saveData();
    return;
  }

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = function () {
    const w = img.width;
    const h = img.height;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);

    let imageData;
    try {
      imageData = ctx.getImageData(0, 0, w, h);
    } catch (err) {
      resumeData.photoUrl = resumeData.rawPhotoUrl;
      updatePhotoPreview();
      saveData();
      return;
    }

    const data = imageData.data;
    let sumR = 0, sumG = 0, sumB = 0, count = 0;
    for (let x = 0; x < w; x += 2) {
      const topIdx = x * 4;
      const botIdx = ((h - 1) * w + x) * 4;
      if (data[topIdx + 3] > 200) { sumR += data[topIdx]; sumG += data[topIdx + 1]; sumB += data[topIdx + 2]; count++; }
      if (data[botIdx + 3] > 200) { sumR += data[botIdx]; sumG += data[botIdx + 1]; sumB += data[botIdx + 2]; count++; }
    }
    for (let y = 0; y < h; y += 2) {
      const leftIdx = (y * w) * 4;
      const rightIdx = (y * w + (w - 1)) * 4;
      if (data[leftIdx + 3] > 200) { sumR += data[leftIdx]; sumG += data[leftIdx + 1]; sumB += data[leftIdx + 2]; count++; }
      if (data[rightIdx + 3] > 200) { sumR += data[rightIdx]; sumG += data[rightIdx + 1]; sumB += data[rightIdx + 2]; count++; }
    }

    const bgR = count ? sumR / count : 255;
    const bgG = count ? sumG / count : 255;
    const bgB = count ? sumB / count : 255;

    const tol = Number(resumeData.bgTolerance || 48);
    const feather = tol + 22;
    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0, tail = 0;

    function enqueueIfBg(px, py) {
      const idx = py * w + px;
      if (visited[idx]) return;
      const p = idx * 4;
      const dr = data[p] - bgR;
      const dg = data[p + 1] - bgG;
      const db = data[p + 2] - bgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      if (dist <= feather || data[p + 3] < 40) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    }

    for (let x = 0; x < w; x++) {
      enqueueIfBg(x, 0);
      enqueueIfBg(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      enqueueIfBg(0, y);
      enqueueIfBg(w - 1, y);
    }

    while (head < tail) {
      const cur = queue[head++];
      const cx = cur % w;
      const cy = (cur - cx) / w;
      const p = cur * 4;
      const dr = data[p] - bgR;
      const dg = data[p + 1] - bgG;
      const db = data[p + 2] - bgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);

      if (dist <= tol || data[p + 3] < 40) {
        data[p + 3] = 0;
      } else {
        const alphaScale = (dist - tol) / (feather - tol);
        data[p + 3] = Math.round(data[p + 3] * Math.min(1, Math.max(0, alphaScale)));
      }

      if (cx > 0) enqueueIfBg(cx - 1, cy);
      if (cx < w - 1) enqueueIfBg(cx + 1, cy);
      if (cy > 0) enqueueIfBg(cx, cy - 1);
      if (cy < h - 1) enqueueIfBg(cx, cy + 1);
    }

    ctx.putImageData(imageData, 0, 0);

    const outCanvas = document.createElement('canvas');
    outCanvas.width = w;
    outCanvas.height = h;
    const outCtx = outCanvas.getContext('2d');
    const stops = PHOTO_GRADIENTS[resumeData.photoBg] || PHOTO_GRADIENTS.blue;
    const grad = outCtx.createRadialGradient(w / 2, h * 0.42, w * 0.08, w / 2, h / 2, Math.max(w, h) * 0.65);
    grad.addColorStop(0, stops[0]);
    grad.addColorStop(0.58, stops[1]);
    grad.addColorStop(1, stops[2]);
    outCtx.fillStyle = grad;
    outCtx.fillRect(0, 0, w, h);
    outCtx.drawImage(canvas, 0, 0);

    resumeData.photoUrl = outCanvas.toDataURL('image/jpeg', 0.9);
    updatePhotoPreview();
    saveData();
  };
  img.onerror = function () {
    resumeData.photoUrl = resumeData.rawPhotoUrl;
    updatePhotoPreview();
    saveData();
  };
  img.src = resumeData.rawPhotoUrl;
}

document.querySelectorAll('#photoBgButtons .grad-choice').forEach((btn) => {
  btn.addEventListener('click', () => {
    resumeData.photoBg = btn.dataset.bg;
    applyPhotoGradientBackground();
  });
});

document.getElementById('autoReplaceBgChk').addEventListener('change', (e) => {
  resumeData.photoReplaceBg = e.target.checked;
  applyPhotoGradientBackground();
});

document.getElementById('bgToleranceSlider').addEventListener('input', (e) => {
  resumeData.bgTolerance = Number(e.target.value);
  applyPhotoGradientBackground();
});

document.getElementById('photoUrlInput').addEventListener('input', (e) => {
  resumeData.rawPhotoUrl = e.target.value.trim();
  applyPhotoGradientBackground();
});

document.getElementById('photoFileInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    const img = new Image();
    img.onload = function () {
      const maxSize = 480;
      let width = img.width;
      let height = img.height;
      if (width > height && width > maxSize) {
        height = Math.round((height * maxSize) / width);
        width = maxSize;
      } else if (height > maxSize) {
        width = Math.round((width * maxSize) / height);
        height = maxSize;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resumeData.rawPhotoUrl = canvas.toDataURL('image/png');
      document.getElementById('photoUrlInput').value = '';
      applyPhotoGradientBackground();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

/* ==================== DYNAMIC EDITORS FOR ALL 10 SECTIONS ==================== */
function renderHeaderTagsEditor() {
  const container = document.getElementById('headerTagList');
  container.innerHTML = '';
  resumeData.headerTags.forEach((tag, index) => {
    const row = document.createElement('div');
    row.className = 'inline-row';
    row.innerHTML = `
      <input type="text" class="input" value="${escapeHtml(tag)}" placeholder="e.g. Electrical Technician / Available Immediately" />
      <button type="button" class="remove-btn">Remove</button>
    `;
    row.querySelector('input').addEventListener('input', (e) => {
      resumeData.headerTags[index] = e.target.value;
      saveData();
    });
    row.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData.headerTags.splice(index, 1);
      saveData();
      renderHeaderTagsEditor();
    });
    container.appendChild(row);
  });
}

document.getElementById('addHeaderTagBtn').addEventListener('click', () => {
  resumeData.headerTags.push('');
  saveData();
  renderHeaderTagsEditor();
});

function renderKeyValueEditor(containerId, listKey, labelPlaceholder, valuePlaceholder) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  resumeData[listKey].forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.innerHTML = `
      <div class="dynamic-card-header">
        <strong>Custom Item #${index + 1}</strong>
        <button type="button" class="remove-btn">Remove</button>
      </div>
      <div class="grid-2">
        <div class="field-group no-margin-bottom">
          <label>Field Label</label>
          <input type="text" class="input kv-label" value="${escapeHtml(item.label)}" placeholder="${escapeHtml(labelPlaceholder)}" />
        </div>
        <div class="field-group no-margin-bottom">
          <label>Information</label>
          <input type="text" class="input kv-value" value="${escapeHtml(item.value)}" placeholder="${escapeHtml(valuePlaceholder)}" />
        </div>
      </div>
    `;
    card.querySelector('.kv-label').addEventListener('input', (e) => {
      resumeData[listKey][index].label = e.target.value;
      saveData();
    });
    card.querySelector('.kv-value').addEventListener('input', (e) => {
      resumeData[listKey][index].value = e.target.value;
      saveData();
    });
    card.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData[listKey].splice(index, 1);
      saveData();
      renderKeyValueEditor(containerId, listKey, labelPlaceholder, valuePlaceholder);
    });
    container.appendChild(card);
  });
}

document.getElementById('addPersonalExtraBtn').addEventListener('click', () => {
  resumeData.personalExtras.push({ label: '', value: '' });
  saveData();
  renderKeyValueEditor('personalExtraList', 'personalExtras', 'e.g. Nationality', 'e.g. Papua New Guinean');
});

document.getElementById('addContactExtraBtn').addEventListener('click', () => {
  resumeData.contactExtras.push({ label: '', value: '' });
  saveData();
  renderKeyValueEditor('contactExtraList', 'contactExtras', 'e.g. Email / WhatsApp', 'e.g. yourname@email.com');
});

function renderSimpleListEditor(containerId, listKey, placeholderText) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  resumeData[listKey].forEach((val, index) => {
    const row = document.createElement('div');
    row.className = 'inline-row';
    row.innerHTML = `
      <input type="text" class="input" value="${escapeHtml(val)}" placeholder="${escapeHtml(placeholderText)}" />
      <button type="button" class="remove-btn">Remove</button>
    `;
    row.querySelector('input').addEventListener('input', (e) => {
      resumeData[listKey][index] = e.target.value;
      saveData();
    });
    row.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData[listKey].splice(index, 1);
      saveData();
      renderSimpleListEditor(containerId, listKey, placeholderText);
    });
    container.appendChild(row);
  });
}

document.getElementById('addSkillBtn').addEventListener('click', () => {
  resumeData.skills.push('');
  saveData();
  renderSimpleListEditor('skillsList', 'skills', 'Enter a skill...');
});

document.getElementById('addLanguageBtn').addEventListener('click', () => {
  resumeData.languages.push('');
  saveData();
  renderSimpleListEditor('languagesList', 'languages', 'Enter a language...');
});

document.getElementById('addHobbyBtn').addEventListener('click', () => {
  resumeData.hobbies.push('');
  saveData();
  renderSimpleListEditor('hobbiesList', 'hobbies', 'Enter a hobby...');
});

function renderSidebarGroupsEditor() {
  const container = document.getElementById('sidebarGroupList');
  container.innerHTML = '';
  resumeData.sidebarGroups.forEach((group, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.innerHTML = `
      <div class="dynamic-card-header">
        <strong>Extra Category #${index + 1}</strong>
        <button type="button" class="remove-btn">Remove</button>
      </div>
      <div class="field-group">
        <label>Category Title</label>
        <input type="text" class="input sg-title" value="${escapeHtml(group.title)}" placeholder="e.g. Certifications / Licenses" />
      </div>
      <div class="field-group no-margin-bottom">
        <label>Items (one per line)</label>
        <textarea class="input textarea sg-items" rows="3" placeholder="First Aid Certificate&#10;Safety Induction Card">${escapeHtml(group.items)}</textarea>
      </div>
    `;
    card.querySelector('.sg-title').addEventListener('input', (e) => {
      resumeData.sidebarGroups[index].title = e.target.value;
      saveData();
    });
    card.querySelector('.sg-items').addEventListener('input', (e) => {
      resumeData.sidebarGroups[index].items = e.target.value;
      saveData();
    });
    card.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData.sidebarGroups.splice(index, 1);
      saveData();
      renderSidebarGroupsEditor();
    });
    container.appendChild(card);
  });
}

document.getElementById('addSidebarGroupBtn').addEventListener('click', () => {
  resumeData.sidebarGroups.push({ title: '', items: '' });
  saveData();
  renderSidebarGroupsEditor();
});

function renderProfileExtrasEditor() {
  const container = document.getElementById('profileExtraList');
  container.innerHTML = '';
  resumeData.profileExtras.forEach((para, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.innerHTML = `
      <div class="dynamic-card-header">
        <strong>Additional Paragraph #${index + 1}</strong>
        <button type="button" class="remove-btn">Remove</button>
      </div>
      <textarea class="input textarea" rows="3" placeholder="Add another profile highlight or career goal...">${escapeHtml(para)}</textarea>
    `;
    card.querySelector('textarea').addEventListener('input', (e) => {
      resumeData.profileExtras[index] = e.target.value;
      saveData();
    });
    card.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData.profileExtras.splice(index, 1);
      saveData();
      renderProfileExtrasEditor();
    });
    container.appendChild(card);
  });
}

document.getElementById('addProfileExtraBtn').addEventListener('click', () => {
  resumeData.profileExtras.push('');
  saveData();
  renderProfileExtrasEditor();
});

function renderEducationEditor() {
  const container = document.getElementById('educationList');
  container.innerHTML = '';
  resumeData.education.forEach((edu, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.innerHTML = `
      <div class="dynamic-card-header">
        <strong>Education #${index + 1}</strong>
        <button type="button" class="remove-btn">Remove</button>
      </div>
      <div class="grid-2">
        <div class="field-group">
          <label>Institution</label>
          <input type="text" class="input edu-inst" value="${escapeHtml(edu.institution)}" placeholder="e.g. National Technical College" />
        </div>
        <div class="field-group">
          <label>Year of Study</label>
          <input type="text" class="input edu-year" value="${escapeHtml(edu.year)}" placeholder="e.g. 2024 - 2025" />
        </div>
      </div>
      <div class="field-group no-margin-bottom">
        <label>Qualification</label>
        <input type="text" class="input edu-qual" value="${escapeHtml(edu.qualification)}" placeholder="e.g. Diploma in Electrical Engineering" />
      </div>
    `;
    card.querySelector('.edu-inst').addEventListener('input', (e) => {
      resumeData.education[index].institution = e.target.value;
      saveData();
    });
    card.querySelector('.edu-year').addEventListener('input', (e) => {
      resumeData.education[index].year = e.target.value;
      saveData();
    });
    card.querySelector('.edu-qual').addEventListener('input', (e) => {
      resumeData.education[index].qualification = e.target.value;
      saveData();
    });
    card.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData.education.splice(index, 1);
      saveData();
      renderEducationEditor();
    });
    container.appendChild(card);
  });
}

document.getElementById('addEduBtn').addEventListener('click', () => {
  resumeData.education.push({ institution: '', year: '', qualification: '' });
  saveData();
  renderEducationEditor();
});

function renderEmploymentEditor() {
  const container = document.getElementById('employmentList');
  container.innerHTML = '';
  resumeData.employment.forEach((job, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.innerHTML = `
      <div class="dynamic-card-header">
        <strong>Job #${index + 1}</strong>
        <button type="button" class="remove-btn">Remove</button>
      </div>
      <div class="grid-2">
        <div class="field-group">
          <label>Company &amp; Location</label>
          <input type="text" class="input job-comp" value="${escapeHtml(job.company)}" placeholder="e.g. ABC Engineering Ltd, City" />
        </div>
        <div class="field-group">
          <label>Duration</label>
          <input type="text" class="input job-dur" value="${escapeHtml(job.duration)}" placeholder="e.g. 6 months" />
        </div>
      </div>
      <div class="field-group">
        <label>Intro Line (optional)</label>
        <input type="text" class="input job-intro" value="${escapeHtml(job.intro)}" placeholder="e.g. Key responsibilities during my time here:" />
      </div>
      <div class="field-group no-margin-bottom">
        <label>Tasks / Duties (one per line)</label>
        <textarea class="input textarea job-duties" rows="3" placeholder="Wiring and installation&#10;Equipment testing &amp; maintenance">${escapeHtml(job.duties)}</textarea>
      </div>
    `;
    card.querySelector('.job-comp').addEventListener('input', (e) => {
      resumeData.employment[index].company = e.target.value;
      saveData();
    });
    card.querySelector('.job-dur').addEventListener('input', (e) => {
      resumeData.employment[index].duration = e.target.value;
      saveData();
    });
    card.querySelector('.job-intro').addEventListener('input', (e) => {
      resumeData.employment[index].intro = e.target.value;
      saveData();
    });
    card.querySelector('.job-duties').addEventListener('input', (e) => {
      resumeData.employment[index].duties = e.target.value;
      saveData();
    });
    card.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData.employment.splice(index, 1);
      saveData();
      renderEmploymentEditor();
    });
    container.appendChild(card);
  });
}

document.getElementById('addJobBtn').addEventListener('click', () => {
  resumeData.employment.push({ company: '', duration: '', intro: '', duties: '' });
  saveData();
  renderEmploymentEditor();
});

function renderInternshipsEditor() {
  const container = document.getElementById('internshipList');
  container.innerHTML = '';
  resumeData.internships.forEach((intern, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.innerHTML = `
      <div class="dynamic-card-header">
        <strong>Internship #${index + 1}</strong>
        <button type="button" class="remove-btn">Remove</button>
      </div>
      <div class="grid-2">
        <div class="field-group">
          <label>Role Title</label>
          <input type="text" class="input int-role" value="${escapeHtml(intern.role)}" placeholder="e.g. Trainee Engineer" />
        </div>
        <div class="field-group">
          <label>Duration (optional)</label>
          <input type="text" class="input int-dur" value="${escapeHtml(intern.duration)}" placeholder="e.g. 3 months" />
        </div>
      </div>
      <div class="field-group">
        <label>Organization / Project Site (optional)</label>
        <input type="text" class="input int-org" value="${escapeHtml(intern.organization)}" placeholder="e.g. Industrial Power Plant" />
      </div>
      <div class="field-group no-margin-bottom">
        <label>Responsibilities &amp; Experience (one per line)</label>
        <textarea class="input textarea int-bullets" rows="3" placeholder="Assisted senior engineers with inspections&#10;Followed workplace safety standards">${escapeHtml(intern.bullets)}</textarea>
      </div>
    `;
    card.querySelector('.int-role').addEventListener('input', (e) => {
      resumeData.internships[index].role = e.target.value;
      saveData();
    });
    card.querySelector('.int-dur').addEventListener('input', (e) => {
      resumeData.internships[index].duration = e.target.value;
      saveData();
    });
    card.querySelector('.int-org').addEventListener('input', (e) => {
      resumeData.internships[index].organization = e.target.value;
      saveData();
    });
    card.querySelector('.int-bullets').addEventListener('input', (e) => {
      resumeData.internships[index].bullets = e.target.value;
      saveData();
    });
    card.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData.internships.splice(index, 1);
      saveData();
      renderInternshipsEditor();
    });
    container.appendChild(card);
  });
}

document.getElementById('addInternBtn').addEventListener('click', () => {
  resumeData.internships.push({ role: '', organization: '', duration: '', bullets: '' });
  saveData();
  renderInternshipsEditor();
});

function renderAchievementsEditor() {
  const container = document.getElementById('achievementList');
  container.innerHTML = '';
  resumeData.achievements.forEach((ach, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.innerHTML = `
      <div class="dynamic-card-header">
        <strong>Achievement #${index + 1}</strong>
        <button type="button" class="remove-btn">Remove</button>
      </div>
      <div class="field-group">
        <label>Title / Award (optional)</label>
        <input type="text" class="input ach-title" value="${escapeHtml(ach.title)}" placeholder="e.g. Workplace Safety Award" />
      </div>
      <div class="field-group no-margin-bottom">
        <label>Description</label>
        <textarea class="input textarea ach-desc" rows="3" placeholder="Describe what you achieved or contributed...">${escapeHtml(ach.description)}</textarea>
      </div>
    `;
    card.querySelector('.ach-title').addEventListener('input', (e) => {
      resumeData.achievements[index].title = e.target.value;
      saveData();
    });
    card.querySelector('.ach-desc').addEventListener('input', (e) => {
      resumeData.achievements[index].description = e.target.value;
      saveData();
    });
    card.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData.achievements.splice(index, 1);
      saveData();
      renderAchievementsEditor();
    });
    container.appendChild(card);
  });
}

document.getElementById('addAchievementBtn').addEventListener('click', () => {
  resumeData.achievements.push({ title: '', description: '' });
  saveData();
  renderAchievementsEditor();
});

function renderReferencesEditor() {
  const container = document.getElementById('referenceList');
  container.innerHTML = '';
  resumeData.references.forEach((ref, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-card';
    card.innerHTML = `
      <div class="dynamic-card-header">
        <strong>Reference #${index + 1}</strong>
        <button type="button" class="remove-btn">Remove</button>
      </div>
      <div class="grid-2">
        <div class="field-group">
          <label>Full Name</label>
          <input type="text" class="input ref-name" value="${escapeHtml(ref.name)}" placeholder="e.g. Jane Doe" />
        </div>
        <div class="field-group">
          <label>Job Title / Role</label>
          <input type="text" class="input ref-title" value="${escapeHtml(ref.title)}" placeholder="e.g. HR Manager" />
        </div>
        <div class="field-group">
          <label>Company / Institution (optional)</label>
          <input type="text" class="input ref-org" value="${escapeHtml(ref.org)}" placeholder="e.g. ABC Company Ltd" />
        </div>
        <div class="field-group">
          <label>Phone Number (optional)</label>
          <input type="text" class="input ref-phone" value="${escapeHtml(ref.phone)}" placeholder="e.g. +675 7000 0000" />
        </div>
      </div>
      <div class="field-group no-margin-bottom">
        <label>Email Address (optional)</label>
        <input type="email" class="input ref-email" value="${escapeHtml(ref.email)}" placeholder="e.g. reference@example.com" />
      </div>
    `;
    card.querySelector('.ref-name').addEventListener('input', (e) => {
      resumeData.references[index].name = e.target.value;
      saveData();
    });
    card.querySelector('.ref-title').addEventListener('input', (e) => {
      resumeData.references[index].title = e.target.value;
      saveData();
    });
    card.querySelector('.ref-org').addEventListener('input', (e) => {
      resumeData.references[index].org = e.target.value;
      saveData();
    });
    card.querySelector('.ref-phone').addEventListener('input', (e) => {
      resumeData.references[index].phone = e.target.value;
      saveData();
    });
    card.querySelector('.ref-email').addEventListener('input', (e) => {
      resumeData.references[index].email = e.target.value;
      saveData();
    });
    card.querySelector('.remove-btn').addEventListener('click', () => {
      resumeData.references.splice(index, 1);
      saveData();
      renderReferencesEditor();
    });
    container.appendChild(card);
  });
}

document.getElementById('addRefBtn').addEventListener('click', () => {
  resumeData.references.push({ name: '', title: '', org: '', phone: '', email: '' });
  saveData();
  renderReferencesEditor();
});

/* ==================== ORGANISE PAGES & CV COLORS PANEL ==================== */
function renderOrganisePanel() {
  document.getElementById('pageCountLabel').textContent = resumeData.pageCount;
  document.getElementById('removePageBtn').disabled = resumeData.pageCount <= 1;

  const list = document.getElementById('organiseSectionList');
  list.innerHTML = '';

  resumeData.sectionLayout.forEach((sec, index) => {
    const row = document.createElement('div');
    row.className = 'org-row';

    let pageOptionsHtml = '';
    for (let p = 1; p <= resumeData.pageCount; p++) {
      pageOptionsHtml += `<option value="${p}" ${sec.page === p ? 'selected' : ''}>Page ${p}</option>`;
    }

    row.innerHTML = `
      <div class="org-row-left">
        <input type="checkbox" class="org-vis" ${sec.visible ? 'checked' : ''} title="Show / Hide section" />
        <span>${escapeHtml(sec.title)}</span>
      </div>
      <div class="org-row-controls">
        <select class="page-select">${pageOptionsHtml}</select>
        <button type="button" class="btn btn-outline btn-sm move-up" ${index === 0 ? 'disabled' : ''}>↑ Up</button>
        <button type="button" class="btn btn-outline btn-sm move-down" ${index === resumeData.sectionLayout.length - 1 ? 'disabled' : ''}>↓ Down</button>
        ${sec.custom ? `<button type="button" class="remove-btn del-custom">Delete</button>` : ''}
      </div>
    `;

    row.querySelector('.org-vis').addEventListener('change', (e) => {
      resumeData.sectionLayout[index].visible = e.target.checked;
      saveData();
    });

    row.querySelector('.page-select').addEventListener('change', (e) => {
      resumeData.sectionLayout[index].page = Number(e.target.value);
      saveData();
    });

    row.querySelector('.move-up').addEventListener('click', () => {
      if (index === 0) return;
      const temp = resumeData.sectionLayout[index - 1];
      resumeData.sectionLayout[index - 1] = resumeData.sectionLayout[index];
      resumeData.sectionLayout[index] = temp;
      saveData();
      renderOrganisePanel();
    });

    row.querySelector('.move-down').addEventListener('click', () => {
      if (index >= resumeData.sectionLayout.length - 1) return;
      const temp = resumeData.sectionLayout[index + 1];
      resumeData.sectionLayout[index + 1] = resumeData.sectionLayout[index];
      resumeData.sectionLayout[index] = temp;
      saveData();
      renderOrganisePanel();
    });

    if (sec.custom) {
      row.querySelector('.del-custom').addEventListener('click', () => {
        delete resumeData.customSections[sec.id];
        resumeData.sectionLayout.splice(index, 1);
        saveData();
        renderOrganisePanel();
      });
    }

    list.appendChild(row);
  });

  const customSecs = resumeData.sectionLayout.filter((s) => s.custom);
  const customWrap = document.getElementById('customSectionsWrapper');
  const customList = document.getElementById('customSectionsEditorList');
  customList.innerHTML = '';

  if (customSecs.length) {
    customWrap.classList.remove('hidden');
    customSecs.forEach((sec) => {
      const content = resumeData.customSections[sec.id] || { heading: sec.title, body: '' };
      const card = document.createElement('div');
      card.className = 'dynamic-card';
      card.innerHTML = `
        <div class="field-group">
          <label>Custom Section Heading</label>
          <input type="text" class="input cs-head" value="${escapeHtml(content.heading)}" placeholder="e.g. Certifications / Volunteer Work" />
        </div>
        <div class="field-group no-margin-bottom">
          <label>Items or Paragraphs (one per line)</label>
          <textarea class="input textarea cs-body" rows="3" placeholder="Enter bullet points or paragraphs...">${escapeHtml(content.body)}</textarea>
        </div>
      `;
      card.querySelector('.cs-head').addEventListener('input', (e) => {
        sec.title = e.target.value || 'Custom Section';
        resumeData.customSections[sec.id].heading = e.target.value;
        saveData();
      });
      card.querySelector('.cs-body').addEventListener('input', (e) => {
        resumeData.customSections[sec.id].body = e.target.value;
        saveData();
      });
      customList.appendChild(card);
    });
  } else {
    customWrap.classList.add('hidden');
  }

  syncColorInputs();
}

document.getElementById('addPageBtn').addEventListener('click', () => {
  resumeData.pageCount += 1;
  saveData();
  renderOrganisePanel();
});

document.getElementById('removePageBtn').addEventListener('click', () => {
  if (resumeData.pageCount <= 1) return;
  resumeData.pageCount -= 1;
  resumeData.sectionLayout.forEach((sec) => {
    if (sec.page > resumeData.pageCount) sec.page = resumeData.pageCount;
  });
  saveData();
  renderOrganisePanel();
});

document.getElementById('addCustomSectionBtn').addEventListener('click', () => {
  const id = 'custom_' + Date.now();
  const targetPage = resumeData.pageCount;
  resumeData.customSections[id] = { heading: 'Additional Section', body: '' };
  resumeData.sectionLayout.push({
    id,
    title: 'Additional Section',
    page: targetPage,
    visible: true,
    custom: true
  });
  saveData();
  renderOrganisePanel();
});

/* ==================== CV & FONT COLOR CUSTOMIZER ==================== */
function syncColorInputs() {
  const c = resumeData.colors;
  document.getElementById('clrBanner').value = c.banner;
  document.getElementById('clrSidebarBg').value = c.sidebarBg;
  document.getElementById('clrHeading').value = c.heading;
  document.getElementById('clrAccent').value = c.accent;
  document.getElementById('clrBodyText').value = c.bodyText;
  document.getElementById('clrSidebarText').value = c.sidebarText;
  const sel = document.getElementById('cvThemeSelect');
  sel.value = ['blue', 'orange', 'red', 'green', 'dark'].includes(resumeData.themePreset) ? resumeData.themePreset : 'custom';
}

function applyColorPreset(presetKey) {
  if (!COLOR_PRESETS[presetKey]) return;
  resumeData.themePreset = presetKey;
  resumeData.colors = { ...COLOR_PRESETS[presetKey] };
  saveData();
  syncColorInputs();
  if (!document.getElementById('preview-view').classList.contains('hidden')) {
    renderResume();
  }
}

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyColorPreset(btn.dataset.preset));
});

document.getElementById('resetColorsBtn').addEventListener('click', () => applyColorPreset('blue'));

const COLOR_MAP = {
  clrBanner: 'banner',
  clrSidebarBg: 'sidebarBg',
  clrHeading: 'heading',
  clrAccent: 'accent',
  clrBodyText: 'bodyText',
  clrSidebarText: 'sidebarText'
};

Object.keys(COLOR_MAP).forEach((domId) => {
  document.getElementById(domId).addEventListener('input', (e) => {
    const key = COLOR_MAP[domId];
    resumeData.colors[key] = e.target.value;
    if (key === 'banner') resumeData.colors.bannerEnd = e.target.value;
    resumeData.themePreset = 'custom';
    saveData();
    document.getElementById('cvThemeSelect').value = 'custom';
  });
});

document.getElementById('cvThemeSelect').addEventListener('change', (e) => {
  if (e.target.value !== 'custom') {
    applyColorPreset(e.target.value);
  }
});

/* ==================== POPULATE FORM ==================== */
function populateFormFields() {
  SIMPLE_FIELDS.forEach((key) => {
    const el = document.getElementById(key);
    if (el) el.value = resumeData[key] || '';
  });

  document.getElementById('photoUrlInput').value =
    resumeData.rawPhotoUrl && !resumeData.rawPhotoUrl.startsWith('data:') ? resumeData.rawPhotoUrl : '';
  document.getElementById('autoReplaceBgChk').checked = resumeData.photoReplaceBg !== false;
  document.getElementById('bgToleranceSlider').value = resumeData.bgTolerance || 48;
  updatePhotoPreview();

  renderHeaderTagsEditor();
  renderKeyValueEditor('personalExtraList', 'personalExtras', 'e.g. Nationality', 'e.g. Papua New Guinean');
  renderKeyValueEditor('contactExtraList', 'contactExtras', 'e.g. Email / WhatsApp', 'e.g. yourname@email.com');
  renderSimpleListEditor('skillsList', 'skills', 'Enter a skill...');
  renderSimpleListEditor('languagesList', 'languages', 'Enter a language...');
  renderSimpleListEditor('hobbiesList', 'hobbies', 'Enter a hobby...');
  renderSidebarGroupsEditor();
  renderProfileExtrasEditor();
  renderEducationEditor();
  renderEmploymentEditor();
  renderInternshipsEditor();
  renderAchievementsEditor();
  renderReferencesEditor();
  renderOrganisePanel();
}

/* ==================== RENDER MULTI-LAYOUT CV PREVIEW ==================== */
function buildSectionHtml(sectionObj) {
  const d = resumeData;
  const c = d.colors;

  if (sectionObj.id === 'profile') {
    const profileExtrasHtml = (d.profileExtras || [])
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p class="profile-text" style="color:${c.bodyText};">${escapeHtml(p)}</p>`)
      .join('');
    return `
      <section class="main-section">
        <div class="section-heading-right">
          <span class="icon-circle">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Profile</h2>
        </div>
        <p class="profile-text" style="color:${c.bodyText};">${d.profileSummary ? escapeHtml(d.profileSummary) : '<span class="empty-hint">No profile summary entered yet</span>'}</p>
        ${profileExtrasHtml}
      </section>`;
  }

  if (sectionObj.id === 'education') {
    const filteredEdu = d.education.filter((e) => e.institution || e.year || e.qualification);
    const eduRowsHtml = filteredEdu.length
      ? filteredEdu
          .map(
            (e) => `
            <tr>
              <td style="background-color:${c.tableRow}; color:${c.bodyText};">${escapeHtml(e.institution)}</td>
              <td style="background-color:${c.tableRow}; color:${c.bodyText};">${escapeHtml(e.year)}</td>
              <td style="background-color:${c.tableRow}; color:${c.bodyText};">${escapeHtml(e.qualification)}</td>
            </tr>`
          )
          .join('')
      : `<tr><td colspan="3" class="empty-hint" style="background-color:${c.tableRow}; text-align:center;">No education entries added yet</td></tr>`;
    return `
      <section class="main-section">
        <div class="section-heading-right">
          <span class="icon-plain">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#000000">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 13.72L4.74 12.76 4 13.17V17c0 2.21 3.58 4 8 4s8-1.79 8-4v-3.83l-.74-.41L12 16.72z"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Education</h2>
        </div>
        <table class="edu-table">
          <thead>
            <tr>
              <th style="width: 40%;">Institution</th>
              <th style="width: 24%;">Year of Study</th>
              <th style="width: 36%;">Qualification</th>
            </tr>
          </thead>
          <tbody>${eduRowsHtml}</tbody>
        </table>
      </section>`;
  }

  if (sectionObj.id === 'employment') {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const filteredJobs = d.employment.filter((j) => j.company || j.duties);
    const jobsHtml = filteredJobs.length
      ? filteredJobs
          .map((j, idx) => {
            const dutiesHtml = linesToArray(j.duties).map((t) => `<li style="color:${c.bodyText};">${escapeHtml(t)}</li>`).join('');
            const prefix = letters[idx] ? `${letters[idx]}.) ` : '';
            return `
              <div class="job-block">
                <div class="job-header" style="color:${c.accent};">
                  <span>${prefix}${escapeHtml(j.company)}</span>
                  <span class="duration">${escapeHtml(j.duration)}</span>
                </div>
                <ul class="job-sublist">
                  <li style="color:${c.bodyText};">
                    ${escapeHtml(j.intro || 'Responsibilities:')}
                    ${dutiesHtml ? `<ul class="check-list">${dutiesHtml}</ul>` : ''}
                  </li>
                </ul>
              </div>`;
          })
          .join('')
      : `<p class="empty-hint">No employment entries added yet</p>`;
    return `
      <section class="main-section">
        <div class="section-heading-right">
          <span class="icon-plain">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#000000">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Employment</h2>
        </div>
        ${d.employmentRole ? `<p class="role-title" style="color:${c.bodyText};">${escapeHtml(d.employmentRole)}</p>` : ''}
        ${jobsHtml}
      </section>`;
  }

  if (sectionObj.id === 'internships') {
    const filteredInterns = (d.internships || []).filter((i) => i.role || i.organization || i.bullets);
    const internsHtml = filteredInterns.length
      ? filteredInterns
          .map((intern) => {
            const bulletsHtml = linesToArray(intern.bullets).map((b) => `<li style="color:${c.bodyText};">${escapeHtml(b)}</li>`).join('');
            const meta = [intern.organization, intern.duration].filter(Boolean).join(' • ');
            return `
              <div class="internship-block">
                ${intern.role ? `<p class="role-title" style="color:${c.bodyText};">${escapeHtml(intern.role)}</p>` : ''}
                ${meta ? `<p class="intern-meta" style="color:${c.accent};">${escapeHtml(meta)}</p>` : ''}
                ${bulletsHtml ? `<ul class="arrow-list">${bulletsHtml}</ul>` : ''}
              </div>`;
          })
          .join('')
      : `<p class="empty-hint" style="padding-left:16px;">No internship entries added yet</p>`;
    return `
      <section class="main-section">
        <div class="section-heading-right">
          <span class="icon-plain">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#000000">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Internships</h2>
        </div>
        ${internsHtml}
      </section>`;
  }

  if (sectionObj.id === 'achievement') {
    const filteredAchievements = (d.achievements || []).filter((a) => a.title || a.description);
    const achievementsHtml = filteredAchievements.length
      ? filteredAchievements
          .map(
            (a) => `
            <div class="achievement-item">
              ${a.title ? `<h3 style="color:${c.accent};">${escapeHtml(a.title)}</h3>` : ''}
              ${a.description ? `<p class="achievement-text" style="color:${c.bodyText};">${escapeHtml(a.description)}</p>` : ''}
            </div>`
          )
          .join('')
      : `<p class="empty-hint" style="padding-left:16px;">No achievements added yet</p>`;
    return `
      <section class="main-section">
        <div class="section-heading-right">
          <span class="icon-plain">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#000000">
              <path d="M12 2l2.1 2.1 2.9-.4.9 2.8 2.5 1.5-.9 2.8 1.5 2.5-2.1 2.1.4 2.9-2.8.9-1.5 2.5-2.8-.9L12 22l-2.1-2.1-2.9.4-.9-2.8-2.5-1.5.9-2.8L3 10.7l2.1-2.1-.4-2.9 2.8-.9L9 2.3l2.8.9L12 2zm-1 12l5-5-1.4-1.4L11 11.2 9.4 9.6 8 11l3 3z"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Achievement</h2>
        </div>
        ${achievementsHtml}
      </section>`;
  }

  if (sectionObj.id === 'references') {
    const filteredRefs = d.references.filter((r) => r.name || r.title || r.email || r.phone);
    const refsHtml = filteredRefs.length
      ? filteredRefs
          .map(
            (r) => `
            <li class="ref-item" style="color:${c.bodyText};">
              <span class="name">${escapeHtml(r.name)}</span>${r.title ? ` - ${escapeHtml(r.title)}` : ''}<br />
              ${r.org ? `<div class="ref-indent">${escapeHtml(r.org)}</div>` : ''}
              ${r.phone ? `<div class="ref-indent"><span class="phone-label" style="color:${c.accent};">PH#:</span> <strong>${escapeHtml(r.phone)}</strong></div>` : ''}
              ${
                r.email
                  ? `<div class="ref-indent"><span class="email-label" style="color:${c.accent};">Email:</span> <a href="mailto:${escapeHtml(r.email)}" style="color:${c.accent};">${escapeHtml(r.email)}</a></div>`
                  : ''
              }
            </li>`
          )
          .join('')
      : `<p class="empty-hint">No references added yet</p>`;
    return `
      <section class="main-section">
        <div class="section-heading-right">
          <span class="icon-plain">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#000000">
              <rect x="4" y="4" width="12" height="16" rx="1"/>
              <circle cx="15" cy="9" r="4" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
              <line x1="12" y1="12" x2="9" y2="15" stroke="#ffffff" stroke-width="1.5"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">References:</h2>
        </div>
        <p class="ref-intro" style="color:${c.heading};">${escapeHtml(d.refIntro)}</p>
        <ul class="ref-list">${refsHtml}</ul>
      </section>`;
  }

  if (sectionObj.custom) {
    const custom = d.customSections[sectionObj.id] || { heading: sectionObj.title, body: '' };
    const items = linesToArray(custom.body);
    const bodyHtml = items.length
      ? `<ul class="arrow-list">${items.map((i) => `<li style="color:${c.bodyText};">${escapeHtml(i)}</li>`).join('')}</ul>`
      : `<p class="empty-hint">No content added yet</p>`;
    return `
      <section class="main-section">
        <div class="section-heading-right">
          <span class="icon-circle">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>
          </span>
          <h2 style="color:${c.heading};">${escapeHtml(custom.heading || sectionObj.title)}</h2>
        </div>
        <div style="padding-left:14px;">${bodyHtml}</div>
      </section>`;
  }

  return '';
}

function buildSidebarInnerContent() {
  const d = resumeData;
  const c = d.colors;

  const personalExtrasHtml = (d.personalExtras || [])
    .filter((item) => item.label || item.value)
    .map((item) => `<p style="color:${c.sidebarText};">${escapeHtml(item.label ? item.label.toUpperCase() + ': ' : '')}<strong>${escapeHtml(item.value)}</strong></p>`)
    .join('');

  const addressHtml = escapeHtml(d.postalAddress).replace(/\n/g, '<br />');
  const contactExtrasHtml = (d.contactExtras || [])
    .filter((item) => item.label || item.value)
    .map((item) => `<p style="color:${c.sidebarText};"><strong>${escapeHtml(item.label ? item.label.toUpperCase() + ': ' : '')}</strong>${escapeHtml(item.value)}</p>`)
    .join('');

  const skillsHtml = (d.skills || []).map((s) => s.trim()).filter(Boolean).map((s) => `<li style="color:${c.sidebarText};">${escapeHtml(s)}</li>`).join('');
  const languagesHtml = (d.languages || []).map((l) => l.trim()).filter(Boolean).map((l) => `<li style="color:${c.sidebarText};">${escapeHtml(l)}</li>`).join('');
  const hobbiesHtml = (d.hobbies || []).map((h) => h.trim()).filter(Boolean).map((h) => `<li style="color:${c.sidebarText};">${escapeHtml(h)}</li>`).join('');

  const extraSidebarHtml = (d.sidebarGroups || [])
    .filter((g) => g.title || linesToArray(g.items).length)
    .map((g) => {
      const items = linesToArray(g.items).map((i) => `<li style="color:${c.sidebarText};">${escapeHtml(i)}</li>`).join('');
      return `
        <section class="sidebar-section">
          <div class="section-heading-left normal-case">
            <span class="icon-plain">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/></svg>
            </span>
            <h2 style="color:${c.heading};">${escapeHtml(g.title || 'Additional Info')}</h2>
          </div>
          <ul class="diamond-list indented-list">${items}</ul>
        </section>`;
    })
    .join('');

  return `
    <div class="sidebar-content">
      <section class="sidebar-section">
        <div class="section-heading-left">
          <span class="icon-circle">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Personal Details:</h2>
        </div>
        <div class="detail-list">
          <p style="color:${c.sidebarText};">GIVEN NAME: <strong>${escapeHtml(d.givenName || '—')}</strong></p>
          <p style="color:${c.sidebarText};">SURNAME: <strong>${escapeHtml(d.surname || '—')}</strong></p>
          <p style="color:${c.sidebarText};">DATE OF BIRTH: <strong>${escapeHtml(d.dob || '—')}</strong></p>
          <p style="color:${c.sidebarText};">MARITAL STATUS: <strong>${escapeHtml(d.maritalStatus || '—')}</strong></p>
          <p style="color:${c.sidebarText};">DISTRICT: <strong>${escapeHtml(d.district || '—')}</strong></p>
          <p style="color:${c.sidebarText};">PROVINCE: <strong>${escapeHtml(d.province || '—')}</strong></p>
          ${d.religion ? `<p style="color:${c.sidebarText};"><strong>RELIGIOUS: ${escapeHtml(d.religion)}</strong></p>` : ''}
          ${personalExtrasHtml}
        </div>
      </section>

      <section class="sidebar-section">
        <div class="section-heading-left">
          <span class="icon-circle">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Contact Details:</h2>
        </div>
        ${addressHtml ? `<p class="address-label" style="color:${c.sidebarText};">POSTAL ADDRESS:</p><p class="address-block" style="color:${c.sidebarText};">${addressHtml}</p>` : ''}
        <div class="detail-list">
          ${d.phone1 ? `<p style="color:${c.sidebarText};">CONTACT-NUMBER: - ${escapeHtml(d.phone1)}</p>` : ''}
          ${d.phone2 ? `<p class="phone-indent" style="color:${c.sidebarText};">- ${escapeHtml(d.phone2)}</p>` : ''}
          ${contactExtrasHtml}
        </div>
      </section>

      <section class="sidebar-section">
        <div class="section-heading-left normal-case">
          <span class="icon-plain">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="4.5" y1="7" x2="19.5" y2="7"/><line x1="4.5" y1="17" x2="19.5" y2="17"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Skills</h2>
        </div>
        <ul class="diamond-list indented-list">${skillsHtml || '<li class="empty-hint">No skills added</li>'}</ul>
      </section>

      <section class="sidebar-section">
        <div class="section-heading-left normal-case">
          <span class="icon-plain">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="4.5" y1="7" x2="19.5" y2="7"/><line x1="4.5" y1="17" x2="19.5" y2="17"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Languages</h2>
        </div>
        <ul class="diamond-list indented-list">${languagesHtml || '<li class="empty-hint">No languages added</li>'}</ul>
      </section>

      <section class="sidebar-section hobbies-box">
        <div class="section-heading-left normal-case">
          <span class="icon-plain">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <rect x="3" y="3" width="18" height="18" rx="3" fill="${c.accent}"/>
              <circle cx="12" cy="12" r="4" fill="#ffffff"/>
            </svg>
          </span>
          <h2 style="color:${c.heading};">Hobbies</h2>
        </div>
        <ul class="diamond-list">${hobbiesHtml || '<li class="empty-hint" style="font-weight:normal;">No hobbies added</li>'}</ul>
      </section>

      ${extraSidebarHtml}
    </div>
  `;
}

function renderResume() {
  const cv = document.getElementById('cv-content');
  const d = resumeData;
  const c = d.colors;
  const layout = d.layoutType || 'left-curved';

  cv.style.fontFamily = d.fontFamily || '"Calibri", "Segoe UI", Arial, sans-serif';

  const photoSrc = d.photoUrl || NEUTRAL_AVATAR_SVG;
  const photoBgCss = d.photoBg === 'original' ? '#e2e8f0' : getPhotoBgCss(d.photoBg);
  const fullNameDisplay = [d.givenName, d.surname].filter(Boolean).join(' ') || (d.resumeTitle || 'Resume');

  const headerTagsHtml = (d.headerTags || [])
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => `<p class="header-subtitle">${escapeHtml(t)}</p>`)
    .join('');

  const sidebarInner = buildSidebarInnerContent();
  const bannerClass = layout === 'left-straight' || layout === 'right-sidebar' ? 'top-banner straight-banner' : 'top-banner';

  const pageOneSidebarHtml = layout === 'modern-split'
    ? `
      <aside class="sidebar" style="background-color:${c.sidebarBg}; color:${c.sidebarText}; border-right: 3px solid ${c.banner};">
        <div style="text-align:center; padding-top:16px;">
          <h1 style="color:${c.heading}; font-size:20px; font-weight:800;">${escapeHtml(d.resumeTitle || 'Resume')}</h1>
          ${headerTagsHtml ? `<div style="color:${c.accent}; font-size:12px;">${headerTagsHtml}</div>` : ''}
        </div>
        <div class="profile-pic-wrapper modern-avatar" style="background:${photoBgCss}; border-color:${c.banner};">
          <img src="${escapeHtml(photoSrc)}" crossorigin="anonymous" alt="Profile Photo" />
        </div>
        ${sidebarInner}
      </aside>
    `
    : `
      <aside class="sidebar" style="background-color:${c.sidebarBg}; color:${c.sidebarText};">
        <div class="${bannerClass}" style="background: linear-gradient(135deg, ${c.banner} 0%, ${c.bannerEnd} 100%);">
          <div class="corner-star"></div>
          <div class="corner-dots"><span></span><span></span><span></span><span></span></div>
          <h1>${escapeHtml(d.resumeTitle || 'Resume')}</h1>
          ${headerTagsHtml}
        </div>
        <div class="profile-pic-wrapper" style="background: ${photoBgCss};">
          <img src="${escapeHtml(photoSrc)}" crossorigin="anonymous" alt="Profile Photo" />
        </div>
        ${sidebarInner}
      </aside>
    `;

  let pagesHtml = '';
  for (let p = 1; p <= d.pageCount; p++) {
    const isLast = p === d.pageCount;
    const pageSections = d.sectionLayout.filter((s) => s.visible && s.page === p);
    const mainSectionsHtml = pageSections.length
      ? pageSections.map((sec) => buildSectionHtml(sec)).join('')
      : `<p class="empty-hint">Page ${p} has no sections assigned yet. Go to "Organise Pages &amp; Colors" to assign sections here.</p>`;

    if (layout === 'top-header' && p === 1) {
      pagesHtml += `
        <div class="page layout-top-header ${isLast ? '' : 'page-break'}">
          <div class="top-hero-band" style="background: linear-gradient(135deg, ${c.banner} 0%, ${c.bannerEnd} 100%);">
            <div class="profile-pic-wrapper" style="background: ${photoBgCss};">
              <img src="${escapeHtml(photoSrc)}" crossorigin="anonymous" alt="Profile Photo" />
            </div>
            <div>
              <h1 style="font-size:26px; font-weight:800;">${escapeHtml(fullNameDisplay)}</h1>
              <p style="font-size:14px; opacity:0.95;">${escapeHtml(d.resumeTitle || 'Resume')}</p>
              ${headerTagsHtml}
            </div>
          </div>
          <div class="top-body-cols">
            <aside class="sidebar" style="background-color:${c.sidebarBg}; color:${c.sidebarText}; padding-top:18px;">
              ${sidebarInner}
            </aside>
            <main class="main">${mainSectionsHtml}</main>
          </div>
        </div>
      `;
    } else if (layout === 'right-sidebar') {
      const sidebarHtml = p === 1 ? pageOneSidebarHtml : `<aside class="sidebar" style="background-color:${c.sidebarBg};"></aside>`;
      pagesHtml += `
        <div class="page layout-right-sidebar ${isLast ? '' : 'page-break'}">
          <main class="main">${mainSectionsHtml}</main>
          ${sidebarHtml}
        </div>
      `;
    } else {
      const sidebarHtml = p === 1 ? pageOneSidebarHtml : `<aside class="sidebar" style="background-color:${c.sidebarBg};"></aside>`;
      const extraClass = layout === 'modern-split' ? 'layout-modern-split' : '';
      const topBorder = layout === 'modern-split' ? `style="border-top: 8px solid ${c.banner};"` : '';
      pagesHtml += `
        <div class="page ${extraClass} ${isLast ? '' : 'page-break'}" ${topBorder}>
          ${sidebarHtml}
          <main class="main">${mainSectionsHtml}</main>
        </div>
      `;
    }
  }

  cv.innerHTML = pagesHtml;
}

/* ==================== RESPONSIVE PREVIEW SCALING ==================== */
function scalePreviewToFit() {
  const cvContent = document.getElementById('cv-content');
  const wrapper = document.querySelector('.cv-wrapper');
  const previewView = document.getElementById('preview-view');
  if (!cvContent || !wrapper || previewView.classList.contains('hidden')) return;

  cvContent.style.transform = '';
  cvContent.style.transformOrigin = '';
  cvContent.style.marginBottom = '';

  const availableWidth = wrapper.clientWidth - 24;
  const naturalWidth = cvContent.offsetWidth;

  if (naturalWidth > 0 && availableWidth < naturalWidth) {
    const scale = availableWidth / naturalWidth;
    cvContent.style.transform = `scale(${scale})`;
    cvContent.style.transformOrigin = 'top left';
    const naturalHeight = cvContent.offsetHeight;
    cvContent.style.marginBottom = `-${Math.round(naturalHeight * (1 - scale))}px`;
  }
}

window.addEventListener('resize', scalePreviewToFit);

/* ==================== PREVIEW & ACTIONS ==================== */
function openPreview() {
  renderResume();
  document.getElementById('appHeader').classList.add('hidden');
  document.getElementById('welcome-view').classList.add('hidden');
  document.getElementById('templates-view').classList.add('hidden');
  document.getElementById('editor-view').classList.add('hidden');
  document.getElementById('preview-view').classList.remove('hidden');
  closeDrawer();
  requestAnimationFrame(scalePreviewToFit);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('previewBtn').addEventListener('click', openPreview);
document.getElementById('bottomPreviewBtn').addEventListener('click', openPreview);
document.getElementById('drawerPreviewBtn').addEventListener('click', openPreview);
document.getElementById('backToEditBtn').addEventListener('click', () => openEditor(activeSection));
document.getElementById('printBtn').addEventListener('click', () => window.print());

document.getElementById('clearAllBtn').addEventListener('click', () => {
  if (!confirm('Clear all fields and reset to a blank resume?')) return;
  resumeData = clone(BLANK_DATA);
  saveData();
  populateFormFields();
  if (!document.getElementById('preview-view').classList.contains('hidden')) {
    renderResume();
    scalePreviewToFit();
  }
  showToast('All fields cleared to a blank template.');
});

/* ==================== PDF DOWNLOAD ==================== */
async function downloadAsPdf() {
  const cvContent = document.getElementById('cv-content');
  const topBtn = document.getElementById('downloadPdfBtn');
  const bottomBtn = document.getElementById('bottomDownloadPdfBtn');
  const topText = topBtn.querySelector('span');
  const bottomText = bottomBtn.querySelector('span');

  if (typeof html2pdf === 'undefined') {
    window.print();
    return;
  }

  const fullName = [resumeData.givenName, resumeData.surname]
    .filter(Boolean)
    .join('_')
    .replace(/\s+/g, '_') || 'My';

  topBtn.disabled = true;
  bottomBtn.disabled = true;
  topText.textContent = 'Generating PDF...';
  bottomText.textContent = 'Generating PDF...';

  const prevTransform = cvContent.style.transform;
  const prevOrigin = cvContent.style.transformOrigin;
  const prevMarginBottom = cvContent.style.marginBottom;
  cvContent.style.transform = '';
  cvContent.style.transformOrigin = '';
  cvContent.style.marginBottom = '';
  cvContent.classList.add('exporting');

  const options = {
    margin: 0,
    filename: `${fullName}_Resume.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['css', 'legacy'] }
  };

  try {
    await html2pdf().set(options).from(cvContent).save();
  } catch (err) {
    window.print();
  } finally {
    cvContent.classList.remove('exporting');
    cvContent.style.transform = prevTransform;
    cvContent.style.transformOrigin = prevOrigin;
    cvContent.style.marginBottom = prevMarginBottom;
    scalePreviewToFit();
    topBtn.disabled = false;
    bottomBtn.disabled = false;
    topText.textContent = 'Download as PDF';
    bottomText.textContent = 'Download as PDF';
  }
}

document.getElementById('downloadPdfBtn').addEventListener('click', downloadAsPdf);
document.getElementById('bottomDownloadPdfBtn').addEventListener('click', downloadAsPdf);

/* ==================== INIT ==================== */
populateFormFields();
switchSection('photo');
openWelcome();