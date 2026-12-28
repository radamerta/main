/* ==========================================================================
   [00] RADAMERTA CORE SCRIPT — BAGIAN 1 DARI 2 (PRESET, MENU & INTERAKSI)
   Daftar Isi Bagian 1:
   - [01] Konfigurasi 9 Preset Warna, 9 Font & 9 Bahasa Penuh
   - [02] Pembaca Pengaturan Default dari Tata Letak (#sec-custom-top)
   - [03] Helper Grafik SVG Inline (Logo, Hero, & Avatar Portrait)
   - [04] Section 0A & 3: Preloader, Verifikasi Keygen Blog & Asset URL
   - [05] Pengelola Tema Warna, Tipografi Dinamis, Bahasa & Dark/Light Mode
   - [06] Panel Preset Accordion (Baris 1 Full | 4 Kiri & 4 Kanan di Mobile)
   - [07] Menu Desktop Memanjang ke Bawah, Menu Mobile Menyamping di Card,
          Search Bar & Logika Klik Sembarang Tempat (Tutup Otomatis)
   ========================================================================== */

/* ==========================================================================
   [01] KONFIGURASI 9 PRESET WARNA, 9 FONT & 9 BAHASA PENUH
   ========================================================================== */
const COLOR_PRESETS = [
  { id: "samudra", name: "Samudra Akademik", primary: "#1D4ED8", accent: "#0284C7", isDefault: true },
  { id: "biru-emas", name: "Biru Emas", primary: "#1E3A8A", accent: "#D97706" },
  { id: "zamrud", name: "Zamrud", primary: "#047857", accent: "#0D9488" },
  { id: "indigo", name: "Indigo", primary: "#4338CA", accent: "#7C3AED" },
  { id: "marun", name: "Marun", primary: "#9F1239", accent: "#EA580C" },
  { id: "arang", name: "Arang", primary: "#334155", accent: "#2563EB" },
  { id: "toska", name: "Toska", primary: "#0F766E", accent: "#0891B2" },
  { id: "ungu", name: "Ungu Royal", primary: "#6D28D9", accent: "#C026D3" },
  { id: "cokelat", name: "Cokelat Arsip", primary: "#92400E", accent: "#D97706" }
];

const FONT_PRESETS = [
  {
    id: "main",
    name: "Default Tema",
    sublabel: "Plus Jakarta Sans & Inter",
    gf: "Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;600;700",
    h1: { font: "Plus Jakarta Sans", scale: 1, weight: 700 },
    sub: { font: "Plus Jakarta Sans", scale: 1, weight: 600 },
    body: { font: "Inter", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 }
  },
  {
    id: "fokus-minimalis",
    name: "Fokus Minimalis",
    gf: "Exo+2:wght@600;700&family=DM+Sans:wght@400;600;700",
    h1: { font: "Exo 2", scale: 1, weight: 700 },
    sub: { font: "Exo 2", scale: 1, weight: 600 },
    body: { font: "DM Sans", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 }
  },
  {
    id: "jurnal-klasik",
    name: "Jurnal Klasik",
    gf: "Lora:wght@600;700&family=Source+Sans+3:wght@400;600;700",
    h1: { font: "Lora", scale: 1, weight: 700 },
    sub: { font: "Lora", scale: 1, weight: 600 },
    body: { font: "Source Sans 3", scale: 1, weight: 400 },
    accent: { font: "Inter", scale: 0.96, weight: 400 }
  },
  {
    id: "editorial-elegan",
    name: "Editorial Elegan",
    gf: "Playfair+Display:wght@600;700&family=Lato:wght@400;700",
    h1: { font: "Playfair Display", scale: 1, weight: 700 },
    sub: { font: "Playfair Display", scale: 1, weight: 600 },
    body: { font: "Lato", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 }
  },
  {
    id: "mode-buku",
    name: "Mode Buku",
    gf: "Merriweather:wght@400;700",
    h1: { font: "Merriweather", scale: 0.96, weight: 700 },
    sub: { font: "Merriweather", scale: 0.96, weight: 700 },
    body: { font: "Merriweather", scale: 0.94, weight: 400 },
    accent: { font: "Inter", scale: 0.95, weight: 400 }
  },
  {
    id: "akademik-kritis",
    name: "Akademik & Kritis",
    gf: "Libre+Baskerville:wght@400;700&family=PT+Sans:wght@400;700",
    h1: { font: "Libre Baskerville", scale: 0.96, weight: 700 },
    sub: { font: "Libre Baskerville", scale: 0.96, weight: 700 },
    body: { font: "PT Sans", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 }
  },
  {
    id: "ramah-santai",
    name: "Ramah & Santai",
    gf: "Quicksand:wght@600;700&family=Nunito+Sans:wght@400;600;700",
    h1: { font: "Quicksand", scale: 1, weight: 700 },
    sub: { font: "Quicksand", scale: 1, weight: 600 },
    body: { font: "Nunito Sans", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 }
  },
  {
    id: "retro-modern",
    name: "Retro Modern",
    gf: "Space+Grotesk:wght@600;700&family=Work+Sans:wght@400;600;700",
    h1: { font: "Space Grotesk", scale: 1, weight: 700 },
    sub: { font: "Space Grotesk", scale: 1, weight: 600 },
    body: { font: "Work Sans", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 }
  },
  {
    id: "aksesibilitas",
    name: "Aksesibilitas",
    gf: "Atkinson+Hyperlegible:wght@400;700",
    h1: { font: "Atkinson Hyperlegible", scale: 1, weight: 700 },
    sub: { font: "Atkinson Hyperlegible", scale: 1, weight: 700 },
    body: { font: "Atkinson Hyperlegible", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 }
  }
];

const LANGUAGE_PRESETS = [
  {
    id: "id",
    code: "ID",
    name: "Bahasa Indonesia",
    dir: "ltr",
    dict: {
      nav_home: "Beranda",
      nav_article: "Artikel",
      nav_profile: "Profil",
      nav_info: "Informasi",
      search_placeholder: "Cari simulasi CBT, kalkulator UT/SE2026, atau artikel...",
      search_btn: "Cari",
      hero_summary_title: "Ringkasan Instrumen",
      hero_ready: "Siap Digunakan",
      sec_shortcut_title: "Pintasan Mata Pelajaran & Bidang Kajian",
      sec_shortcut_sub: "Pilih rumpun kajian di bawah untuk melihat ringkasan materi yang tersedia.",
      sec_shortcut_badge: "8 Rumpun Utama",
      btn_view_material: "Lihat Materi",
      sec_identity_badge: "IDENTITAS LEMBAGA",
      sec_identity_tag: "Ruang Belajar, Riset Terapan & Literasi Statistik",
      sec_identity_desc: "RADAMERTA hadir sebagai ekosistem digital terpadu yang menjembatani pelajar, mahasiswa, dan praktisi lapangan melalui bacaan edukasi terstruktur, simulasi tes berbasis CBT CAT, serta perangkat kalkulator akademik dan statistik yang mudah diakses kapan saja.",
      stat_modules: "Modul & Artikel",
      stat_channels: "Jenjang Kajian",
      stat_tools: "Alat Simulasi",
      sec_fondasi_label: "FONDASI & ARAH PENGGERAK",
      tab_selayang: "Selayang Pandang",
      tab_filosofi: "Filosofi",
      tab_pillar: "3 Pillar Utama",
      sec_dir_title: "Direktori Kanal Edukasi",
      sec_dir_badge: "6 Jenjang",
      sec_teacher_title: "Tim Pengajar & Kontributor",
      sec_teacher_sub: "Kurator modul belajar, peneliti terapan, dan penyusun bank soal CBT.",
      sec_partners_title: "Mitra & Sumber Belajar Terkait",
      sec_gallery_title: "Galeri Kegiatan & Video Tutorial",
      gal_all: "Semua",
      gal_photo: "Foto Kegiatan",
      gal_video: "Video Tutorial",
      sec_comments_title: "Komentar & Tanggapan Pembaca",
      footer_desc: "Portal blog pendidikan, simulasi tes CBT CAT, dan artikel kajian umum untuk mendukung kemandirian belajar pelajar, mahasiswa, dan praktisi literasi statistik.",
      footer_info_title: "INFORMASI SITUS",
      footer_about: "Tentang RADAMERTA",
      footer_archive: "Arsip Jenjang",
      footer_editorial: "Pedoman Redaksi",
      footer_index: "Indeks Artikel",
      footer_module: "Contoh Modul",
      footer_privacy: "Kebijakan Privasi",
      footer_addr_title: "ALAMAT KAMI & MEDIA SOSIAL",
      nf_home: "Beranda",
      nf_menu: "Menu",
      nf_training: "Pelatihan",
      nf_creative: "Kreativitas"
    }
  },
  {
    id: "en",
    code: "EN",
    name: "English",
    dir: "ltr",
    dict: {
      nav_home: "Home",
      nav_article: "Articles",
      nav_profile: "Profile",
      nav_info: "Information",
      search_placeholder: "Search CBT simulations, UT/SE2026 calculators, or articles...",
      search_btn: "Search",
      hero_summary_title: "Instrument Summary",
      hero_ready: "Ready to Use",
      sec_shortcut_title: "Subject Shortcuts & Study Fields",
      sec_shortcut_sub: "Select a study field below to preview available learning materials.",
      sec_shortcut_badge: "8 Core Fields",
      btn_view_material: "View Material",
      sec_identity_badge: "INSTITUTION IDENTITY",
      sec_identity_tag: "Learning Space, Applied Research & Statistical Literacy",
      sec_identity_desc: "RADAMERTA serves as an integrated digital ecosystem bridging students, undergraduates, and field practitioners through structured educational articles, CAT-based CBT test simulations, and accessible academic calculators.",
      stat_modules: "Modules & Articles",
      stat_channels: "Education Levels",
      stat_tools: "Simulation Tools",
      sec_fondasi_label: "FOUNDATION & CORE DIRECTION",
      tab_selayang: "Overview",
      tab_filosofi: "Philosophy",
      tab_pillar: "3 Core Pillars",
      sec_dir_title: "Education Channel Directory",
      sec_dir_badge: "6 Levels",
      sec_teacher_title: "Teachers & Contributors",
      sec_teacher_sub: "Learning module curators, applied researchers, and CBT question authors.",
      sec_partners_title: "Partners & Learning Resources",
      sec_gallery_title: "Activity Gallery & Video Tutorials",
      gal_all: "All",
      gal_photo: "Activity Photos",
      gal_video: "Video Tutorials",
      sec_comments_title: "Reader Comments & Reviews",
      footer_desc: "Educational blog portal, CBT CAT simulations, and general study articles supporting independent learning.",
      footer_info_title: "SITE INFORMATION",
      footer_about: "About RADAMERTA",
      footer_archive: "Level Archive",
      footer_editorial: "Editorial Guidelines",
      footer_index: "Article Index",
      footer_module: "Sample Module",
      footer_privacy: "Privacy Policy",
      footer_addr_title: "OUR ADDRESS & SOCIAL MEDIA",
      nf_home: "Home",
      nf_menu: "Menu",
      nf_training: "Training",
      nf_creative: "Creative"
    }
  },
  { id: "ar", code: "AR", name: "العربية (Arab)", dir: "rtl", dict: { nav_home: "الرئيسية", nav_article: "مقالات", nav_profile: "الملف", nav_info: "معلومات", search_placeholder: "ابحث عن محاكاة CBT أو المقالات...", search_btn: "بحث", hero_summary_title: "ملخص الأداة", hero_ready: "جاهز للاستخدام", sec_shortcut_title: "اختصارات المواد الدراسية", sec_dir_title: "دليل القنوات التعليمية", sec_teacher_title: "المعلمون والمساهمون", sec_partners_title: "الشركاء ومصادر التعلم", sec_gallery_title: "معرض الأنشطة والدروس", sec_comments_title: "آراء القراء", nf_home: "الرئيسية", nf_menu: "القائمة", nf_training: "التدريب", nf_creative: "الإبداع" } },
  { id: "zh", code: "ZH", name: "中文 (Mandarin)", dir: "ltr", dict: { nav_home: "首页", nav_article: "文章", nav_profile: "简介", nav_info: "资讯", search_placeholder: "搜索 CBT 模拟、计算器或文章...", search_btn: "搜索", hero_summary_title: "工具摘要", hero_ready: "立即可用", sec_shortcut_title: "学科快捷入口", sec_dir_title: "教育频道目录", sec_teacher_title: "教师与撰稿团队", sec_partners_title: "合作伙伴与资源", sec_gallery_title: "活动与视频画廊", sec_comments_title: "读者评论与反馈", nf_home: "首页", nf_menu: "菜单", nf_training: "培训", nf_creative: "创意" } },
  { id: "ja", code: "JA", name: "日本語 (Jepang)", dir: "ltr", dict: { nav_home: "ホーム", nav_article: "記事", nav_profile: "プロフィール", nav_info: "情報", search_placeholder: "CBT模擬や記事を検索...", search_btn: "検索", hero_summary_title: "ツール概要", hero_ready: "利用可能", sec_shortcut_title: "科目ショートカット", sec_dir_title: "教育チャンネル一覧", sec_teacher_title: "講師・執筆者", sec_partners_title: "パートナーと資料", sec_gallery_title: "活動・動画ギャラリー", sec_comments_title: "読者のコメント", nf_home: "ホーム", nf_menu: "メニュー", nf_training: "演習", nf_creative: "制作" } },
  { id: "ko", code: "KO", name: "한국어 (Korea)", dir: "ltr", dict: { nav_home: "홈", nav_article: "기사", nav_profile: "소개", nav_info: "정보", search_placeholder: "CBT 모의고사 또는 기사 검색...", search_btn: "검색", hero_summary_title: "도구 요약", hero_ready: "사용 가능", sec_shortcut_title: "과목 바로가기", sec_dir_title: "교육 채널 디렉토리", sec_teacher_title: "강사 및 기여자", sec_partners_title: "파트너 및 자료", sec_gallery_title: "활동 및 영상 갤러리", sec_comments_title: "독자 댓글", nf_home: "홈", nf_menu: "메뉴", nf_training: "훈련", nf_creative: "창작" } },
  { id: "fr", code: "FR", name: "Français", dir: "ltr", dict: { nav_home: "Accueil", nav_article: "Articles", nav_profile: "Profil", nav_info: "Informations", search_placeholder: "Rechercher un test CBT ou un article...", search_btn: "Chercher", hero_summary_title: "Résumé de l'outil", hero_ready: "Prêt à l'emploi", sec_shortcut_title: "Raccourcis par Discipline", sec_dir_title: "Répertoire des Niveaux", sec_teacher_title: "Enseignants & Contributeurs", sec_partners_title: "Partenaires & Ressources", sec_gallery_title: "Galerie & Vidéos", sec_comments_title: "Commentaires des Lecteurs", nf_home: "Accueil", nf_menu: "Menu", nf_training: "Formation", nf_creative: "Créativité" } },
  { id: "de", code: "DE", name: "Deutsch", dir: "ltr", dict: { nav_home: "Startseite", nav_article: "Artikel", nav_profile: "Profil", nav_info: "Infos", search_placeholder: "CBT-Tests oder Artikel suchen...", search_btn: "Suchen", hero_summary_title: "Werkzeug-Übersicht", hero_ready: "Einsatzbereit", sec_shortcut_title: "Fachbereiche", sec_dir_title: "Bildungskanal-Verzeichnis", sec_teacher_title: "Lehrkräfte & Autoren", sec_partners_title: "Partner & Ressourcen", sec_gallery_title: "Galerie & Videos", sec_comments_title: "Leserkommentare", nf_home: "Start", nf_menu: "Menü", nf_training: "Training", nf_creative: "Kreativ" } },
  { id: "es", code: "ES", name: "Español", dir: "ltr", dict: { nav_home: "Inicio", nav_article: "Artículos", nav_profile: "Perfil", nav_info: "Información", search_placeholder: "Buscar simulaciones CBT o artículos...", search_btn: "Buscar", hero_summary_title: "Resumen del Instrumento", hero_ready: "Listo para Usar", sec_shortcut_title: "Accesos por Materia", sec_dir_title: "Directorio Educativo", sec_teacher_title: "Docentes y Colaboradores", sec_partners_title: "Aliados y Recursos", sec_gallery_title: "Galería y Videos", sec_comments_title: "Comentarios de Lectores", nf_home: "Inicio", nf_menu: "Menú", nf_training: "Práctica", nf_creative: "Creatividad" } }
];

/* ==========================================================================
   [02] PEMBACA PENGATURAN DEFAULT DARI TATA LETAK (#sec-custom-top)
   ========================================================================== */
const STORAGE_KEYS = {
  theme: "rm_theme_color",
  font: "rm_theme_font",
  lang: "rm_theme_lang",
  mode: "rm_color_mode"
};

function getLayoutDefaults() {
  const customTop = document.getElementById("sec-custom-top");
  return {
    theme: customTop?.getAttribute("data-default-theme") || "samudra",
    font: customTop?.getAttribute("data-default-font") || "main",
    lang: customTop?.getAttribute("data-default-lang") || "id",
    mode: customTop?.getAttribute("data-default-mode") || "light"
  };
}

const DEFAULTS = getLayoutDefaults();
let activeThemeId = DEFAULTS.theme;
let activeFontId = DEFAULTS.font;
let activeLangId = DEFAULTS.lang;

/* ==========================================================================
   [03] HELPER GRAFIK SVG INLINE (ANTI-GAMBAR RUSAK)
   ========================================================================== */
function makeHeroIllustration(label, c1, c2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><defs><linearGradient id="hb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="800" height="600" fill="url(#hb)"/><circle cx="640" cy="120" r="140" fill="rgba(255,255,255,0.12)"/><circle cx="150" cy="480" r="180" fill="rgba(255,255,255,0.08)"/><rect x="110" y="130" width="580" height="320" rx="28" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)" stroke-width="2"/><text x="400" y="295" text-anchor="middle" font-family="sans-serif" font-size="34" font-weight="800" fill="#ffffff">${label}</text><text x="400" y="340" text-anchor="middle" font-family="monospace" font-size="18" fill="rgba(255,255,255,0.85)">RADAMERTA INTERACTIVE</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function makePortraitAvatar(initials, bg1, bg2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="300" height="400" fill="url(#g)"/><circle cx="150" cy="135" r="54" fill="rgba(255,255,255,0.22)"/><path d="M55 340c0-52 42-92 95-92s95 40 95 92v60H55z" fill="rgba(255,255,255,0.18)"/><text x="150" y="152" text-anchor="middle" font-family="sans-serif" font-size="40" font-weight="700" fill="#ffffff">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/* ==========================================================================
   [04] SECTION 0A & 3: PRELOADER, VERIFIKASI KEYGEN & LOGO URL
   ========================================================================== */
const BLOG_LICENSE = {
  blogId: "RDM-2026-001",
  blogName: "RADAMERTA",
  registeredHosts: ["localhost", "127.0.0.1", "radamerta.blogspot.com", "radamerta.id", ""]
};

function generateBlogKey(id, name) {
  const seed = `${id}:${name}`.toUpperCase();
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return `RM-${hash.toString(16).toUpperCase().padStart(8, "0")}`;
}

function initPreloaderAndAssets() {
  const uploadSlot = document.getElementById("rm-upload-image-slot");
  const siteLogoEl = document.getElementById("rm-site-logo");
  if (siteLogoEl) {
    const customLogoUrl = uploadSlot?.getAttribute("data-logo-url")?.trim();
    const fallbackLogoSvg = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1D4ED8"/><path d="M18 20h10a6 6 0 016 6v20a4 4 0 00-4-4H18V20zm28 0H36a6 6 0 00-6 6v20a4 4 0 014-4h12V20z" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round"/></svg>')}`;
    siteLogoEl.src = customLogoUrl || fallbackLogoSvg;
    siteLogoEl.onerror = () => { siteLogoEl.src = fallbackLogoSvg; };
  }

  const preloader = document.getElementById("sec-preloader");
  const statusEl = document.getElementById("rm-license-status");
  if (!preloader) return;

  const currentHost = (window.location.hostname || "").toLowerCase();
  const expectedKey = generateBlogKey(BLOG_LICENSE.blogId, BLOG_LICENSE.blogName);
  const isRegistered =
    BLOG_LICENSE.registeredHosts.includes(currentHost) ||
    currentHost.includes("radamerta") ||
    document.title.toUpperCase().includes(BLOG_LICENSE.blogName);

  if (statusEl) {
    statusEl.textContent = isRegistered
      ? `Lisensi Terverifikasi (${expectedKey})`
      : "Domain Belum Terdaftar";
  }

  setTimeout(() => {
    preloader.classList.add("is-done");
  }, 350);
}

/* ==========================================================================
   [05] PENGELOLA TEMA WARNA, TIPOGRAFI DINAMIS, BAHASA & DARK/LIGHT MODE
   ========================================================================== */
function applyColorTheme(themeId) {
  activeThemeId = COLOR_PRESETS.some((t) => t.id === themeId) ? themeId : DEFAULTS.theme;
  document.documentElement.setAttribute("data-theme", activeThemeId);
  localStorage.setItem(STORAGE_KEYS.theme, activeThemeId);
  renderTopDrawerContent();
}

function applyFontPreset(fontId) {
  const preset = FONT_PRESETS.find((f) => f.id === fontId) || FONT_PRESETS[0];
  activeFontId = preset.id;
  const rootStyle = document.documentElement.style;

  const dynamicLink = document.getElementById("rm-dynamic-font");
  if (dynamicLink && preset.gf) {
    dynamicLink.href = `https://fonts.googleapis.com/css2?family=${preset.gf}&display=swap`;
  }

  rootStyle.setProperty("--font-h1", `"${preset.h1.font}", sans-serif`);
  rootStyle.setProperty("--font-sub", `"${preset.sub.font}", sans-serif`);
  rootStyle.setProperty("--font-body", `"${preset.body.font}", sans-serif`);
  rootStyle.setProperty("--font-accent", `"${preset.accent.font}", serif`);

  rootStyle.setProperty("--scale-h1", preset.h1.scale);
  rootStyle.setProperty("--scale-sub", preset.sub.scale);
  rootStyle.setProperty("--scale-body", preset.body.scale);
  rootStyle.setProperty("--scale-accent", preset.accent.scale);
  rootStyle.setProperty("--font-scale", 1);

  rootStyle.setProperty("--weight-h1", preset.h1.weight);
  rootStyle.setProperty("--weight-sub", preset.sub.weight);
  rootStyle.setProperty("--weight-body", preset.body.weight);
  rootStyle.setProperty("--weight-accent", preset.accent.weight);

  localStorage.setItem(STORAGE_KEYS.font, preset.id);
  renderTopDrawerContent();
}

function applyLanguage(langId) {
  const lang = LANGUAGE_PRESETS.find((l) => l.id === langId) || LANGUAGE_PRESETS[0];
  const baseDict = LANGUAGE_PRESETS[0].dict;
  activeLangId = lang.id;
  document.documentElement.setAttribute("lang", lang.id);
  document.documentElement.setAttribute("dir", lang.dir || "ltr");
  localStorage.setItem(STORAGE_KEYS.lang, lang.id);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = lang.dict[key] || baseDict[key];
    if (val) el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = lang.dict[key] || baseDict[key];
    if (val) el.setAttribute("placeholder", val);
  });

  renderTopDrawerContent();
}

function applyColorMode(mode) {
  const validMode = mode === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-mode", validMode);
  localStorage.setItem(STORAGE_KEYS.mode, validMode);

  const toggleBtn = document.getElementById("rm-mode-toggle");
  const sunIcon = document.getElementById("rm-icon-sun");
  const moonIcon = document.getElementById("rm-icon-moon");

  if (toggleBtn) toggleBtn.setAttribute("aria-pressed", String(validMode === "light"));
  if (sunIcon) sunIcon.classList.toggle("hidden", validMode === "light");
  if (moonIcon) moonIcon.classList.toggle("hidden", validMode === "dark");
}

/* ==========================================================================
   [06] PANEL PRESET ACCORDION
   [CATATAN DESAIN]
   - Tertutup saat pertama kali panel Preset dibuka (activePresetAcc = null).
   - Desktop: Baris 1 judul full width + chevron kanan; Baris 2 & 3 kiri merged
              (Default) | kanan 4 pilihan atas & 4 pilihan bawah.
   - Mobile: Judul kiri | chevron kanan; Default full-width; 4 list menurun kiri | 4 list menurun kanan.
   ========================================================================== */
let activePresetAcc = null;

function renderTopDrawerContent() {
  const listEl = document.getElementById("rm-preset-stacked-list");
  if (!listEl) return;

  const defLang = LANGUAGE_PRESETS[0];
  const otherLangs = LANGUAGE_PRESETS.slice(1);
  const defFont = FONT_PRESETS[0];
  const otherFonts = FONT_PRESETS.slice(1);
  const defColor = COLOR_PRESETS[0];
  const otherColors = COLOR_PRESETS.slice(1);

  const activeLangObj = LANGUAGE_PRESETS.find((l) => l.id === activeLangId) || defLang;
  const activeFontObj = FONT_PRESETS.find((f) => f.id === activeFontId) || defFont;
  const activeColorObj = COLOR_PRESETS.find((c) => c.id === activeThemeId) || defColor;

  const buildAccItem = (key, title, activeLabel, iconSvg, defaultBtnHtml, choicesGridHtml) => {
    const isOpen = activePresetAcc === key;
    return `
      <div class="rm-preset-acc-item ${isOpen ? "is-open" : ""}" data-preset-acc="${key}">
        <!-- Baris 1: Judul Kiri + Chevron Kanan (Desktop & Mobile Sama) -->
        <button type="button" class="rm-preset-acc-header" data-preset-acc-trigger="${key}" aria-expanded="${isOpen}">
          <span class="flex items-center gap-2 min-w-0">
            ${iconSvg}
            <span>${title}</span>
            <span class="rm-mono text-[10px] px-2 py-0.5 rounded-full bg-white/10 dark:bg-white/10 text-[var(--rm-primary)] dark:text-[var(--rm-tint)] font-semibold truncate">
              ${activeLabel}
            </span>
          </span>
          <svg class="w-4 h-4 shrink-0 rm-preset-acc-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 16L6 10H18L12 16Z"></path>
          </svg>
        </button>

        <!-- Baris 2 & 3: Default + 8 Pilihan (Mobile: Default Full, 4 Kiri | 4 Kanan) -->
        <div class="rm-preset-acc-body ${isOpen ? "" : "hidden"}">
          <div class="rm-preset-body-grid">
            <div>${defaultBtnHtml}</div>
            <div class="rm-preset-grid-choices">${choicesGridHtml}</div>
          </div>
        </div>
      </div>
    `;
  };

  listEl.innerHTML =
    buildAccItem(
      "lang",
      "Pilih Bahasa",
      activeLangObj.name,
      `<svg class="w-4 h-4 shrink-0 text-[var(--rm-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>`,
      `<button type="button" class="rm-preset-merged-default w-full ${activeLangId === defLang.id ? "is-active" : ""}" data-select-lang="${defLang.id}">
        <span class="rm-mono text-[10px] uppercase opacity-75">Default</span>
        <span class="text-xs font-bold">${defLang.name}</span>
      </button>`,
      otherLangs
        .map(
          (l) => `<button type="button" class="rm-drawer-grid-btn ${activeLangId === l.id ? "is-active" : ""}" data-select-lang="${l.id}"><span class="text-xs font-semibold truncate">${l.name}</span><span class="rm-mono text-[10px] opacity-70 shrink-0">${l.code}</span></button>`
        )
        .join("")
    ) +
    buildAccItem(
      "font",
      "Gaya Huruf",
      activeFontObj.name,
      `<svg class="w-4 h-4 shrink-0 text-[var(--rm-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>`,
      `<button type="button" class="rm-preset-merged-default w-full ${activeFontId === defFont.id ? "is-active" : ""}" data-select-font="${defFont.id}">
        <span class="rm-mono text-[10px] uppercase opacity-75">Default</span>
        <span class="text-xs font-bold">${defFont.name} (${defFont.sublabel})</span>
      </button>`,
      otherFonts
        .map(
          (f) => `<button type="button" class="rm-drawer-grid-btn ${activeFontId === f.id ? "is-active" : ""}" data-select-font="${f.id}"><span class="text-xs font-semibold truncate">${f.name}</span><span class="rm-mono text-[10px] opacity-70 shrink-0">Aa</span></button>`
        )
        .join("")
    ) +
    buildAccItem(
      "color",
      "Warna Tema",
      activeColorObj.name,
      `<svg class="w-4 h-4 shrink-0 text-[var(--rm-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>`,
      `<button type="button" class="rm-preset-merged-default w-full ${activeThemeId === defColor.id ? "is-active" : ""}" data-select-color="${defColor.id}">
        <span class="rm-mono text-[10px] uppercase opacity-75">Default</span>
        <span class="flex items-center gap-1.5 min-w-0">
          <span class="w-3.5 h-3.5 rounded-full shrink-0 border border-white/30" style="background:${defColor.primary}"></span>
          <span class="text-xs font-bold truncate">${defColor.name}</span>
        </span>
      </button>`,
      otherColors
        .map(
          (c) => `<button type="button" class="rm-drawer-grid-btn ${activeThemeId === c.id ? "is-active" : ""}" data-select-color="${c.id}"><span class="text-xs font-semibold truncate">${c.name}</span><span class="flex items-center gap-1 shrink-0"><span class="w-3 h-3 rounded-full border border-white/25" style="background:${c.primary}"></span><span class="w-2.5 h-2.5 rounded-full border border-white/25" style="background:${c.accent}"></span></span></button>`
        )
        .join("")
    );

  // [CATATAN REVISI] Buka/tutup accordion langsung di DOM tanpa merusak target klik
  listEl.querySelectorAll("[data-preset-acc-trigger]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = btn.getAttribute("data-preset-acc-trigger");
      const currentItem = btn.closest("[data-preset-acc]");
      const isAlreadyOpen = currentItem?.classList.contains("is-open");

      // Tutup semua accordion item
      listEl.querySelectorAll("[data-preset-acc]").forEach((item) => {
        item.classList.remove("is-open");
        item.querySelector(".rm-preset-acc-header")?.setAttribute("aria-expanded", "false");
        item.querySelector(".rm-preset-acc-body")?.classList.add("hidden");
      });

      // Buka item yang diklik jika sebelumnya tertutup
      if (!isAlreadyOpen && currentItem) {
        currentItem.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        currentItem.querySelector(".rm-preset-acc-body")?.classList.remove("hidden");
        activePresetAcc = key;
      } else {
        activePresetAcc = null;
      }
    });
  });

  listEl.querySelectorAll("[data-select-lang]").forEach((b) => b.addEventListener("click", () => applyLanguage(b.getAttribute("data-select-lang"))));
  listEl.querySelectorAll("[data-select-font]").forEach((b) => b.addEventListener("click", () => applyFontPreset(b.getAttribute("data-select-font"))));
  listEl.querySelectorAll("[data-select-color]").forEach((b) => b.addEventListener("click", () => applyColorTheme(b.getAttribute("data-select-color"))));
}

/* ==========================================================================
   [07] MENU DESKTOP MEMANJANG KE BAWAH (INDENT 16PX), MENU MOBILE MENYAMPING,
        SEARCH BAR & LOGIKA TUTUP OTOMATIS SAAT KLIK DI SEMBARANG TEMPAT
   ========================================================================== */
function closeAllDropdowns(exceptKey = null) {
  document.querySelectorAll("[data-dropdown]").forEach((wrapper) => {
    const key = wrapper.getAttribute("data-dropdown");
    const menu = wrapper.querySelector("[data-dropdown-menu]");
    const trigger = wrapper.querySelector("[data-dropdown-trigger]");

    if (key !== exceptKey) {
      wrapper.setAttribute("data-open", "false");
      if (menu) {
        menu.classList.add("hidden");
        menu.querySelectorAll("[data-subdropdown-menu]").forEach((s) => s.classList.add("hidden"));
        menu.querySelectorAll("[data-subdropdown-trigger]").forEach((t) => t.setAttribute("aria-expanded", "false"));
      }
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    }
  });
}

function initHeaderAndDrawer() {
  const drawer = document.getElementById("rm-top-drawer");
  const drawerClose = document.getElementById("rm-drawer-close");
  const headerPresetBtn = document.getElementById("rm-header-preset-btn");
  const searchToggle = document.getElementById("rm-search-toggle");
  const searchBar = document.getElementById("rm-search-bar");
  const searchInput = document.getElementById("rm-search-input");
  const searchForm = document.getElementById("rm-search-form");
  const mobileDrawer = document.getElementById("rm-mobile-drawer");
  const nfMenuBtn = document.getElementById("rm-nf-menu-btn");

  const openTopDrawer = () => {
    if (!drawer) return;
    if (!drawer.classList.contains("hidden")) {
      closeTopDrawer();
      return;
    }
    closeAllDropdowns();
    if (searchBar) searchBar.classList.add("hidden");
    if (searchToggle) searchToggle.setAttribute("aria-expanded", "false");
    activePresetAcc = null; // Selalu tertutup awal saat ikon Preset diklik
    renderTopDrawerContent();
    drawer.classList.remove("hidden");
    if (headerPresetBtn) headerPresetBtn.setAttribute("aria-expanded", "true");
  };

  const closeTopDrawer = () => {
    if (!drawer) return;
    drawer.classList.add("hidden");
    if (headerPresetBtn) headerPresetBtn.setAttribute("aria-expanded", "false");
  };

  const closeSearchBar = () => {
    if (searchBar) searchBar.classList.add("hidden");
    if (searchToggle) searchToggle.setAttribute("aria-expanded", "false");
  };

  const closeMobileDrawer = () => {
    if (mobileDrawer) mobileDrawer.classList.add("hidden");
  };

  // Trigger buka Preset
  document.querySelectorAll("[data-open-drawer]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openTopDrawer();
    });
  });

  if (drawerClose) drawerClose.addEventListener("click", closeTopDrawer);
  // [CATATAN REVISI] Mencegah klik di dalam panel preset menutup dirinya sendiri
  if (drawer) drawer.addEventListener("click", (e) => e.stopPropagation());

  // Mode Terang / Gelap
  const modeToggle = document.getElementById("rm-mode-toggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-mode") || DEFAULTS.mode;
      applyColorMode(current === "dark" ? "light" : "dark");
    });
  }

  // 1. Menu Navigasi Desktop Level-1 (v)
  document.querySelectorAll("[data-dropdown-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      closeTopDrawer();
      closeSearchBar();
      const key = trigger.getAttribute("data-dropdown-trigger");
      const wrapper = trigger.closest("[data-dropdown]");
      const menu = wrapper?.querySelector("[data-dropdown-menu]");
      if (!wrapper || !menu) return;

      const isCurrentlyOpen = !menu.classList.contains("hidden");
      closeAllDropdowns(isCurrentlyOpen ? null : key);

      if (!isCurrentlyOpen) {
        menu.classList.remove("hidden", "rm-dropdown-flip-right");
        if (menu.getBoundingClientRect().right > window.innerWidth - 12) {
          menu.classList.add("rm-dropdown-flip-right");
        }
        wrapper.setAttribute("data-open", "true");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 2. Menu Navigasi Desktop Level-2 (v) -> Memanjang ke Bawah di dalam Card yang Sama (Indent 16px)
  document.querySelectorAll("[data-subdropdown-trigger]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = btn.getAttribute("data-subdropdown-trigger");
      const parentMenu = btn.closest("[data-dropdown-menu]");
      const targetSub = parentMenu?.querySelector(`[data-subdropdown-menu="${key}"]`);
      if (!parentMenu || !targetSub) return;

      const willOpen = targetSub.classList.contains("hidden");
      parentMenu.querySelectorAll("[data-subdropdown-menu]").forEach((m) => m.classList.add("hidden"));
      parentMenu.querySelectorAll("[data-subdropdown-trigger]").forEach((t) => t.setAttribute("aria-expanded", "false"));

      if (willOpen) {
        targetSub.classList.remove("hidden");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 3. Search Bar Expandable
  if (searchToggle && searchBar) {
    searchToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      closeTopDrawer();
      closeAllDropdowns();
      const willOpen = searchBar.classList.contains("hidden");
      searchBar.classList.toggle("hidden", !willOpen);
      searchToggle.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && searchInput) setTimeout(() => searchInput.focus(), 50);
    });
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!searchInput.value.trim()) return;
      const targetMain = document.getElementById("sec-main");
      if (targetMain) targetMain.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 4. Mobile Drawer dibuka dari tombol Navfloat Menu
  if (nfMenuBtn && mobileDrawer) {
    nfMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (window.innerWidth < 1024) {
        const willOpen = mobileDrawer.classList.contains("hidden");
        mobileDrawer.classList.toggle("hidden", !willOpen);
        if (willOpen) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileDrawer.classList.add("hidden"));
    });
  }

  // Mobile Level 1 (v)
  document.querySelectorAll("[data-accordion-trigger]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-accordion-trigger");
      const panel = document.querySelector(`[data-accordion-panel="${id}"]`);
      const icon = btn.querySelector(".rm-m-caret");
      if (!panel) return;
      const willOpen = panel.classList.contains("hidden");
      panel.classList.toggle("hidden", !willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
      if (icon) icon.style.transform = willOpen ? "rotate(180deg)" : "rotate(0deg)";
    });
  });

  // Mobile Level 2 -> Level 3 (>) Menyamping di dalam Card yang sama
  document.querySelectorAll("[data-mobile-subtrigger]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-mobile-subtrigger");
      const subbox = btn.closest(".rm-mobile-subbox");
      const split = subbox?.querySelector("[data-mobile-split]");
      const stage = subbox?.querySelector("[data-mobile-lvl3-stage]");
      const targetPanel = stage?.querySelector(`[data-mobile-subpanel="${id}"]`);
      if (!subbox || !split || !stage || !targetPanel) return;

      const isSameOpen = !targetPanel.classList.contains("hidden");

      stage.querySelectorAll("[data-mobile-subpanel]").forEach((p) => p.classList.add("hidden"));
      subbox.querySelectorAll("[data-mobile-subtrigger]").forEach((t) => t.setAttribute("aria-expanded", "false"));

      if (isSameOpen) {
        stage.classList.add("hidden");
        split.classList.remove("has-lvl3");
      } else {
        stage.classList.remove("hidden");
        targetPanel.classList.remove("hidden");
        split.classList.add("has-lvl3");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // ==========================================================================
  // [LOGIKA SEMBARANG TEMPAT]: KLIK DI LUAR AREA MENUTUP SEMUA ELEMEN
  // ==========================================================================
  document.addEventListener("click", (e) => {
    const target = e.target;

    // 1. Tutup Preset Drawer jika klik di luar #rm-top-drawer dan bukan tombol pemicunya
    if (drawer && !drawer.classList.contains("hidden")) {
      if (!target.closest("#rm-top-drawer") && !target.closest("[data-open-drawer]")) {
        closeTopDrawer();
      }
    }

    // 2. Tutup Search Bar jika klik di luar #rm-search-bar dan bukan tombol search
    if (searchBar && !searchBar.classList.contains("hidden")) {
      if (!target.closest("#rm-search-bar") && !target.closest("#rm-search-toggle")) {
        closeSearchBar();
      }
    }

    // 3. Tutup Menu Dropdown Desktop jika klik di luar .rm-dropdown
    if (!target.closest("[data-dropdown]")) {
      closeAllDropdowns();
    }

    // 4. Tutup Mobile Drawer jika klik di luar #rm-mobile-drawer dan bukan tombol pemicu
    if (mobileDrawer && !mobileDrawer.classList.contains("hidden")) {
      if (!target.closest("#rm-mobile-drawer") && !target.closest("#rm-nf-menu-btn")) {
        closeMobileDrawer();
      }
    }

    // 5. Tutup Modal Media jika klik di luar konten kartu modal
    const mediaModal = document.getElementById("rm-media-modal");
    if (mediaModal && !mediaModal.classList.contains("hidden")) {
      if (target === mediaModal) {
        mediaModal.classList.add("hidden");
      }
    }
  });

  // Tutup semua saat tombol keyboard Escape ditekan
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeTopDrawer();
      closeSearchBar();
      closeAllDropdowns();
      closeMobileDrawer();
      const mediaModal = document.getElementById("rm-media-modal");
      if (mediaModal) mediaModal.classList.add("hidden");
    }
  });
}

/* ==========================================================================
   [08] LOGIKA SCROLL: STICKY HEADER SETELAH TERTUTUP, NAVFLOAT, BTT & AI RING
   Catatan:
   - Header menjadi sticky tepat saat header asli tertutupi gulir (>= threshold).
   - BTT dan Navfloat muncul bersamaan saat header sticky.
   - Navfloat otomatis bersembunyi saat mendekati footer (>= 11/12) dan muncul
     kembali saat pengguna menggulir ke atas (scroll up).
   - Lingkaran (ring) Asisten AI terisi otomatis mengikuti rasio progres halaman.
   ========================================================================== */
function initScrollBehaviors() {
  const shell = document.getElementById("rm-hero-header-shell");
  const header = document.getElementById("sec-header");
  const topbar = document.getElementById("sec-topbar");
  const navfloat = document.getElementById("rm-navfloat");
  const bttFloat = document.getElementById("rm-btt-float");
  const ringFill = document.getElementById("rm-ai-ring-fill");
  const aiBtn = document.getElementById("rm-nf-ai-btn");

  const RING_CIRCUMFERENCE = 175.93;
  let lastScrollY = window.scrollY;

  const getHeaderCoverPoint = () => {
    const topbarH = topbar ? topbar.offsetHeight : 0;
    const headerH = header && !header.classList.contains("is-sticky") ? header.offsetHeight : 64;
    return Math.max(80, topbarH + headerH);
  };

  let stickyThreshold = getHeaderCoverPoint();

  const updateOnScroll = () => {
    const currentY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, currentY / maxScroll));
    const isScrollingUp = currentY < lastScrollY;

    // Progres Ring Melingkar Asisten AI
    if (ringFill) {
      const offset = RING_CIRCUMFERENCE * (1 - ratio);
      ringFill.style.strokeDashoffset = offset.toFixed(2);
    }

    const isHeaderCovered = currentY >= stickyThreshold;
    const isNearFooter = ratio >= 11 / 12;

    if (header) {
      header.classList.toggle("is-sticky", isHeaderCovered);
      if (shell) shell.style.paddingTop = isHeaderCovered ? `${header.offsetHeight}px` : "0px";
    }

    if (bttFloat) bttFloat.classList.toggle("is-hidden", !isHeaderCovered);

    if (navfloat) {
      if (!isHeaderCovered) {
        navfloat.classList.add("is-hidden");
      } else if (isNearFooter && !isScrollingUp) {
        navfloat.classList.add("is-hidden");
      } else {
        navfloat.classList.remove("is-hidden");
      }
    }

    lastScrollY = currentY;
  };

  if (bttFloat) bttFloat.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  if (aiBtn) {
    aiBtn.addEventListener("click", () => {
      const target = document.getElementById("sec-main") || document.getElementById("sec-banner");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", () => {
    if (header && !header.classList.contains("is-sticky")) stickyThreshold = getHeaderCoverPoint();
    updateOnScroll();
  });
  updateOnScroll();
}

/* ==========================================================================
   [09] SECTION 4: HERO BANNER SLIDER (GESER SMOOTH + NAVTABS RINGKASAN)
   Catatan:
   - Geser horizontal mulus tanpa kedip (translateX).
   - Ringkasan Instrumen berbasis Navtabs: Baris 1 judul & status, navtabs 3 tombol,
     Baris 2 & 3 kanan merged rata kiri & tengah vertikal.
   ========================================================================== */
const HERO_SLIDES = [
  {
    badge: "SIMULASI UJIAN DIGITAL",
    note: "Latihan Waktu Nyata",
    statusText: "Siap digunakan • Gratis",
    title: "Simulasi CBT CAT Mitra Statistik",
    desc: "Uji kesiapan seleksi calon Mitra Statistik BPS dengan sistem Computer Assisted Test lengkap dengan timer dan pembahasan.",
    ctaText: "Mulai Simulasi CBT",
    ctaHref: "page.html",
    imageUrl: makeHeroIllustration("SIMULASI CBT CAT", "#1D4ED8", "#0F172A"),
    metrics: [
      { label: "Format Ujian", value: "CAT Waktu Nyata", detail: "Simulasi mengacu pada alur tes CAT sebenarnya lengkap dengan hitung mundur waktu otomatis." },
      { label: "Komposisi Soal", value: "Numerik & Logika", detail: "Mencakup deret angka, aritmetika sosial, penalaran verbal, dan pemahaman bacaan." },
      { label: "Evaluasi Skor", value: "Pembahasan Otomatis", detail: "Kunci jawaban dan analisis skor langsung tampil setelah seluruh soal diselesaikan." }
    ]
  },
  {
    badge: "PERANGKAT AKADEMIK MAHASISWA",
    note: "Skema Bobot Terbaru",
    statusText: "Siap digunakan • Gratis",
    title: "Kalkulator Nilai UAS UT",
    desc: "Hitung proyeksi nilai akhir mata kuliah Universitas Terbuka secara akurat berdasarkan kontribusi Tuton, TMK, dan skor UAS.",
    ctaText: "Hitung Nilai Akhir",
    ctaHref: "page.html",
    imageUrl: makeHeroIllustration("KALKULATOR UAS UT", "#0284C7", "#0F172A"),
    metrics: [
      { label: "Skema Penilaian", value: "Tuton & TMK", detail: "Mendukung bobot Tutorial Online (30%), Tuweb/TTM (50%), serta Tugas Mata Kuliah (20%)." },
      { label: "Konversi Mutu", value: "A s.d. E", detail: "Otomatis memetakan skor akhir numerik ke rentang huruf mutu akademik Universitas Terbuka." },
      { label: "Akurasi Rumus", value: "100% Panduan", detail: "Menyertakan validasi syarat ambang batas minimal 30% skor UAS agar kontribusi aktif." }
    ]
  },
  {
    badge: "INSTRUMEN PENDATAAN EKONOMI",
    note: "Klasifikasi & Estimasi",
    statusText: "Siap digunakan • Gratis",
    title: "Kalkulator Usaha SE2026",
    desc: "Bantu pelaku UMKM dan petugas lapangan menghitung omzet, biaya operasional, serta skala usaha sesuai standar SE2026.",
    ctaText: "Buka Kalkulator Usaha",
    ctaHref: "page.html",
    imageUrl: makeHeroIllustration("KALKULATOR SE2026", "#047857", "#064E3B"),
    metrics: [
      { label: "Klasifikasi", value: "KBLI & Skala Usaha", detail: "Membantu pencocokan kategori usaha mikro, kecil, maupun menengah berdasarkan omzet." },
      { label: "Perhitungan", value: "Omzet & Laba Bersih", detail: "Memisahkan komponen pendapatan kotor dan beban operasional bulanan secara rapi." },
      { label: "Standar Data", value: "Sensus Ekonomi 2026", detail: "Dirancang selaras dengan kebutuhan pendataan lapangan Sensus Ekonomi mendatang." }
    ]
  }
];

function initHeroSlider() {
  const slider = document.getElementById("rm-hero-slider");
  const track = document.getElementById("rm-hero-track");
  if (!slider || !track) return;

  const customHeroUrl = document.getElementById("rm-upload-image-slot")?.getAttribute("data-hero-bg-url")?.trim();
  const total = HERO_SLIDES.length;
  let activeIndex = 1;
  let autoPlayTimer = null;
  let touchStartX = 0;

  track.innerHTML = HERO_SLIDES.map((slide, sIdx) => {
    const imgSrc = customHeroUrl || slide.imageUrl;
    const dotsHtml = HERO_SLIDES.map(
      (_, dIdx) => `<button type="button" class="rm-hero-dot ${dIdx === sIdx ? "is-active" : ""}" data-hero-dot="${dIdx}" aria-label="Slide ${dIdx + 1}"></button>`
    ).join("");

    const navTabsHtml = slide.metrics
      .map(
        (m, mIdx) => `
      <button
        type="button"
        role="tab"
        aria-selected="${mIdx === 0}"
        class="rm-summary-tab-btn ${mIdx === 0 ? "is-active" : ""}"
        data-summary-tab="${sIdx}-${mIdx}"
      >
        ${m.label}
      </button>
    `
      )
      .join("");

    const firstM = slide.metrics[0];

    return `
      <div class="rm-hero-slide-item grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div class="lg:col-span-5 rm-hero-media-pane relative min-h-[200px] sm:min-h-[250px] lg:min-h-full">
          <img src="${imgSrc}" alt="Ilustrasi ${slide.title}" class="w-full h-full object-cover block" />
          <div class="rm-hero-media-overlay" aria-hidden="true"></div>
          <div class="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
            <span class="rm-hero-badge inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">${slide.badge}</span>
            <span class="rm-mono-locked px-2.5 py-1 rounded-full bg-slate-950/60 border border-white/20 text-white">Slide ${sIdx + 1} / ${total}</span>
          </div>
        </div>

        <div class="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between">
          <div>
            <span class="rm-mono-locked font-semibold text-[var(--rm-accent)]">${slide.note}</span>
            <h1 class="rm-h1-locked text-2xl md:text-[32px] font-extrabold tracking-tight mt-1.5">${slide.title}</h1>
            <p class="mt-2 text-sm sm:text-base leading-relaxed line-clamp-2 rm-hero-desc-text">${slide.desc}</p>

            <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
              <a href="${slide.ctaHref}" class="rm-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold">
                <span>${slide.ctaText}</span>
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </a>
              <div class="flex items-center gap-2">
                <button type="button" class="rm-hero-arrow" data-hero-prev aria-label="Slide Sebelumnya">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div class="flex items-center gap-1.5 px-1">${dotsHtml}</div>
                <button type="button" class="rm-hero-arrow" data-hero-next aria-label="Slide Berikutnya">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Ringkasan Instrumen Navtabs (Desktop & Mobile Sama) -->
          <div class="rm-hero-summary mt-4 rounded-2xl p-3 sm:p-4" data-summary-box="${sIdx}">
            <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-current/10 rm-hero-summary-divider">
              <span class="rm-sub text-xs sm:text-sm font-bold" data-i18n="hero_summary_title">Ringkasan Instrumen</span>
              <span class="rm-mono text-[10px] sm:text-xs font-semibold text-emerald-600 dark:text-emerald-400">${slide.statusText}</span>
            </div>
            <div class="rm-summary-tabs my-2.5" role="tablist">${navTabsHtml}</div>
            <div class="rm-summary-detail-grid">
              <div class="rm-summary-cell-left-top">
                <span class="block text-[10px] sm:text-xs opacity-70" data-sum-label="${sIdx}">${firstM.label}</span>
              </div>
              <div class="rm-summary-cell-left-bot">
                <strong class="block text-[11px] sm:text-sm font-bold leading-snug" data-sum-value="${sIdx}">${firstM.value}</strong>
              </div>
              <div class="rm-summary-cell-right-merged">
                <p class="text-[11px] sm:text-xs leading-relaxed opacity-85" data-sum-detail="${sIdx}">${firstM.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const goToSlide = (nextIdx) => {
    activeIndex = ((nextIdx % total) + total) % total;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
  };

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayTimer = setInterval(() => goToSlide(activeIndex + 1), 6500);
  };
  const stopAutoPlay = () => {
    if (autoPlayTimer) { clearInterval(autoPlayTimer); autoPlayTimer = null; }
  };
  const restartAutoPlay = () => { stopAutoPlay(); startAutoPlay(); };

  track.querySelectorAll("[data-hero-prev]").forEach((b) => b.addEventListener("click", () => { goToSlide(activeIndex - 1); restartAutoPlay(); }));
  track.querySelectorAll("[data-hero-next]").forEach((b) => b.addEventListener("click", () => { goToSlide(activeIndex + 1); restartAutoPlay(); }));
  track.querySelectorAll("[data-hero-dot]").forEach((b) => b.addEventListener("click", () => { goToSlide(Number(b.getAttribute("data-hero-dot"))); restartAutoPlay(); }));

  // Interaktivitas Navtabs Ringkasan Instrumen
  track.querySelectorAll("[data-summary-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const [sIdx, mIdx] = tabBtn.getAttribute("data-summary-tab").split("-").map(Number);
      const slide = HERO_SLIDES[sIdx];
      const metric = slide?.metrics[mIdx];
      if (!metric) return;

      const box = track.querySelector(`[data-summary-box="${sIdx}"]`);
      box?.querySelectorAll("[data-summary-tab]").forEach((b) => {
        const active = b === tabBtn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      const labelEl = track.querySelector(`[data-sum-label="${sIdx}"]`);
      const valueEl = track.querySelector(`[data-sum-value="${sIdx}"]`);
      const detailEl = track.querySelector(`[data-sum-detail="${sIdx}"]`);
      if (labelEl) labelEl.textContent = metric.label;
      if (valueEl) valueEl.textContent = metric.value;
      if (detailEl) detailEl.textContent = metric.detail;
      restartAutoPlay();
    });
  });

  slider.addEventListener("mouseenter", stopAutoPlay);
  slider.addEventListener("mouseleave", startAutoPlay);
  slider.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    const diffX = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diffX) > 45) { goToSlide(diffX < 0 ? activeIndex + 1 : activeIndex - 1); restartAutoPlay(); }
  }, { passive: true });

  goToSlide(activeIndex);
  startAutoPlay();
}

/* ==========================================================================
   [10] SECTION 6: PINTASAN 8 MATA PELAJARAN & PANEL PREVIEW
   ========================================================================== */
const SHORTCUT_SUBJECTS = [
  { id: "matematika", code: "MTK-01", name: "Matematika", modules: 42, desc: "Kumpulan modul aljabar, kalkulus dasar, statistika terapan, serta bank soal numerik CBT.", href: "#sec-main", icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>` },
  { id: "ipa", code: "IPA-02", name: "IPA", modules: 38, desc: "Ringkasan konsep fisika, kimia, dan biologi terpadu lengkap dengan eksperimen virtual.", href: "#sec-main", icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>` },
  { id: "ips", code: "IPS-03", name: "IPS", modules: 35, desc: "Pembahasan geografi, sejarah, sosiologi, serta analisis ekonomi mikro-makro.", href: "#sec-main", icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>` },
  { id: "english", code: "ENG-04", name: "English", modules: 30, desc: "Panduan tata bahasa, reading comprehension akademik, dan kosakata TOEFL/IELTS.", href: "#sec-main", icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>` },
  { id: "mandarin", code: "MAN-05", name: "Mandarin", modules: 18, desc: "Pengenalan pinyin, nada dasar, penulisan aksara Hanzi esensial, serta percakapan HSK.", href: "#sec-main", icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>` },
  { id: "indonesia", code: "IND-06", name: "Indonesia", modules: 40, desc: "Materi EYD V, teknik penulisan karya ilmiah, analisis teks sastra, dan penalaran verbal.", href: "#sec-main", icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>` },
  { id: "arab", code: "ARB-07", name: "Arab", modules: 24, desc: "Kaidah nahwu-shorof dasar, mufrodat harian, latihan membaca teks, dan keterampilan istima'.", href: "#sec-main", icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>` },
  { id: "pkn", code: "PKN-08", name: "PKN", modules: 28, desc: "Wawasan kebangsaan, Pancasila, UUD 1945, sistem tata negara, serta integritas warga.", href: "#sec-main", icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>` }
];

function initShortcutSection() {
  const gridEl = document.getElementById("rm-shortcut-grid");
  const previewEl = document.getElementById("rm-shortcut-preview");
  const codeEl = document.getElementById("rm-sc-code");
  const nameEl = document.getElementById("rm-sc-name");
  const descEl = document.getElementById("rm-sc-desc");
  const availEl = document.getElementById("rm-sc-availability");
  const linkEl = document.getElementById("rm-sc-link");

  if (!gridEl || !previewEl) return;
  let activeSubjectId = SHORTCUT_SUBJECTS[0].id;

  const updatePreview = (subjectId) => {
    const item = SHORTCUT_SUBJECTS.find((s) => s.id === subjectId) || SHORTCUT_SUBJECTS[0];
    activeSubjectId = item.id;

    gridEl.querySelectorAll("[data-shortcut-id]").forEach((btn) => {
      const isActive = btn.getAttribute("data-shortcut-id") === item.id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    previewEl.style.opacity = "0.4";
    setTimeout(() => {
      if (codeEl) codeEl.textContent = item.code;
      if (nameEl) nameEl.textContent = item.name;
      if (descEl) descEl.textContent = item.desc;
      if (availEl) availEl.textContent = `${item.modules} Bahan Ajar Tersedia`;
      if (linkEl) linkEl.setAttribute("href", item.href);
      previewEl.style.opacity = "1";
    }, 100);
  };

  gridEl.innerHTML = SHORTCUT_SUBJECTS.map(
    (item) => `
      <button type="button" role="tab" aria-selected="${item.id === activeSubjectId}" data-shortcut-id="${item.id}" class="rm-shortcut-card ${item.id === activeSubjectId ? "is-active" : ""}">
        <span class="rm-shortcut-icon-box" aria-hidden="true">${item.icon}</span>
        <span class="rm-sub text-xs sm:text-sm font-bold text-white leading-snug">${item.name}</span>
        <span class="text-[11px] text-slate-400 mt-1">${item.modules} Modul</span>
      </button>
    `
  ).join("");

  gridEl.querySelectorAll("[data-shortcut-id]").forEach((btn) => {
    btn.addEventListener("click", () => updatePreview(btn.getAttribute("data-shortcut-id")));
  });

  updatePreview(activeSubjectId);
}

/* ==========================================================================
   [11] SECTION 7B: FONDASI SEGMENTED TAB & ACCORDION SINKRON
   ========================================================================== */
function initFondasiTabsAndAccordions() {
  const tabs = document.querySelectorAll("[data-fondasi-tab]");
  const items = document.querySelectorAll("[data-fondasi-item]");
  if (tabs.length === 0 || items.length === 0) return;

  const activateFondasi = (targetKey, allowToggleClose = false) => {
    const targetItem = document.querySelector(`[data-fondasi-item="${targetKey}"]`);
    const isAlreadyOpen = targetItem && targetItem.getAttribute("data-open") === "true";

    if (allowToggleClose && isAlreadyOpen) {
      targetItem.setAttribute("data-open", "false");
      targetItem.classList.remove("is-open");
      const panel = targetItem.querySelector("[data-fondasi-panel]");
      const trigger = targetItem.querySelector("[data-fondasi-trigger]");
      if (panel) panel.classList.add("hidden");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      return;
    }

    tabs.forEach((tab) => {
      const match = tab.getAttribute("data-fondasi-tab") === targetKey;
      tab.classList.toggle("is-active", match);
      tab.setAttribute("aria-selected", String(match));
    });

    items.forEach((item) => {
      const match = item.getAttribute("data-fondasi-item") === targetKey;
      const panel = item.querySelector("[data-fondasi-panel]");
      const trigger = item.querySelector("[data-fondasi-trigger]");
      item.setAttribute("data-open", String(match));
      item.classList.toggle("is-open", match);
      if (panel) panel.classList.toggle("hidden", !match);
      if (trigger) trigger.setAttribute("aria-expanded", String(match));
    });
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => activateFondasi(tab.getAttribute("data-fondasi-tab"), false)));
  document.querySelectorAll("[data-fondasi-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", () => activateFondasi(trigger.getAttribute("data-fondasi-trigger"), true));
  });

  activateFondasi("pillar", false);
}

/* ==========================================================================
   [12] SECTION 10: DIREKTORI 6 JENJANG PENDIDIKAN (MAKSIMAL 2 POST/LABEL)
   ========================================================================== */
const EDU_CHANNELS = [
  { id: "Sekolah Dasar", name: "Sekolah Dasar" },
  { id: "Menengah Pertama", name: "Menengah Pertama" },
  { id: "Menengah Atas", name: "Menengah Atas" },
  { id: "Menengah Kejuruan", name: "Menengah Kejuruan" },
  { id: "Mahasiswa", name: "Mahasiswa" },
  { id: "Tenaga Pendidik", name: "Tenaga Pendidik" }
];

const CHANNEL_ARTICLES = [
  { id: 1, channel: "Sekolah Dasar", title: "Mengenal Pecahan Sederhana dan Garis Bilangan dengan Ilustrasi Sehari-hari", excerpt: "Pendekatan visual membagi benda konkret untuk membantu siswa Sekolah Dasar memahami konsep pembilang dan penyebut.", author: "Nadia Kusuma, S.Pd.", date: "15 Mei 2025", views: "1.420", readTime: "4 mnt baca", href: "post.html" },
  { id: 2, channel: "Sekolah Dasar", title: "Latihan Membaca Pemahaman & Menemukan Ide Pokok Paragraf untuk Kelas 4–6 SD", excerpt: "Kumpulan cerita pendek bertema lingkungan disertai pertanyaan pemantik agar anak terbiasa menyimpulkan isi bacaan.", author: "Siti Rahmawati, S.Pd.", date: "13 Mei 2025", views: "1.190", readTime: "5 mnt baca", href: "post.html" },
  { id: 3, channel: "Menengah Pertama", title: "Ringkasan IPA Terpadu SMP: Hukum Newton, Gaya Gesek, dan Contoh Soal Terapan", excerpt: "Pembahasan langkah demi langkah menghitung percepatan benda pada bidang datar serta penerapan konsep aksi-reaksi.", author: "Budi Santoso, M.Si.", date: "12 Mei 2025", views: "2.115", readTime: "6 mnt baca", href: "post.html" },
  { id: 4, channel: "Menengah Pertama", title: "Strategi Menyelesaikan Persamaan Linear Satu Variabel Tanpa Menghafal Rumus", excerpt: "Memahami keseimbangan ruas kanan dan kiri agar siswa SMP mampu memecahkan soal cerita aljabar dengan percaya diri.", author: "Nadia Kusuma, S.Pd.", date: "10 Mei 2025", views: "1.780", readTime: "5 mnt baca", href: "post.html" },
  { id: 5, channel: "Menengah Atas", title: "Strategi Cepat Menguasai Penalaran Numerik & Deret Angka untuk Simulasi CBT", excerpt: "Pelajari pola umum barisan aritmetika, geometri bertingkat, serta trik eliminasi jawaban agar pengerjaan soal lebih efisien.", author: "Redaksi Radamerta", date: "09 Mei 2025", views: "2.480", readTime: "6 mnt baca", href: "post.html" },
  { id: 6, channel: "Menengah Atas", title: "Memahami Kaidah Peluang, Permutasi, dan Kombinasi pada Soal Ujian Sekolah", excerpt: "Perbedaan mendasar kapan urutan diperhitungkan atau diabaikan lengkap dengan latihan kasus kontekstual.", author: "Budi Santoso, M.Si.", date: "07 Mei 2025", views: "1.930", readTime: "6 mnt baca", href: "post.html" },
  { id: 7, channel: "Menengah Kejuruan", title: "Simulasi Pencatatan Arus Kas & Laporan Laba Rugi Sederhana untuk Siswa SMK", excerpt: "Praktik penyusunan buku kas masuk-keluar usaha mikro sesuai standar akuntansi dasar dan klasifikasi usaha SE2026.", author: "Drs. Hendra Wijaya", date: "06 Mei 2025", views: "1.640", readTime: "5 mnt baca", href: "post.html" },
  { id: 8, channel: "Menengah Kejuruan", title: "Dasar Keamanan Jaringan & Autentikasi Dua Faktor untuk Praktik Kompetensi Keahlian", excerpt: "Langkah membangun kesadaran keamanan siber, proteksi kredensial, serta konfigurasi akses aman di lingkungan lab komputer.", author: "Fajar Pratama, S.Kom.", date: "04 Mei 2025", views: "1.510", readTime: "5 mnt baca", href: "post.html" },
  { id: 9, channel: "Mahasiswa", title: "Panduan Lengkap Menghitung Kontribusi Nilai Tuton, TMK, dan UAS Universitas Terbuka", excerpt: "Simak pembobotan nilai akhir sesuai ketentuan terbaru UT sehingga target IPK semester dapat diproyeksikan sejak awal.", author: "Tim Akademik UT", date: "03 Mei 2025", views: "3.910", readTime: "7 mnt baca", href: "post.html" },
  { id: 10, channel: "Mahasiswa", title: "Teknik Mengolah Data Survei & Uji Deskriptif untuk Persiapan Skripsi dan Mitra Statistik", excerpt: "Panduan ringkas membaca mean, median, simpangan baku, serta menghindari bias pencacahan saat pengumpulan data lapangan.", author: "Budi Santoso, M.Si.", date: "01 Mei 2025", views: "2.275", readTime: "7 mnt baca", href: "post.html" },
  { id: 11, channel: "Tenaga Pendidik", title: "Merancang Asesmen Diagnostik Awal Semester Menggunakan Soal Berbasis Literasi", excerpt: "Referensi penyusunan kisi-kisi instrumen pemetaan kemampuan awal siswa agar pembelajaran berdiferensiasi berjalan efektif.", author: "Rina Oktaviani, M.Psi.", date: "29 Apr 2025", views: "1.820", readTime: "6 mnt baca", href: "post.html" },
  { id: 12, channel: "Tenaga Pendidik", title: "Pemanfaatan Spreadsheet Terbuka untuk Rekapitulasi Nilai & Analisis Butir Soal Kelas", excerpt: "Rumus praktis menghitung tingkat kesukaran soal serta memantau perkembangan ketuntasan belajar peserta didik.", author: "Ahmad Rasyid, M.Pd.", date: "26 Apr 2025", views: "1.495", readTime: "5 mnt baca", href: "post.html" }
];

function initChannelFeedSection() {
  const channelListEl = document.getElementById("rm-channel-list");
  const feedEl = document.getElementById("rm-article-feed");
  const feedTitleEl = document.getElementById("rm-feed-title");
  const feedCountEl = document.getElementById("rm-feed-count");
  if (!channelListEl || !feedEl) return;

  let activeChannel = EDU_CHANNELS[0].id;
  const MAX_POSTS = 2;

  const getChannelPosts = (chId) =>
    CHANNEL_ARTICLES.filter((art) => art.channel === chId).slice(0, MAX_POSTS);

  const renderChannelList = () => {
    channelListEl.innerHTML = EDU_CHANNELS.map((ch) => {
      const count = getChannelPosts(ch.id).length;
      const isActive = ch.id === activeChannel;
      return `
        <button type="button" role="tab" aria-selected="${isActive}" data-channel-filter="${ch.id}" class="rm-channel-btn ${isActive ? "is-active" : ""}">
          <span class="truncate">${ch.name}</span>
          <span class="rm-channel-count">${count}</span>
        </button>
      `;
    }).join("");

    channelListEl.querySelectorAll("[data-channel-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChannel = btn.getAttribute("data-channel-filter");
        renderChannelList();
        renderArticles();
      });
    });
  };

  const renderArticles = () => {
    const visibleItems = getChannelPosts(activeChannel);
    if (feedTitleEl) feedTitleEl.textContent = `Kanal: ${activeChannel}`;
    if (feedCountEl) feedCountEl.textContent = `${visibleItems.length} Tulisan`;

    feedEl.innerHTML = visibleItems
      .map(
        (art) => `
        <article class="rm-article-card">
          <div class="rm-article-thumb">
            <div class="flex items-start justify-between gap-2 relative z-10">
              <span class="rm-thumb-badge">${art.channel}</span>
              <span class="rm-mono-locked text-white/85">${art.readTime}</span>
            </div>
            <div class="flex items-end justify-between gap-2 relative z-10 mt-6">
              <span class="rm-h1 text-xs font-extrabold tracking-wider text-white/95">RADAMERTA</span>
              <span class="rm-mono-locked text-white/85">${art.date}</span>
            </div>
          </div>
          <div class="flex flex-col justify-between min-w-0">
            <div>
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-white/75">
                <span class="font-medium text-white">${art.author}</span>
                <span>&bull;</span>
                <span class="rm-mono-locked">${art.views} tayangan</span>
              </div>
              <h3 class="rm-sub text-base sm:text-lg font-bold text-white mt-2 leading-snug line-clamp-2">
                <a href="${art.href}" class="hover:text-[var(--rm-tint)] transition-colors">${art.title}</a>
              </h3>
              <p class="rm-card-summary text-white/80 mt-1.5 line-clamp-2">${art.excerpt}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2">
              <a href="${art.href}" class="rm-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold">
                <span>Baca Selengkapnya</span><span aria-hidden="true">&rarr;</span>
              </a>
              <a href="archive.html" class="text-xs font-medium text-white/80 hover:text-white transition-colors">
                Indeks arsip &rarr;
              </a>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  };

  renderChannelList();
  renderArticles();
}

/* ==========================================================================
   [13] SECTION 11, 11B, 12, 13 & 14: TEACHER, PARTNER, KAJIAN, GALERI, KOMENTAR
   ========================================================================== */
const TEACHERS_DATA = [
  { role: "Statistika", name: "Budi Santoso, M.Si.", info: "24 Tulisan • CAT Mitra & Probabilitas", photo: makePortraitAvatar("BS", "#1D4ED8", "#0F172A") },
  { role: "Ekonomi", name: "Drs. Hendra Wijaya", info: "19 Tulisan • UMKM & Sensus SE2026", photo: makePortraitAvatar("HW", "#047857", "#064E3B") },
  { role: "Sosiologi", name: "Rina Oktaviani, M.Psi.", info: "16 Tulisan • Psikologi & Literasi Belajar", photo: makePortraitAvatar("RO", "#4338CA", "#312E81") },
  { role: "Teknologi", name: "Fajar Pratama, S.Kom.", info: "22 Tulisan • Sistem CBT & Keamanan Siber", photo: makePortraitAvatar("FP", "#0F766E", "#134E4A") },
  { role: "Bahasa", name: "Nadia Kusuma, S.Pd.", info: "28 Tulisan • EYD V & Penalaran Verbal", photo: makePortraitAvatar("NK", "#9F1239", "#4C0519") },
  { role: "Kebangsaan", name: "Ahmad Rasyid, M.Pd.", info: "15 Tulisan • PKN & Wawasan Nusantara", photo: makePortraitAvatar("AR", "#1E3A8A", "#1E293B") },
  { role: "IPA Terpadu", name: "Siti Rahmawati, S.Pd.", info: "21 Tulisan • Fisika & Biologi Kontekstual", photo: makePortraitAvatar("SR", "#6D28D9", "#2E1065") },
  { role: "Matematika", name: "Dimas Anggara, M.Pd.", info: "31 Tulisan • Aljabar & Kalkulus Dasar", photo: makePortraitAvatar("DA", "#0284C7", "#0F172A") },
  { role: "Akuntansi", name: "Lestari Mulyani, S.E.", info: "14 Tulisan • Pembukuan Usaha SMK", photo: makePortraitAvatar("LM", "#92400E", "#451A03") },
  { role: "Bahasa Inggris", name: "Yusuf Naufal, M.Hum.", info: "18 Tulisan • Academic Reading & TOEFL", photo: makePortraitAvatar("YN", "#334155", "#0F172A") },
  { role: "Riset Data", name: "Kartika Wulan, M.Stat.", info: "12 Tulisan • Pengolahan Data Survei", photo: makePortraitAvatar("KW", "#0D9488", "#134E4A") },
  { role: "Pedagogi", name: "M. Zulkarnain, M.Pd.", info: "17 Tulisan • Asesmen Diagnostik Kelas", photo: makePortraitAvatar("MZ", "#7C3AED", "#2E1065") }
];

const RELATED_PARTNERS = [
  { code: "UT", name: "Universitas Terbuka", tag: "Akademik & Nilai UAS", href: "page.html" },
  { code: "BPS", name: "BPS / SE2026", tag: "Statistik & Sensus Ekonomi", href: "page.html" },
  { code: "KMD", name: "Kemendikbudristek", tag: "Kurikulum & Referensi", href: "archive.html" },
  { code: "CAT", name: "Portal Simulasi CAT", tag: "Bank Soal & Tryout", href: "page.html" },
  { code: "AKB", name: "Akun Belajar.id", tag: "Akses Platform Edukasi", href: "archive.html" },
  { code: "PMM", name: "Merdeka Mengajar", tag: "Perangkat Ajar Guru", href: "archive.html" },
  { code: "GIT", name: "GitHub Radamerta", tag: "Proyek Terbuka & Skrip", href: "page.html" },
  { code: "LIB", name: "Perpustakaan Digital", tag: "E-Book & Modul Terbuka", href: "archive.html" }
];

const SPECIAL_STUDIES_SECTIONS = [
  {
    id: "economy",
    title: "Lensa Ekonomi",
    subtitle: "Kajian ekonomi mikro, kewirausahaan, dan persiapan data SE2026.",
    labelHref: "archive.html",
    icon: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    articles: [
      { subtopic: "UMKM & SE2026", title: "Menghitung Struktur Biaya & Margin Laba Bersih Usaha Mikro", excerpt: "Panduan praktis memisahkan arus kas pribadi dan usaha untuk pencatatan omzet bulanan.", date: "14 Mei 2025", readTime: "5 mnt", href: "post.html" },
      { subtopic: "Klasifikasi KBLI", title: "Mengenal Kode KBLI 5 Digit Usaha Perdagangan Daring", excerpt: "Cara mencocokkan deskripsi kegiatan usaha agar tidak keliru saat pendataan ekonomi.", date: "11 Mei 2025", readTime: "4 mnt", href: "post.html" },
      { subtopic: "Ekonomi Makro", title: "Memahami Indikator Inflasi Daerah dan Daya Beli Rumah Tangga", excerpt: "Membaca perubahan Indeks Harga Konsumen serta komoditas penyumbang fluktuasi harga.", date: "07 Mei 2025", readTime: "6 mnt", href: "post.html" },
      { subtopic: "Keuangan Pelajar", title: "Menyusun Anggaran Bulanan Mahasiswa Rantau Berbasis Prioritas", excerpt: "Alokasi kebutuhan pokok, dana darurat, dan biaya kuliah dengan metode 50/30/20.", date: "04 Mei 2025", readTime: "4 mnt", href: "post.html" },
      { subtopic: "Koperasi Digital", title: "Transformasi Pencatatan Koperasi Sekolah Menuju Sistem Terbuka", excerpt: "Digitalisasi buku kas anggota untuk transparansi laporan sisa hasil usaha.", date: "01 Mei 2025", readTime: "5 mnt", href: "post.html" },
      { subtopic: "Statistik Harga", title: "Peran Survei Biaya Hidup dalam Menentukan Upah Minimum Wilayah", excerpt: "Mengenal metode penimbangan paket komoditas di tingkat kabupaten dan kota.", date: "28 Apr 2025", readTime: "6 mnt", href: "post.html" },
      { subtopic: "Pasar Tenaga Kerja", title: "Membaca Tren Sektor Pekerjaan Informal pada Sensus Ekonomi", excerpt: "Kontribusi pekerja mandiri digital terhadap penyerapan tenaga kerja lokal.", date: "24 Apr 2025", readTime: "5 mnt", href: "post.html" }
    ]
  },
  {
    id: "social",
    title: "Lensa Sosial",
    subtitle: "Sorotan dinamika pendidikan masyarakat, komunitas belajar, dan demografi.",
    labelHref: "archive.html",
    icon: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    articles: [
      { subtopic: "Komunitas Belajar", title: "Kolaborasi Taman Baca Masyarakat dalam Mendorong Minat Baca", excerpt: "Pendampingan rutin dua kali sepekan terbukti meningkatkan partisipasi literasi anak.", date: "13 Mei 2025", readTime: "5 mnt", href: "post.html" },
      { subtopic: "Demografi", title: "Bonus Demografi dan Kesiapan Angkatan Kerja Muda Daerah", excerpt: "Keterkaitan antara penguasaan keterampilan terapan dan penyerapan tenaga kerja.", date: "09 Mei 2025", readTime: "6 mnt", href: "post.html" },
      { subtopic: "Pendidikan Inklusif", title: "Merancang Materi Ajar Ramah Aksesibilitas Bagi Semua Siswa", excerpt: "Penggunaan tipografi jelas dan kontras warna terjaga untuk pemerataan pemahaman.", date: "05 Mei 2025", readTime: "4 mnt", href: "post.html" },
      { subtopic: "Etika Akademik", title: "Membangun Budaya Diskusi Sehat di Kelas Daring Mahasiswa", excerpt: "Cara menanggapi argumen teman sejawat secara objektif berdasarkan data riset.", date: "02 Mei 2025", readTime: "4 mnt", href: "post.html" },
      { subtopic: "Kewarganegaraan", title: "Partisipasi Pemuda dalam Pengawasan Data Publik Desa", excerpt: "Mendorong keterbukaan informasi desa melalui infografis data kependudukan.", date: "29 Apr 2025", readTime: "5 mnt", href: "post.html" },
      { subtopic: "Psikologi Belajar", title: "Mengatasi Kecemasan Akademik Menjelang Pekan Ujian Akhir", excerpt: "Teknik regulasi emosi dan pembagian target harian agar tetap tenang.", date: "25 Apr 2025", readTime: "5 mnt", href: "post.html" },
      { subtopic: "Kolaborasi Sekolah", title: "Peran Wali Murid dalam Mendampingi Literasi Numerasi di Rumah", excerpt: "Aktivitas sederhana berhitung bersama anak melalui kegiatan belanja harian.", date: "20 Apr 2025", readTime: "4 mnt", href: "post.html" }
    ]
  },
  {
    id: "technology",
    title: "Literasi & Teknologi",
    subtitle: "Pemanfaatan perangkat digital, keamanan siber edukasi, dan otomasi belajar.",
    labelHref: "archive.html",
    icon: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    articles: [
      { subtopic: "Sistem CBT", title: "Mekanisme Pengacakan Soal & Timer Otomatis pada Ujian CAT", excerpt: "Mengenal arsitektur simulasi Computer Assisted Test agar terbiasa mengatur waktu.", date: "15 Mei 2025", readTime: "6 mnt", href: "post.html" },
      { subtopic: "Keamanan Digital", title: "Daftar Periksa Keamanan Akun Akademik & Autentikasi Dua Faktor", excerpt: "Langkah sederhana mencegah peretasan akun portal kuliah dan ujian daring.", date: "10 Mei 2025", readTime: "4 mnt", href: "post.html" },
      { subtopic: "Produktivitas", title: "Mengolah Tabel Nilai & Grafik Belajar dengan Spreadsheet Terbuka", excerpt: "Rumus rata-rata tertimbang dan visualisasi tren skor untuk evaluasi mandiri.", date: "03 Mei 2025", readTime: "5 mnt", href: "post.html" },
      { subtopic: "Pengembangan Web", title: "Merancang Antarmuka Responsif Mulai Layar 360px untuk Siswa", excerpt: "Prinsip mobile-first dan efisiensi aset agar halaman tetap ringan di jaringan lambat.", date: "30 Apr 2025", readTime: "6 mnt", href: "post.html" },
      { subtopic: "Literasi AI", title: "Menggunakan Asisten AI Secara Etis untuk Latihan Soal Mandiri", excerpt: "Cara menyusun prompt verifikasi konsep tanpa menggantikan proses berpikir kritis.", date: "26 Apr 2025", readTime: "5 mnt", href: "post.html" },
      { subtopic: "Manajemen Data", title: "Struktur JSON Sederhana untuk Bank Soal & Pembahasan CBT", excerpt: "Format penyimpanan soal pilihan ganda yang mudah dikelola di sisi klien.", date: "22 Apr 2025", readTime: "6 mnt", href: "post.html" },
      { subtopic: "Aksesibilitas", title: "Pentingnya Font Hyperlegible & Mode Gelap untuk Ujian Durasi Panjang", excerpt: "Mengurangi kelelahan visual peserta ujian melalui pembedaan karakter yang tegas.", date: "18 Apr 2025", readTime: "4 mnt", href: "post.html" }
    ]
  }
];

const GALLERY_MEDIA_ITEMS = [
  { id: 1, type: "video", badge: "08:24", title: "Video 7 Tips Bahagia & Manajemen Stres Menghadapi Ujian CBT", desc: "Panduan praktis menjaga ketenangan mental, manajemen napas, dan fokus pengerjaan soal berbasis waktu.", meta: "Video Tutorial • 08:24" },
  { id: 2, type: "foto", badge: "Pelatihan", title: "Workshop Persiapan Simulasi CAT Calon Mitra Statistik Daerah", desc: "Dokumentasi sesi bedah soal penalaran numerik dan logika bersama peserta pelatihan intensif.", meta: "Foto Kegiatan • Pelatihan" },
  { id: 3, type: "video", badge: "12:15", title: "Video High Excellence Spirit: Strategi Hitung Cepat Nilai UAS UT", desc: "Demonstrasi penggunaan Kalkulator Nilai UAS UT untuk mensimulasikan kontribusi Tuton dan TMK.", meta: "Video Tutorial • 12:15" },
  { id: 4, type: "foto", badge: "Riset", title: "Diskusi Lapangan Klasifikasi Usaha UMKM Menjelang SE2026", desc: "Pemetaan unit usaha mikro dan pengenalan kode KBLI lima digit bersama relawan literasi ekonomi.", meta: "Foto Kegiatan • Riset" },
  { id: 5, type: "video", badge: "06:40", title: "Video The Ramadhan Avengers: Kolaborasi Belajar Kelompok Efektif", desc: "Inspirasi membangun komunitas belajar sebaya yang produktif, konsisten, dan saling mendukung.", meta: "Video Tutorial • 06:40" },
  { id: 6, type: "foto", badge: "Webinar", title: "Webinar Literasi Digital & Keamanan Akun Belajar Pelajar", desc: "Sesi pemaparan etika referensi terbuka dan perlindungan akun akademik dari tautan berbahaya.", meta: "Foto Kegiatan • Webinar" }
];

const COMMENTS_SLIDER_DATA = [
  { quote: "Kalkulator Nilai UAS UT sangat membantu saya memetakan target nilai ujian sejak awal semester. Rumus bobotnya sesuai panduan.", name: "Andini Pratiwi", status: "Mahasiswa UT", photo: makePortraitAvatar("AP", "#1D4ED8", "#0284C7") },
  { quote: "Latihan Simulasi CBT CAT Mitra Statistik di sini terasa mirip kondisi ujian asli. Fitur ganti font Aksesibilitas juga nyaman di mata.", name: "Rizky Hidayat", status: "Peserta Simulasi CBT", photo: makePortraitAvatar("RH", "#047857", "#0D9488") },
  { quote: "Pintasan mata pelajaran Matematika dan IPA memudahkan saya mencari ringkasan materi sebelum ulangan harian.", name: "Dina Maharani", status: "Pelajar SMA", photo: makePortraitAvatar("DM", "#4338CA", "#7C3AED") },
  { quote: "Kalkulator Usaha SE2026 membantu kami menjelaskan klasifikasi omzet dan KBLI kepada pelaku UMKM binaan secara ringkas.", name: "Bagus Saputra", status: "Petugas Lapangan", photo: makePortraitAvatar("BS", "#9F1239", "#EA580C") },
  { quote: "Mode Terang dan Mode Gelapnya sangat mulus. Saya sering memakai Mode Buku saat membaca artikel panjang di malam hari.", name: "Nabila Azzahra", status: "Mahasiswa Statistika", photo: makePortraitAvatar("NA", "#0F766E", "#0891B2") },
  { quote: "Sebagai guru SMK, modul pencatatan arus kas dan soal asesmen diagnostik di RADAMERTA sangat siap pakai untuk kelas.", name: "Teguh Prasetyo", status: "Tenaga Pendidik", photo: makePortraitAvatar("TP", "#6D28D9", "#C026D3") }
];

function initAllSlidersAndMedia() {
  // Section 11: Teacher Slider Non-Otomatis (12 Widget, 4 Desktop / 2 Mobile)
  const teacherTrack = document.getElementById("rm-teacher-track");
  const teacherPrev = document.getElementById("rm-teacher-prev");
  const teacherNext = document.getElementById("rm-teacher-next");

  if (teacherTrack) {
    teacherTrack.innerHTML = TEACHERS_DATA.map(
      (t) => `
      <article class="rm-teacher-slide-card snap-start">
        <div>
          <span class="rm-expertise-badge !mt-0">${t.role}</span>
          <div class="rm-teacher-portrait">
            <img src="${t.photo}" alt="Foto ${t.name}" loading="lazy" />
          </div>
        </div>
        <div class="mt-3 pt-2.5 border-t border-white/10">
          <h3 class="rm-sub text-xs sm:text-sm font-bold text-white leading-snug truncate">${t.name}</h3>
          <p class="text-[11px] text-slate-300 mt-1 leading-relaxed line-clamp-2">${t.info}</p>
        </div>
      </article>
    `
    ).join("");

    const stepTeacher = (dir) => {
      const card = teacherTrack.querySelector(".rm-teacher-slide-card");
      const step = card ? (card.offsetWidth + 14) * (window.innerWidth >= 1024 ? 2 : 1) : 280;
      teacherTrack.scrollBy({ left: dir * step, behavior: "smooth" });
    };
    if (teacherPrev) teacherPrev.addEventListener("click", () => stepTeacher(-1));
    if (teacherNext) teacherNext.addEventListener("click", () => stepTeacher(1));
  }

  // Section 11B: Slider Link Terkait (Auto Loop 8 Widget + Kontrol < >)
  const partnerTrack = document.getElementById("rm-partner-track");
  const partnerPrev = document.getElementById("rm-partner-prev");
  const partnerNext = document.getElementById("rm-partner-next");

  if (partnerTrack) {
    partnerTrack.innerHTML = RELATED_PARTNERS.map(
      (p) => `
      <a href="${p.href}" class="rm-partner-card shrink-0 snap-start" role="listitem">
        <span class="rm-partner-logo shrink-0">${p.code}</span>
        <span class="min-w-0">
          <span class="rm-sub block text-xs sm:text-sm font-bold text-white truncate">${p.name}</span>
          <span class="block text-[11px] text-white/75 truncate mt-0.5">${p.tag}</span>
        </span>
      </a>
    `
    ).join("");

    const scrollPartner = (dir) => {
      const maxScroll = partnerTrack.scrollWidth - partnerTrack.clientWidth;
      if (dir > 0 && partnerTrack.scrollLeft >= maxScroll - 8) {
        partnerTrack.scrollTo({ left: 0, behavior: "smooth" });
      } else if (dir < 0 && partnerTrack.scrollLeft <= 8) {
        partnerTrack.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        partnerTrack.scrollBy({ left: dir * 250, behavior: "smooth" });
      }
    };

    let partnerTimer = setInterval(() => scrollPartner(1), 3800);
    const resetPartnerTimer = () => {
      clearInterval(partnerTimer);
      partnerTimer = setInterval(() => scrollPartner(1), 3800);
    };

    if (partnerPrev) partnerPrev.addEventListener("click", () => { scrollPartner(-1); resetPartnerTimer(); });
    if (partnerNext) partnerNext.addEventListener("click", () => { scrollPartner(1); resetPartnerTimer(); });
    partnerTrack.addEventListener("mouseenter", () => clearInterval(partnerTimer));
    partnerTrack.addEventListener("mouseleave", resetPartnerTimer);
  }

  // Section 12: 3 Kajian Khusus Slider Manual (Maks 7 Post + Direction Line)
  const studiesWrap = document.getElementById("rm-special-studies");
  if (studiesWrap) {
    studiesWrap.innerHTML = SPECIAL_STUDIES_SECTIONS.map(
      (sec) => `
      <div id="sec-${sec.id}">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 rm-section-divider">
          <div class="flex items-start gap-3 min-w-0">
            <span class="rm-kanal-icon shrink-0 mt-0.5" aria-hidden="true">${sec.icon}</span>
            <div class="min-w-0">
              <h2 class="rm-h1 text-lg sm:text-xl font-bold text-white truncate">${sec.title}</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-0.5">${sec.subtitle}</p>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" class="rm-slider-nav-btn" data-study-prev="${sec.id}" aria-label="Geser ${sec.title} ke Kiri">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button type="button" class="rm-slider-nav-btn" data-study-next="${sec.id}" aria-label="Geser ${sec.title} ke Kanan">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        <div id="rm-study-track-${sec.id}" class="rm-partner-track flex items-stretch gap-3 sm:gap-3.5 overflow-x-auto scroll-smooth snap-x mt-5 pb-1">
          ${sec.articles.slice(0, 7).map(
            (art) => `
            <article class="rm-study-slide-card snap-start">
              <div>
                <span class="rm-subtopic-badge">${art.subtopic}</span>
                <h3 class="rm-sub text-xs sm:text-sm lg:text-base font-bold text-white mt-2 leading-snug line-clamp-2">
                  <a href="${art.href}" class="hover:text-[var(--rm-tint)] transition-colors">${art.title}</a>
                </h3>
                <p class="rm-card-summary text-slate-300 mt-1.5 line-clamp-2">${art.excerpt}</p>
              </div>
              <div class="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-slate-400 rm-mono-locked">
                <span>${art.date}</span>
                <span>${art.readTime}</span>
              </div>
            </article>
          `
          ).join("")}
        </div>

        <div class="rm-direction-row">
          <span class="rm-direction-line" aria-hidden="true"></span>
          <a href="${sec.labelHref}" class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--rm-tint)] hover:underline shrink-0">
            <span>Lihat semua post di label ${sec.title}</span><span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    `
    ).join("");

    SPECIAL_STUDIES_SECTIONS.forEach((sec) => {
      const track = document.getElementById(`rm-study-track-${sec.id}`);
      const prev = document.querySelector(`[data-study-prev="${sec.id}"]`);
      const next = document.querySelector(`[data-study-next="${sec.id}"]`);
      if (!track) return;

      const stepStudy = (dir) => {
        const card = track.querySelector(".rm-study-slide-card");
        const step = card ? card.offsetWidth + 14 : 260;
        track.scrollBy({ left: dir * step, behavior: "smooth" });
      };
      if (prev) prev.addEventListener("click", () => stepStudy(-1));
      if (next) next.addEventListener("click", () => stepStudy(1));
    });
  }

  // Section 13: Galeri Media & Modal Preview
  const galleryTrack = document.getElementById("rm-gallery-track");
  const galleryFilters = document.querySelectorAll("[data-gallery-filter]");
  const galleryPrev = document.getElementById("rm-gallery-prev");
  const galleryNext = document.getElementById("rm-gallery-next");
  const mediaModal = document.getElementById("rm-media-modal");
  const mediaClose = document.getElementById("rm-media-modal-close");
  const mediaBadge = document.getElementById("rm-media-modal-badge");
  const mediaVisual = document.getElementById("rm-media-modal-visual");
  const mediaTitle = document.getElementById("rm-media-modal-title");
  const mediaDesc = document.getElementById("rm-media-modal-desc");
  const mediaMeta = document.getElementById("rm-media-modal-meta");

  let activeGalleryFilter = "all";

  const openMediaModal = (item) => {
    if (!mediaModal || !item) return;
    if (mediaBadge) mediaBadge.textContent = item.type === "video" ? "VIDEO TUTORIAL" : "FOTO KEGIATAN";
    if (mediaTitle) mediaTitle.textContent = item.title;
    if (mediaDesc) mediaDesc.textContent = item.desc;
    if (mediaMeta) mediaMeta.textContent = item.meta;

    if (mediaVisual) {
      mediaVisual.innerHTML =
        item.type === "video"
          ? `<span class="rm-play-circle mb-3" aria-hidden="true"><svg class="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span class="rm-mono text-xs text-white/90 px-3 py-1 rounded-full bg-black/40 border border-white/20">Pratinjau Video &bull; ${item.badge}</span>`
          : `<span class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-black/35 border border-white/25 text-white mb-3" aria-hidden="true"><svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></span><span class="text-xs font-semibold text-white/90 px-3 py-1 rounded-full bg-black/40 border border-white/20">Dokumentasi &bull; ${item.badge}</span>`;
    }
    mediaModal.classList.remove("hidden");
  };

  const renderGallery = () => {
    if (!galleryTrack) return;
    const filtered = activeGalleryFilter === "all" ? GALLERY_MEDIA_ITEMS : GALLERY_MEDIA_ITEMS.filter((i) => i.type === activeGalleryFilter);

    galleryTrack.innerHTML = filtered
      .map(
        (item) => `
        <button type="button" class="rm-gallery-card snap-start" data-media-id="${item.id}">
          <div class="rm-gallery-media ${item.type === "foto" ? "is-foto" : ""} flex items-center justify-center">
            <span class="rm-media-corner-badge ${item.type === "video" ? "rm-mono" : ""}">${item.badge}</span>
            ${
              item.type === "video"
                ? `<span class="rm-play-circle" aria-hidden="true"><svg class="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>`
                : `<span class="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-black/35 border border-white/25 text-white/90" aria-hidden="true"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg></span>`
            }
          </div>
          <div class="p-3.5">
            <span class="rm-mono text-[10px] uppercase tracking-wider text-white/75">${item.type === "video" ? "Video Tutorial" : "Foto Kegiatan"}</span>
            <h3 class="rm-sub text-xs sm:text-sm font-bold text-white mt-1 leading-snug line-clamp-2">${item.title}</h3>
          </div>
        </button>
      `
      )
      .join("");

    galleryTrack.querySelectorAll("[data-media-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const found = GALLERY_MEDIA_ITEMS.find((m) => m.id === Number(card.getAttribute("data-media-id")));
        openMediaModal(found);
      });
    });
  };

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGalleryFilter = btn.getAttribute("data-gallery-filter");
      galleryFilters.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });
      renderGallery();
    });
  });

  if (galleryTrack && galleryPrev) galleryPrev.addEventListener("click", () => galleryTrack.scrollBy({ left: -310, behavior: "smooth" }));
  if (galleryTrack && galleryNext) galleryNext.addEventListener("click", () => galleryTrack.scrollBy({ left: 310, behavior: "smooth" }));
  if (mediaClose) mediaClose.addEventListener("click", () => mediaModal && mediaModal.classList.add("hidden"));
  if (mediaModal) mediaModal.addEventListener("click", (e) => { if (e.target === mediaModal) mediaModal.classList.add("hidden"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mediaModal) mediaModal.classList.add("hidden"); });
  renderGallery();

  // Section 14: 6 Komentar Loop Carousel (Center Fokus + Dots)
  const commentStage = document.getElementById("rm-comment-stage");
  const commentDots = document.getElementById("rm-comment-dots");
  const commentPrev = document.getElementById("rm-comment-prev");
  const commentNext = document.getElementById("rm-comment-next");

  if (commentStage && commentDots) {
    let centerIdx = 0;
    const total = COMMENTS_SLIDER_DATA.length;

    const renderComments = () => {
      const isDesktop = window.innerWidth >= 768;
      const prevIdx = (centerIdx - 1 + total) % total;
      const nextIdx = (centerIdx + 1) % total;
      const indices = isDesktop ? [prevIdx, centerIdx, nextIdx] : [centerIdx];

      commentStage.innerHTML = indices
        .map((idx, pos) => {
          const item = COMMENTS_SLIDER_DATA[idx];
          const isCenter = !isDesktop || pos === 1;
          return `
            <article class="rm-comment-focus-card ${isCenter ? "is-center" : "is-side"}" data-comment-jump="${idx}">
              <p class="rm-accent-locked text-slate-200 leading-relaxed">&ldquo;${item.quote}&rdquo;</p>
              <div class="mt-4 pt-3.5 border-t border-white/10 flex items-center gap-3">
                <img src="${item.photo}" alt="Foto ${item.name}" class="rm-comment-photo shrink-0" />
                <div class="min-w-0">
                  <strong class="rm-sub block text-xs sm:text-sm font-bold text-white truncate">${item.name}</strong>
                  <span class="block text-[11px] text-[var(--rm-tint)] mt-0.5">${item.status}</span>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      commentStage.querySelectorAll(".rm-comment-focus-card.is-side").forEach((card) => {
        card.addEventListener("click", () => {
          centerIdx = Number(card.getAttribute("data-comment-jump"));
          renderComments();
        });
      });

      commentDots.innerHTML = COMMENTS_SLIDER_DATA.map(
        (c, idx) => `
          <button type="button" class="rm-carousel-dot ${idx === centerIdx ? "is-active" : ""}" data-comment-dot="${idx}" role="tab" aria-selected="${idx === centerIdx}" aria-label="Komentar ${idx + 1}: ${c.name}"></button>
        `
      ).join("");

      commentDots.querySelectorAll("[data-comment-dot]").forEach((dot) => {
        dot.addEventListener("click", () => {
          centerIdx = Number(dot.getAttribute("data-comment-dot"));
          renderComments();
        });
      });
    };

    if (commentPrev) commentPrev.addEventListener("click", () => { centerIdx = (centerIdx - 1 + total) % total; renderComments(); });
    if (commentNext) commentNext.addEventListener("click", () => { centerIdx = (centerIdx + 1) % total; renderComments(); });
    window.addEventListener("resize", renderComments);
    renderComments();
  }
}

/* ==========================================================================
   [14] INISIALISASI GLOBAL DENGAN ISOLASI TRY/CATCH (PRELOADER ANTI-MACET)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const safeRun = (fn) => {
    try {
      fn();
    } catch (err) {
      console.error("[RADAMERTA]", err);
    }
  };

  safeRun(initPreloaderAndAssets);
  safeRun(initHeaderAndDrawer);
  safeRun(initScrollBehaviors);
  safeRun(initHeroSlider);
  safeRun(initShortcutSection);
  safeRun(initFondasiTabsAndAccordions);
  safeRun(initChannelFeedSection);
  safeRun(initAllSlidersAndMedia);

  safeRun(() => applyColorTheme(localStorage.getItem(STORAGE_KEYS.theme) || DEFAULTS.theme));
  safeRun(() => applyFontPreset(localStorage.getItem(STORAGE_KEYS.font) || DEFAULTS.font));
  safeRun(() => applyLanguage(localStorage.getItem(STORAGE_KEYS.lang) || DEFAULTS.lang));
  safeRun(() => applyColorMode(localStorage.getItem(STORAGE_KEYS.mode) || DEFAULTS.mode));
});
