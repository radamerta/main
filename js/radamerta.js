/* ==========================================================================
   [00] RADAMERTA CORE SCRIPT V1.1 — PETA KODE [SECTION 0] s.d. [SECTION 7]
   - [SECTION 0] Preset Warna/Font/Bahasa, Defaults, Preloader & Lisensi -> [01]..[05]
   - [SECTION 1] Panel Preset, Menu Desktop/Mobile & Search -> [06], [07]
   - [SECTION 2] Hero Slider, Pintasan Mapel & AdSense -> [09], [10], [13B]
   - [SECTION 3] Navtabs Identitas & Count-Up Statistik -> [11]
   - [SECTION 4] Blogger Feed Adapter, Kanal, Pengajar & Mitra -> [12], [13]
   - [SECTION 5] 3 Kajian Khusus -> [13]
   - [SECTION 6] Galeri Media & Komentar Pembaca -> [13]
   - [SECTION 7] Sticky Header, Navfloat App Bar & Back-to-Top -> [08]
   ========================================================================== */

/* ==========================================================================
   [01] KONFIGURASI 9 PRESET WARNA, 9 FONT & 9 BAHASA PENUH
   ========================================================================== */
const COLOR_PRESETS = [
  {
    id: "samudra",
    name: "Samudra Akademik",
    primary: "#1D4ED8",
    accent: "#0284C7",
    isDefault: true,
  },
  { id: "biru-emas", name: "Biru Emas", primary: "#1E3A8A", accent: "#D97706" },
  { id: "zamrud", name: "Zamrud", primary: "#047857", accent: "#0D9488" },
  { id: "indigo", name: "Indigo", primary: "#4338CA", accent: "#7C3AED" },
  { id: "marun", name: "Marun", primary: "#9F1239", accent: "#EA580C" },
  { id: "arang", name: "Arang", primary: "#334155", accent: "#2563EB" },
  { id: "toska", name: "Toska", primary: "#0F766E", accent: "#0891B2" },
  { id: "ungu", name: "Ungu Royal", primary: "#6D28D9", accent: "#C026D3" },
  {
    id: "cokelat",
    name: "Cokelat Arsip",
    primary: "#92400E",
    accent: "#D97706",
  },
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
    accent: { font: "Lora", scale: 1, weight: 400 },
  },
  {
    id: "fokus-minimalis",
    name: "Fokus Minimalis",
    gf: "Exo+2:wght@600;700&family=DM+Sans:wght@400;600;700",
    h1: { font: "Exo 2", scale: 1, weight: 700 },
    sub: { font: "Exo 2", scale: 1, weight: 600 },
    body: { font: "DM Sans", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 },
  },
  {
    id: "jurnal-klasik",
    name: "Jurnal Klasik",
    gf: "Lora:wght@600;700&family=Source+Sans+3:wght@400;600;700",
    h1: { font: "Lora", scale: 1, weight: 700 },
    sub: { font: "Lora", scale: 1, weight: 600 },
    body: { font: "Source Sans 3", scale: 1, weight: 400 },
    accent: { font: "Inter", scale: 0.96, weight: 400 },
  },
  {
    id: "editorial-elegan",
    name: "Editorial Elegan",
    gf: "Playfair+Display:wght@600;700&family=Lato:wght@400;700",
    h1: { font: "Playfair Display", scale: 1, weight: 700 },
    sub: { font: "Playfair Display", scale: 1, weight: 600 },
    body: { font: "Lato", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 },
  },
  {
    id: "mode-buku",
    name: "Mode Buku",
    gf: "Merriweather:wght@400;700",
    h1: { font: "Merriweather", scale: 0.96, weight: 700 },
    sub: { font: "Merriweather", scale: 0.96, weight: 700 },
    body: { font: "Merriweather", scale: 0.94, weight: 400 },
    accent: { font: "Inter", scale: 0.95, weight: 400 },
  },
  {
    id: "akademik-kritis",
    name: "Akademik & Kritis",
    gf: "Libre+Baskerville:wght@400;700&family=PT+Sans:wght@400;700",
    h1: { font: "Libre Baskerville", scale: 0.96, weight: 700 },
    sub: { font: "Libre Baskerville", scale: 0.96, weight: 700 },
    body: { font: "PT Sans", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 },
  },
  {
    id: "ramah-santai",
    name: "Ramah & Santai",
    gf: "Quicksand:wght@600;700&family=Nunito+Sans:wght@400;600;700",
    h1: { font: "Quicksand", scale: 1, weight: 700 },
    sub: { font: "Quicksand", scale: 1, weight: 600 },
    body: { font: "Nunito Sans", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 },
  },
  {
    id: "retro-modern",
    name: "Retro Modern",
    gf: "Space+Grotesk:wght@600;700&family=Work+Sans:wght@400;600;700",
    h1: { font: "Space Grotesk", scale: 1, weight: 700 },
    sub: { font: "Space Grotesk", scale: 1, weight: 600 },
    body: { font: "Work Sans", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 },
  },
  {
    id: "aksesibilitas",
    name: "Aksesibilitas",
    gf: "Atkinson+Hyperlegible:wght@400;700",
    h1: { font: "Atkinson Hyperlegible", scale: 1, weight: 700 },
    sub: { font: "Atkinson Hyperlegible", scale: 1, weight: 700 },
    body: { font: "Atkinson Hyperlegible", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 },
  },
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
      search_placeholder:
        "Cari simulasi CBT, kalkulator UT/SE2026, atau artikel...",
      search_btn: "Cari",
      hero_summary_title: "Ringkasan Instrumen",
      sec_shortcut_title: "Pintasan Mata Pelajaran & Bidang Kajian",
      sec_shortcut_sub:
        "Pilih rumpun kajian di bawah untuk melihat ringkasan materi yang tersedia.",
      btn_view_material: "Lihat Materi",
      sec_identity_tag: "Ruang Belajar, Riset Terapan & Literasi Statistik",
      stat_modules: "Modul & Artikel",
      stat_channels: "Jenjang Kajian",
      stat_tools: "Alat Simulasi",
      tab_selayang: "Selayang Pandang",
      tab_filosofi: "Filosofi",
      tab_pillar: "3 Pillar Utama",
      sec_dir_title: "Direktori Kanal Edukasi",
      sec_teacher_title: "Tim Pengajar & Kontributor",
      sec_teacher_sub:
        "Kurator modul belajar, peneliti terapan, dan penyusun bank soal CBT.",
      sec_partners_title: "Mitra & Sumber Belajar Terkait",
      sec_gallery_title: "Galeri Kegiatan & Video Tutorial",
      gal_all: "Semua",
      gal_photo: "Foto Kegiatan",
      gal_video: "Video Tutorial",
      sec_comments_title: "Komentar & Tanggapan Pembaca",
      footer_desc:
        "Portal blog pendidikan, simulasi tes CBT CAT, dan artikel kajian umum untuk mendukung kemandirian belajar pelajar, mahasiswa, dan praktisi literasi statistik.",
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
      nf_creative: "Kreativitas",
    },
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
      search_placeholder:
        "Search CBT simulations, UT/SE2026 calculators, or articles...",
      search_btn: "Search",
      hero_summary_title: "Instrument Summary",
      sec_shortcut_title: "Subject Shortcuts & Study Fields",
      sec_shortcut_sub:
        "Select a study field below to preview available learning materials.",
      btn_view_material: "View Material",
      sec_identity_tag:
        "Learning Space, Applied Research & Statistical Literacy",
      stat_modules: "Modules & Articles",
      stat_channels: "Education Levels",
      stat_tools: "Simulation Tools",
      tab_selayang: "Overview",
      tab_filosofi: "Philosophy",
      tab_pillar: "3 Core Pillars",
      sec_dir_title: "Education Channel Directory",
      sec_teacher_title: "Teachers & Contributors",
      sec_teacher_sub:
        "Learning module curators, applied researchers, and CBT question authors.",
      sec_partners_title: "Partners & Learning Resources",
      sec_gallery_title: "Activity Gallery & Video Tutorials",
      gal_all: "All",
      gal_photo: "Activity Photos",
      gal_video: "Video Tutorials",
      sec_comments_title: "Reader Comments & Reviews",
      footer_desc:
        "Educational blog portal, CBT CAT simulations, and general study articles supporting independent learning.",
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
      nf_creative: "Creative",
    },
  },
  {
    id: "ar",
    code: "AR",
    name: "العربية (Arab)",
    dir: "rtl",
    dict: {
      nav_home: "الرئيسية",
      nav_article: "المقالات",
      nav_profile: "الملف",
      nav_info: "المعلومات",
      search_placeholder: "ابحث عن محاكاة CBT أو الحاسبات أو المقالات...",
      search_btn: "بحث",
      hero_summary_title: "ملخص الأداة",
      sec_shortcut_title: "اختصارات المواد ومجالات الدراسة",
      sec_shortcut_sub:
        "اختر مجال الدراسة أدناه لمعاينة المواد التعليمية المتاحة.",
      btn_view_material: "عرض المادة",
      sec_identity_tag: "مساحة للتعلم والبحث التطبيقي ومحو الأمية الإحصائية",
      stat_modules: "الوحدات والمقالات",
      stat_channels: "المراحل التعليمية",
      stat_tools: "أدوات المحاكاة",
      tab_selayang: "نظرة عامة",
      tab_filosofi: "الفلسفة",
      tab_pillar: "الركائز الثلاث",
      sec_dir_title: "دليل القنوات التعليمية",
      sec_teacher_title: "المعلمون والمساهمون",
      sec_teacher_sub:
        "منسقو الوحدات التعليمية والباحثون ومعدو بنوك أسئلة CBT.",
      sec_partners_title: "الشركاء ومصادر التعلم",
      sec_gallery_title: "معرض الأنشطة والدروس المرئية",
      gal_all: "الكل",
      gal_photo: "صور الأنشطة",
      gal_video: "فيديوهات تعليمية",
      sec_comments_title: "تعليقات وآراء القراء",
      footer_desc:
        "بوابة تعليمية متكاملة لمحاكاة اختبارات CBT CAT ومقالات التعلم الذاتي للطلاب والباحثين.",
      footer_info_title: "معلومات الموقع",
      footer_about: "عن RADAMERTA",
      footer_archive: "أرشيف المراحل",
      footer_editorial: "إرشادات التحرير",
      footer_index: "فهرس المقالات",
      footer_module: "نموذج وحدة",
      footer_privacy: "سياسة الخصوصية",
      footer_addr_title: "عنواننا ووسائل التواصل",
      nf_home: "الرئيسية",
      nf_menu: "القائمة",
      nf_training: "التدريب",
      nf_creative: "الإبداع",
    },
  },
  {
    id: "zh",
    code: "ZH",
    name: "中文 (Mandarin)",
    dir: "ltr",
    dict: {
      nav_home: "首页",
      nav_article: "文章",
      nav_profile: "简介",
      nav_info: "资讯",
      search_placeholder: "搜索 CBT 模拟、计算器或文章...",
      search_btn: "搜索",
      hero_summary_title: "工具摘要",
      sec_shortcut_title: "学科快捷入口与研究领域",
      sec_shortcut_sub: "选择下方的学科领域以预览可用的学习资料。",
      btn_view_material: "查看资料",
      sec_identity_tag: "学习空间、应用研究与统计素养",
      stat_modules: "模块与文章",
      stat_channels: "教育阶段",
      stat_tools: "模拟工具",
      tab_selayang: "概览",
      tab_filosofi: "理念",
      tab_pillar: "三大支柱",
      sec_dir_title: "教育频道目录",
      sec_teacher_title: "教师与撰稿团队",
      sec_teacher_sub: "课程模块策划者、应用研究人员及 CBT 题库编写者。",
      sec_partners_title: "合作伙伴与相关资源",
      sec_gallery_title: "活动画廊与视频教程",
      gal_all: "全部",
      gal_photo: "活动照片",
      gal_video: "视频教程",
      sec_comments_title: "读者评论与反馈",
      footer_desc:
        "教育博客门户、CBT CAT 考试模拟与综合学习文章平台，助力学生与研究者自主学习。",
      footer_info_title: "网站信息",
      footer_about: "关于 RADAMERTA",
      footer_archive: "阶段存档",
      footer_editorial: "编辑规范",
      footer_index: "文章索引",
      footer_module: "示例模块",
      footer_privacy: "隐私政策",
      footer_addr_title: "地址与社交媒体",
      nf_home: "首页",
      nf_menu: "菜单",
      nf_training: "培训",
      nf_creative: "创意",
    },
  },
  {
    id: "ja",
    code: "JA",
    name: "日本語 (Jepang)",
    dir: "ltr",
    dict: {
      nav_home: "ホーム",
      nav_article: "記事",
      nav_profile: "プロフィール",
      nav_info: "情報",
      search_placeholder: "CBT模擬、計算ツール、記事を検索...",
      search_btn: "検索",
      hero_summary_title: "ツール概要",
      sec_shortcut_title: "科目ショートカットと研究分野",
      sec_shortcut_sub:
        "下の分野を選択して利用可能な学習教材を確認してください。",
      btn_view_material: "教材を見る",
      sec_identity_tag: "学びの場・応用研究・統計リテラシー",
      stat_modules: "教材と記事",
      stat_channels: "教育区分",
      stat_tools: "模擬ツール",
      tab_selayang: "概要",
      tab_filosofi: "理念",
      tab_pillar: "3つの柱",
      sec_dir_title: "教育チャンネル一覧",
      sec_teacher_title: "講師・執筆者",
      sec_teacher_sub:
        "学習モジュールの監修者、応用研究者、CBT問題作成チーム。",
      sec_partners_title: "パートナーと関連資料",
      sec_gallery_title: "活動ギャラリーと動画講座",
      gal_all: "すべて",
      gal_photo: "活動写真",
      gal_video: "動画講座",
      sec_comments_title: "読者のコメントと感想",
      footer_desc:
        "学習者の自立的な学びを支援する教育ブログ、CBT CAT模擬試験、総合学習記事ポータル。",
      footer_info_title: "サイト情報",
      footer_about: "RADAMERTAについて",
      footer_archive: "区分アーカイブ",
      footer_editorial: "編集ガイドライン",
      footer_index: "記事一覧",
      footer_module: "サンプル教材",
      footer_privacy: "プライバシーポリシー",
      footer_addr_title: "所在地・SNS",
      nf_home: "ホーム",
      nf_menu: "メニュー",
      nf_training: "演習",
      nf_creative: "制作",
    },
  },
  {
    id: "ko",
    code: "KO",
    name: "한국어 (Korea)",
    dir: "ltr",
    dict: {
      nav_home: "홈",
      nav_article: "기사",
      nav_profile: "소개",
      nav_info: "정보",
      search_placeholder: "CBT 모의고사, 계산기 또는 기사 검색...",
      search_btn: "검색",
      hero_summary_title: "도구 요약",
      sec_shortcut_title: "과목 바로가기 및 학습 분야",
      sec_shortcut_sub:
        "아래에서 학습 분야를 선택해 이용 가능한 자료를 미리 보세요.",
      btn_view_material: "자료 보기",
      sec_identity_tag: "학습 공간, 응용 연구 및 통계 리터러시",
      stat_modules: "모듈 및 기사",
      stat_channels: "교육 단계",
      stat_tools: "시뮬레이션 도구",
      tab_selayang: "개요",
      tab_filosofi: "철학",
      tab_pillar: "3대 핵심 축",
      sec_dir_title: "교육 채널 디렉토리",
      sec_teacher_title: "강사 및 기여자",
      sec_teacher_sub: "학습 모듈 큐레이터, 응용 연구원 및 CBT 문항 출제진.",
      sec_partners_title: "파트너 및 학습 자료",
      sec_gallery_title: "활동 갤러리 및 영상 튜토리얼",
      gal_all: "전체",
      gal_photo: "활동 사진",
      gal_video: "영상 튜토리얼",
      sec_comments_title: "독자 댓글 및 후기",
      footer_desc:
        "학생과 연구자의 자기주도 학습을 지원하는 교육 블로그, CBT CAT 모의고사 및 학습 아티클 포털.",
      footer_info_title: "사이트 정보",
      footer_about: "RADAMERTA 소개",
      footer_archive: "단계별 아카이브",
      footer_editorial: "편집 가이드라인",
      footer_index: "기사 색인",
      footer_module: "샘플 모듈",
      footer_privacy: "개인정보 처리방침",
      footer_addr_title: "주소 및 소셜 미디어",
      nf_home: "홈",
      nf_menu: "메뉴",
      nf_training: "훈련",
      nf_creative: "창작",
    },
  },
  {
    id: "fr",
    code: "FR",
    name: "Français",
    dir: "ltr",
    dict: {
      nav_home: "Accueil",
      nav_article: "Articles",
      nav_profile: "Profil",
      nav_info: "Informations",
      search_placeholder: "Rechercher un test CBT, calculateur ou article...",
      search_btn: "Chercher",
      hero_summary_title: "Résumé de l'outil",
      sec_shortcut_title: "Raccourcis par Discipline & Domaine",
      sec_shortcut_sub:
        "Sélectionnez un domaine d'étude ci-dessous pour explorer les ressources.",
      btn_view_material: "Voir les Ressources",
      sec_identity_tag:
        "Espace d'Apprentissage, Recherche Appliquée & Littératie Statistique",
      stat_modules: "Modules & Articles",
      stat_channels: "Niveaux d'Étude",
      stat_tools: "Outils de Simulation",
      tab_selayang: "Aperçu",
      tab_filosofi: "Philosophie",
      tab_pillar: "3 Piliers Clés",
      sec_dir_title: "Répertoire des Canaux Éducatifs",
      sec_teacher_title: "Enseignants & Contributeurs",
      sec_teacher_sub:
        "Conservateurs de modules, chercheurs appliqués et auteurs de sujets CBT.",
      sec_partners_title: "Partenaires & Ressources Liées",
      sec_gallery_title: "Galerie d'Activités & Tutoriels Vidéo",
      gal_all: "Tout",
      gal_photo: "Photos d'Activités",
      gal_video: "Tutoriels Vidéo",
      sec_comments_title: "Commentaires & Avis des Lecteurs",
      footer_desc:
        "Portail éducatif, simulations CBT CAT et articles pédagogiques pour soutenir l'apprentissage autonome.",
      footer_info_title: "INFORMATIONS DU SITE",
      footer_about: "À propos de RADAMERTA",
      footer_archive: "Archives par Niveau",
      footer_editorial: "Charte Éditoriale",
      footer_index: "Index des Articles",
      footer_module: "Exemple de Module",
      footer_privacy: "Politique de Confidentialité",
      footer_addr_title: "ADRESSE & RÉSEAUX SOCIAUX",
      nf_home: "Accueil",
      nf_menu: "Menu",
      nf_training: "Formation",
      nf_creative: "Créativité",
    },
  },
  {
    id: "de",
    code: "DE",
    name: "Deutsch",
    dir: "ltr",
    dict: {
      nav_home: "Startseite",
      nav_article: "Artikel",
      nav_profile: "Profil",
      nav_info: "Infos",
      search_placeholder: "CBT-Tests, Rechner oder Artikel suchen...",
      search_btn: "Suchen",
      hero_summary_title: "Werkzeug-Übersicht",
      sec_shortcut_title: "Fachbereiche & Studienfelder",
      sec_shortcut_sub:
        "Wählen Sie unten einen Fachbereich für eine Vorschau der Lernmaterialien.",
      btn_view_material: "Material Ansehen",
      sec_identity_tag:
        "Lernraum, Angewandte Forschung & Statistische Kompetenz",
      stat_modules: "Module & Artikel",
      stat_channels: "Bildungsstufen",
      stat_tools: "Simulationstools",
      tab_selayang: "Überblick",
      tab_filosofi: "Philosophie",
      tab_pillar: "3 Grundpfeiler",
      sec_dir_title: "Bildungskanal-Verzeichnis",
      sec_teacher_title: "Lehrkräfte & Autoren",
      sec_teacher_sub:
        "Kuratoren von Lernmodulen, Forschende und CBT-Aufgabenautoren.",
      sec_partners_title: "Partner & Lernressourcen",
      sec_gallery_title: "Aktivitätsgalerie & Video-Tutorials",
      gal_all: "Alle",
      gal_photo: "Fotos",
      gal_video: "Video-Tutorials",
      sec_comments_title: "Leserkommentare & Bewertungen",
      footer_desc:
        "Bildungsportal, CBT-CAT-Simulationen und Fachartikel zur Förderung des eigenständigen Lernens.",
      footer_info_title: "SEITENINFORMATIONEN",
      footer_about: "Über RADAMERTA",
      footer_archive: "Stufenarchiv",
      footer_editorial: "Redaktionsrichtlinien",
      footer_index: "Artikelverzeichnis",
      footer_module: "Beispielmodul",
      footer_privacy: "Datenschutz",
      footer_addr_title: "ADRESSE & SOZIALE MEDIEN",
      nf_home: "Start",
      nf_menu: "Menü",
      nf_training: "Training",
      nf_creative: "Kreativ",
    },
  },
  {
    id: "es",
    code: "ES",
    name: "Español",
    dir: "ltr",
    dict: {
      nav_home: "Inicio",
      nav_article: "Artículos",
      nav_profile: "Perfil",
      nav_info: "Información",
      search_placeholder:
        "Buscar simulaciones CBT, calculadoras o artículos...",
      search_btn: "Buscar",
      hero_summary_title: "Resumen del Instrumento",
      sec_shortcut_title: "Accesos por Materia y Área de Estudio",
      sec_shortcut_sub:
        "Seleccione un área de estudio abajo para previsualizar los materiales disponibles.",
      btn_view_material: "Ver Material",
      sec_identity_tag:
        "Espacio de Aprendizaje, Investigación Aplicada y Alfabetización Estadística",
      stat_modules: "Módulos y Artículos",
      stat_channels: "Niveles Educativos",
      stat_tools: "Herramientas CBT",
      tab_selayang: "Resumen",
      tab_filosofi: "Filosofía",
      tab_pillar: "3 Pilares Clave",
      sec_dir_title: "Directorio de Canales Educativos",
      sec_teacher_title: "Docentes y Colaboradores",
      sec_teacher_sub:
        "Curadores de módulos educativos, investigadores y autores de bancos CBT.",
      sec_partners_title: "Aliados y Recursos Relacionados",
      sec_gallery_title: "Galería de Actividades y Videotutoriales",
      gal_all: "Todo",
      gal_photo: "Fotos de Actividades",
      gal_video: "Videotutoriales",
      sec_comments_title: "Comentarios y Opiniones de Lectores",
      footer_desc:
        "Portal educativo, simulaciones CBT CAT y artículos formativos para impulsar el aprendizaje autónomo.",
      footer_info_title: "INFORMACIÓN DEL SITIO",
      footer_about: "Sobre RADAMERTA",
      footer_archive: "Archivo por Nivel",
      footer_editorial: "Guía Editorial",
      footer_index: "Índice de Artículos",
      footer_module: "Módulo de Muestra",
      footer_privacy: "Política de Privacidad",
      footer_addr_title: "DIRECCIÓN Y REDES SOCIALES",
      nf_home: "Inicio",
      nf_menu: "Menú",
      nf_training: "Práctica",
      nf_creative: "Creatividad",
    },
  },
];

/* ==========================================================================
   [02] PEMBACA PENGATURAN DEFAULT DARI TATA LETAK (#sec-custom-top)
   ========================================================================== */
const STORAGE_KEYS = {
  theme: "rm_theme_color",
  font: "rm_theme_font",
  lang: "rm_theme_lang",
  mode: "rm_color_mode",
};

function getLayoutDefaults() {
  const customTop = document.getElementById("sec-custom-top");
  return {
    theme: customTop?.getAttribute("data-default-theme") || "samudra",
    font: customTop?.getAttribute("data-default-font") || "main",
    lang: customTop?.getAttribute("data-default-lang") || "id",
    mode: customTop?.getAttribute("data-default-mode") || "light",
  };
}

const DEFAULTS = getLayoutDefaults();
let activeThemeId = DEFAULTS.theme;
let activeFontId = DEFAULTS.font;
let activeLangId = DEFAULTS.lang;

/* ==========================================================================
   [SECTION 0: PRELOADER, LISENSI & KONFIGURASI GLOBAL]
   [02B] SAKLAR KONFIGURASI TEMA (#rm-theme-config — "yes" | "no" + URL/Hash)
   ========================================================================== */
function matchesUrlOrHash(patternListStr) {
  const raw = (patternListStr || "").trim();
  if (!raw) return false;
  if (raw === "*") return true;

  const currentHash = (window.location.hash || "").toLowerCase();
  const currentPath = (
    window.location.pathname + window.location.search
  ).toLowerCase();
  const currentHref = (window.location.href || "").toLowerCase();

  return raw
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
    .some((token) => {
      if (token === "*") return true;
      if (token.startsWith("#"))
        return (
          currentHash === token ||
          currentHash.startsWith(`${token}/`) ||
          currentHref.includes(token)
        );
      return currentPath.includes(token) || currentHref.includes(token);
    });
}

function readThemeConfig() {
  const cfgRoot = document.getElementById("rm-theme-config");
  const isWidgetActive =
    !cfgRoot || cfgRoot.getAttribute("data-showwidget") !== "no";

  const readFlag = (key, defaultYes, defaultTargets, defaultExclude) => {
    const el = isWidgetActive
      ? cfgRoot?.querySelector(`[data-cfg="${key}"]`)
      : null;
    const rawVal = (
      el?.getAttribute("data-value") || (defaultYes ? "yes" : "no")
    )
      .trim()
      .toLowerCase();
    if (rawVal === "no") return false;

    const targets = el?.hasAttribute("data-targets")
      ? el.getAttribute("data-targets")
      : defaultTargets;
    const exclude = el?.hasAttribute("data-exclude")
      ? el.getAttribute("data-exclude")
      : defaultExclude || "";

    if (exclude && matchesUrlOrHash(exclude)) return false;
    if (targets && targets.trim() !== "*") return matchesUrlOrHash(targets);
    return true;
  };

  const tocEl = isWidgetActive
    ? cfgRoot?.querySelector('[data-cfg="autoToc"]')
    : null;
  const tocDefaultOpen =
    (tocEl?.getAttribute("data-open") || "no").trim().toLowerCase() === "yes";

  return {
    showTopbar: readFlag("showTopbar", true, "*"),
    showPresetBtn: readFlag("showPresetBtn", true, "*"),
    showModeBtn: readFlag("showModeBtn", true, "*"),
    showSearchBtn: readFlag("showSearchBtn", true, "*"),
    showMobileMenuBtn: readFlag("showMobileMenuBtn", true, "*"),
    showNavfloat: readFlag("showNavfloat", true, "*"),
    hideHeader: readFlag("hideHeaderOn", true, "#!clean, #!app"),
    hideFooter: readFlag("hideFooterOn", true, "#!clean, #!app"),
    appNavfloat: readFlag("appNavfloatOn", true, "#!app"),
    autoToc: readFlag("autoToc", true, "*"),
    tocDefaultOpen,
    showDropcap: readFlag("showDropcap", true, "*"),
    showPostLabels: readFlag("showPostLabels", true, "*"),
    showShareBar: readFlag("showShareBar", true, "*"),
    showSavePdf: readFlag("showSavePdf", true, "*"),
    showRelatedPosts: readFlag("showRelatedPosts", true, "*"),
    showPostPager: readFlag("showPostPager", true, "*"),
    showComments: readFlag("showComments", true, "*"),
    showA11yBar: readFlag("showA11yBar", true, "*", "#!noa11y"),
    protectArticleCopy: readFlag("protectArticleCopy", false, "*"),
  };
}

function applyThemeConfig() {
  const cfg = readThemeConfig();
  window.RM_CONFIG = cfg;
  const rootEl = document.documentElement;

  rootEl.classList.toggle("rm-hide-topbar", !cfg.showTopbar);
  rootEl.classList.toggle("rm-hide-preset-btn", !cfg.showPresetBtn);
  rootEl.classList.toggle("rm-hide-mode-btn", !cfg.showModeBtn);
  rootEl.classList.toggle("rm-hide-search-btn", !cfg.showSearchBtn);
  rootEl.classList.toggle("rm-hide-mobile-menu", !cfg.showMobileMenuBtn);
  rootEl.classList.toggle("rm-hide-navfloat", !cfg.showNavfloat);
  rootEl.classList.toggle("rm-hide-header", cfg.hideHeader);
  rootEl.classList.toggle("rm-hide-footer", cfg.hideFooter);
  rootEl.classList.toggle("rm-app-navfloat-mode", cfg.appNavfloat);
  rootEl.classList.toggle("rm-hide-dropcap", !cfg.showDropcap);
  rootEl.classList.toggle("rm-hide-post-labels", !cfg.showPostLabels);
  rootEl.classList.toggle("rm-hide-share-bar", !cfg.showShareBar);
  rootEl.classList.toggle("rm-hide-save-pdf", !cfg.showSavePdf);
  rootEl.classList.toggle("rm-hide-related", !cfg.showRelatedPosts);
  rootEl.classList.toggle("rm-hide-pager", !cfg.showPostPager);
  rootEl.classList.toggle("rm-hide-comments", !cfg.showComments);
  rootEl.classList.toggle("rm-protect-copy", cfg.protectArticleCopy);
  rootEl.classList.toggle("rm-hide-a11y", !cfg.showA11yBar);
}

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
   [04] SECTION 0A & 3: PRELOADER, LOGO URL, VERIFIKASI LISENSI (OFFLINE + GAS)
        & UJI COBA: 9 MENIT -> PERINGATAN 2 MENIT -> REDIRECT radamerta.id
   ========================================================================== */
const RM_TRIAL_DURATION_MS = 9 * 60 * 1000; // 9 Menit sebelum peringatan muncul
const RM_WARNING_DURATION_MS = 2 * 60 * 1000; // 2 Menit peringatan sebelum redirect
const RM_TOTAL_LOCK_MS = RM_TRIAL_DURATION_MS + RM_WARNING_DURATION_MS; // 11 Menit total
const RM_REDIRECT_URL = "https://radamerta.id";
const RM_TRIAL_STORAGE_KEY = "rm_license_trial_v3";

function rmSha256Hex(message) {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
    0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
    0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
    0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c,
    0x1f83d9ab, 0x5be0cd19,
  ];
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));

  const bytes = new TextEncoder().encode(message);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 =
        (rotr(7, w[i - 15]) ^ rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3)) >>> 0;
      const s1 =
        (rotr(17, w[i - 2]) ^ rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10)) >>> 0;
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = (rotr(6, e) ^ rotr(11, e) ^ rotr(25, e)) >>> 0;
      const ch = ((e & f) ^ (~e & g)) >>> 0;
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = (rotr(2, a) ^ rotr(13, a) ^ rotr(22, a)) >>> 0;
      const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return H.map((val) => val.toString(16).padStart(8, "0")).join("");
}

function getLicenseContext() {
  const licSlot = document.getElementById("rm-license-slot");
  const customTop = document.getElementById("sec-custom-top");
  const rawBlogId = (
    licSlot?.getAttribute("data-blog-id") ||
    customTop?.getAttribute("data-blog-id") ||
    "RDM-2026-001"
  ).trim();
  const rawKey = (
    licSlot?.getAttribute("data-license-key") ||
    customTop?.getAttribute("data-license-key") ||
    ""
  )
    .trim()
    .toUpperCase();
  const rawGasUrl = (
    licSlot?.getAttribute("data-license-gas-url") ||
    customTop?.getAttribute("data-license-gas-url") ||
    ""
  ).trim();
  const rawHost = (window.location.hostname || "")
    .toLowerCase()
    .replace(/^www\./, "");
  const normalizedHost = rawHost || "local-preview";
  const isBloggerPreview =
    rawHost === "blogger.com" ||
    rawHost.endsWith(".blogger.com") ||
    rawHost.endsWith(".bp.blogspot.com") ||
    (document.body && document.body.id === "layout");
  const isRedirectTarget =
    rawHost === "radamerta.id" || rawHost.endsWith(".radamerta.id");

  return {
    blogId: rawBlogId.toUpperCase(),
    host: normalizedHost,
    inputKey: rawKey,
    gasUrl: rawGasUrl,
    isBloggerPreview,
    isRedirectTarget,
  };
}

function verifyLicenseToken(blogId, inputKey) {
  if (!blogId || !inputKey) return false;
  const s = [82, 68, 77, 35, 50, 48, 50, 54, 33, 75, 101, 121]
    .map((c) => String.fromCharCode(c))
    .join("");
  const digest = rmSha256Hex(`${s}:${blogId}:RADAMERTA-LIC-V1`).toUpperCase();
  const expected = `RDM-${digest.slice(0, 4)}-${digest.slice(12, 16)}-${digest.slice(24, 28)}-${digest.slice(36, 40)}`;
  if (inputKey.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= inputKey.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

async function verifyLicenseWithGas(gasUrl, blogId, inputKey) {
  if (!gasUrl || !blogId || !inputKey) return null;
  const sep = gasUrl.includes("?") ? "&" : "?";
  const url = `${gasUrl}${sep}blogId=${encodeURIComponent(blogId)}&key=${encodeURIComponent(inputKey)}`;

  let controller = null;
  let timeoutId = null;
  try {
    if (typeof AbortController !== "undefined") {
      controller = new AbortController();
      timeoutId = setTimeout(() => controller.abort(), 8000);
    }
    const res = await fetch(
      url,
      controller ? { signal: controller.signal } : undefined,
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      valid: data?.valid === true,
      status: String(data?.status || ""),
      message: String(data?.message || ""),
    };
  } catch {
    return null;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

function initPreloaderAndAssets() {
  const uploadSlot = document.getElementById("rm-upload-image-slot");
  const fallbackBookSvg = (bg) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${bg}"/><path d="M18 20h10a6 6 0 016 6v20a4 4 0 00-4-4H18V20zm28 0H36a6 6 0 00-6 6v20a4 4 0 014-4h12V20z" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round"/></svg>`)}`;

  const customLogoUrl = uploadSlot?.getAttribute("data-logo-url")?.trim();
  [
    { id: "rm-site-logo", bg: "#1D4ED8" },
    { id: "rm-identity-logo-img", bg: "#0F172A" },
    { id: "rm-footer-logo-img", bg: "#1D4ED8" },
  ].forEach(({ id, bg }) => {
    const el = document.getElementById(id);
    if (!el) return;
    const fb = fallbackBookSvg(bg);
    el.src = customLogoUrl || fb;
    el.onerror = () => {
      el.src = fb;
    };
  });

  const preloader = document.getElementById("sec-preloader");
  const statusEl = document.getElementById("rm-license-status");
  if (!preloader) return;

  try {
    const ctx = getLicenseContext();
    const isOfflineLicensed =
      ctx.isBloggerPreview || verifyLicenseToken(ctx.blogId, ctx.inputKey);

    if (statusEl) {
      if (ctx.isBloggerPreview) {
        statusEl.textContent = "Mode Pratinjau Tata Letak Blogger";
      } else if (isOfflineLicensed) {
        statusEl.textContent = `Lisensi Resmi Aktif (${ctx.inputKey.slice(0, 8)}...)`;
      } else if (ctx.gasUrl && ctx.inputKey) {
        statusEl.textContent = "Memverifikasi Lisensi Server...";
      } else {
        statusEl.textContent = "Mode Uji Coba Aktif (9 Menit)";
      }
    }
  } finally {
    setTimeout(() => {
      preloader.classList.add("is-done");
    }, 350);
  }
}

function initLicenseLockSystem() {
  const ctx = getLicenseContext();
  const statusEl = document.getElementById("rm-license-status");
  const pill = document.getElementById("rm-trial-pill");
  const countdownEl = document.getElementById("rm-trial-countdown");
  const lockModal = document.getElementById("rm-license-lock-modal");
  const closeBtn = document.getElementById("rm-license-close-btn");
  const titleEl = document.getElementById("rm-lic-title");
  const subtitleEl = document.getElementById("rm-lic-subtitle");
  const blogIdEl = document.getElementById("rm-lic-blog-id");
  const hostEl = document.getElementById("rm-lic-host");
  const copyBtn = document.getElementById("rm-lic-copy-btn");
  const copyLabelEl = document.getElementById("rm-lic-copy-label");
  const reloadBtn = document.getElementById("rm-lic-reload-btn");

  const unlockUI = (labelText) => {
    try {
      localStorage.removeItem(RM_TRIAL_STORAGE_KEY);
    } catch {}
    if (statusEl && labelText) statusEl.textContent = labelText;
    if (pill) pill.classList.add("hidden");
    if (lockModal) lockModal.classList.add("hidden");
    document.body.classList.remove("rm-is-locked");
  };

  const runTrialAndRedirect = (serverMsg) => {
    if (blogIdEl) blogIdEl.textContent = ctx.blogId;
    if (hostEl) hostEl.textContent = ctx.host;

    const fingerprint = ctx.blogId;
    let startedAt = Date.now();
    try {
      const saved = JSON.parse(
        localStorage.getItem(RM_TRIAL_STORAGE_KEY) || "null",
      );
      if (saved && saved.fp === fingerprint && typeof saved.t === "number") {
        startedAt = saved.t;
      } else {
        localStorage.setItem(
          RM_TRIAL_STORAGE_KEY,
          JSON.stringify({ fp: fingerprint, t: startedAt }),
        );
      }
    } catch {
      startedAt = Date.now();
    }

    let trialTimerId = null;

    const formatRemaining = (ms) => {
      const totalSec = Math.max(0, Math.ceil(ms / 1000));
      const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
      const secs = String(totalSec % 60).padStart(2, "0");
      return `${mins}:${secs}`;
    };

    const openInfoModal = () => {
      if (!lockModal) return;
      if (titleEl) titleEl.textContent = "Informasi Lisensi RADAMERTA";
      if (subtitleEl) {
        subtitleEl.textContent = serverMsg
          ? `${serverMsg} Tema berjalan dalam masa uji coba 9 menit.`
          : "Tema sedang berjalan dalam masa uji coba 9 menit. Pasang kode lisensi resmi berdasarkan Blog ID Anda melalui Tata Letak Blogger.";
      }
      if (closeBtn) closeBtn.classList.remove("hidden");
      lockModal.classList.remove("hidden");
      document.body.classList.remove("rm-is-locked");
    };

    const openWarningModal = (redirectRemainingMs) => {
      if (!lockModal) return;
      if (titleEl) titleEl.textContent = "Masa Uji Coba Berakhir";
      if (subtitleEl) {
        subtitleEl.textContent =
          `Masa uji coba 9 menit telah berakhir atau lisensi tidak aktif. ` +
          `Halaman akan otomatis dialihkan ke radamerta.id dalam ${formatRemaining(redirectRemainingMs)}.`;
      }
      if (closeBtn) closeBtn.classList.add("hidden");
      lockModal.classList.remove("hidden");
      document.body.classList.add("rm-is-locked");
    };

    const tickTrial = () => {
      const now = Date.now();
      const elapsed = now < startedAt ? RM_TOTAL_LOCK_MS : now - startedAt;

      // FASE 1: 0 s/d 9 menit (Masa uji coba normal)
      if (elapsed < RM_TRIAL_DURATION_MS) {
        const trialLeft = RM_TRIAL_DURATION_MS - elapsed;
        if (countdownEl) countdownEl.textContent = formatRemaining(trialLeft);
        if (pill) pill.classList.remove("hidden");
        return;
      }

      // FASE 2: 9 s/d 11 menit (Tampilkan peringatan + hitung mundur 2 menit)
      if (elapsed < RM_TOTAL_LOCK_MS) {
        const warnLeft = RM_TOTAL_LOCK_MS - elapsed;
        if (pill) pill.classList.add("hidden");
        openWarningModal(warnLeft);
        return;
      }

      // FASE 3: >= 11 menit (Redirect otomatis ke radamerta.id)
      if (trialTimerId) {
        clearInterval(trialTimerId);
        trialTimerId = null;
      }
      if (pill) pill.classList.add("hidden");
      openWarningModal(0);

      // Hindari redirect saat di editor/iframe Blogger atau sudah berada di radamerta.id
      if (!ctx.isRedirectTarget && window.top === window.self) {
        window.location.replace(RM_REDIRECT_URL);
      }
    };

    if (pill) {
      pill.addEventListener("click", () => {
        const elapsed = Date.now() - startedAt;
        if (elapsed < RM_TRIAL_DURATION_MS) {
          openInfoModal();
        } else {
          openWarningModal(Math.max(0, RM_TOTAL_LOCK_MS - elapsed));
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        const elapsed = Date.now() - startedAt;
        if (elapsed < RM_TRIAL_DURATION_MS && lockModal) {
          lockModal.classList.add("hidden");
        }
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const textToCopy = `Blog ID: ${ctx.blogId}`;
        try {
          await navigator.clipboard.writeText(textToCopy);
          if (copyLabelEl) copyLabelEl.textContent = "Tersalin!";
          setTimeout(() => {
            if (copyLabelEl) copyLabelEl.textContent = "Salin ID";
          }, 1800);
        } catch {
          if (copyLabelEl) copyLabelEl.textContent = "Salin Manual di Atas";
        }
      });
    }

    if (reloadBtn) {
      reloadBtn.addEventListener("click", () => window.location.reload());
    }

    tickTrial();
    if (Date.now() - startedAt < RM_TOTAL_LOCK_MS) {
      trialTimerId = setInterval(tickTrial, 1000);
    }
  };

  // 1. Jika di editor/preview Blogger atau lisensi offline valid -> langsung buka
  if (ctx.isBloggerPreview) {
    unlockUI("Mode Pratinjau Tata Letak Blogger");
    return;
  }

  if (verifyLicenseToken(ctx.blogId, ctx.inputKey)) {
    unlockUI(`Lisensi Resmi Aktif (${ctx.inputKey.slice(0, 8)}...)`);
    return;
  }

  // 2. Jika ada URL GAS Lisensi & key terisi -> verifikasi ke Google Sheets (GAS)
  if (ctx.gasUrl && ctx.inputKey) {
    verifyLicenseWithGas(ctx.gasUrl, ctx.blogId, ctx.inputKey).then(
      (result) => {
        if (result && result.valid) {
          unlockUI(`Lisensi Server Aktif (${ctx.blogId})`);
        } else {
          runTrialAndRedirect(result?.message || "");
        }
      },
    );
    return;
  }

  // 3. Tanpa lisensi -> mulai alur uji coba 9 menit + peringatan 2 menit + redirect
  runTrialAndRedirect("");
}

/* ==========================================================================
   [SECTION 0: PRELOADER, LISENSI & KONFIGURASI GLOBAL]
   [05] PENGELOLA TEMA WARNA, TIPOGRAFI DINAMIS, BAHASA & DARK/LIGHT MODE
   ========================================================================== */
function applyColorTheme(themeId) {
  const matched =
    COLOR_PRESETS.find((t) => t.id === themeId) || COLOR_PRESETS[0];
  activeThemeId = matched.id;
  document.documentElement.setAttribute("data-theme", activeThemeId);
  localStorage.setItem(STORAGE_KEYS.theme, activeThemeId);

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor && matched.primary) {
    metaThemeColor.setAttribute("content", matched.primary);
  }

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

const RM_GT_LANG_MAP = {
  id: "id",
  en: "en",
  ar: "ar",
  zh: "zh-CN",
  ja: "ja",
  ko: "ko",
  fr: "fr",
  de: "de",
  es: "es",
};

let rmGtScriptLoaded = false;

function rmProtectNoTranslate() {
  const selectors = [
    "code",
    "pre",
    ".rm-b1-404-code",
    "#rm-trial-countdown",
    "#rm-lic-blog-id",
    "#rm-lic-host",
    "#rm-sc-code",
    ".rm-id-stat-num",
    ".rm-partner-logo",
  ];
  document.querySelectorAll(selectors.join(",")).forEach((el) => {
    el.classList.add("notranslate");
    el.setAttribute("translate", "no");
  });

  document
    .querySelectorAll(
      "#sec-header .rm-h1, #sec-footer .rm-h1, #sec-preloader .rm-h1",
    )
    .forEach((brandEl) => {
      brandEl.classList.add("notranslate");
      brandEl.setAttribute("translate", "no");
    });
}

function rmSetGoogTransCookie(targetCode) {
  try {
    const val = targetCode && targetCode !== "id" ? `/id/${targetCode}` : "";
    const expires = val
      ? "max-age=86400"
      : "expires=Thu, 01 Jan 1970 00:00:00 UTC";
    document.cookie = `googtrans=${val}; path=/; ${expires}`;

    const host = window.location.hostname || "";
    if (
      host &&
      host !== "localhost" &&
      host !== "127.0.0.1" &&
      host.includes(".")
    ) {
      document.cookie = `googtrans=${val}; path=/; domain=.${host}; ${expires}`;
    }
  } catch {}
}

function rmHasActiveGoogTransCookie() {
  return /(?:^|;\s*)googtrans=\/id\/(?!id(?:;|$))[^;]+/.test(
    document.cookie || "",
  );
}

function rmTriggerGoogTransCombo(targetCode) {
  let attempts = 0;
  const maxAttempts = 24;
  const timer = setInterval(() => {
    attempts += 1;
    const combo = document.querySelector(".goog-te-combo");
    if (combo) {
      clearInterval(timer);
      if (combo.value !== targetCode) {
        combo.value = targetCode;
        combo.dispatchEvent(new Event("change"));
      }
      return;
    }
    if (attempts >= maxAttempts) clearInterval(timer);
  }, 250);
}

function rmGetGoogleLangCode(langId) {
  const preset = LANGUAGE_PRESETS.find((l) => l.id === langId);
  return preset?.gtCode || RM_GT_LANG_MAP[langId] || langId || "id";
}

function rmGetAllGoogleLangCodes() {
  return Array.from(
    new Set(
      LANGUAGE_PRESETS.map((l) => rmGetGoogleLangCode(l.id)).filter(Boolean),
    ),
  ).join(",");
}

function syncGoogleTranslate(langId, isUserAction) {
  const gtCode = rmGetGoogleLangCode(langId);
  const isLocalFile = window.location.protocol === "file:";

  rmProtectNoTranslate();

  if (gtCode === "id") {
    const wasTranslated = rmHasActiveGoogTransCookie();
    rmSetGoogTransCookie("");
    if (isUserAction && wasTranslated && !isLocalFile) {
      window.location.reload();
    }
    return;
  }

  rmSetGoogTransCookie(gtCode);
  if (isLocalFile) return;

  // Refresh langsung saat pengguna mengganti bahasa agar seluruh halaman terjemah serentak
  if (isUserAction) {
    window.location.reload();
    return;
  }

  if (!document.getElementById("rm-google-translate-el")) {
    const gtBox = document.createElement("div");
    gtBox.id = "rm-google-translate-el";
    gtBox.className = "rm-gt-hidden";
    gtBox.setAttribute("aria-hidden", "true");
    document.body.appendChild(gtBox);
  }

  if (window.google?.translate?.TranslateElement) {
    rmTriggerGoogTransCombo(gtCode);
    return;
  }

  if (!rmGtScriptLoaded) {
    rmGtScriptLoaded = true;
    window.rmGoogleTranslateInit = () => {
      try {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "id",
            includedLanguages: rmGetAllGoogleLangCodes(),
            autoDisplay: false,
          },
          "rm-google-translate-el",
        );
        rmTriggerGoogTransCombo(gtCode);
      } catch {}
    };

    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=rmGoogleTranslateInit";
    script.async = true;
    script.onerror = () => {
      rmGtScriptLoaded = false;
    };
    document.head.appendChild(script);
  } else {
    rmTriggerGoogTransCombo(gtCode);
  }
}

function applyLanguage(langId, isUserAction = false) {
  const prevLang = localStorage.getItem(STORAGE_KEYS.lang) || DEFAULTS.lang;
  const lang =
    LANGUAGE_PRESETS.find((l) => l.id === langId) || LANGUAGE_PRESETS[0];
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
  syncGoogleTranslate(lang.id, isUserAction && prevLang !== lang.id);
}

function applyColorMode(mode) {
  const validMode = mode === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-mode", validMode);
  localStorage.setItem(STORAGE_KEYS.mode, validMode);

  const toggleBtn = document.getElementById("rm-mode-toggle");
  const sunIcon = document.getElementById("rm-icon-sun");
  const moonIcon = document.getElementById("rm-icon-moon");

  if (toggleBtn)
    toggleBtn.setAttribute("aria-pressed", String(validMode === "light"));
  if (sunIcon) sunIcon.classList.toggle("hidden", validMode === "light");
  if (moonIcon) moonIcon.classList.toggle("hidden", validMode === "dark");
}

/* ==========================================================================
   [SECTION 1: HEADER & NAVIGASI]
   [06] PANEL PRESET ACCORDION (BARIS 1 FULL | 4 KIRI & 4 KANAN DI MOBILE)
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

  const activeLangObj =
    LANGUAGE_PRESETS.find((l) => l.id === activeLangId) || defLang;
  const activeFontObj =
    FONT_PRESETS.find((f) => f.id === activeFontId) || defFont;
  const activeColorObj =
    COLOR_PRESETS.find((c) => c.id === activeThemeId) || defColor;

  const buildAccItem = (
    key,
    title,
    activeLabel,
    iconSvg,
    defaultBtnHtml,
    choicesGridHtml,
  ) => {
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
          (l) =>
            `<button type="button" class="rm-drawer-grid-btn ${activeLangId === l.id ? "is-active" : ""}" data-select-lang="${l.id}"><span class="text-xs font-semibold truncate">${l.name}</span><span class="rm-mono text-[10px] opacity-70 shrink-0">${l.code}</span></button>`,
        )
        .join(""),
    ) +
    buildAccItem(
      "font",
      "Gaya Huruf",
      activeFontObj.name,
      `<svg class="w-4 h-4 shrink-0 text-[var(--rm-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>`,
      `<button type="button" class="rm-preset-merged-default w-full ${activeFontId === defFont.id ? "is-active" : ""}" data-select-font="${defFont.id}">
        <span class="rm-mono text-[10px] uppercase opacity-75">Default</span>
        <span class="text-xs font-bold">${defFont.name} (${rmEscapeHtml(defFont.sublabel)})</span>
      </button>`,
      otherFonts
        .map(
          (f) =>
            `<button type="button" class="rm-drawer-grid-btn ${activeFontId === f.id ? "is-active" : ""}" data-select-font="${f.id}"><span class="text-xs font-semibold truncate">${f.name}</span><span class="rm-mono text-[10px] opacity-70 shrink-0">Aa</span></button>`,
        )
        .join(""),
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
          (c) =>
            `<button type="button" class="rm-drawer-grid-btn ${activeThemeId === c.id ? "is-active" : ""}" data-select-color="${c.id}"><span class="text-xs font-semibold truncate">${c.name}</span><span class="flex items-center gap-1 shrink-0"><span class="w-3 h-3 rounded-full border border-white/25" style="background:${c.primary}"></span><span class="w-2.5 h-2.5 rounded-full border border-white/25" style="background:${c.accent}"></span></span></button>`,
        )
        .join(""),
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
        item
          .querySelector(".rm-preset-acc-header")
          ?.setAttribute("aria-expanded", "false");
        item.querySelector(".rm-preset-acc-body")?.classList.add("hidden");
      });

      // Buka item yang diklik jika sebelumnya tertutup
      if (!isAlreadyOpen && currentItem) {
        currentItem.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        currentItem
          .querySelector(".rm-preset-acc-body")
          ?.classList.remove("hidden");
        activePresetAcc = key;
      } else {
        activePresetAcc = null;
      }
    });
  });

  listEl
    .querySelectorAll("[data-select-lang]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        applyLanguage(b.getAttribute("data-select-lang"), true),
      ),
    );

  listEl
    .querySelectorAll("[data-select-font]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        applyFontPreset(b.getAttribute("data-select-font")),
      ),
    );
  listEl
    .querySelectorAll("[data-select-color]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        applyColorTheme(b.getAttribute("data-select-color")),
      ),
    );
}

/* ==========================================================================
   [SECTION 1: HEADER & NAVIGASI]
   [07] MENU DESKTOP & MOBILE VERTIKAL, SEARCH BAR & LOGIKA KLIK LUAR AREA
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
        menu
          .querySelectorAll("[data-subdropdown-menu]")
          .forEach((s) => s.classList.add("hidden"));
        menu
          .querySelectorAll("[data-subdropdown-trigger]")
          .forEach((t) => t.setAttribute("aria-expanded", "false"));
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

  const mobileMenuToggle = document.getElementById("rm-mobile-menu-toggle");
  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      closeTopDrawer();
      closeSearchBar();
      closeAllDropdowns();
      const willOpen = mobileDrawer.classList.contains("hidden");
      mobileDrawer.classList.toggle("hidden", !willOpen);
      mobileMenuToggle.setAttribute("aria-expanded", String(willOpen));
    });
  }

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
  // if (drawer) drawer.addEventListener("click", (e) => e.stopPropagation());

  // Mode Terang / Gelap
  const modeToggle = document.getElementById("rm-mode-toggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", () => {
      const current =
        document.documentElement.getAttribute("data-mode") || DEFAULTS.mode;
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
      const targetSub = parentMenu?.querySelector(
        `[data-subdropdown-menu="${key}"]`,
      );
      if (!parentMenu || !targetSub) return;

      const willOpen = targetSub.classList.contains("hidden");
      parentMenu
        .querySelectorAll("[data-subdropdown-menu]")
        .forEach((m) => m.classList.add("hidden"));
      parentMenu
        .querySelectorAll("[data-subdropdown-trigger]")
        .forEach((t) => t.setAttribute("aria-expanded", "false"));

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
      const q = searchInput.value.trim();
      if (!q) return;

      const host = (window.location.hostname || "").toLowerCase();
      const hasAtom = Boolean(
        document.querySelector(
          'link[rel="alternate"][type="application/atom+xml"]',
        ),
      );
      if (
        host.includes("blogspot.") ||
        hasAtom ||
        window.RM_BLOG_STATE?.isLive
      ) {
        window.location.href = `/search?q=${encodeURIComponent(q)}`;
        return;
      }

      const targetMain = document.getElementById("sec-main");
      if (targetMain) targetMain.scrollIntoView({ behavior: "smooth" });
      closeSearchBar();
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
      link.addEventListener("click", () =>
        mobileDrawer.classList.add("hidden"),
      );
    });
  }

  // Mobile Level 1 (v) — Buka satu, otomatis tutup dropdown lain
  document.querySelectorAll("[data-accordion-trigger]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-accordion-trigger");
      const panel = document.querySelector(`[data-accordion-panel="${id}"]`);
      if (!panel) return;
      const willOpen = panel.classList.contains("hidden");

      // Tutup seluruh panel Level 1 & reset Level 2/3 di dalamnya
      document
        .querySelectorAll("[data-accordion-panel]")
        .forEach((otherPanel) => {
          otherPanel.classList.add("hidden");
          otherPanel
            .querySelectorAll("[data-mobile-subpanel]")
            .forEach((subP) => subP.classList.add("hidden"));
          otherPanel
            .querySelectorAll("[data-mobile-subtrigger]")
            .forEach((subT) => subT.setAttribute("aria-expanded", "false"));
        });
      document
        .querySelectorAll("[data-accordion-trigger]")
        .forEach((otherBtn) => {
          otherBtn.setAttribute("aria-expanded", "false");
          const caret = otherBtn.querySelector(".rm-m-caret");
          if (caret) caret.style.transform = "rotate(0deg)";
        });

      if (willOpen) {
        panel.classList.remove("hidden");
        btn.setAttribute("aria-expanded", "true");
        const icon = btn.querySelector(".rm-m-caret");
        if (icon) icon.style.transform = "rotate(180deg)";
      }
    });
  });

  // Mobile Level 2 (v) -> Level 3 Ke Bawah (Buka satu, tutup sub lain)
  document.querySelectorAll("[data-mobile-subtrigger]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-mobile-subtrigger");
      const subbox = btn.closest(".rm-mobile-subbox");
      const targetPanel = subbox?.querySelector(
        `[data-mobile-subpanel="${id}"]`,
      );
      if (!subbox || !targetPanel) return;

      const willOpen = targetPanel.classList.contains("hidden");

      subbox
        .querySelectorAll("[data-mobile-subpanel]")
        .forEach((p) => p.classList.add("hidden"));
      subbox
        .querySelectorAll("[data-mobile-subtrigger]")
        .forEach((t) => t.setAttribute("aria-expanded", "false"));

      if (willOpen) {
        targetPanel.classList.remove("hidden");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // ==========================================================================
  // [LOGIKA SEMBARANG TEMPAT]: CAPTURE PHASE AGAR PRESET PASTI MENUTUP
  // & KLIK LUAR MODAL VIDEO OTOMATIS MENGECIL (TIDAK HILANG DENGAN SUARA)
  // ==========================================================================
  document.addEventListener(
    "click",
    (e) => {
      const target = e.target;

      // 1. Tutup Preset Drawer jika klik di luar kartu .rm-top-drawer-card
      if (drawer && !drawer.classList.contains("hidden")) {
        if (
          !target.closest(".rm-top-drawer-card") &&
          !target.closest("[data-open-drawer]")
        ) {
          closeTopDrawer();
        }
      }

      // 2. Tutup Search Bar jika klik di luar #rm-search-bar
      if (searchBar && !searchBar.classList.contains("hidden")) {
        if (
          !target.closest("#rm-search-bar") &&
          !target.closest("#rm-search-toggle")
        ) {
          closeSearchBar();
        }
      }

      // 3. Tutup Menu Dropdown Desktop jika klik di luar .rm-dropdown
      if (!target.closest("[data-dropdown]")) {
        closeAllDropdowns();
      }

      // 4. Tutup Mobile Drawer jika klik di luar #rm-mobile-drawer
      if (mobileDrawer && !mobileDrawer.classList.contains("hidden")) {
        if (
          !target.closest("#rm-mobile-drawer") &&
          !target.closest("#rm-nf-menu-btn") &&
          !target.closest("#rm-mobile-menu-toggle")
        ) {
          closeMobileDrawer();
          if (mobileMenuToggle)
            mobileMenuToggle.setAttribute("aria-expanded", "false");
        }
      }

      // 5. Klik di luar kartu Modal Media -> Video mengecil (tetap tampil & jalan); Foto menutup
      const mediaModal = document.getElementById("rm-media-modal");
      if (
        mediaModal &&
        !mediaModal.classList.contains("hidden") &&
        !mediaModal.classList.contains("is-mini")
      ) {
        if (target === mediaModal) {
          if (typeof window.RM_MINIMIZE_OR_CLOSE_MEDIA === "function") {
            window.RM_MINIMIZE_OR_CLOSE_MEDIA();
          } else {
            mediaModal.classList.add("hidden");
          }
        }
      }
    },
    true,
  );

  // Tombol Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeTopDrawer();
      closeSearchBar();
      closeAllDropdowns();
      closeMobileDrawer();
      if (mobileMenuToggle)
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      const mediaModal = document.getElementById("rm-media-modal");
      if (
        mediaModal &&
        !mediaModal.classList.contains("hidden") &&
        !mediaModal.classList.contains("is-mini")
      ) {
        if (typeof window.RM_MINIMIZE_OR_CLOSE_MEDIA === "function") {
          window.RM_MINIMIZE_OR_CLOSE_MEDIA();
        }
      }
    }
  });
}

/* ==========================================================================
   [SECTION 7: FOOTER, NAVFLOAT & BACK-TO-TOP]
   [08] LOGIKA SCROLL: STICKY HEADER SETELAH TERTUTUP, NAVFLOAT, BTT & AI RING
   Catatan:
   - Header menjadi sticky tepat saat header asli tertutupi gulir (>= threshold).
   - Desktop (>= 1024px): Navfloat & BTT muncul bersamaan saat sticky aktif, lalu Navfloat
     sembunyi saat viewport mencapai 3/4 akhir footer dan muncul kembali saat scroll up.
   - Mobile/Tab (< 1024px): Navfloat menjadi menu bawah tetap full-width dan BTT tersembunyi.
   - Lingkaran (ring) Asisten AI terisi otomatis mengikuti rasio progres halaman.
   ========================================================================== */
function initScrollBehaviors() {
  const shell = document.getElementById("rm-hero-header-shell");
  const header = document.getElementById("sec-header");
  const topbar = document.getElementById("sec-topbar");
  const footerEl = document.getElementById("sec-footer");
  const navfloat = document.getElementById("rm-navfloat");
  const bttFloat = document.getElementById("rm-btt-float");
  const ringFill = document.getElementById("rm-ai-ring-fill");
  const aiBtn = document.getElementById("rm-nf-ai-btn");

  const RING_CIRCUMFERENCE = 169.65;

  const getHeaderCoverPoint = () => {
    const topbarH = topbar ? topbar.offsetHeight : 0;
    const headerH =
      header && !header.classList.contains("is-sticky")
        ? header.offsetHeight
        : 64;
    return Math.max(80, topbarH + headerH);
  };

  let stickyThreshold = getHeaderCoverPoint();

  const updateOnScroll = () => {
    const currentY = window.scrollY;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    const ratio = Math.min(1, Math.max(0, currentY / maxScroll));
    const isDesktop = window.innerWidth >= 1024;

    // Progres Ring Melingkar Asisten AI (Semua Layar)
    if (ringFill) {
      const offset = RING_CIRCUMFERENCE * (1 - ratio);
      ringFill.style.strokeDashoffset = offset.toFixed(2);
    }

    const isHeaderHidden =
      document.documentElement.classList.contains("rm-hide-header");
    const isAppNavfloat = document.documentElement.classList.contains(
      "rm-app-navfloat-mode",
    );
    const isHeaderCovered = !isHeaderHidden && currentY >= stickyThreshold;

    if (header) {
      header.classList.toggle("is-sticky", isHeaderCovered);
      if (shell)
        shell.style.paddingTop = isHeaderCovered
          ? `${header.offsetHeight}px`
          : "0px";
    }

    // BTT hanya muncul di Desktop bersamaan saat sticky aktif (atau menjelang bawah bila tanpa header)
    if (bttFloat) {
      const showBttDesktop = isHeaderHidden ? ratio >= 0.45 : isHeaderCovered;
      bttFloat.classList.toggle("is-hidden", !isDesktop || !showBttDesktop);
    }

    // Logika Navfloat Desktop vs Mobile/Tab
    if (navfloat) {
      if (!isDesktop) {
        // Mobile/Tab: selalu tampil sebagai menu bawah tetap mirip aplikasi
        navfloat.classList.remove("is-hidden");
      } else if (isAppNavfloat) {
        // Halaman Aplikasi (#!app): hanya muncul tepat saat mencapai akhir scroll
        const isAtBottom =
          maxScroll > 40 &&
          currentY + window.innerHeight >=
            document.documentElement.scrollHeight - 24;
        navfloat.classList.toggle("is-hidden", !isAtBottom);
      } else if (isHeaderHidden) {
        // Halaman bersih tanpa header (#!clean): muncul setelah scroll > 240px kecuali 3/4 akhir footer
        let passedFooter = false;
        if (
          footerEl &&
          !document.documentElement.classList.contains("rm-hide-footer")
        ) {
          const footerTop = currentY + footerEl.getBoundingClientRect().top;
          const footerThreeQuarterY = footerTop + footerEl.offsetHeight * 0.75;
          passedFooter = currentY + window.innerHeight >= footerThreeQuarterY;
        }
        navfloat.classList.toggle("is-hidden", currentY < 240 || passedFooter);
      } else if (!isHeaderCovered) {
        navfloat.classList.add("is-hidden");
      } else {
        let passedThreeQuarterFooter = false;
        if (
          footerEl &&
          !document.documentElement.classList.contains("rm-hide-footer")
        ) {
          const footerTop = currentY + footerEl.getBoundingClientRect().top;
          const footerThreeQuarterY = footerTop + footerEl.offsetHeight * 0.75;
          const viewportBottom = currentY + window.innerHeight;
          passedThreeQuarterFooter = viewportBottom >= footerThreeQuarterY;
        } else {
          passedThreeQuarterFooter = ratio >= 0.92;
        }
        navfloat.classList.toggle("is-hidden", passedThreeQuarterFooter);
      }
    }
  };

  if (bttFloat)
    bttFloat.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
  if (aiBtn) {
    aiBtn.addEventListener("click", () => {
      const target =
        document.getElementById("sec-main") ||
        document.getElementById("sec-banner");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", () => {
    if (header && !header.classList.contains("is-sticky"))
      stickyThreshold = getHeaderCoverPoint();
    updateOnScroll();
  });
  updateOnScroll();
}

/* ==========================================================================
   [SECTION 2: HERO BANNER, ADSENSE ATAS & PINTASAN MAPEL]
   [09] HERO BANNER SLIDER (GESER SMOOTH + NAVTABS RINGKASAN + DUKUNGAN WIDGET JSON)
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
      {
        label: "Format Ujian",
        value: "CAT Waktu Nyata",
        detail:
          "Simulasi mengacu pada alur tes CAT sebenarnya lengkap dengan hitung mundur waktu otomatis.",
      },
      {
        label: "Komposisi Soal",
        value: "Numerik & Logika",
        detail:
          "Mencakup deret angka, aritmetika sosial, penalaran verbal, dan pemahaman bacaan.",
      },
      {
        label: "Evaluasi Skor",
        value: "Pembahasan Otomatis",
        detail:
          "Kunci jawaban dan analisis skor langsung tampil setelah seluruh soal diselesaikan.",
      },
    ],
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
      {
        label: "Skema Penilaian",
        value: "Tuton & TMK",
        detail:
          "Mendukung bobot Tutorial Online (30%), Tuweb/TTM (50%), serta Tugas Mata Kuliah (20%).",
      },
      {
        label: "Konversi Mutu",
        value: "A s.d. E",
        detail:
          "Otomatis memetakan skor akhir numerik ke rentang huruf mutu akademik Universitas Terbuka.",
      },
      {
        label: "Akurasi Rumus",
        value: "100% Panduan",
        detail:
          "Menyertakan validasi syarat ambang batas minimal 30% skor UAS agar kontribusi aktif.",
      },
    ],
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
      {
        label: "Klasifikasi",
        value: "KBLI & Skala Usaha",
        detail:
          "Membantu pencocokan kategori usaha mikro, kecil, maupun menengah berdasarkan omzet.",
      },
      {
        label: "Perhitungan",
        value: "Omzet & Laba Bersih",
        detail:
          "Memisahkan komponen pendapatan kotor dan beban operasional bulanan secara rapi.",
      },
      {
        label: "Standar Data",
        value: "Sensus Ekonomi 2026",
        detail:
          "Dirancang selaras dengan kebutuhan pendataan lapangan Sensus Ekonomi mendatang.",
      },
    ],
  },
];

function initHeroSlider() {
  const slider = document.getElementById("rm-hero-slider");
  const track = document.getElementById("rm-hero-track");
  if (!slider || !track) return;

  const customHeroUrl = document
    .getElementById("rm-upload-image-slot")
    ?.getAttribute("data-hero-bg-url")
    ?.trim();
  let activeSlides = HERO_SLIDES;
  try {
    const jsonEl = document.getElementById("rm-hero-slides-json");
    if (jsonEl && jsonEl.textContent.trim()) {
      const parsed = JSON.parse(jsonEl.textContent.trim());
      if (Array.isArray(parsed) && parsed.length > 0) activeSlides = parsed;
    }
  } catch {}

  const total = activeSlides.length;
  let activeIndex = total > 1 ? 1 : 0;
  let autoPlayTimer = null;
  let touchStartX = 0;

  track.innerHTML = activeSlides
    .map((slide, sIdx) => {
      const imgSrc = customHeroUrl || slide.imageUrl;
      const dotsHtml = activeSlides
        .map(
          (_, dIdx) =>
            `<button type="button" class="rm-hero-dot ${dIdx === sIdx ? "is-active" : ""}" data-hero-dot="${dIdx}" aria-label="Slide ${dIdx + 1}"></button>`,
        )
        .join("");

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
    `,
        )
        .join("");

      const firstM = slide.metrics[0];
      const headingTag = sIdx === 1 ? "h1" : "h2";
      const imgAttr =
        sIdx === 1
          ? 'fetchpriority="high" decoding="async"'
          : 'loading="lazy" decoding="async"';

      return `
      <div class="rm-hero-slide-item grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div class="lg:col-span-5 rm-hero-media-pane relative min-h-[200px] sm:min-h-[250px] lg:min-h-full">
          <img src="${imgSrc}" alt="Ilustrasi ${slide.title}" width="800" height="600" ${imgAttr} class="w-full h-full object-cover block" />
          <div class="rm-hero-media-overlay" aria-hidden="true"></div>
          <div class="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
            <span class="rm-hero-badge inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">${slide.badge}</span>
            <span class="rm-mono-locked px-2.5 py-1 rounded-full bg-slate-950/60 border border-white/20 text-white">Slide ${sIdx + 1} / ${total}</span>
          </div>
        </div>

        <div class="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between">
          <div>
            <span class="rm-mono-locked font-semibold text-[var(--rm-accent)]">${slide.note}</span>
            <${headingTag} class="rm-h1-locked text-2xl md:text-[32px] font-extrabold tracking-tight mt-1.5">${slide.title}</${headingTag}>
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
    })
    .join("");

  const goToSlide = (nextIdx) => {
    activeIndex = ((nextIdx % total) + total) % total;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
  };

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayTimer = setInterval(() => goToSlide(activeIndex + 1), 6500);
  };
  const stopAutoPlay = () => {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  };
  const restartAutoPlay = () => {
    stopAutoPlay();
    startAutoPlay();
  };

  track.querySelectorAll("[data-hero-prev]").forEach((b) =>
    b.addEventListener("click", () => {
      goToSlide(activeIndex - 1);
      restartAutoPlay();
    }),
  );
  track.querySelectorAll("[data-hero-next]").forEach((b) =>
    b.addEventListener("click", () => {
      goToSlide(activeIndex + 1);
      restartAutoPlay();
    }),
  );
  track.querySelectorAll("[data-hero-dot]").forEach((b) =>
    b.addEventListener("click", () => {
      goToSlide(Number(b.getAttribute("data-hero-dot")));
      restartAutoPlay();
    }),
  );

  // Interaktivitas Navtabs Ringkasan Instrumen
  track.querySelectorAll("[data-summary-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const [sIdx, mIdx] = tabBtn
        .getAttribute("data-summary-tab")
        .split("-")
        .map(Number);
      const slide = activeSlides[sIdx];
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
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );
  slider.addEventListener(
    "touchend",
    (e) => {
      const diffX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diffX) > 45) {
        goToSlide(diffX < 0 ? activeIndex + 1 : activeIndex - 1);
        restartAutoPlay();
      }
    },
    { passive: true },
  );

  goToSlide(activeIndex);
  startAutoPlay();
}

/* ==========================================================================
   [SECTION 2: HERO BANNER, ADSENSE ATAS & PINTASAN MAPEL]
   [10] PINTASAN 8 MATA PELAJARAN & PANEL PREVIEW (4 KIRI | 4 KANAN)
   ========================================================================== */
const SHORTCUT_SUBJECTS = [
  {
    id: "matematika",
    code: "MTK-01",
    name: "Matematika",
    modules: 42,
    desc: "Kumpulan modul aljabar, kalkulus dasar, statistika terapan, serta bank soal numerik CBT.",
    href: "#sec-main",
    icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>`,
  },
  {
    id: "ipa",
    code: "IPA-02",
    name: "IPA",
    modules: 38,
    desc: "Ringkasan konsep fisika, kimia, dan biologi terpadu lengkap dengan eksperimen virtual.",
    href: "#sec-main",
    icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`,
  },
  {
    id: "ips",
    code: "IPS-03",
    name: "IPS",
    modules: 35,
    desc: "Pembahasan geografi, sejarah, sosiologi, serta analisis ekonomi mikro-makro.",
    href: "#sec-main",
    icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  },
  {
    id: "english",
    code: "ENG-04",
    name: "English",
    modules: 30,
    desc: "Panduan tata bahasa, reading comprehension akademik, dan kosakata TOEFL/IELTS.",
    href: "#sec-main",
    icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>`,
  },
  {
    id: "mandarin",
    code: "MAN-05",
    name: "Mandarin",
    modules: 18,
    desc: "Pengenalan pinyin, nada dasar, penulisan aksara Hanzi esensial, serta percakapan HSK.",
    href: "#sec-main",
    icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
  },
  {
    id: "indonesia",
    code: "IND-06",
    name: "Indonesia",
    modules: 40,
    desc: "Materi EYD V, teknik penulisan karya ilmiah, analisis teks sastra, dan penalaran verbal.",
    href: "#sec-main",
    icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>`,
  },
  {
    id: "arab",
    code: "ARB-07",
    name: "Arab",
    modules: 24,
    desc: "Kaidah nahwu-shorof dasar, mufrodat harian, latihan membaca teks, dan keterampilan istima'.",
    href: "#sec-main",
    icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>`,
  },
  {
    id: "pkn",
    code: "PKN-08",
    name: "PKN",
    modules: 28,
    desc: "Wawasan kebangsaan, Pancasila, UUD 1945, sistem tata negara, serta integritas warga.",
    href: "#sec-main",
    icon: `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
  },
];

function initShortcutSection() {
  const gridEl = document.getElementById("rm-shortcut-grid");
  const leftEl = document.getElementById("rm-shortcut-left");
  const rightEl = document.getElementById("rm-shortcut-right");
  const previewEl = document.getElementById("rm-shortcut-preview");
  const codeEl = document.getElementById("rm-sc-code");
  const nameEl = document.getElementById("rm-sc-name");
  const descEl = document.getElementById("rm-sc-desc");
  const availEl = document.getElementById("rm-sc-availability");
  const linkEl = document.getElementById("rm-sc-link");

  if (!gridEl || !leftEl || !rightEl || !previewEl) return;
  let activeSubjectId = SHORTCUT_SUBJECTS[0].id;

  const getModuleCount = (item) => {
    if (
      window.RM_BLOG_STATE?.isLive &&
      Array.isArray(window.RM_BLOG_STATE.posts)
    ) {
      const target = item.name.toLowerCase();
      const matched = window.RM_BLOG_STATE.posts.filter((p) =>
        (p.labels || []).some((lbl) => lbl.toLowerCase() === target),
      ).length;
      if (matched > 0) return matched;
    }
    return item.modules;
  };

  const updatePreview = (subjectId) => {
    const item =
      SHORTCUT_SUBJECTS.find((s) => s.id === subjectId) || SHORTCUT_SUBJECTS[0];
    activeSubjectId = item.id;
    const countVal = getModuleCount(item);
    const targetHref = window.RM_BLOG_STATE?.isLive
      ? `/search/label/${encodeURIComponent(item.name)}`
      : item.href;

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
      if (availEl) availEl.textContent = `${countVal} Bahan Ajar Tersedia`;
      if (linkEl) linkEl.setAttribute("href", targetHref);
      previewEl.style.opacity = "1";
    }, 100);
  };

  const renderCard = (item) => `
      <button type="button" role="tab" aria-selected="${item.id === activeSubjectId}" data-shortcut-id="${item.id}" class="rm-shortcut-card ${item.id === activeSubjectId ? "is-active" : ""}">
        <span class="rm-shortcut-icon-box" aria-hidden="true">${item.icon}</span>
        <span class="rm-sub text-[11px] sm:text-xs font-bold text-white leading-tight truncate w-full px-0.5">${item.name}</span>
        <span class="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate w-full">${getModuleCount(item)} Modul</span>
      </button>
    `;

  const renderShortcuts = () => {
    leftEl.innerHTML = SHORTCUT_SUBJECTS.slice(0, 4).map(renderCard).join("");
    rightEl.innerHTML = SHORTCUT_SUBJECTS.slice(4, 8).map(renderCard).join("");

    gridEl.querySelectorAll("[data-shortcut-id]").forEach((btn) => {
      btn.addEventListener("click", () =>
        updatePreview(btn.getAttribute("data-shortcut-id")),
      );
    });

    updatePreview(activeSubjectId);
  };

  window.RM_REFRESH_SHORTCUTS = renderShortcuts;
  renderShortcuts();
}

/* ==========================================================================
   [SECTION 3: PROFIL & IDENTITAS LEMBAGA]
   [11] NAVTABS IDENTITAS & ANIMASI COUNT-UP STATISTIK
   ========================================================================== */
function initIdentityNavtabs() {
  const tabs = document.querySelectorAll("[data-identity-tab]");
  const panels = document.querySelectorAll("[data-identity-panel]");
  if (tabs.length > 0 && panels.length > 0) {
    const activateTab = (targetKey) => {
      tabs.forEach((tab) => {
        const isMatch = tab.getAttribute("data-identity-tab") === targetKey;
        tab.classList.toggle("is-active", isMatch);
        tab.setAttribute("aria-selected", String(isMatch));
      });

      panels.forEach((panel) => {
        const isMatch = panel.getAttribute("data-identity-panel") === targetKey;
        panel.classList.toggle("hidden", !isMatch);
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activateTab(tab.getAttribute("data-identity-tab"));
      });
    });

    activateTab("selayang");
  }

  // Animasi Hitung Angka Statistik (Count-Up saat terlihat di layar)
  const statsWrap = document.getElementById("rm-id-stats-wrap");
  const statNums = document.querySelectorAll(
    ".rm-id-stat-num[data-count-target]",
  );
  if (!statsWrap || statNums.length === 0) return;

  let hasAnimated = false;
  const runCountUp = () => {
    if (hasAnimated) return;
    hasAnimated = true;

    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      statNums.forEach((el) => {
        const target = Number(el.getAttribute("data-count-target")) || 0;
        const suffix = el.getAttribute("data-count-suffix") || "";
        const current = Math.round(target * eased);
        el.textContent = `${current}${suffix}`;
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        statNums.forEach((el) => {
          const target = el.getAttribute("data-count-target") || "0";
          const suffix = el.getAttribute("data-count-suffix") || "";
          el.textContent = `${target}${suffix}`;
        });
      }
    };

    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCountUp();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );
    observer.observe(statsWrap);
  } else {
    runCountUp();
  }
}

/* ==========================================================================
   [SECTION 4: PENDIDIKAN (KANAL, PENGAJAR & MITRA)]
   [12] ADAPTER BLOGGER JSON FEED & DIREKTORI KANAL EDUKASI
   ========================================================================== */
window.RM_BLOG_STATE = {
  isLive: false,
  totalResults: 0,
  posts: [],
};

function rmEscapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function rmClampDescToTotal(_title, desc, maxDesc = 150) {
  const cleanDesc = String(desc || "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleanDesc) return "";
  if (cleanDesc.length <= maxDesc) return cleanDesc;
  const cut = cleanDesc.slice(0, maxDesc - 3);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 20 ? cut.slice(0, lastSpace) : cut).trim()}...`;
}

function rmStripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html || "";
  return (div.textContent || div.innerText || "").replace(/\s+/g, " ").trim();
}

function rmFormatIndoDate(isoStr) {
  if (!isoStr) return "";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "";
  return `${String(d.getDate()).padStart(2, "0")} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function rmMapBloggerEntry(entry, idx) {
  const title = entry.title?.$t || "Artikel Tanpa Judul";
  const rawHtml = entry.summary?.$t || entry.content?.$t || "";
  const plain = rmStripHtml(rawHtml);
  const excerpt = plain.length > 145 ? `${plain.slice(0, 142)}...` : plain;
  const wordCount = plain ? plain.split(" ").length : 120;
  const readMins = Math.max(2, Math.ceil(wordCount / 180));
  const labels = (entry.category || []).map((c) => c.term).filter(Boolean);
  const altLink =
    (entry.link || []).find((l) => l.rel === "alternate")?.href || "post.html";
  const rawThumb = entry.media$thumbnail?.url || "";
  const thumb = rawThumb
    ? rawThumb.replace(/\/s\d+(-c)?\//, "/w640-h360-c/")
    : "";
  const author = entry.author?.[0]?.name?.$t || "Redaksi Radamerta";

  return {
    id: entry.id?.$t || `feed-${idx}`,
    labels,
    channel: labels[0] || "Umum",
    title,
    excerpt,
    author,
    date: rmFormatIndoDate(entry.published?.$t),
    views: "-",
    readTime: `${readMins} mnt baca`,
    href: altLink,
    thumb,
  };
}

function initBloggerFeedAdapter() {
  const feedSlot = document.getElementById("rm-blog-feed-slot");
  const mode = (feedSlot?.getAttribute("data-feed-source") || "auto")
    .trim()
    .toLowerCase();
  const customUrl = (feedSlot?.getAttribute("data-feed-url") || "")
    .trim()
    .replace(/\/$/, "");
  const host = (window.location.hostname || "").toLowerCase();
  const hasBloggerAtom = Boolean(
    document.querySelector(
      'link[rel="alternate"][type="application/atom+xml"]',
    ),
  );
  const isBloggerHost = host.includes("blogspot.") || hasBloggerAtom;

  if (mode === "local") return;
  if (mode === "auto" && !isBloggerHost && !customUrl) return;

  const applyFeedPayload = (payload) => {
    const entries = payload?.feed?.entry || [];
    if (!Array.isArray(entries) || entries.length === 0) return;

    const mapped = entries.map(rmMapBloggerEntry);
    const totalResults =
      Number(payload?.feed?.openSearch$totalResults?.$t) || mapped.length;

    window.RM_BLOG_STATE = {
      isLive: true,
      totalResults,
      posts: mapped,
    };

    const firstStat = document.querySelector(
      "#rm-id-stats-wrap .rm-id-stat-num[data-count-target]",
    );
    if (firstStat) {
      firstStat.setAttribute("data-count-target", String(totalResults));
      firstStat.setAttribute("data-count-suffix", "");
      firstStat.textContent = String(totalResults);
    }

    if (typeof window.RM_REFRESH_CHANNELS === "function")
      window.RM_REFRESH_CHANNELS();
    if (typeof window.RM_REFRESH_TEACHERS === "function")
      window.RM_REFRESH_TEACHERS();
    if (typeof window.RM_REFRESH_STUDIES === "function")
      window.RM_REFRESH_STUDIES();
    if (typeof window.RM_REFRESH_SHORTCUTS === "function")
      window.RM_REFRESH_SHORTCUTS();
    if (typeof window.RM_REFRESH_BLOG1 === "function")
      window.RM_REFRESH_BLOG1();
    if (typeof window.RM_REFRESH_AUTHOR === "function")
      window.RM_REFRESH_AUTHOR();
    if (typeof window.RM_REFRESH_STATS === "function")
      window.RM_REFRESH_STATS();
    if (typeof window.RM_REFRESH_SITEMAP === "function")
      window.RM_REFRESH_SITEMAP();
  };

  if (customUrl) {
    const cbName = `__rmFeedCb_${Date.now()}`;
    const script = document.createElement("script");
    const cleanup = () => {
      delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    };
    window[cbName] = (data) => {
      cleanup();
      applyFeedPayload(data);
    };
    script.src = `${customUrl}/feeds/posts/default?alt=json-in-script&max-results=150&callback=${cbName}`;
    script.onerror = cleanup;
    setTimeout(cleanup, 7000);
    document.head.appendChild(script);
    return;
  }

  fetch("/feeds/posts/default?alt=json&max-results=150")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data) applyFeedPayload(data);
    })
    .catch(() => {});
}

const EDU_CHANNELS = [
  { id: "Sekolah Dasar", name: "Sekolah Dasar" },
  { id: "Menengah Pertama", name: "Menengah Pertama" },
  { id: "Menengah Atas", name: "Menengah Atas" },
  { id: "Menengah Kejuruan", name: "Menengah Kejuruan" },
  { id: "Mahasiswa", name: "Mahasiswa" },
  { id: "Tenaga Pendidik", name: "Tenaga Pendidik" },
];

const CHANNEL_ARTICLES = [
  {
    id: 1,
    channel: "Sekolah Dasar",
    title:
      "Mengenal Pecahan Sederhana dan Garis Bilangan dengan Ilustrasi Sehari-hari",
    excerpt:
      "Pendekatan visual membagi benda konkret untuk membantu siswa Sekolah Dasar memahami konsep pembilang dan penyebut.",
    author: "Nadia Kusuma, S.Pd.",
    date: "15 Mei 2025",
    views: "1.420",
    readTime: "4 mnt baca",
    href: "post.html",
  },
  {
    id: 2,
    channel: "Sekolah Dasar",
    title:
      "Latihan Membaca Pemahaman & Menemukan Ide Pokok Paragraf untuk Kelas 4–6 SD",
    excerpt:
      "Kumpulan cerita pendek bertema lingkungan disertai pertanyaan pemantik agar anak terbiasa menyimpulkan isi bacaan.",
    author: "Siti Rahmawati, S.Pd.",
    date: "13 Mei 2025",
    views: "1.190",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 3,
    channel: "Sekolah Dasar",
    title:
      "Mengukur Keliling dan Luas Bangun Datar Persegi Panjang Secara Praktis",
    excerpt:
      "Latihan soal bergambar untuk menghitung keliling dan luas permukaan benda di sekitar ruang kelas.",
    author: "Dimas Anggara, M.Pd.",
    date: "08 Mei 2025",
    views: "980",
    readTime: "4 mnt baca",
    href: "post.html",
  },
  {
    id: 4,
    channel: "Sekolah Dasar",
    title:
      "Mengenal Siklus Air dan Perubahan Wujud Benda untuk Pelajaran IPAS SD",
    excerpt:
      "Penjelasan sederhana proses penguapan, pengembunan, dan hujan disertai eksperimen aman di rumah.",
    author: "Siti Rahmawati, S.Pd.",
    date: "02 Mei 2025",
    views: "1.050",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 5,
    channel: "Menengah Pertama",
    title:
      "Ringkasan IPA Terpadu SMP: Hukum Newton, Gaya Gesek, dan Contoh Soal Terapan",
    excerpt:
      "Pembahasan langkah demi langkah menghitung percepatan benda pada bidang datar serta penerapan konsep aksi-reaksi.",
    author: "Budi Santoso, M.Si.",
    date: "12 Mei 2025",
    views: "2.115",
    readTime: "6 mnt baca",
    href: "post.html",
  },
  {
    id: 6,
    channel: "Menengah Pertama",
    title:
      "Strategi Menyelesaikan Persamaan Linear Satu Variabel Tanpa Menghafal Rumus",
    excerpt:
      "Memahami keseimbangan ruas kanan dan kiri agar siswa SMP mampu memecahkan soal cerita aljabar dengan percaya diri.",
    author: "Nadia Kusuma, S.Pd.",
    date: "10 Mei 2025",
    views: "1.780",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 7,
    channel: "Menengah Pertama",
    title:
      "Panduan Menulis Teks Eksposisi dan Menyusun Argumen Berbasis Fakta untuk SMP",
    excerpt:
      "Struktur tesis, rangkaian argumen, dan penegasan ulang lengkap dengan contoh paragraf siap pakai.",
    author: "Nadia Kusuma, S.Pd.",
    date: "05 Mei 2025",
    views: "1.340",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 8,
    channel: "Menengah Atas",
    title:
      "Strategi Cepat Menguasai Penalaran Numerik & Deret Angka untuk Simulasi CBT",
    excerpt:
      "Pelajari pola umum barisan aritmetika, geometri bertingkat, serta trik eliminasi jawaban agar pengerjaan soal lebih efisien.",
    author: "Redaksi Radamerta",
    date: "09 Mei 2025",
    views: "2.480",
    readTime: "6 mnt baca",
    href: "post.html",
  },
  {
    id: 9,
    channel: "Menengah Atas",
    title:
      "Memahami Kaidah Peluang, Permutasi, dan Kombinasi pada Soal Ujian Sekolah",
    excerpt:
      "Perbedaan mendasar kapan urutan diperhitungkan atau diabaikan lengkap dengan latihan kasus kontekstual.",
    author: "Budi Santoso, M.Si.",
    date: "07 Mei 2025",
    views: "1.930",
    readTime: "6 mnt baca",
    href: "post.html",
  },
  {
    id: 10,
    channel: "Menengah Atas",
    title: "Ringkasan Stoikiometri dan Penyetaraan Reaksi Kimia Kelas XI SMA",
    excerpt:
      "Cara menentukan pereaksi pembatas serta menghitung mol zat hasil reaksi tanpa kekeliruan satuan.",
    author: "Siti Rahmawati, S.Pd.",
    date: "03 Mei 2025",
    views: "1.670",
    readTime: "6 mnt baca",
    href: "post.html",
  },
  {
    id: 11,
    channel: "Menengah Atas",
    title:
      "Teknik Skimming dan Scanning pada Teks Reading Comprehension Bahasa Inggris",
    excerpt:
      "Strategi menemukan gagasan utama dan informasi tersirat secara cepat saat mengerjakan ujian berbasis komputer.",
    author: "Yusuf Naufal, M.Hum.",
    date: "28 Apr 2025",
    views: "1.540",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 12,
    channel: "Menengah Kejuruan",
    title:
      "Simulasi Pencatatan Arus Kas & Laporan Laba Rugi Sederhana untuk Siswa SMK",
    excerpt:
      "Praktik penyusunan buku kas masuk-keluar usaha mikro sesuai standar akuntansi dasar dan klasifikasi usaha SE2026.",
    author: "Drs. Hendra Wijaya",
    date: "06 Mei 2025",
    views: "1.640",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 13,
    channel: "Menengah Kejuruan",
    title:
      "Dasar Keamanan Jaringan & Autentikasi Dua Faktor untuk Praktik Kompetensi Keahlian",
    excerpt:
      "Langkah membangun kesadaran keamanan siber, proteksi kredensial, serta konfigurasi akses aman di lingkungan lab komputer.",
    author: "Fajar Pratama, S.Kom.",
    date: "04 Mei 2025",
    views: "1.510",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 14,
    channel: "Mahasiswa",
    title:
      "Panduan Lengkap Menghitung Kontribusi Nilai Tuton, TMK, dan UAS Universitas Terbuka",
    excerpt:
      "Simak pembobotan nilai akhir sesuai ketentuan terbaru UT sehingga target IPK semester dapat diproyeksikan sejak awal.",
    author: "Tim Akademik UT",
    date: "03 Mei 2025",
    views: "3.910",
    readTime: "7 mnt baca",
    href: "post.html",
  },
  {
    id: 15,
    channel: "Mahasiswa",
    title:
      "Teknik Mengolah Data Survei & Uji Deskriptif untuk Persiapan Skripsi dan Mitra Statistik",
    excerpt:
      "Panduan ringkas membaca mean, median, simpangan baku, serta menghindari bias pencacahan saat pengumpulan data lapangan.",
    author: "Budi Santoso, M.Si.",
    date: "01 Mei 2025",
    views: "2.275",
    readTime: "7 mnt baca",
    href: "post.html",
  },
  {
    id: 16,
    channel: "Mahasiswa",
    title:
      "Menghitung Ukuran Sampel Minimum Survei Menggunakan Rumus Slovin dan Cochran",
    excerpt:
      "Perbandingan kapan memakai populasi terbatas atau tak terbatas dalam penyusunan proposal penelitian kuantitatif.",
    author: "Kartika Wulan, M.Stat.",
    date: "27 Apr 2025",
    views: "2.090",
    readTime: "6 mnt baca",
    href: "post.html",
  },
  {
    id: 17,
    channel: "Mahasiswa",
    title:
      "Tata Cara Sitasi Ilmiah Gaya APA Edisi ke-7 untuk Artikel Jurnal dan Tugas Akhir",
    excerpt:
      "Contoh penulisan kutipan langsung, parafrase, dan daftar pustaka dari buku, jurnal daring, serta dokumen resmi.",
    author: "Nadia Kusuma, S.Pd.",
    date: "22 Apr 2025",
    views: "1.880",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 18,
    channel: "Mahasiswa",
    title:
      "Persiapan Tes Potensi Akademik & Penalaran Logis Seleksi Mitra Statistik",
    excerpt:
      "Latihan soal silogisme, analitik posisi, dan interpretasi tabel statistik untuk meningkatkan ketepatan menjawab.",
    author: "Budi Santoso, M.Si.",
    date: "19 Apr 2025",
    views: "2.640",
    readTime: "6 mnt baca",
    href: "post.html",
  },
  {
    id: 19,
    channel: "Tenaga Pendidik",
    title:
      "Merancang Asesmen Diagnostik Awal Semester Menggunakan Soal Berbasis Literasi",
    excerpt:
      "Referensi penyusunan kisi-kisi instrumen pemetaan kemampuan awal siswa agar pembelajaran berdiferensiasi berjalan efektif.",
    author: "Rina Oktaviani, M.Psi.",
    date: "29 Apr 2025",
    views: "1.820",
    readTime: "6 mnt baca",
    href: "post.html",
  },
  {
    id: 20,
    channel: "Tenaga Pendidik",
    title:
      "Pemanfaatan Spreadsheet Terbuka untuk Rekapitulasi Nilai & Analisis Butir Soal Kelas",
    excerpt:
      "Rumus praktis menghitung tingkat kesukaran soal serta memantau perkembangan ketuntasan belajar peserta didik.",
    author: "Ahmad Rasyid, M.Pd.",
    date: "26 Apr 2025",
    views: "1.495",
    readTime: "5 mnt baca",
    href: "post.html",
  },
  {
    id: 21,
    channel: "Tenaga Pendidik",
    title:
      "Menyusun Rubrik Penilaian Proyek Kurikulum Merdeka yang Objektif dan Transparan",
    excerpt:
      "Langkah merumuskan indikator ketercapaian kompetensi agar umpan balik kepada peserta didik lebih terarah.",
    author: "M. Zulkarnain, M.Pd.",
    date: "21 Apr 2025",
    views: "1.410",
    readTime: "5 mnt baca",
    href: "post.html",
  },
];

function initChannelFeedSection() {
  const channelListEl = document.getElementById("rm-channel-list");
  const dropdownWrap = document.getElementById("rm-channel-dropdown-wrap");
  const dropdownBtn = document.getElementById("rm-channel-dropdown-btn");
  const dropdownMenu = document.getElementById("rm-channel-dropdown-menu");
  const activeLabelEl = document.getElementById("rm-channel-active-label");
  const activeCountEl = document.getElementById("rm-channel-active-count");
  const feedEl = document.getElementById("rm-article-feed");
  const feedTitleEl = document.getElementById("rm-feed-title");
  const feedArchiveLinkEl = document.getElementById("rm-feed-archive-link");
  if (!channelListEl || !feedEl) return;

  let activeChannelsList = EDU_CHANNELS;
  try {
    const chJsonEl = document.getElementById("rm-channels-json");
    if (chJsonEl && chJsonEl.textContent.trim()) {
      const parsedCh = JSON.parse(chJsonEl.textContent.trim());
      if (Array.isArray(parsedCh) && parsedCh.length > 0)
        activeChannelsList = parsedCh;
    }
  } catch {}

  let activeChannel = activeChannelsList[0].id;
  const MAX_POSTS = 2;

  const getSourcePosts = () =>
    window.RM_BLOG_STATE?.isLive && window.RM_BLOG_STATE.posts.length > 0
      ? window.RM_BLOG_STATE.posts
      : CHANNEL_ARTICLES;

  const matchesChannel = (art, chId) => {
    const target = chId.toLowerCase();
    if (Array.isArray(art.labels) && art.labels.length > 0) {
      return art.labels.some((lbl) => lbl.toLowerCase() === target);
    }
    return (art.channel || "").toLowerCase() === target;
  };

  const getChannelTotalCount = (chId) =>
    getSourcePosts().filter((art) => matchesChannel(art, chId)).length;

  const getChannelPosts = (chId) =>
    getSourcePosts()
      .filter((art) => matchesChannel(art, chId))
      .slice(0, MAX_POSTS);

  const setDropdownOpen = (isOpen) => {
    if (!dropdownBtn || !dropdownMenu) return;
    dropdownMenu.classList.toggle("hidden", !isOpen);
    dropdownBtn.setAttribute("aria-expanded", String(isOpen));
  };

  const renderChannelList = () => {
    const buttonsMarkup = activeChannelsList
      .map((ch) => {
        const totalCount = getChannelTotalCount(ch.id);
        const isActive = ch.id === activeChannel;
        return `
        <button type="button" role="tab" aria-selected="${isActive}" data-channel-filter="${rmEscapeHtml(ch.id)}" class="rm-channel-btn ${isActive ? "is-active" : ""}">
          <span class="truncate">${rmEscapeHtml(ch.name)}</span>
          <span class="rm-channel-count">${totalCount}</span>
        </button>
      `;
      })
      .join("");

    channelListEl.innerHTML = buttonsMarkup;
    if (dropdownMenu) dropdownMenu.innerHTML = buttonsMarkup;

    const activeObj =
      activeChannelsList.find((c) => c.id === activeChannel) ||
      activeChannelsList[0];
    const activeTotal = getChannelTotalCount(activeChannel);
    if (activeLabelEl) activeLabelEl.textContent = activeObj.name;
    if (activeCountEl) activeCountEl.textContent = String(activeTotal);

    const bindChannelClicks = (container, closeDropdownAfter) => {
      if (!container) return;
      container.querySelectorAll("[data-channel-filter]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          activeChannel = btn.getAttribute("data-channel-filter");
          if (closeDropdownAfter) setDropdownOpen(false);
          renderChannelList();
          renderArticles();
        });
      });
    };

    bindChannelClicks(channelListEl, false);
    bindChannelClicks(dropdownMenu, true);
  };

  const renderArticles = () => {
    const visibleItems = getChannelPosts(activeChannel);
    if (feedTitleEl) feedTitleEl.textContent = `Kanal: ${activeChannel}`;
    if (feedArchiveLinkEl) {
      feedArchiveLinkEl.setAttribute(
        "href",
        `/search/label/${encodeURIComponent(activeChannel)}`,
      );
      feedArchiveLinkEl.innerHTML = `<span>Indeks arsip</span><svg class="w-4 h-4 ml-1 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M1.99974 13.0001L1.9996 11.0002L18.1715 11.0002L14.2218 7.05044L15.636 5.63623L22 12.0002L15.636 18.3642L14.2218 16.9499L18.1716 13.0002L1.99974 13.0001Z"></path></svg>`;
    }

    if (visibleItems.length === 0) {
      feedEl.innerHTML = `<div class="col-span-full rounded-2xl p-5 bg-slate-950/35 border border-white/15 text-xs sm:text-sm text-white/80">Belum ada artikel pada label <strong>${rmEscapeHtml(activeChannel)}</strong>.</div>`;
      return;
    }

    feedEl.innerHTML = visibleItems
      .map(
        (art) => `
        <article class="rm-article-card">
          <div class="rm-article-thumb relative overflow-hidden">
            ${art.thumb ? `<img src="${rmEscapeHtml(art.thumb)}" alt="${rmEscapeHtml(art.title)}" class="absolute inset-0 w-full h-full object-cover opacity-55" loading="lazy" />` : ""}
            <div class="flex flex-wrap items-start justify-between gap-1 relative z-10">
              <span class="rm-thumb-badge">${rmEscapeHtml(activeChannel)}</span>
              <span class="rm-mono-locked text-[10px] sm:text-xs text-white/85">${rmEscapeHtml(art.readTime)}</span>
            </div>
            <div class="flex items-end justify-between gap-1.5 relative z-10 mt-4 lg:mt-6">
              <span class="rm-h1 text-[10px] sm:text-xs font-extrabold tracking-wider text-white/95">RADAMERTA</span>
              <span class="rm-mono-locked text-[10px] sm:text-xs text-white/85 hidden sm:inline">${rmEscapeHtml(art.date)}</span>
            </div>
          </div>
          <div class="flex flex-col justify-between min-w-0">
            <div>
              <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[12px] text-white/75">
                <span class="font-medium text-white truncate max-w-full">${rmEscapeHtml(art.author)}</span>
                ${art.views && art.views !== "-" ? `<span class="hidden sm:inline">&#8226;</span><span class="rm-mono-locked hidden sm:inline">${rmEscapeHtml(art.views)} tayangan</span>` : ""}
              </div>
              <h3 class="rm-sub text-xs sm:text-sm lg:text-lg font-bold text-white mt-1.5 lg:mt-2 leading-snug line-clamp-2">
                <a href="${rmEscapeHtml(art.href)}" class="hover:text-[var(--rm-tint)] transition-colors">${rmEscapeHtml(art.title)}</a>
              </h3>
              <p class="rm-card-summary text-[11px] sm:text-xs lg:text-sm text-white/80 mt-1 lg:mt-1.5 line-clamp-2">${rmEscapeHtml(rmClampDescToTotal(art.title, art.excerpt, 150))}</p>
            </div>
            <div class="mt-2.5 lg:mt-4 pt-2 lg:pt-3 border-t border-white/15 flex items-center justify-start">
              <a href="${rmEscapeHtml(art.href)}" class="rm-btn-primary inline-flex items-center gap-1 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold">
                <span>Baca</span><span class="hidden sm:inline">Selengkapnya</span><span aria-hidden="true">&#8594;</span>
              </a>
            </div>
          </div>
        </article>
      `,
      )
      .join("");
  };

  if (dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = dropdownMenu.classList.contains("hidden");
      setDropdownOpen(willOpen);
    });

    document.addEventListener("click", (e) => {
      if (dropdownWrap && !dropdownWrap.contains(e.target)) {
        setDropdownOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDropdownOpen(false);
    });
  }

  window.RM_REFRESH_CHANNELS = () => {
    renderChannelList();
    renderArticles();
  };

  renderChannelList();
  renderArticles();
}

/* ==========================================================================
   [SECTION 4, 5 & 6: PENGAJAR, MITRA, KAJIAN KHUSUS, GALERI & KOMENTAR]
   [13] DATA WIDGET & INISIALISASI SLIDER INTERAKTIF
   ========================================================================== */
const TEACHERS_DATA = [
  {
    role: "Editor",
    name: "Budi Santoso, M.Si.",
    slug: "budi-santoso",
    photo: makePortraitAvatar("BS", "#1D4ED8", "#0F172A"),
  },
  {
    role: "Peneliti",
    name: "Drs. Hendra Wijaya",
    slug: "hendra-wijaya",
    photo: makePortraitAvatar("HW", "#047857", "#064E3B"),
  },
  {
    role: "Kurator",
    name: "Rina Oktaviani, M.Psi.",
    slug: "rina-oktaviani",
    photo: makePortraitAvatar("RO", "#4338CA", "#312E81"),
  },
  {
    role: "Penulis",
    name: "Fajar Pratama, S.Kom.",
    slug: "fajar-pratama",
    photo: makePortraitAvatar("FP", "#0F766E", "#134E4A"),
  },
  {
    role: "Editor",
    name: "Nadia Kusuma, S.Pd.",
    slug: "nadia-kusuma",
    photo: makePortraitAvatar("NK", "#9F1239", "#4C0519"),
  },
  {
    role: "Kontributor",
    name: "Ahmad Rasyid, M.Pd.",
    slug: "ahmad-rasyid",
    photo: makePortraitAvatar("AR", "#1E3A8A", "#1E293B"),
  },
  {
    role: "Penulis",
    name: "Siti Rahmawati, S.Pd.",
    slug: "siti-rahmawati",
    photo: makePortraitAvatar("SR", "#6D28D9", "#2E1065"),
  },
  {
    role: "Kurator",
    name: "Dimas Anggara, M.Pd.",
    slug: "dimas-anggara",
    photo: makePortraitAvatar("DA", "#0284C7", "#0F172A"),
  },
  {
    role: "Kontributor",
    name: "Lestari Mulyani, S.E.",
    slug: "lestari-mulyani",
    photo: makePortraitAvatar("LM", "#92400E", "#451A03"),
  },
  {
    role: "Penulis",
    name: "Yusuf Naufal, M.Hum.",
    slug: "yusuf-naufal",
    photo: makePortraitAvatar("YN", "#334155", "#0F172A"),
  },
  {
    role: "Peneliti",
    name: "Kartika Wulan, M.Stat.",
    slug: "kartika-wulan",
    photo: makePortraitAvatar("KW", "#0D9488", "#134E4A"),
  },
  {
    role: "Kontributor",
    name: "M. Zulkarnain, M.Pd.",
    slug: "m-zulkarnain",
    photo: makePortraitAvatar("MZ", "#7C3AED", "#2E1065"),
  },
];

const RELATED_PARTNERS = [
  {
    code: "UT",
    name: "Universitas Terbuka",
    tag: "Akademik & Nilai UAS",
    href: "page.html",
  },
  {
    code: "BPS",
    name: "BPS / SE2026",
    tag: "Statistik & Sensus Ekonomi",
    href: "page.html",
  },
  {
    code: "KMD",
    name: "Kemendikbudristek",
    tag: "Kurikulum & Referensi",
    href: "archive.html",
  },
  {
    code: "CAT",
    name: "Portal Simulasi CAT",
    tag: "Bank Soal & Tryout",
    href: "page.html",
  },
  {
    code: "AKB",
    name: "Akun Belajar.id",
    tag: "Akses Platform Edukasi",
    href: "archive.html",
  },
  {
    code: "PMM",
    name: "Merdeka Mengajar",
    tag: "Perangkat Ajar Guru",
    href: "archive.html",
  },
  {
    code: "GIT",
    name: "GitHub Radamerta",
    tag: "Proyek Terbuka & Skrip",
    href: "page.html",
  },
  {
    code: "LIB",
    name: "Perpustakaan Digital",
    tag: "E-Book & Modul Terbuka",
    href: "archive.html",
  },
];

const SPECIAL_STUDIES_SECTIONS = [
  {
    id: "economy",
    title: "Lensa Ekonomi",
    subtitle: "Kajian ekonomi mikro, kewirausahaan, dan persiapan data SE2026.",
    labelHref: "archive.html",
    icon: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    articles: [
      {
        subtopic: "UMKM & SE2026",
        title: "Menghitung Struktur Biaya & Margin Laba Bersih Usaha Mikro",
        excerpt:
          "Panduan praktis memisahkan arus kas pribadi dan usaha untuk pencatatan omzet bulanan.",
        date: "14 Mei 2025",
        readTime: "5 mnt",
        href: "post.html",
      },
      {
        subtopic: "Klasifikasi KBLI",
        title: "Mengenal Kode KBLI 5 Digit Usaha Perdagangan Daring",
        excerpt:
          "Cara mencocokkan deskripsi kegiatan usaha agar tidak keliru saat pendataan ekonomi.",
        date: "11 Mei 2025",
        readTime: "4 mnt",
        href: "post.html",
      },
      {
        subtopic: "Ekonomi Makro",
        title: "Memahami Indikator Inflasi Daerah dan Daya Beli Rumah Tangga",
        excerpt:
          "Membaca perubahan Indeks Harga Konsumen serta komoditas penyumbang fluktuasi harga.",
        date: "07 Mei 2025",
        readTime: "6 mnt",
        href: "post.html",
      },
      {
        subtopic: "Keuangan Pelajar",
        title: "Menyusun Anggaran Bulanan Mahasiswa Rantau Berbasis Prioritas",
        excerpt:
          "Alokasi kebutuhan pokok, dana darurat, dan biaya kuliah dengan metode 50/30/20.",
        date: "04 Mei 2025",
        readTime: "4 mnt",
        href: "post.html",
      },
      {
        subtopic: "Koperasi Digital",
        title: "Transformasi Pencatatan Koperasi Sekolah Menuju Sistem Terbuka",
        excerpt:
          "Digitalisasi buku kas anggota untuk transparansi laporan sisa hasil usaha.",
        date: "01 Mei 2025",
        readTime: "5 mnt",
        href: "post.html",
      },
      {
        subtopic: "Statistik Harga",
        title: "Peran Survei Biaya Hidup dalam Menentukan Upah Minimum Wilayah",
        excerpt:
          "Mengenal metode penimbangan paket komoditas di tingkat kabupaten dan kota.",
        date: "28 Apr 2025",
        readTime: "6 mnt",
        href: "post.html",
      },
      {
        subtopic: "Pasar Tenaga Kerja",
        title: "Membaca Tren Sektor Pekerjaan Informal pada Sensus Ekonomi",
        excerpt:
          "Kontribusi pekerja mandiri digital terhadap penyerapan tenaga kerja lokal.",
        date: "24 Apr 2025",
        readTime: "5 mnt",
        href: "post.html",
      },
    ],
  },
  {
    id: "social",
    title: "Lensa Sosial",
    subtitle:
      "Sorotan dinamika pendidikan masyarakat, komunitas belajar, dan demografi.",
    labelHref: "archive.html",
    icon: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    articles: [
      {
        subtopic: "Komunitas Belajar",
        title: "Kolaborasi Taman Baca Masyarakat dalam Mendorong Minat Baca",
        excerpt:
          "Pendampingan rutin dua kali sepekan terbukti meningkatkan partisipasi literasi anak.",
        date: "13 Mei 2025",
        readTime: "5 mnt",
        href: "post.html",
      },
      {
        subtopic: "Demografi",
        title: "Bonus Demografi dan Kesiapan Angkatan Kerja Muda Daerah",
        excerpt:
          "Keterkaitan antara penguasaan keterampilan terapan dan penyerapan tenaga kerja.",
        date: "09 Mei 2025",
        readTime: "6 mnt",
        href: "post.html",
      },
      {
        subtopic: "Pendidikan Inklusif",
        title: "Merancang Materi Ajar Ramah Aksesibilitas Bagi Semua Siswa",
        excerpt:
          "Penggunaan tipografi jelas dan kontras warna terjaga untuk pemerataan pemahaman.",
        date: "05 Mei 2025",
        readTime: "4 mnt",
        href: "post.html",
      },
      {
        subtopic: "Etika Akademik",
        title: "Membangun Budaya Diskusi Sehat di Kelas Daring Mahasiswa",
        excerpt:
          "Cara menanggapi argumen teman sejawat secara objektif berdasarkan data riset.",
        date: "02 Mei 2025",
        readTime: "4 mnt",
        href: "post.html",
      },
      {
        subtopic: "Kewarganegaraan",
        title: "Partisipasi Pemuda dalam Pengawasan Data Publik Desa",
        excerpt:
          "Mendorong keterbukaan informasi desa melalui infografis data kependudukan.",
        date: "29 Apr 2025",
        readTime: "5 mnt",
        href: "post.html",
      },
      {
        subtopic: "Psikologi Belajar",
        title: "Mengatasi Kecemasan Akademik Menjelang Pekan Ujian Akhir",
        excerpt:
          "Teknik regulasi emosi dan pembagian target harian agar tetap tenang.",
        date: "25 Apr 2025",
        readTime: "5 mnt",
        href: "post.html",
      },
      {
        subtopic: "Kolaborasi Sekolah",
        title: "Peran Wali Murid dalam Mendampingi Literasi Numerasi di Rumah",
        excerpt:
          "Aktivitas sederhana berhitung bersama anak melalui kegiatan belanja harian.",
        date: "20 Apr 2025",
        readTime: "4 mnt",
        href: "post.html",
      },
    ],
  },
  {
    id: "technology",
    title: "Literasi & Teknologi",
    subtitle:
      "Pemanfaatan perangkat digital, keamanan siber edukasi, dan otomasi belajar.",
    labelHref: "archive.html",
    icon: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    articles: [
      {
        subtopic: "Sistem CBT",
        title: "Mekanisme Pengacakan Soal & Timer Otomatis pada Ujian CAT",
        excerpt:
          "Mengenal arsitektur simulasi Computer Assisted Test agar terbiasa mengatur waktu.",
        date: "15 Mei 2025",
        readTime: "6 mnt",
        href: "post.html",
      },
      {
        subtopic: "Keamanan Digital",
        title: "Daftar Periksa Keamanan Akun Akademik & Autentikasi Dua Faktor",
        excerpt:
          "Langkah sederhana mencegah peretasan akun portal kuliah dan ujian daring.",
        date: "10 Mei 2025",
        readTime: "4 mnt",
        href: "post.html",
      },
      {
        subtopic: "Produktivitas",
        title:
          "Mengolah Tabel Nilai & Grafik Belajar dengan Spreadsheet Terbuka",
        excerpt:
          "Rumus rata-rata tertimbang dan visualisasi tren skor untuk evaluasi mandiri.",
        date: "03 Mei 2025",
        readTime: "5 mnt",
        href: "post.html",
      },
      {
        subtopic: "Pengembangan Web",
        title: "Merancang Antarmuka Responsif Mulai Layar 360px untuk Siswa",
        excerpt:
          "Prinsip mobile-first dan efisiensi aset agar halaman tetap ringan di jaringan lambat.",
        date: "30 Apr 2025",
        readTime: "6 mnt",
        href: "post.html",
      },
      {
        subtopic: "Literasi AI",
        title: "Menggunakan Asisten AI Secara Etis untuk Latihan Soal Mandiri",
        excerpt:
          "Cara menyusun prompt verifikasi konsep tanpa menggantikan proses berpikir kritis.",
        date: "26 Apr 2025",
        readTime: "5 mnt",
        href: "post.html",
      },
      {
        subtopic: "Manajemen Data",
        title: "Struktur JSON Sederhana untuk Bank Soal & Pembahasan CBT",
        excerpt:
          "Format penyimpanan soal pilihan ganda yang mudah dikelola di sisi klien.",
        date: "22 Apr 2025",
        readTime: "6 mnt",
        href: "post.html",
      },
      {
        subtopic: "Aksesibilitas",
        title:
          "Pentingnya Font Hyperlegible & Mode Gelap untuk Ujian Durasi Panjang",
        excerpt:
          "Mengurangi kelelahan visual peserta ujian melalui pembedaan karakter yang tegas.",
        date: "18 Apr 2025",
        readTime: "4 mnt",
        href: "post.html",
      },
    ],
  },
];

const GALLERY_MEDIA_ITEMS = [
  {
    id: 1,
    type: "video",
    badge: "08:24",
    yt: "M7lc1UVf-VE",
    url: "post.html",
    title: "Video 7 Tips Bahagia & Manajemen Stres Menghadapi Ujian CBT",
    desc: "Panduan praktis menjaga ketenangan mental, manajemen napas, dan fokus pengerjaan soal berbasis waktu.",
    meta: "Video Tutorial • 08:24",
  },
  {
    id: 2,
    type: "foto",
    badge: "Pelatihan",
    url: "post.html",
    title: "Workshop Persiapan Simulasi CAT Calon Mitra Statistik Daerah",
    desc: "Dokumentasi sesi bedah soal penalaran numerik dan logika bersama peserta pelatihan intensif.",
    meta: "Foto Kegiatan • Pelatihan",
  },
  {
    id: 3,
    type: "video",
    badge: "12:15",
    yt: "aqz-KE-bpKQ",
    url: "post.html",
    title: "Video Strategi Hitung Cepat Nilai UAS Universitas Terbuka",
    desc: "Demonstrasi penggunaan Kalkulator Nilai UAS UT untuk mensimulasikan kontribusi Tuton dan TMK.",
    meta: "Video Tutorial • 12:15",
  },
  {
    id: 4,
    type: "foto",
    badge: "Riset",
    url: "post.html",
    title: "Diskusi Lapangan Klasifikasi Usaha UMKM Menjelang SE2026",
    desc: "Pemetaan unit usaha mikro dan pengenalan kode KBLI lima digit bersama relawan literasi ekonomi.",
    meta: "Foto Kegiatan • Riset",
  },
  {
    id: 5,
    type: "video",
    badge: "06:40",
    yt: "ScMzIvxBSi4",
    url: "post.html",
    title: "Video Kolaborasi Belajar Kelompok Efektif Lintas Jenjang",
    desc: "Inspirasi membangun komunitas belajar sebaya yang produktif, konsisten, dan saling mendukung.",
    meta: "Video Tutorial • 06:40",
  },
  {
    id: 6,
    type: "foto",
    badge: "Webinar",
    url: "post.html",
    title: "Webinar Literasi Digital & Keamanan Akun Belajar Pelajar",
    desc: "Sesi pemaparan etika referensi terbuka dan perlindungan akun akademik dari tautan berbahaya.",
    meta: "Foto Kegiatan • Webinar",
  },
  {
    id: 7,
    type: "video",
    badge: "09:10",
    yt: "M7lc1UVf-VE",
    url: "post.html",
    title: "Video Pengenalan Arsitektur CBT CAT & Strategi Waktu",
    desc: "Tips alokasi waktu ideal per subtes numerik, verbal, dan pemahaman wacana.",
    meta: "Video Tutorial • 09:10",
  },
  {
    id: 8,
    type: "foto",
    badge: "Seminar",
    url: "post.html",
    title: "Seminar Nasional Literasi Statistik & Data Terbuka 2026",
    desc: "Berbagi praktik pemanfaatan statistik deskriptif dalam perencanaan proyek sekolah dan kampus.",
    meta: "Foto Kegiatan • Seminar",
  },
  {
    id: 9,
    type: "video",
    badge: "07:55",
    yt: "aqz-KE-bpKQ",
    url: "post.html",
    title: "Video Panduan Pengisian KBLI 5 Digit Usaha Mikro",
    desc: "Contoh kasus menentukan klasifikasi baku lapangan usaha bagi UMKM perdagangan daring.",
    meta: "Video Tutorial • 07:55",
  },
  {
    id: 10,
    type: "foto",
    badge: "Komunitas",
    url: "post.html",
    title: "Temu Relawan Taman Baca & Pendampingan Numerasi SD",
    desc: "Kegiatan pendampingan membaca pemahaman dan permainan matematika kreatif di lapangan.",
    meta: "Foto Kegiatan • Komunitas",
  },
  {
    id: 11,
    type: "video",
    badge: "10:05",
    yt: "ScMzIvxBSi4",
    url: "post.html",
    title: "Video Tips Menyusun Artikel Edukasi Ramah SEO",
    desc: "Struktur heading, deskripsi penelusuran, dan internal linking agar artikel mudah ditemukan.",
    meta: "Video Tutorial • 10:05",
  },
  {
    id: 12,
    type: "foto",
    badge: "Workshop",
    url: "post.html",
    title: "Pelatihan Analisis Butir Soal dengan Spreadsheet Terbuka",
    desc: "Praktik langsung guru SMK menghitung tingkat kesukaran dan ketuntasan belajar kelas.",
    meta: "Foto Kegiatan • Workshop",
  },
];

const COMMENTS_SLIDER_DATA = [
  {
    quote:
      "Kalkulator Nilai UAS UT sangat membantu saya memetakan target nilai ujian sejak awal semester. Rumus bobotnya sesuai panduan.",
    name: "Andini Pratiwi",
    status: "Mahasiswa UT",
    photo: makePortraitAvatar("AP", "#1D4ED8", "#0284C7"),
  },
  {
    quote:
      "Latihan Simulasi CBT CAT Mitra Statistik di sini terasa mirip kondisi ujian asli. Fitur ganti font Aksesibilitas juga nyaman di mata.",
    name: "Rizky Hidayat",
    status: "Peserta Simulasi CBT",
    photo: makePortraitAvatar("RH", "#047857", "#0D9488"),
  },
  {
    quote:
      "Pintasan mata pelajaran Matematika dan IPA memudahkan saya mencari ringkasan materi sebelum ulangan harian.",
    name: "Dina Maharani",
    status: "Pelajar SMA",
    photo: makePortraitAvatar("DM", "#4338CA", "#7C3AED"),
  },
  {
    quote:
      "Kalkulator Usaha SE2026 membantu kami menjelaskan klasifikasi omzet dan KBLI kepada pelaku UMKM binaan secara ringkas.",
    name: "Bagus Saputra",
    status: "Petugas Lapangan",
    photo: makePortraitAvatar("BS", "#9F1239", "#EA580C"),
  },
  {
    quote:
      "Mode Terang dan Mode Gelapnya sangat mulus. Saya sering memakai Mode Buku saat membaca artikel panjang di malam hari.",
    name: "Nabila Azzahra",
    status: "Mahasiswa Statistika",
    photo: makePortraitAvatar("NA", "#0F766E", "#0891B2"),
  },
  {
    quote:
      "Sebagai guru SMK, modul pencatatan arus kas dan soal asesmen diagnostik di RADAMERTA sangat siap pakai untuk kelas.",
    name: "Teguh Prasetyo",
    status: "Tenaga Pendidik",
    photo: makePortraitAvatar("TP", "#6D28D9", "#C026D3"),
  },
];

function initAllSlidersAndMedia() {
  // Section 11: Teacher Slider Non-Otomatis (12 Widget: 4 Desktop / 2 Mobile, Hitung Tulisan Otomatis)
  const teacherTrack = document.getElementById("rm-teacher-track");
  const teacherPrev = document.getElementById("rm-teacher-prev");
  const teacherNext = document.getElementById("rm-teacher-next");

  const getTeacherRoleIcon = (role) => {
    const key = (role || "").toLowerCase();
    if (key.includes("editor")) {
      return `<svg class="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>`;
    }
    if (key.includes("peneliti")) {
      return `<svg class="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`;
    }
    if (key.includes("kurator")) {
      return `<svg class="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>`;
    }
    if (key.includes("penulis")) {
      return `<svg class="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>`;
    }
    return `<svg class="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`;
  };

  const countPostsByAuthor = (authorName) => {
    const target = (authorName || "").trim().toLowerCase();
    if (window.RM_BLOG_STATE?.isLive && window.RM_BLOG_STATE.posts.length > 0) {
      return window.RM_BLOG_STATE.posts.filter(
        (art) => (art.author || "").trim().toLowerCase() === target,
      ).length;
    }
    const channelCount = CHANNEL_ARTICLES.filter(
      (art) => (art.author || "").trim().toLowerCase() === target,
    ).length;
    const studyCount = SPECIAL_STUDIES_SECTIONS.reduce((acc, sec) => {
      const matched = (sec.articles || []).filter(
        (art) => (art.author || "").trim().toLowerCase() === target,
      ).length;
      return acc + matched;
    }, 0);
    return channelCount + studyCount;
  };

  if (teacherTrack) {
    let activeTeachers = TEACHERS_DATA;
    try {
      const tJsonEl = document.getElementById("rm-teachers-json");
      if (tJsonEl && tJsonEl.textContent.trim()) {
        const parsedT = JSON.parse(tJsonEl.textContent.trim());
        if (Array.isArray(parsedT) && parsedT.length > 0)
          activeTeachers = parsedT;
      }
    } catch {}

    const renderTeacherCards = () => {
      teacherTrack.innerHTML = activeTeachers
        .map((t) => {
          const postCount = countPostsByAuthor(t.name);
          const profileSlug =
            t.slug ||
            t.name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "");
          const hostName = (window.location.hostname || "").toLowerCase();
          const isLiveBlogger =
            hostName.includes("blogspot.") ||
            Boolean(
              document.querySelector(
                'link[rel="alternate"][type="application/atom+xml"]',
              ),
            );
          const teacherProfileUrl = isLiveBlogger
            ? `/p/${profileSlug}.html`
            : `author.html?author=${encodeURIComponent(profileSlug)}`;
          return `
        <article class="rm-teacher-slide-card snap-start">
          <div class="rm-teacher-portrait">
            <span class="rm-teacher-role-pill">
              ${getTeacherRoleIcon(t.role)}
              <span>${rmEscapeHtml(t.role)}</span>
            </span>
            <img src="${rmEscapeHtml(t.photo)}" alt="Foto ${rmEscapeHtml(t.name)}" width="300" height="400" loading="lazy" decoding="async" />
          </div>
          <div class="mt-2.5 pt-2.5 border-t border-white/10">
            <h3 class="rm-sub text-xs sm:text-sm font-bold text-white leading-snug truncate">${rmEscapeHtml(t.name)}</h3>
            <div class="mt-1.5 flex items-center justify-between gap-1.5">
              <span class="rm-mono-locked text-[10px] sm:text-[11px] text-slate-300 truncate">${postCount} Tulisan</span>
              <a href="${rmEscapeHtml(teacherProfileUrl)}" class="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-[var(--rm-tint)] hover:underline shrink-0">
                <span>Lihat Profil</span>
                <svg class="w-3.5 h-3.5 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M1.99974 13.0001L1.9996 11.0002L18.1715 11.0002L14.2218 7.05044L15.636 5.63623L22 12.0002L15.636 18.3642L14.2218 16.9499L18.1716 13.0002L1.99974 13.0001Z"></path></svg>
              </a>
            </div>
          </div>
        </article>
      `;
        })
        .join("");
    };

    window.RM_REFRESH_TEACHERS = renderTeacherCards;
    renderTeacherCards();

    const stepTeacher = (dir) => {
      const card = teacherTrack.querySelector(".rm-teacher-slide-card");
      const step = card
        ? (card.offsetWidth + 14) * (window.innerWidth >= 1024 ? 2 : 1)
        : 280;
      teacherTrack.scrollBy({ left: dir * step, behavior: "smooth" });
    };
    if (teacherPrev)
      teacherPrev.addEventListener("click", () => stepTeacher(-1));
    if (teacherNext)
      teacherNext.addEventListener("click", () => stepTeacher(1));
  }

  // Section 11B: Slider Link Terkait (Desktop 4/view, Mobile 2/view, Gambar Bulat +2rem Tanpa Card)
  const partnerTrack = document.getElementById("rm-partner-track");
  const partnerPrev = document.getElementById("rm-partner-prev");
  const partnerNext = document.getElementById("rm-partner-next");

  if (partnerTrack) {
    let activePartners = RELATED_PARTNERS;
    try {
      const pJsonEl = document.getElementById("rm-partners-json");
      if (pJsonEl && pJsonEl.textContent.trim()) {
        const parsedP = JSON.parse(pJsonEl.textContent.trim());
        if (Array.isArray(parsedP) && parsedP.length > 0)
          activePartners = parsedP;
      }
    } catch {}

    partnerTrack.innerHTML = activePartners
      .map((p) => {
        const emblemSvg = makePortraitAvatar(
          p.code || "RM",
          "#1D4ED8",
          "#0F172A",
        );
        const imgSrc = p.image || emblemSvg;
        return `
      <a href="${rmEscapeHtml(p.href)}" class="rm-partner-card snap-start" role="listitem">
        <span class="rm-partner-logo shrink-0">
          <img src="${rmEscapeHtml(imgSrc)}" alt="Logo ${rmEscapeHtml(p.name)}" width="70" height="70" loading="lazy" decoding="async" />
        </span>
        <span class="min-w-0">
          <span class="rm-sub block text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2">${rmEscapeHtml(p.name)}</span>
          <span class="block text-[11px] text-white/75 truncate mt-0.5">${rmEscapeHtml(p.tag)}</span>
        </span>
      </a>
    `;
      })
      .join("");

    const scrollPartner = (dir) => {
      const card = partnerTrack.querySelector(".rm-partner-card");
      const gapPx = window.innerWidth >= 1024 ? 16 : 12;
      const step = card
        ? (card.offsetWidth + gapPx) * (window.innerWidth >= 1024 ? 2 : 1)
        : 260;
      const maxScroll = partnerTrack.scrollWidth - partnerTrack.clientWidth;
      if (dir > 0 && partnerTrack.scrollLeft >= maxScroll - 8) {
        partnerTrack.scrollTo({ left: 0, behavior: "smooth" });
      } else if (dir < 0 && partnerTrack.scrollLeft <= 8) {
        partnerTrack.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        partnerTrack.scrollBy({ left: dir * step, behavior: "smooth" });
      }
    };

    let partnerTimer = setInterval(() => scrollPartner(1), 3800);
    const resetPartnerTimer = () => {
      clearInterval(partnerTimer);
      partnerTimer = setInterval(() => scrollPartner(1), 3800);
    };

    if (partnerPrev)
      partnerPrev.addEventListener("click", () => {
        scrollPartner(-1);
        resetPartnerTimer();
      });
    if (partnerNext)
      partnerNext.addEventListener("click", () => {
        scrollPartner(1);
        resetPartnerTimer();
      });
    partnerTrack.addEventListener("mouseenter", () =>
      clearInterval(partnerTimer),
    );
    partnerTrack.addEventListener("mouseleave", resetPartnerTimer);
  }

  /* ========================================================================
     [SECTION 5: ARTIKEL KAJIAN KHUSUS]
     (3 Rubrik Slider Manual + Dukungan JSON Widget & Live Blogger Feed)
     ======================================================================== */
  const studiesWrap = document.getElementById("rm-special-studies");
  if (studiesWrap) {
    let activeStudiesConfig = SPECIAL_STUDIES_SECTIONS;
    try {
      const stJsonEl = document.getElementById("rm-studies-json");
      if (stJsonEl && stJsonEl.textContent.trim()) {
        const parsedSt = JSON.parse(stJsonEl.textContent.trim());
        if (Array.isArray(parsedSt) && parsedSt.length > 0)
          activeStudiesConfig = parsedSt;
      }
    } catch {}

    const getStudyArticles = (sec) => {
      if (
        window.RM_BLOG_STATE?.isLive &&
        window.RM_BLOG_STATE.posts.length > 0
      ) {
        const keywords = {
          economy: [
            "ekonomi",
            "umkm",
            "keuangan",
            "manajemen",
            "se2026",
            "kbli",
          ],
          social: [
            "sosial",
            "sosiologi",
            "demografi",
            "pendidikan",
            "komunitas",
            "humaniora",
          ],
          technology: ["teknologi", "cbt", "digital", "keamanan", "ai", "web"],
        };
        const keys = sec.keywords ||
          keywords[sec.id] || [sec.title.toLowerCase()];
        const matched = window.RM_BLOG_STATE.posts
          .filter((p) =>
            (p.labels || []).some((lbl) =>
              keys.some((k) => lbl.toLowerCase().includes(k)),
            ),
          )
          .slice(0, 7)
          .map((p) => ({
            subtopic: p.labels[0] || sec.title,
            title: p.title,
            excerpt: p.excerpt,
            date: p.date,
            readTime: p.readTime.replace(" baca", ""),
            href: p.href,
          }));
        if (matched.length > 0) return matched;
      }
      return (sec.articles || []).slice(0, 7);
    };

    const renderSpecialStudies = () => {
      studiesWrap.innerHTML = activeStudiesConfig
        .map((sec) => {
          const items = getStudyArticles(sec);
          const labelHref = window.RM_BLOG_STATE?.isLive
            ? `/search/label/${encodeURIComponent(sec.title)}`
            : sec.labelHref;
          return `
        <div id="sec-${rmEscapeHtml(sec.id)}">
          <div class="rm-slider-header-grid pb-4 border-b border-white/10 rm-section-divider">
            <div class="flex items-start gap-3 min-w-0 text-left">
              <span class="rm-kanal-icon shrink-0 mt-0.5" aria-hidden="true">${sec.icon || ""}</span>
              <div class="min-w-0">
                <h2 class="rm-h1 text-lg sm:text-xl font-bold text-white truncate">${rmEscapeHtml(sec.title)}</h2>
                <p class="text-xs sm:text-sm text-slate-300 mt-0.5">${rmEscapeHtml(sec.subtitle)}</p>
              </div>
            </div>
            <div class="flex items-center justify-end gap-1">
              <button type="button" class="rm-slider-nav-btn" data-study-prev="${rmEscapeHtml(sec.id)}" aria-label="Geser ${rmEscapeHtml(sec.title)} ke Kiri">
                <svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.8284 12.0005L14.6569 14.8289L13.2426 16.2431L9 12.0005L13.2426 7.75781L14.6569 9.17203L11.8284 12.0005Z"></path>
                </svg>
              </button>
              <button type="button" class="rm-slider-nav-btn" data-study-next="${rmEscapeHtml(sec.id)}" aria-label="Geser ${rmEscapeHtml(sec.title)} ke Kanan">
                <svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.1717 12.0005L9.34326 9.17203L10.7575 7.75781L15.0001 12.0005L10.7575 16.2431L9.34326 14.8289L12.1717 12.0005Z"></path>
                </svg>
              </button>
            </div>
          </div>

          <div id="rm-study-track-${rmEscapeHtml(sec.id)}" class="rm-partner-track flex items-stretch gap-3 sm:gap-3.5 overflow-x-auto scroll-smooth snap-x mt-5 pb-1">
            ${items
              .map(
                (art) => `
              <article class="rm-study-slide-card snap-start">
                <div>
                  <span class="rm-subtopic-badge">${rmEscapeHtml(art.subtopic)}</span>
                  <h3 class="rm-sub text-xs sm:text-sm lg:text-base font-bold text-white mt-2 leading-snug line-clamp-2">
                    <a href="${rmEscapeHtml(art.href)}" class="hover:text-[var(--rm-tint)] transition-colors">${rmEscapeHtml(art.title)}</a>
                  </h3>
                  <p class="rm-card-summary text-slate-300 mt-1.5 line-clamp-2">${rmEscapeHtml(rmClampDescToTotal(art.title, art.excerpt, 150))}</p>
                </div>
                <div class="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-slate-400 rm-mono-locked">
                  <span>${rmEscapeHtml(art.date)}</span>
                  <span>${rmEscapeHtml(art.readTime)}</span>
                </div>
              </article>
            `,
              )
              .join("")}
          </div>

          <div class="rm-direction-row">
            <span class="rm-direction-line" aria-hidden="true"></span>
            <a href="${rmEscapeHtml(labelHref)}" class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--rm-tint)] hover:underline shrink-0">
              <span>Lihat semua post di label ${rmEscapeHtml(sec.title)}</span>
              <svg class="w-4 h-4 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M1.99974 13.0001L1.9996 11.0002L18.1715 11.0002L14.2218 7.05044L15.636 5.63623L22 12.0002L15.636 18.3642L14.2218 16.9499L18.1716 13.0002L1.99974 13.0001Z"></path></svg>
            </a>
          </div>
        </div>
      `;
        })
        .join("");

      activeStudiesConfig.forEach((sec) => {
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
    };

    window.RM_REFRESH_STUDIES = renderSpecialStudies;
    renderSpecialStudies();
  }

  /* ========================================================================
     [SECTION 6: DOKUMENTASI — GALERI MEDIA & KOMENTAR PEMBACA]
     ======================================================================== */
  const galleryTrack = document.getElementById("rm-gallery-track");
  const galleryFilters = document.querySelectorAll("[data-gallery-filter]");
  const galleryPrev = document.getElementById("rm-gallery-prev");
  const galleryNext = document.getElementById("rm-gallery-next");
  const mediaModal = document.getElementById("rm-media-modal");
  const mediaDragBar = document.getElementById("rm-media-drag-bar");
  const mediaClose = document.getElementById("rm-media-modal-close");
  const mediaMinBtn = document.getElementById("rm-media-minimize-btn");
  const mediaExpandBtn = document.getElementById("rm-media-expand-btn");
  const mediaBadge = document.getElementById("rm-media-modal-badge");
  const mediaVisual = document.getElementById("rm-media-modal-visual");
  const mediaTitle = document.getElementById("rm-media-modal-title");
  const mediaDesc = document.getElementById("rm-media-modal-desc");
  const mediaMeta = document.getElementById("rm-media-modal-meta");
  const mediaSource = document.getElementById("rm-media-modal-source");

  const rmExtractYtId = (raw) => {
    const val = (raw || "").trim();
    if (!val) return "";
    if (/^[a-zA-Z0-9_-]{11}$/.test(val)) return val;
    const match = val.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/,
    );
    return match ? match[1] : "";
  };

  let activeGalleryRaw = GALLERY_MEDIA_ITEMS;
  try {
    const gJsonEl = document.getElementById("rm-gallery-json");
    if (gJsonEl && gJsonEl.textContent.trim()) {
      const parsedG = JSON.parse(gJsonEl.textContent.trim());
      if (Array.isArray(parsedG) && parsedG.length > 0)
        activeGalleryRaw = parsedG;
    }
  } catch {}

  const activeGalleryItems = [
    ...activeGalleryRaw.filter((i) => i.type === "foto").slice(0, 6),
    ...activeGalleryRaw.filter((i) => i.type === "video").slice(0, 6),
  ];

  let activeGalleryFilter = "all";
  let currentModalIsVideo = false;

  const resetMiniPosition = () => {
    if (!mediaModal) return;
    mediaModal.style.left = "";
    mediaModal.style.top = "";
    mediaModal.style.right = "";
    mediaModal.style.bottom = "";
  };

  const setMiniMode = (enableMini) => {
    if (!mediaModal) return;
    mediaModal.classList.toggle("is-mini", enableMini);
    if (!enableMini) resetMiniPosition();
    if (mediaMinBtn)
      mediaMinBtn.classList.toggle(
        "hidden",
        enableMini || !currentModalIsVideo,
      );
    if (mediaExpandBtn)
      mediaExpandBtn.classList.toggle(
        "hidden",
        !enableMini || !currentModalIsVideo,
      );
  };

  const closeMediaCompletely = () => {
    if (!mediaModal) return;
    if (mediaVisual) mediaVisual.innerHTML = "";
    currentModalIsVideo = false;
    setMiniMode(false);
    mediaModal.classList.add("hidden");
  };

  window.RM_MINIMIZE_OR_CLOSE_MEDIA = () => {
    if (currentModalIsVideo) {
      setMiniMode(true);
    } else {
      closeMediaCompletely();
    }
  };

  const openMediaModal = (item) => {
    if (!mediaModal || !item) return;
    const ytId =
      item.type === "video" ? rmExtractYtId(item.yt || item.videoUrl) : "";
    const targetUrl = item.url || "post.html";
    currentModalIsVideo = Boolean(ytId);

    if (mediaBadge)
      mediaBadge.textContent = ytId
        ? item.title
        : item.type === "video"
          ? "VIDEO TUTORIAL"
          : "FOTO KEGIATAN";
    if (mediaTitle) {
      mediaTitle.textContent = item.title;
      mediaTitle.setAttribute("href", targetUrl);
    }
    if (mediaSource) mediaSource.setAttribute("href", targetUrl);
    if (mediaDesc) mediaDesc.textContent = item.desc || "";
    if (mediaMeta) mediaMeta.textContent = item.meta || "";

    if (mediaVisual) {
      if (ytId) {
        mediaVisual.innerHTML = `<iframe src="https://www.youtube.com/embed/${rmEscapeHtml(ytId)}?autoplay=1&rel=0" title="${rmEscapeHtml(item.title)}" class="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen="allowfullscreen"></iframe>`;
      } else if (item.image) {
        mediaVisual.innerHTML = `<a href="${rmEscapeHtml(targetUrl)}" class="block w-full h-full"><img src="${rmEscapeHtml(item.image)}" alt="${rmEscapeHtml(item.title)}" class="w-full h-full object-cover" /></a>`;
      } else {
        mediaVisual.innerHTML = `<a href="${rmEscapeHtml(targetUrl)}" class="flex flex-col items-center justify-center p-6 w-full h-full"><span class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-black/35 border border-white/25 text-white mb-3"><svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></span><span class="text-xs font-semibold text-white/90 px-3 py-1 rounded-full bg-black/40 border border-white/20">Dokumentasi &#8226; ${rmEscapeHtml(item.badge)}</span></a>`;
      }
    }

    setMiniMode(false);
    mediaModal.classList.remove("hidden");
  };

  if (mediaClose) mediaClose.addEventListener("click", closeMediaCompletely);
  if (mediaMinBtn)
    mediaMinBtn.addEventListener("click", () => setMiniMode(true));
  if (mediaExpandBtn)
    mediaExpandBtn.addEventListener("click", () => setMiniMode(false));

  // Drag saat mode .is-mini (Mouse & Sentuhan Mobile)
  if (mediaModal && mediaDragBar) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let originLeft = 0;
    let originTop = 0;

    mediaDragBar.addEventListener("pointerdown", (e) => {
      if (
        !mediaModal.classList.contains("is-mini") ||
        e.target.closest("button")
      )
        return;
      dragging = true;
      const rect = mediaModal.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      originLeft = rect.left;
      originTop = rect.top;
      mediaModal.style.right = "auto";
      mediaModal.style.bottom = "auto";
      mediaModal.style.left = `${originLeft}px`;
      mediaModal.style.top = `${originTop}px`;
      mediaDragBar.setPointerCapture(e.pointerId);
    });

    mediaDragBar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const maxLeft = Math.max(
        8,
        window.innerWidth - mediaModal.offsetWidth - 8,
      );
      const maxTop = Math.max(
        8,
        window.innerHeight - mediaModal.offsetHeight - 8,
      );
      mediaModal.style.left = `${Math.min(maxLeft, Math.max(8, originLeft + (e.clientX - startX)))}px`;
      mediaModal.style.top = `${Math.min(maxTop, Math.max(8, originTop + (e.clientY - startY)))}px`;
    });

    const stopDrag = () => {
      dragging = false;
    };
    mediaDragBar.addEventListener("pointerup", stopDrag);
    mediaDragBar.addEventListener("pointercancel", stopDrag);
  }

  const renderGallery = () => {
    if (!galleryTrack) return;
    const filtered =
      activeGalleryFilter === "all"
        ? activeGalleryRaw.slice(0, 12)
        : activeGalleryItems.filter((i) => i.type === activeGalleryFilter);

    galleryTrack.innerHTML = filtered
      .map((item) => {
        const ytId =
          item.type === "video" ? rmExtractYtId(item.yt || item.videoUrl) : "";
        const thumbUrl =
          item.image ||
          (ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : "");
        const targetUrl = item.url || "post.html";
        return `
        <article class="rm-gallery-card snap-start">
          <button type="button" class="rm-gallery-media ${item.type === "foto" ? "is-foto" : ""} flex items-center justify-center" data-media-id="${item.id}" aria-label="Buka ${rmEscapeHtml(item.title)}">
            ${thumbUrl ? `<img src="${rmEscapeHtml(thumbUrl)}" alt="${rmEscapeHtml(item.title)}" width="480" height="270" loading="lazy" decoding="async" />` : ""}
            <span class="rm-media-corner-badge ${item.type === "video" ? "rm-mono" : ""}">${rmEscapeHtml(item.badge)}</span>
            ${
              item.type === "video"
                ? `<span class="rm-play-circle" aria-hidden="true"><svg class="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>`
                : !thumbUrl
                  ? `<span class="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-black/35 border border-white/25 text-white/90" aria-hidden="true"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg></span>`
                  : ""
            }
          </button>
          <div class="p-3">
            <span class="rm-mono text-[10px] uppercase tracking-wider text-white/75">${item.type === "video" ? "Video Tutorial" : "Foto Kegiatan"}</span>
            <h3 class="rm-sub text-xs sm:text-sm font-bold text-white mt-1 leading-snug line-clamp-2">
              <a href="${rmEscapeHtml(targetUrl)}" class="hover:text-[var(--rm-tint)] hover:underline transition-colors">${rmEscapeHtml(item.title)}</a>
            </h3>
          </div>
        </article>
      `;
      })
      .join("");

    galleryTrack.querySelectorAll("[data-media-id]").forEach((mediaBtn) => {
      mediaBtn.addEventListener("click", () => {
        const found = activeGalleryItems.find(
          (m) =>
            String(m.id) === String(mediaBtn.getAttribute("data-media-id")),
        );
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

  if (galleryTrack && galleryPrev) {
    galleryPrev.addEventListener("click", () => {
      const card = galleryTrack.querySelector(".rm-gallery-card");
      const step = card
        ? (card.offsetWidth + 14) * (window.innerWidth >= 1024 ? 2 : 1)
        : 280;
      galleryTrack.scrollBy({ left: -step, behavior: "smooth" });
    });
  }
  if (galleryTrack && galleryNext) {
    galleryNext.addEventListener("click", () => {
      const card = galleryTrack.querySelector(".rm-gallery-card");
      const step = card
        ? (card.offsetWidth + 14) * (window.innerWidth >= 1024 ? 2 : 1)
        : 280;
      galleryTrack.scrollBy({ left: step, behavior: "smooth" });
    });
  }
  renderGallery();

  const commentStage = document.getElementById("rm-comment-stage");
  const commentDots = document.getElementById("rm-comment-dots");
  const commentPrev = document.getElementById("rm-comment-prev");
  const commentNext = document.getElementById("rm-comment-next");

  let activeComments = COMMENTS_SLIDER_DATA;
  try {
    const cJsonEl = document.getElementById("rm-comments-json");
    if (cJsonEl && cJsonEl.textContent.trim()) {
      const parsedC = JSON.parse(cJsonEl.textContent.trim());
      if (Array.isArray(parsedC) && parsedC.length > 0)
        activeComments = parsedC;
    }
  } catch {}

  if (commentStage && commentDots && activeComments.length > 0) {
    let centerIdx = 0;
    const total = activeComments.length;

    const renderComments = () => {
      const isDesktop = window.innerWidth >= 768;
      const prevIdx = (centerIdx - 1 + total) % total;
      const nextIdx = (centerIdx + 1) % total;
      const indices = isDesktop ? [prevIdx, centerIdx, nextIdx] : [centerIdx];

      commentStage.innerHTML = indices
        .map((idx, pos) => {
          const item = activeComments[idx];
          const isCenter = !isDesktop || pos === 1;
          return `
            <article class="rm-comment-focus-card ${isCenter ? "is-center" : "is-side"}" data-comment-jump="${idx}">
              <p class="rm-accent-locked text-slate-200 leading-relaxed">&#8220;${rmEscapeHtml(item.quote)}&#8221;</p>
              <div class="mt-4 pt-3.5 border-t border-white/10 flex items-center gap-3">
                <img src="${rmEscapeHtml(item.photo)}" alt="Foto ${rmEscapeHtml(item.name)}" width="42" height="42" loading="lazy" decoding="async" class="rm-comment-photo shrink-0" />
                <div class="min-w-0">
                  <strong class="rm-sub block text-xs sm:text-sm font-bold text-white truncate">${rmEscapeHtml(item.name)}</strong>
                  <span class="block text-[11px] text-[var(--rm-tint)] mt-0.5">${rmEscapeHtml(item.status)}</span>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      commentStage
        .querySelectorAll(".rm-comment-focus-card.is-side")
        .forEach((card) => {
          card.addEventListener("click", () => {
            centerIdx = Number(card.getAttribute("data-comment-jump"));
            renderComments();
          });
        });

      commentDots.innerHTML = activeComments
        .map(
          (c, idx) => `
          <button type="button" class="rm-carousel-dot ${idx === centerIdx ? "is-active" : ""}" data-comment-dot="${idx}" role="tab" aria-selected="${idx === centerIdx}" aria-label="Komentar ${idx + 1}: ${rmEscapeHtml(c.name)}"></button>
        `,
        )
        .join("");

      commentDots.querySelectorAll("[data-comment-dot]").forEach((dot) => {
        dot.addEventListener("click", () => {
          centerIdx = Number(dot.getAttribute("data-comment-dot"));
          renderComments();
        });
      });
    };

    if (commentPrev)
      commentPrev.addEventListener("click", () => {
        centerIdx = (centerIdx - 1 + total) % total;
        renderComments();
      });
    if (commentNext)
      commentNext.addEventListener("click", () => {
        centerIdx = (centerIdx + 1) % total;
        renderComments();
      });
    window.addEventListener("resize", renderComments);
    renderComments();
  }
}

/* ==========================================================================
   [SECTION 2 & 4: SLOT IKLAN ADSENSE ATAS & TENGAH]
   [13B] PENGELOLA SLOT ADSENSE MODULAR (LAZY-LOAD & ANTI-GAP)
   ========================================================================== */
function initAdsenseSlots() {
  const cfg = document.getElementById("rm-adsense-slot");
  const sections = document.querySelectorAll(".rm-ad-section");
  if (!cfg || sections.length === 0) return;

  const isEnabled = cfg.getAttribute("data-ad-enabled") === "true";
  const isPreview = cfg.getAttribute("data-ad-preview") === "true";
  const adClient = (cfg.getAttribute("data-ad-client") || "").trim();

  if (!isPreview && (!isEnabled || !adClient)) {
    sections.forEach((sec) => sec.setAttribute("data-ad-visible", "false"));
    return;
  }

  let hasLoadedScript = false;
  const loadAdsenseScript = () => {
    if (hasLoadedScript || !isEnabled || !adClient) return;
    hasLoadedScript = true;
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adClient)}`;
    document.head.appendChild(script);
  };

  sections.forEach((sec) => {
    const frame = sec.querySelector(".rm-ad-frame");
    if (!frame) return;

    const unitSlotId = (frame.getAttribute("data-ad-slot-id") || "").trim();
    const hasCustomHtml = frame.children.length > 0;

    if (isPreview && !isEnabled) {
      sec.setAttribute("data-ad-visible", "true");
      if (!hasCustomHtml) {
        frame.innerHTML = `
          <div class="rm-ad-placeholder">
            <span class="rm-sub text-xs font-bold">Pratinjau Slot AdSense (${sec.id === "sec-ad-top" ? "Atas" : "Tengah"})</span>
            <span class="rm-mono text-[10px] opacity-75 mt-1">Responsif 320&times;100 (Mobile) / 728&times;90 (Desktop) &#8226; Anti-CLS</span>
          </div>
        `;
      }
      return;
    }

    if (isEnabled && adClient && (unitSlotId || hasCustomHtml)) {
      sec.setAttribute("data-ad-visible", "true");
      if (!hasCustomHtml && unitSlotId) {
        const ins = document.createElement("ins");
        ins.className = "adsbygoogle";
        ins.style.display = "block";
        ins.style.width = "100%";
        ins.setAttribute("data-ad-client", adClient);
        ins.setAttribute("data-ad-slot", unitSlotId);
        ins.setAttribute("data-ad-format", "auto");
        ins.setAttribute("data-full-width-responsive", "true");
        frame.appendChild(ins);
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } else {
      sec.setAttribute("data-ad-visible", "false");
    }
  });

  if (isEnabled && adClient) {
    const triggerEvents = ["scroll", "mousemove", "touchstart", "keydown"];
    const onFirstInteract = () => {
      loadAdsenseScript();
      triggerEvents.forEach((ev) =>
        window.removeEventListener(ev, onFirstInteract),
      );
    };
    triggerEvents.forEach((ev) =>
      window.addEventListener(ev, onFirstInteract, {
        passive: true,
        once: true,
      }),
    );
    setTimeout(loadAdsenseScript, 3500);
  }
}

/* ==========================================================================
   [SECTION 0..7] INISIALISASI GLOBAL RADAMERTA V1.1 (ISOLASI TRY/CATCH)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const safeRun = (fn) => {
    try {
      fn();
    } catch (err) {
      console.error("[RADAMERTA]", err);
    }
  };

  safeRun(applyThemeConfig);
  window.addEventListener("hashchange", () => safeRun(applyThemeConfig));

  safeRun(initPreloaderAndAssets);
  safeRun(initLicenseLockSystem);
  safeRun(initHeaderAndDrawer);
  safeRun(initScrollBehaviors);
  safeRun(initHeroSlider);
  safeRun(initShortcutSection);
  safeRun(initIdentityNavtabs);
  safeRun(initChannelFeedSection);
  safeRun(initAllSlidersAndMedia);
  safeRun(initBloggerFeedAdapter);
  safeRun(initAdsenseSlots);
  safeRun(initBlog1Features);
  safeRun(initContributorsCatalog);
  safeRun(initAuthorProfilePage);
  safeRun(initGuideShowcase);
  safeRun(initSeriesProgress);
  safeRun(initPdfDownload);
  safeRun(initAccessibilityBar);
  safeRun(initSiteStats);
  safeRun(initSitemapPage);

  safeRun(() =>
    applyColorTheme(localStorage.getItem(STORAGE_KEYS.theme) || DEFAULTS.theme),
  );
  safeRun(() =>
    applyFontPreset(localStorage.getItem(STORAGE_KEYS.font) || DEFAULTS.font),
  );
  safeRun(() =>
    applyLanguage(localStorage.getItem(STORAGE_KEYS.lang) || DEFAULTS.lang),
  );
  safeRun(() =>
    applyColorMode(localStorage.getItem(STORAGE_KEYS.mode) || DEFAULTS.mode),
  );
});

/* ==========================================================================
   [BLOG1: POST, PAGE, ARCHIVE & 404]
   [15] DROPCAP, ACCORDION TOC TERTUTUP, ADSENSE IN-ARTICLE, SHARE & RELATED POSTS
   ========================================================================== */
function initBlog1Features() {
  const articleBody = document.getElementById("rm-b1-article-body");
  const relatedGrid = document.getElementById("rm-b1-related-grid");
  const shareButtons = document.querySelectorAll("[data-b1-share]");

  // 1. Otomatis Dropcap Paragraf Pertama, Accordion TOC (Close Awal) & Slot AdSense In-Article
  if (articleBody) {
    const firstParagraph = articleBody.querySelector("p");
    if (firstParagraph && !firstParagraph.classList.contains("rm-dropcap")) {
      firstParagraph.classList.add("rm-dropcap");
    }

    const cfg = window.RM_CONFIG || readThemeConfig();

    if (cfg.protectArticleCopy) {
      articleBody.addEventListener("copy", (e) => e.preventDefault());
      articleBody.addEventListener("contextmenu", (e) => e.preventDefault());
    }

    const headings = Array.from(articleBody.querySelectorAll("h2, h3"));
    if (
      cfg.autoToc &&
      headings.length >= 2 &&
      !document.getElementById("rm-b1-auto-toc")
    ) {
      const tocWrap = document.createElement("div");
      tocWrap.id = "rm-b1-auto-toc";
      tocWrap.className = "rm-b1-toc";
      const startOpen = Boolean(cfg.tocDefaultOpen);

      const tocItemsHtml = headings
        .map((hd, idx) => {
          if (!hd.id) hd.id = `rm-toc-${idx + 1}`;
          const isSub = hd.tagName.toLowerCase() === "h3";
          return `<a href="#${rmEscapeHtml(hd.id)}" class="rm-b1-toc-link ${isSub ? "is-sub" : ""}">${rmEscapeHtml(hd.textContent.trim())}</a>`;
        })
        .join("");

      tocWrap.innerHTML = `
        <button type="button" class="rm-b1-toc-btn" aria-expanded="${startOpen}" aria-controls="rm-b1-toc-body">
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4 text-[var(--rm-accent)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h10" />
            </svg>
            <span>Daftar Isi Artikel (${headings.length} Bagian)</span>
          </span>
          <svg class="w-4 h-4 rm-b1-toc-caret shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 16L6 10H18L12 16Z"></path>
          </svg>
        </button>
        <div id="rm-b1-toc-body" class="rm-b1-toc-body ${startOpen ? "" : "hidden"}">
          <nav class="rm-b1-toc-list" aria-label="Daftar Isi">${tocItemsHtml}</nav>
        </div>
      `;

      if (firstParagraph && firstParagraph.parentNode === articleBody) {
        firstParagraph.insertAdjacentElement("afterend", tocWrap);
      } else {
        articleBody.prepend(tocWrap);
      }

      const tocBtn = tocWrap.querySelector(".rm-b1-toc-btn");
      const tocBody = tocWrap.querySelector("#rm-b1-toc-body");
      if (tocBtn && tocBody) {
        tocBtn.addEventListener("click", () => {
          const willOpen = tocBody.classList.contains("hidden");
          tocBody.classList.toggle("hidden", !willOpen);
          tocBtn.setAttribute("aria-expanded", String(willOpen));
        });
      }
    }

    // Slot AdSense Dalam Artikel (Hanya tampil bila data-ad-enabled="true" / data-ad-preview="true")
    const adCfg = document.getElementById("rm-adsense-slot");
    const adEnabled = adCfg?.getAttribute("data-ad-enabled") === "true";
    const adPreview = adCfg?.getAttribute("data-ad-preview") === "true";
    const adClient = (adCfg?.getAttribute("data-ad-client") || "").trim();
    const inlineAdSlot = document.getElementById("rm-b1-ad-inline");

    if (inlineAdSlot && (adPreview || (adEnabled && adClient))) {
      const paragraphs = articleBody.querySelectorAll(":scope > p");
      const anchorP = paragraphs[2] || paragraphs[1] || paragraphs[0];
      if (anchorP) {
        anchorP.insertAdjacentElement("afterend", inlineAdSlot);
      }
      inlineAdSlot.setAttribute("data-ad-visible", "true");
      const frame = inlineAdSlot.querySelector(".rm-ad-frame");
      if (frame && adPreview && !adEnabled && frame.children.length === 0) {
        frame.innerHTML = `
          <div class="rm-ad-placeholder">
            <span class="rm-sub text-xs font-bold">Pratinjau Slot AdSense Dalam Artikel</span>
            <span class="rm-mono text-[10px] opacity-75 mt-1">In-Article Responsive &#8226; Anti-CLS &amp; Anti-Gap</span>
          </div>
        `;
      }
    } else if (inlineAdSlot) {
      inlineAdSlot.setAttribute("data-ad-visible", "false");
    }
  }

  // 2. Pengisian Otomatis Tautan Berbagi (WA, Threads, FB, Telegram, X)
  if (shareButtons.length > 0) {
    const pageUrl = encodeURIComponent(window.location.href);
    const titleEl =
      document.querySelector(".rm-b1-title") || document.querySelector("h1");
    const pageTitle = encodeURIComponent(
      (titleEl?.textContent || document.title).trim(),
    );

    const shareUrls = {
      wa: `https://api.whatsapp.com/send?text=${pageTitle}%20${pageUrl}`,
      threads: `https://www.threads.net/intent/post?text=${pageTitle}%20${pageUrl}`,
      fb: `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
      tg: `https://t.me/share/url?url=${pageUrl}&text=${pageTitle}`,
      x: `https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`,
    };

    shareButtons.forEach((btn) => {
      const platform = btn.getAttribute("data-b1-share");
      if (shareUrls[platform]) {
        btn.setAttribute("href", shareUrls[platform]);
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  // 3. Render Otomatis 3 Postingan Terkait (Live Feed / Fallback Artikel Lokal)
  if (relatedGrid) {
    const renderRelated = () => {
      const currentTitle = (
        document.querySelector(".rm-b1-title")?.textContent || ""
      )
        .trim()
        .toLowerCase();
      const source =
        window.RM_BLOG_STATE?.isLive && window.RM_BLOG_STATE.posts.length > 0
          ? window.RM_BLOG_STATE.posts
          : CHANNEL_ARTICLES;

      const labelTags = Array.from(
        document.querySelectorAll("[data-b1-label]"),
      ).map((el) => el.getAttribute("data-b1-label").trim().toLowerCase());

      let matched = source.filter((art) => {
        if ((art.title || "").trim().toLowerCase() === currentTitle)
          return false;
        if (labelTags.length === 0) return true;
        const artLabels = Array.isArray(art.labels)
          ? art.labels.map((l) => l.toLowerCase())
          : [(art.channel || "").toLowerCase()];
        return artLabels.some((lbl) => labelTags.includes(lbl));
      });

      if (matched.length < 3) {
        const extras = source.filter(
          (art) =>
            (art.title || "").trim().toLowerCase() !== currentTitle &&
            !matched.includes(art),
        );
        matched = matched.concat(extras);
      }

      const items = matched.slice(0, 3);
      relatedGrid.innerHTML = items
        .map((art, i) => {
          const thumbUrl =
            art.thumb ||
            makeHeroIllustration(
              art.channel || "RADAMERTA",
              i % 2 === 0 ? "#1D4ED8" : "#0F766E",
              "#0F172A",
            );
          return `
          <a href="${rmEscapeHtml(art.href)}" class="rm-b1-related-card group">
            <div class="rm-b1-related-thumb">
              <img src="${rmEscapeHtml(thumbUrl)}" alt="${rmEscapeHtml(art.title)}" width="480" height="300" loading="lazy" decoding="async" />
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 class="rm-sub text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-[var(--rm-accent)] transition-colors">
                  ${rmEscapeHtml(art.title)}
                </h3>
                <p class="rm-card-summary text-xs text-slate-300 mt-1.5 line-clamp-2">
                  ${rmEscapeHtml(rmClampDescToTotal(art.title, art.excerpt, 150))}
                </p>
              </div>
              <span class="rm-mono-locked text-[11px] text-slate-400 mt-3 block">${rmEscapeHtml(art.date || "")}</span>
            </div>
          </a>
        `;
        })
        .join("");
    };

    window.RM_REFRESH_BLOG1 = () => {
      renderRelated();
      if (typeof window.RM_REFRESH_ARCHIVE === "function")
        window.RM_REFRESH_ARCHIVE();
    };
    renderRelated();
  }

  // 4. Render Halaman Arsip / Label / Pencarian (#rm-b1-archive-grid)
  const archiveGrid = document.getElementById("rm-b1-archive-grid");
  const archiveFilters = document.getElementById("rm-b1-archive-filters");
  const archiveSearch = document.getElementById("rm-b1-archive-search");
  const archiveCountEl = document.getElementById("rm-b1-archive-count");
  const archivePager = document.getElementById("rm-b1-archive-pager");

  if (archiveGrid) {
    const params = new URLSearchParams(window.location.search);
    let activeLabel = params.get("label") || "Semua";
    let keyword = (params.get("q") || "").trim().toLowerCase();
    let currentPage = 1;
    const PER_PAGE = 6;

    if (archiveSearch && keyword) archiveSearch.value = keyword;

    const getArchiveSource = () =>
      window.RM_BLOG_STATE?.isLive && window.RM_BLOG_STATE.posts.length > 0
        ? window.RM_BLOG_STATE.posts
        : CHANNEL_ARTICLES;

    const renderArchive = () => {
      const source = getArchiveSource();
      const labelSet = ["Semua"];
      source.forEach((art) => {
        const list =
          Array.isArray(art.labels) && art.labels.length > 0
            ? art.labels
            : [art.channel];
        list.forEach((lbl) => {
          if (lbl && !labelSet.includes(lbl)) labelSet.push(lbl);
        });
      });

      if (archiveFilters) {
        archiveFilters.innerHTML = labelSet
          .map((lbl, idx) => {
            const variant = `rm-b1-tag-v${(idx % 6) + 1}`;
            const isActive = lbl.toLowerCase() === activeLabel.toLowerCase();
            return `<button type="button" data-archive-label="${rmEscapeHtml(lbl)}" class="rm-b1-tag-btn ${variant} ${isActive ? "!bg-[var(--rm-primary)] !text-[var(--rm-on-primary)] !border-transparent" : ""}">${lbl === "Semua" ? "Semua Topik" : `#${rmEscapeHtml(lbl)}`}</button>`;
          })
          .join("");

        archiveFilters
          .querySelectorAll("[data-archive-label]")
          .forEach((btn) => {
            btn.addEventListener("click", () => {
              activeLabel = btn.getAttribute("data-archive-label");
              currentPage = 1;
              renderArchive();
            });
          });
      }

      const filtered = source.filter((art) => {
        const artLabels =
          Array.isArray(art.labels) && art.labels.length > 0
            ? art.labels
            : [art.channel || ""];
        const matchLabel =
          activeLabel.toLowerCase() === "semua" ||
          artLabels.some((l) => l.toLowerCase() === activeLabel.toLowerCase());
        const matchQuery =
          !keyword ||
          (art.title || "").toLowerCase().includes(keyword) ||
          (art.excerpt || "").toLowerCase().includes(keyword) ||
          (art.author || "").toLowerCase().includes(keyword);
        return matchLabel && matchQuery;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
      if (currentPage > totalPages) currentPage = totalPages;
      const startIdx = (currentPage - 1) * PER_PAGE;
      const pageItems = filtered.slice(startIdx, startIdx + PER_PAGE);

      if (archiveCountEl) {
        archiveCountEl.textContent = `${filtered.length} Artikel Ditemukan`;
      }

      if (pageItems.length === 0) {
        archiveGrid.innerHTML = `<div class="col-span-full rounded-2xl p-6 text-center bg-slate-900/40 border border-white/15 text-sm text-slate-300">Tidak ada artikel yang cocok dengan filter saat ini.</div>`;
      } else {
        archiveGrid.innerHTML = pageItems
          .map((art, i) => {
            const thumbUrl =
              art.thumb ||
              makeHeroIllustration(
                art.channel || "RADAMERTA",
                i % 2 === 0 ? "#1D4ED8" : "#0F766E",
                "#0F172A",
              );
            const badgeText =
              Array.isArray(art.labels) && art.labels[0]
                ? art.labels[0]
                : art.channel || "Artikel";
            return `
            <a href="${rmEscapeHtml(art.href)}" class="rm-b1-related-card group">
              <div class="rm-b1-related-thumb">
                <img src="${rmEscapeHtml(thumbUrl)}" alt="${rmEscapeHtml(art.title)}" width="480" height="300" loading="lazy" decoding="async" />
                <span class="rm-media-corner-badge">${rmEscapeHtml(badgeText)}</span>
              </div>
              <div class="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 class="rm-sub text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-[var(--rm-accent)] transition-colors">
                    ${rmEscapeHtml(art.title)}
                  </h3>
                  <p class="rm-card-summary text-xs text-slate-300 mt-1.5 line-clamp-2">
                    ${rmEscapeHtml(rmClampDescToTotal(art.title, art.excerpt, 150))}
                  </p>
                </div>
                <div class="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-slate-400 rm-mono-locked">
                  <span class="truncate">${rmEscapeHtml(art.author || "Redaksi")}</span>
                  <span class="shrink-0">${rmEscapeHtml(art.date || "")}</span>
                </div>
              </div>
            </a>
          `;
          })
          .join("");
      }

      if (archivePager) {
        archivePager.innerHTML = `
          <button type="button" id="rm-arch-prev" class="rm-b1-pager-btn text-left ${currentPage <= 1 ? "opacity-40 pointer-events-none" : ""}">
            <span class="rm-mono-locked text-[11px] text-[var(--rm-tint)]">&#8592; Halaman Sebelumnya</span>
            <strong class="rm-sub text-xs sm:text-sm font-bold text-white">Sebelumnya</strong>
          </button>
          <div class="flex items-center justify-center text-xs sm:text-sm rm-mono-locked text-slate-300">
            Halaman ${currentPage} dari ${totalPages}
          </div>
          <button type="button" id="rm-arch-next" class="rm-b1-pager-btn text-right ${currentPage >= totalPages ? "opacity-40 pointer-events-none" : ""}">
            <span class="rm-mono-locked text-[11px] text-[var(--rm-tint)]">Halaman Berikutnya &#8594;</span>
            <strong class="rm-sub text-xs sm:text-sm font-bold text-white">Berikutnya</strong>
          </button>
        `;
        const prevBtn = document.getElementById("rm-arch-prev");
        const nextBtn = document.getElementById("rm-arch-next");
        if (prevBtn) {
          prevBtn.addEventListener("click", () => {
            if (currentPage > 1) {
              currentPage -= 1;
              renderArchive();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener("click", () => {
            if (currentPage < totalPages) {
              currentPage += 1;
              renderArchive();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          });
        }
      }
    };

    if (archiveSearch) {
      archiveSearch.addEventListener("input", () => {
        keyword = archiveSearch.value.trim().toLowerCase();
        currentPage = 1;
        renderArchive();
      });
    }

    window.RM_REFRESH_ARCHIVE = renderArchive;
    if (!window.RM_REFRESH_BLOG1) {
      window.RM_REFRESH_BLOG1 = renderArchive;
    }
    renderArchive();
  }
}

/* ==========================================================================
   [HALAMAN KHUSUS 1: KATALOG KONTRIBUTOR]
   [16] RENDER KATALOG 4 DESKTOP / 2 MOBILE + FILTER PERAN
   ========================================================================== */
const RM_DEFAULT_ROLE_SLOGANS = {
  Editor: "Menjaga ketajaman konsep, bahasa jernih, dan mutu sajian.",
  Peneliti: "Mengubah data mentah menjadi wawasan terapan yang mudah dipahami.",
  Kurator: "Menyusun jalur belajar runtut agar siswa tumbuh percaya diri.",
  Penulis:
    "Berbagi catatan terstruktur untuk kemandirian belajar lintas jenjang.",
  Kontributor: "Berkolaborasi menghadirkan bacaan relevan dan praktik nyata.",
};

function initContributorsCatalog() {
  const gridEl = document.getElementById("rm-contrib-grid");
  const filtersEl = document.getElementById("rm-contrib-filters");
  const countEl = document.getElementById("rm-contrib-count");
  if (!gridEl) return;

  let catalogData = TEACHERS_DATA;
  try {
    const cJsonEl = document.getElementById("rm-contributors-json");
    if (cJsonEl && cJsonEl.textContent.trim()) {
      const parsed = JSON.parse(cJsonEl.textContent.trim());
      if (Array.isArray(parsed) && parsed.length > 0) catalogData = parsed;
    }
  } catch {}

  const roles = [
    "Semua",
    ...Array.from(
      new Set(catalogData.map((item) => item.role).filter(Boolean)),
    ),
  ];
  let activeRole = "Semua";

  const isBloggerEnv = () => {
    const host = (window.location.hostname || "").toLowerCase();
    return (
      host.includes("blogspot.") ||
      Boolean(
        document.querySelector(
          'link[rel="alternate"][type="application/atom+xml"]',
        ),
      )
    );
  };

  const renderCatalog = () => {
    if (filtersEl) {
      filtersEl.innerHTML = roles
        .map(
          (role) =>
            `<button type="button" role="tab" aria-selected="${role === activeRole}" data-contrib-role="${rmEscapeHtml(role)}" class="rm-contrib-filter-btn ${role === activeRole ? "is-active" : ""}">${rmEscapeHtml(role)}</button>`,
        )
        .join("");

      filtersEl.querySelectorAll("[data-contrib-role]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeRole = btn.getAttribute("data-contrib-role");
          renderCatalog();
        });
      });
    }

    const filtered =
      activeRole === "Semua"
        ? catalogData
        : catalogData.filter(
            (item) =>
              (item.role || "").toLowerCase() === activeRole.toLowerCase(),
          );

    if (countEl) {
      countEl.textContent = `${filtered.length} Kontributor`;
    }

    gridEl.innerHTML = filtered
      .map((item) => {
        const slug =
          item.slug ||
          item.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
        const slogan =
          item.slogan ||
          RM_DEFAULT_ROLE_SLOGANS[item.role] ||
          "Berbagi pengetahuan dan praktik belajar.";
        const profileHref = isBloggerEnv()
          ? `/p/${encodeURIComponent(slug)}.html`
          : `author.html?author=${encodeURIComponent(slug)}`;
        return `
        <article class="rm-contrib-card">
          <div class="flex flex-col items-center w-full">
            <div class="rm-contrib-avatar-ring">
              <img src="${rmEscapeHtml(item.photo)}" alt="Foto ${rmEscapeHtml(item.name)}" width="88" height="88" loading="lazy" decoding="async" />
            </div>
            <span class="rm-contrib-role-chip">${rmEscapeHtml(item.role || "Kontributor")}</span>
            <h3 class="rm-sub text-xs sm:text-sm lg:text-base font-bold text-white mt-2.5 leading-snug line-clamp-2">
              ${rmEscapeHtml(item.name)}
            </h3>
            <p class="rm-card-summary text-[11px] sm:text-xs text-slate-300 mt-1.5 leading-relaxed line-clamp-2">
              ${rmEscapeHtml(slogan)}
            </p>
          </div>
          <a href="${rmEscapeHtml(profileHref)}" class="rm-contrib-cta">
            <span>Lihat Profil</span>
            <span aria-hidden="true">&#8594;</span>
          </a>
        </article>
      `;
      })
      .join("");
  };

  renderCatalog();
}

/* ==========================================================================
   [HALAMAN KHUSUS 2: PROFIL PERSONAL KONTRIBUTOR]
   [17] BIODATA, LINKEDIN/SOSMED, MOTIVASI & TABEL ARTIKEL OTOMATIS
   ========================================================================== */
const RM_AUTHOR_DETAILS_MAP = {
  "budi-santoso": {
    affiliation: "Kurator Statistika & CAT RADAMERTA",
    focus: "Statistika Terapan, Probabilitas & Penalaran Numerik",
    location: "Indonesia",
    bio: "Berpengalaman menyusun bank soal numerik, panduan analisis data survei lapangan, serta strategi pengerjaan tes berbasis Computer Assisted Test (CAT) bagi mahasiswa dan calon mitra statistik.",
    motivation:
      "Angka tidak pernah menakutkan ketika kita memahami cerita nyata di baliknya.",
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    email: "budi@radamerta.id",
  },
  "nadia-kusuma": {
    affiliation: "Editor Bahasa & Literasi RADAMERTA",
    focus: "Bahasa Indonesia, EYD V & Penalaran Verbal",
    location: "Indonesia",
    bio: "Fokus menyunting modul ajar agar jernih, komunikatif, dan mudah dicerna dari jenjang Sekolah Dasar hingga perguruan tinggi, termasuk teknik membaca kritis dan penulisan akademik.",
    motivation:
      "Tulisan yang baik bukan yang rumit, melainkan yang membuat pembaca merasa mampu memahami.",
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    email: "nadia@radamerta.id",
  },
  "hendra-wijaya": {
    affiliation: "Peneliti Ekonomi Mikro & UMKM",
    focus: "Akuntansi Dasar, KBLI & Sensus Ekonomi 2026",
    location: "Indonesia",
    bio: "Menekuni literasi pencatatan arus kas usaha mikro, klasifikasi KBLI 5 digit, serta pendampingan edukasi ekonomi terapan bagi siswa kejuruan dan pelaku UMKM.",
    motivation:
      "Pencatatan yang rapi adalah langkah pertama menuju usaha yang mandiri dan berkelanjutan.",
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    email: "hendra@radamerta.id",
  },
};

function initAuthorProfilePage() {
  const rootCard = document.getElementById("rm-author-profile-card");
  const tableBody = document.getElementById("rm-author-articles-body");
  if (!rootCard || !tableBody) return;

  const renderAuthorProfile = () => {
    let profileOverride = null;
    try {
      const jsonEl = document.getElementById("rm-author-profile-json");
      if (jsonEl && jsonEl.textContent.trim())
        profileOverride = JSON.parse(jsonEl.textContent.trim());
    } catch {}

    const params = new URLSearchParams(window.location.search);
    const pathMatch = (window.location.pathname || "").match(
      /\/p\/([^/.]+)\.html/i,
    );
    const targetSlug = (
      profileOverride?.slug ||
      params.get("author") ||
      (pathMatch ? pathMatch[1] : "") ||
      "budi-santoso"
    ).toLowerCase();

    const baseAuthor =
      TEACHERS_DATA.find((t) => (t.slug || "").toLowerCase() === targetSlug) ||
      TEACHERS_DATA.find((t) =>
        t.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .includes(targetSlug),
      ) ||
      TEACHERS_DATA[0];

    const extra = profileOverride ||
      RM_AUTHOR_DETAILS_MAP[baseAuthor.slug] || {
        affiliation: `${baseAuthor.role} RADAMERTA`,
        focus: "Literasi Akademik & Pengembangan Modul Digital",
        location: "Indonesia",
        bio: `${baseAuthor.name} aktif berkontribusi sebagai ${baseAuthor.role} dalam kurasi materi pendidikan, artikel kajian terapan, dan panduan belajar mandiri di ekosistem RADAMERTA.`,
        motivation:
          "Belajar adalah perjalanan seumur hidup; berbagi membuatnya jauh lebih bermakna.",
        linkedin: "https://www.linkedin.com/",
        instagram: "https://www.instagram.com/",
        youtube: "https://www.youtube.com/",
        email: "redaksi@radamerta.id",
      };

    const name = profileOverride?.name || baseAuthor.name;
    const role = profileOverride?.role || baseAuthor.role;
    const photo = profileOverride?.photo || baseAuthor.photo;

    const sourcePosts =
      window.RM_BLOG_STATE?.isLive && window.RM_BLOG_STATE.posts.length > 0
        ? window.RM_BLOG_STATE.posts
        : CHANNEL_ARTICLES;

    const authorArticles = sourcePosts.filter(
      (art) =>
        (art.author || "").trim().toLowerCase() === name.trim().toLowerCase(),
    );

    const setElText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    document.title = `${name} — Profil Kontributor RADAMERTA`;
    setElText("rm-author-crumb-name", name);
    setElText("rm-author-head-title", name);
    setElText("rm-author-head-sub", `${role} • ${extra.affiliation}`);
    setElText("rm-author-name", name);
    setElText("rm-author-role", role);
    setElText("rm-author-affiliation", extra.affiliation);
    setElText("rm-author-focus", extra.focus);
    setElText("rm-author-location", extra.location);
    setElText("rm-author-total-posts", `${authorArticles.length} Artikel`);
    setElText("rm-author-bio", extra.bio);
    setElText("rm-author-motivation", `"${extra.motivation}"`);

    const photoEl = document.getElementById("rm-author-photo");
    if (photoEl) {
      photoEl.src = photo;
      photoEl.alt = `Foto ${name}`;
    }

    const socialWrap = document.getElementById("rm-author-socials");
    if (socialWrap) {
      const links = [
        {
          label: "LinkedIn",
          href: extra.linkedin,
          icon: `<svg class="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
        },
        {
          label: "Instagram",
          href: extra.instagram,
          icon: `<svg class="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5A3.75 3.75 0 0020 16.25v-8.5A3.75 3.75 0 0016.25 4h-8.5zm8.75 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z"/></svg>`,
        },
        {
          label: "YouTube",
          href: extra.youtube,
          icon: `<svg class="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
        },
        {
          label: "Email",
          href: `mailto:${extra.email}`,
          icon: `<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
        },
      ].filter((l) => l.href);

      socialWrap.innerHTML = links
        .map(
          (l) =>
            `<a href="${rmEscapeHtml(l.href)}" ${l.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="rm-author-social-btn">${l.icon}<span>${l.label}</span></a>`,
        )
        .join("");
    }

    if (authorArticles.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="5" class="rm-author-empty-cell text-center text-xs sm:text-sm text-slate-400 py-6">Belum ada artikel terindeks atas nama <strong>${rmEscapeHtml(name)}</strong>.</td></tr>`;
    } else {
      tableBody.innerHTML = authorArticles
        .map((art, idx) => {
          const labelsList =
            Array.isArray(art.labels) && art.labels.length > 0
              ? art.labels
              : [art.channel || "Umum"];
          const labelsHtml = labelsList
            .map(
              (lbl, li) =>
                `<span class="rm-b1-tag-btn rm-b1-tag-v${(li % 6) + 1} !py-0.5 !px-2 !text-[10px] truncate max-w-full">#${rmEscapeHtml(lbl)}</span>`,
            )
            .join(" ");
          return `
          <tr>
            <td class="rm-col-no rm-mono-locked font-semibold text-center whitespace-nowrap">${idx + 1}</td>
            <td class="rm-col-title md:min-w-[200px] font-semibold">${rmEscapeHtml(art.title)}</td>
            <td class="rm-col-date rm-mono-locked whitespace-nowrap text-xs">${rmEscapeHtml(art.date || "-")}</td>
            <td class="rm-col-label md:min-w-[140px]"><div class="flex flex-wrap gap-1">${labelsHtml}</div></td>
            <td class="rm-col-url text-right whitespace-nowrap">
              <a href="${rmEscapeHtml(art.href)}" class="rm-author-url-btn">
                <span>Buka</span>
                <span aria-hidden="true">&#8594;</span>
              </a>
            </td>
          </tr>
        `;
        })
        .join("");
    }
  };

  window.RM_REFRESH_AUTHOR = renderAuthorProfile;
  renderAuthorProfile();
}

/* ==========================================================================
   [TEMPLATE KHUSUS: PANDUAN TIPOGRAFI RADAMERTA]
   [18] SHOW/HIDE KODE OTOMATIS (FONT AKSEN), SALIN & GAMBAR SLIDER
   ========================================================================== */
function initGuideShowcase() {
  const items = document.querySelectorAll(".rm-pg-item");
  if (items.length === 0) return;

  const formatSnippet = (rawHtml) => {
    const lines = rawHtml.replace(/^\n+|\s+$/g, "").split("\n");
    const minIndent = lines
      .filter((l) => l.trim().length > 0)
      .reduce((min, l) => {
        const m = l.match(/^\s*/)[0].length;
        return Math.min(min, m);
      }, Infinity);
    return lines
      .map((l) => (Number.isFinite(minIndent) ? l.slice(minIndent) : l))
      .join("\n");
  };

  items.forEach((item) => {
    const preview = item.querySelector(".rm-pg-preview");
    const toggleBtn = item.querySelector("[data-pg-toggle]");
    const copyBtn = item.querySelector("[data-pg-copy]");
    const codePre = item.querySelector(".rm-pg-code");
    const codeEl = codePre?.querySelector("code");

    if (!preview || !codePre || !codeEl) return;

    const snippet = formatSnippet(preview.innerHTML);
    codeEl.textContent = snippet;

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const willShow = codePre.classList.contains("hidden");
        codePre.classList.toggle("hidden", !willShow);
        toggleBtn.setAttribute("aria-expanded", String(willShow));
        toggleBtn.textContent = willShow ? "Hide" : "Show";
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const oldText = copyBtn.textContent;
        try {
          await navigator.clipboard.writeText(snippet);
          copyBtn.textContent = "Tersalin!";
          setTimeout(() => {
            copyBtn.textContent = oldText;
          }, 1600);
        } catch {
          copyBtn.textContent = "Gagal Salin";
          setTimeout(() => {
            copyBtn.textContent = oldText;
          }, 1600);
        }
      });
    }
  });

  // Kontrol Interaktif Gambar Slider di Panduan
  document.querySelectorAll("[data-pg-slider]").forEach((slider) => {
    const track = slider.querySelector(".rm-pg-slider-track");
    const slides = slider.querySelectorAll(".rm-pg-slide");
    const prevBtn = slider.querySelector(".is-prev");
    const nextBtn = slider.querySelector(".is-next");
    if (!track || slides.length === 0) return;

    let idx = 0;
    const go = (next) => {
      idx = ((next % slides.length) + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
    };

    if (prevBtn) prevBtn.addEventListener("click", () => go(idx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => go(idx + 1));
  });
}

/* [TEMPLATE SERIES] Progress Bar & Status Bab Otomatis */
function initSeriesProgress() {
  const box = document.querySelector(
    "[data-series-current][data-series-total]",
  );
  if (!box) return;

  const current = Math.max(
    1,
    Number(box.getAttribute("data-series-current")) || 1,
  );
  const total = Math.max(
    current,
    Number(box.getAttribute("data-series-total")) || 1,
  );
  const pct = Math.min(100, Math.round((current / total) * 100));

  const labelEl = box.querySelector("[data-series-label]");
  const fillEl = box.querySelector("[data-series-fill]");
  if (labelEl) labelEl.textContent = `Bab ${current} / ${total} (${pct}%)`;
  if (fillEl) {
    fillEl.style.width = "0%";
    fillEl.style.transition = "width 0.7s cubic-bezier(0.22, 1, 0.36, 1)";
    requestAnimationFrame(() => {
      setTimeout(() => {
        fillEl.style.width = `${pct}%`;
      }, 60);
    });
  }
}

/* ==========================================================================
   [FITUR UNDUH PDF ARTIKEL / HALAMAN]
   [19] BUILD LEMBAR PDF BERSIH (TANPA TOC, HALAMAN INFO SITUS TERPISAH)
   ========================================================================== */
function initPdfDownload() {
  const pdfBtn = document.getElementById("rm-b1-pdf-btn");
  if (!pdfBtn) return;

  const formatNowDate = () => {
    const now = new Date();
    const months = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
    return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  };

  pdfBtn.addEventListener("click", () => {
    const existing = document.getElementById("rm-pdf-sheet");
    if (existing) existing.remove();

    const titleText = (
      document.querySelector(".rm-b1-title")?.textContent || document.title
    ).trim();
    const subtitleText = (
      document.querySelector(".rm-b1-subtitle")?.textContent ||
      document
        .querySelector('meta[name="description"]')
        ?.getAttribute("content") ||
      ""
    ).trim();
    const authorText = (
      document.querySelector(".rm-b1-meta-bar strong")?.textContent ||
      document.querySelector('meta[name="author"]')?.getAttribute("content") ||
      "Redaksi RADAMERTA"
    ).trim();
    const dateText = (
      document.querySelector(".rm-b1-meta-bar time")?.textContent ||
      formatNowDate()
    ).trim();
    const postUrl = window.location.href;
    const downloadDate = `Tanggal Unduh: ${formatNowDate()}`;

    const articleEl = document.getElementById("rm-b1-article-body");
    const clonedArticle = articleEl
      ? articleEl.cloneNode(true)
      : document.createElement("div");
    clonedArticle
      .querySelectorAll(
        "#rm-b1-auto-toc, .rm-b1-toc, #rm-b1-ad-inline, .rm-ad-section, .rm-pg-actions, .rm-pg-code",
      )
      .forEach((node) => node.remove());

    const labelNodes = Array.from(
      document.querySelectorAll("[data-b1-block='labels'] .rm-b1-tag-btn"),
    );
    const tagsHtml =
      labelNodes.length > 0
        ? labelNodes
            .map(
              (n) =>
                `<span class="rm-pdf-tag-item">${rmEscapeHtml(n.textContent.trim())}</span>`,
            )
            .join("")
        : `<span class="rm-pdf-tag-item">Umum</span>`;

    const siteLogoSrc =
      document.getElementById("rm-footer-logo-img")?.getAttribute("src") ||
      document.getElementById("rm-site-logo")?.getAttribute("src") ||
      "";
    const siteName = "RADAMERTA";
    const siteSlogan = "Digital Space for Learning & Sharing";
    const siteDesc = (
      document.querySelector("#sec-footer [data-i18n='footer_desc']")
        ?.textContent ||
      "Portal blog pendidikan, simulasi tes CBT CAT, dan artikel kajian umum untuk mendukung kemandirian belajar."
    ).trim();
    const siteOrigin =
      window.location.origin && window.location.origin !== "null"
        ? window.location.origin
        : "https://radamerta.id";

    const sheet = document.createElement("div");
    sheet.id = "rm-pdf-sheet";
    sheet.setAttribute("data-print-date", downloadDate);
    sheet.innerHTML = `
      <div class="rm-pdf-top-date">
        <span>${rmEscapeHtml(siteName)}</span>
        <span>${rmEscapeHtml(downloadDate)}</span>
      </div>

      <div class="rm-pdf-hero">
        <h1>${rmEscapeHtml(titleText)}</h1>
        ${subtitleText ? `<p>${rmEscapeHtml(subtitleText)}</p>` : ""}
      </div>

      <div class="rm-pdf-grad-band">
        <div class="rm-pdf-meta-line">
          <span><strong>Penulis:</strong> ${rmEscapeHtml(authorText)}</span>
          <span>|</span>
          <span><strong>Tanggal:</strong> ${rmEscapeHtml(dateText)}</span>
          <span>|</span>
          <span><strong>URL:</strong> ${rmEscapeHtml(postUrl)}</span>
        </div>
      </div>

      <div class="rm-pdf-content rm-prose"></div>

      <div class="rm-pdf-grad-band">
        <strong style="display:block;font-size:8.5pt;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4pt;">Kategori / Label</strong>
        <div class="rm-pdf-tags">${tagsHtml}</div>
      </div>

      <div class="rm-pdf-site-page">
        <div class="rm-pdf-site-card">
          ${siteLogoSrc ? `<img src="${rmEscapeHtml(siteLogoSrc)}" alt="Logo ${siteName}" class="rm-pdf-site-logo" />` : ""}
          <div>
            <h2 class="rm-pdf-site-name">${siteName}</h2>
            <p class="rm-pdf-site-slogan">&#8220;${siteSlogan}&#8221;</p>
            <p class="rm-pdf-site-desc">${rmEscapeHtml(siteDesc)}</p>
            <div class="rm-pdf-site-url">${rmEscapeHtml(siteOrigin)}</div>
          </div>
        </div>
      </div>
    `;

    const contentMount = sheet.querySelector(".rm-pdf-content");
    if (contentMount) {
      contentMount.innerHTML = clonedArticle.innerHTML;
    }

    document.body.appendChild(sheet);
    document.body.classList.add("rm-printing-pdf");

    const cleanup = () => {
      document.body.classList.remove("rm-printing-pdf");
      sheet.remove();
    };

    window.addEventListener("afterprint", cleanup, { once: true });
    setTimeout(() => {
      window.print();
      setTimeout(() => {
        if (document.body.classList.contains("rm-printing-pdf")) cleanup();
      }, 1500);
    }, 120);
  });
}

/* ==========================================================================
   [FITUR AKSESIBILITAS KHUSUS POST & PAGE]
   [20] PENGATUR UKURAN FONT (A-/100%/A+) & GOOGLE VOICE PRIA/WANITA MUDA
   ========================================================================== */
function initAccessibilityBar() {
  const articleBody = document.getElementById("rm-b1-article-body");
  if (!articleBody) return; // Hanya aktif di Post & Page (tidak di Beranda)

  const cfg =
    window.RM_CONFIG ||
    (typeof readThemeConfig === "function"
      ? readThemeConfig()
      : { showA11yBar: true });
  if (!cfg.showA11yBar) return;

  if (document.getElementById("rm-a11y-bar")) return;

  const SCALE_KEY = "rm_a11y_scale";
  let scale = Math.min(
    1.45,
    Math.max(0.85, parseFloat(localStorage.getItem(SCALE_KEY) || "1") || 1),
  );

  const applyScale = (nextVal) => {
    scale = Math.round(Math.min(1.45, Math.max(0.85, nextVal)) * 100) / 100;
    document.documentElement.style.setProperty(
      "--rm-a11y-scale",
      String(scale),
    );
    localStorage.setItem(SCALE_KEY, String(scale));
    const readout = document.getElementById("rm-a11y-readout");
    if (readout) readout.textContent = `${Math.round(scale * 100)}%`;
  };

  const bar = document.createElement("div");
  bar.id = "rm-a11y-bar";
  bar.className = "rm-a11y-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Aksesibilitas Baca Artikel");
  bar.innerHTML = `
    <div class="rm-a11y-group">
      <span class="rm-a11y-label">Font</span>
      <button type="button" id="rm-a11y-dec" class="rm-a11y-btn" title="Perkecil Huruf" aria-label="Perkecil Huruf">A-</button>
      <button type="button" id="rm-a11y-reset" class="rm-a11y-btn" title="Reset Ukuran Huruf" aria-label="Reset Ukuran Huruf">
        <span id="rm-a11y-readout" class="rm-a11y-scale-readout">100%</span>
      </button>
      <button type="button" id="rm-a11y-inc" class="rm-a11y-btn" title="Perbesar Huruf" aria-label="Perbesar Huruf">A+</button>
    </div>

    <div class="rm-a11y-group">
      <span class="rm-a11y-label">Suara</span>
      <select id="rm-a11y-voice" class="rm-a11y-select" aria-label="Pilih Suara Pembaca">
        <option value="female">Wanita Muda</option>
        <option value="male">Pria Muda</option>
      </select>
      <button type="button" id="rm-a11y-play" class="rm-a11y-btn is-active" title="Bacakan Artikel">
        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        <span>Baca</span>
      </button>
      <button type="button" id="rm-a11y-pause" class="rm-a11y-btn" title="Jeda / Lanjutkan">Jeda</button>
      <button type="button" id="rm-a11y-stop" class="rm-a11y-btn" title="Hentikan Suara">Stop</button>
      <span id="rm-a11y-status" class="rm-a11y-status hidden sm:inline">Siap</span>
    </div>
  `;

  articleBody.insertAdjacentElement("beforebegin", bar);
  applyScale(scale);

  document
    .getElementById("rm-a11y-dec")
    ?.addEventListener("click", () => applyScale(scale - 0.1));
  document
    .getElementById("rm-a11y-reset")
    ?.addEventListener("click", () => applyScale(1));
  document
    .getElementById("rm-a11y-inc")
    ?.addEventListener("click", () => applyScale(scale + 0.1));

  // Web Speech API (Google Voices: Wanita Muda / Pria Muda)
  const synth = window.speechSynthesis;
  const voiceSelect = document.getElementById("rm-a11y-voice");
  const playBtn = document.getElementById("rm-a11y-play");
  const pauseBtn = document.getElementById("rm-a11y-pause");
  const stopBtn = document.getElementById("rm-a11y-stop");
  const statusEl = document.getElementById("rm-a11y-status");

  if (!synth) {
    if (statusEl) statusEl.textContent = "Tidak didukung";
    if (playBtn) playBtn.disabled = true;
    return;
  }

  let availableVoices = [];
  let chunks = [];
  let chunkIdx = 0;
  let isSpeaking = false;
  let isPaused = false;

  const refreshVoices = () => {
    availableVoices = synth.getVoices() || [];
  };
  refreshVoices();
  if (typeof synth.onvoiceschanged !== "undefined")
    synth.onvoiceschanged = refreshVoices;

  const setStatus = (msg) => {
    if (statusEl) statusEl.textContent = msg;
  };

  const pickBestVoice = (gender) => {
    const htmlLang = (
      document.documentElement.getAttribute("lang") || "id"
    ).toLowerCase();
    const langPrefix = htmlLang.slice(0, 2);
    const matchedLang = availableVoices.filter((v) =>
      (v.lang || "").toLowerCase().startsWith(langPrefix),
    );
    const pool = matchedLang.length > 0 ? matchedLang : availableVoices;
    const femaleHints =
      /female|woman|gadis|wanita|damayanti|siti|zira|samantha|victoria|google bahasa indonesia/i;
    const maleHints = /male|man|pria|ardhi|andika|david|mark|alex|daniel/i;
    const hint = gender === "male" ? maleHints : femaleHints;

    return (
      pool.find((v) => /google/i.test(v.name) && hint.test(v.name)) ||
      pool.find((v) => hint.test(v.name)) ||
      pool.find((v) => /google/i.test(v.name)) ||
      pool[0] ||
      null
    );
  };

  const buildArticleChunks = () => {
    const title = (
      document.querySelector(".rm-b1-title")?.textContent || ""
    ).trim();
    const clone = articleBody.cloneNode(true);
    clone
      .querySelectorAll(
        "#rm-b1-auto-toc, .rm-b1-toc, #rm-b1-ad-inline, .rm-ad-section, .rm-pg-actions, .rm-pg-code, pre, script, style",
      )
      .forEach((n) => n.remove());
    const fullText = [title, clone.textContent || ""]
      .join(". ")
      .replace(/\s+/g, " ")
      .trim();
    if (!fullText) return [];
    const sentences = fullText.match(/[^.!?]+[.!?]*/g) || [fullText];
    const result = [];
    let buffer = "";
    sentences.forEach((s) => {
      const part = s.trim();
      if (!part) return;
      if ((buffer + " " + part).length > 230 && buffer) {
        result.push(buffer.trim());
        buffer = part;
      } else {
        buffer = (buffer + " " + part).trim();
      }
    });
    if (buffer) result.push(buffer.trim());
    return result;
  };

  const stopSpeech = () => {
    isSpeaking = false;
    isPaused = false;
    chunkIdx = 0;
    try {
      synth.cancel();
    } catch {}
    if (pauseBtn) pauseBtn.textContent = "Jeda";
    setStatus("Siap");
  };

  const speakNextChunk = () => {
    if (!isSpeaking || chunkIdx >= chunks.length) {
      stopSpeech();
      setStatus("Selesai");
      return;
    }

    const gender = voiceSelect ? voiceSelect.value : "female";
    const utter = new SpeechSynthesisUtterance(chunks[chunkIdx]);
    const voice = pickBestVoice(gender);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = document.documentElement.getAttribute("lang") || "id-ID";
    }

    // Penyetelan karakter suara Wanita Muda vs Pria Muda
    utter.pitch = gender === "male" ? 0.82 : 1.12;
    utter.rate = gender === "male" ? 0.98 : 1.02;

    utter.onend = () => {
      if (!isSpeaking || isPaused) return;
      chunkIdx += 1;
      speakNextChunk();
    };
    utter.onerror = () => stopSpeech();

    setStatus(`Membaca ${chunkIdx + 1}/${chunks.length}`);
    synth.speak(utter);
  };

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (isPaused) {
        isPaused = false;
        try {
          synth.resume();
        } catch {}
        if (pauseBtn) pauseBtn.textContent = "Jeda";
        setStatus(`Membaca ${chunkIdx + 1}/${chunks.length}`);
        return;
      }
      stopSpeech();
      chunks = buildArticleChunks();
      if (chunks.length === 0) return;
      isSpeaking = true;
      chunkIdx = 0;
      speakNextChunk();
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      if (!isSpeaking) return;
      if (isPaused) {
        isPaused = false;
        try {
          synth.resume();
        } catch {}
        pauseBtn.textContent = "Jeda";
        setStatus(`Membaca ${chunkIdx + 1}/${chunks.length}`);
      } else {
        isPaused = true;
        try {
          synth.pause();
        } catch {}
        pauseBtn.textContent = "Lanjut";
        setStatus("Dijeda");
      }
    });
  }

  if (stopBtn) stopBtn.addEventListener("click", stopSpeech);
  if (voiceSelect) {
    voiceSelect.addEventListener("change", () => {
      if (isSpeaking) {
        const savedIdx = chunkIdx;
        try {
          synth.cancel();
        } catch {}
        isPaused = false;
        chunkIdx = savedIdx;
        speakNextChunk();
      }
    });
  }

  window.addEventListener("beforeunload", stopSpeech);
}

/* ==========================================================================
   [HALAMAN INFORMASI SITUS: STATISTIK REAL-TIME FIREBASE RTDB & WIB]
   [21] TRACKER KUNJUNGAN + JAM WIB + RINGKASAN PUBLIKASI BLOG
   ========================================================================== */
function initSiteStats() {
  const cfgEl = document.getElementById("rm-stats-config");
  const rawFirebaseUrl = (cfgEl?.getAttribute("data-firebase-url") || "")
    .trim()
    .replace(/\/+$/, "");
  const baseUrl = /^https:\/\//i.test(rawFirebaseUrl) ? rawFirebaseUrl : "";

  const hasStatsPage = Boolean(
    document.getElementById("rmStatDay") ||
    document.getElementById("rmStatTotal"),
  );

  // Hitung tanggal & minggu saat ini dalam Zona Waktu WIB (Asia/Jakarta)
  const getWibKeys = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });
    const y = map.year;
    const m = map.month;
    const d = map.day;

    // Hitung nomor minggu ISO berdasarkan tanggal WIB
    const utcDate = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
    const dayNum = utcDate.getUTCDay() || 7;
    utcDate.setUTCDate(utcDate.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil(((utcDate - yearStart) / 86400000 + 1) / 7);

    return {
      dayKey: `${y}-${m}-${d}`,
      weekKey: `${utcDate.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`,
      monthKey: `${y}-${m}`,
      yearKey: y,
      monthLabel: new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        month: "long",
        year: "numeric",
      }).format(now),
      dayLabel: new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(now),
      weekLabel: `Minggu ke-${weekNo}`,
    };
  };

  const keys = getWibKeys();
  const host = (window.location.hostname || "").toLowerCase();
  const isPreview =
    host.includes("blogger.com") || host.includes("bp.blogspot.com");

  // Catat 1 kunjungan per sesi hari ini (aman untuk semua halaman)
  const trackVisitOnce = () => {
    if (!baseUrl || isPreview) return Promise.resolve();
    const sessKey = "rm_rtdb_visited_day";
    try {
      if (sessionStorage.getItem(sessKey) === keys.dayKey)
        return Promise.resolve();
    } catch {}

    const patchBody = {};
    patchBody[`daily/${keys.dayKey}`] = { ".sv": { increment: 1 } };
    patchBody[`weekly/${keys.weekKey}`] = { ".sv": { increment: 1 } };
    patchBody[`monthly/${keys.monthKey}`] = { ".sv": { increment: 1 } };
    patchBody[`yearly/${keys.yearKey}`] = { ".sv": { increment: 1 } };
    patchBody.total = { ".sv": { increment: 1 } };

    return fetch(`${baseUrl}/visits.json`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patchBody),
    })
      .then((res) => {
        if (res.ok) {
          try {
            sessionStorage.setItem(sessKey, keys.dayKey);
          } catch {}
        }
      })
      .catch(() => {});
  };

  const updatePublicationSummary = () => {
    const postsEl = document.getElementById("rmPubPosts");
    const labelsEl = document.getElementById("rmPubLabels");
    const authorsEl = document.getElementById("rmPubAuthors");
    if (!postsEl && !labelsEl && !authorsEl) return;

    const isLive = Boolean(
      window.RM_BLOG_STATE?.isLive && window.RM_BLOG_STATE.posts.length > 0,
    );
    const sourcePosts = isLive ? window.RM_BLOG_STATE.posts : CHANNEL_ARTICLES;
    const totalPosts = isLive
      ? window.RM_BLOG_STATE.totalResults || sourcePosts.length
      : sourcePosts.length;

    const labelSet = new Set();
    const authorSet = new Set();
    sourcePosts.forEach((p) => {
      if (Array.isArray(p.labels) && p.labels.length > 0) {
        p.labels.forEach((l) => labelSet.add(l));
      } else if (p.channel) {
        labelSet.add(p.channel);
      }
      if (p.author) authorSet.add(p.author);
    });
    if (!isLive && Array.isArray(TEACHERS_DATA)) {
      TEACHERS_DATA.forEach((t) => {
        if (t.name) authorSet.add(t.name);
      });
    }

    if (postsEl)
      postsEl.textContent = Number(totalPosts).toLocaleString("id-ID");
    if (labelsEl)
      labelsEl.textContent = Number(labelSet.size).toLocaleString("id-ID");
    if (authorsEl)
      authorsEl.textContent = Number(authorSet.size).toLocaleString("id-ID");
  };

  window.RM_REFRESH_STATS = updatePublicationSummary;

  if (!hasStatsPage) {
    trackVisitOnce();
    return;
  }

  // Jam WIB Real-Time (#rmWibClock)
  const clockEl = document.getElementById("rmWibClock");
  const updateWibClock = () => {
    if (!clockEl) return;
    const nowStr = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date());
    clockEl.textContent = `WIB (Asia/Jakarta): ${nowStr}`;
  };
  updateWibClock();
  setInterval(updateWibClock, 1000);

  // Label Periode Dinamis
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt("rmLabelDay", keys.dayLabel);
  setTxt("rmLabelWeek", keys.weekLabel);
  setTxt("rmLabelMonth", keys.monthLabel);
  setTxt("rmLabelYear", `Tahun ${keys.yearKey}`);

  updatePublicationSummary();

  const statusEl = document.getElementById("rmStatsStatus");
  const liveDot = document.querySelector(".rm-live-dot");

  const loadFirebaseStats = () => {
    if (!baseUrl) {
      if (statusEl)
        statusEl.textContent =
          "Statistik belum dikonfigurasi (isi data-firebase-url di Tata Letak)";
      return;
    }

    fetch(`${baseUrl}/visits.json`)
      .then((res) =>
        res.ok ? res.json() : Promise.reject(new Error("HTTP " + res.status)),
      )
      .then((data) => {
        const d = data || {};
        const dayCount = Number(d.daily && d.daily[keys.dayKey]) || 0;
        const weekCount = Number(d.weekly && d.weekly[keys.weekKey]) || 0;
        const monthCount = Number(d.monthly && d.monthly[keys.monthKey]) || 0;
        const yearCount = Number(d.yearly && d.yearly[keys.yearKey]) || 0;
        const totalCount = Number(d.total) || 0;

        setTxt("rmStatDay", dayCount.toLocaleString("id-ID"));
        setTxt("rmStatWeek", weekCount.toLocaleString("id-ID"));
        setTxt("rmStatMonth", monthCount.toLocaleString("id-ID"));
        setTxt("rmStatYear", yearCount.toLocaleString("id-ID"));
        setTxt("rmStatTotal", totalCount.toLocaleString("id-ID"));

        if (statusEl)
          statusEl.textContent = "Terhubung • Statistik Real-Time Aktif";
        if (liveDot) liveDot.classList.add("is-online");
      })
      .catch(() => {
        if (statusEl)
          statusEl.textContent =
            "Menunggu koneksi atau izin baca/tulis Firebase RTDB";
      });
  };

  trackVisitOnce().then(loadFirebaseStats);
}

/* ==========================================================================
   [HALAMAN INFORMASI SITUS: PETA SITUS OTOMATIS]
   [22] FILTER LABEL, PENULIS, TAHUN & URUTKAN (TERBARU/TERLAMA/A-Z/Z-A)
   ========================================================================== */
function initSitemapPage() {
  const tbody = document.getElementById("rm-sm-tbody");
  const labelSel = document.getElementById("rm-sm-label");
  const authorSel = document.getElementById("rm-sm-author");
  const yearSel = document.getElementById("rm-sm-year");
  const sortSel = document.getElementById("rm-sm-sort");
  const resetBtn = document.getElementById("rm-sm-reset");
  const countEl = document.getElementById("rm-sm-count");
  if (!tbody || !labelSel || !authorSel || !yearSel || !sortSel) return;

  const parseDateInfo = (dateStr) => {
    const clean = String(dateStr || "").trim();
    const monthMap = {
      jan: 0,
      feb: 1,
      mar: 2,
      apr: 3,
      mei: 4,
      jun: 5,
      jul: 6,
      agu: 7,
      sep: 8,
      okt: 9,
      nov: 10,
      des: 11,
    };
    const m = clean.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);
    if (m) {
      const mon = monthMap[m[2].toLowerCase()];
      if (mon !== undefined) {
        return {
          ms: new Date(Number(m[3]), mon, Number(m[1])).getTime(),
          year: m[3],
        };
      }
    }
    const yMatch = clean.match(/\b(20\d{2}|19\d{2})\b/);
    const ms = Date.parse(clean);
    return { ms: Number.isNaN(ms) ? 0 : ms, year: yMatch ? yMatch[1] : "" };
  };

  const getNormalizedSource = () => {
    const raw =
      window.RM_BLOG_STATE?.isLive && window.RM_BLOG_STATE.posts.length > 0
        ? window.RM_BLOG_STATE.posts
        : CHANNEL_ARTICLES;

    return raw.map((art) => {
      const info = parseDateInfo(art.date);
      const labels =
        Array.isArray(art.labels) && art.labels.length > 0
          ? art.labels
          : [art.channel || "Umum"];
      return {
        title: art.title || "Tanpa Judul",
        author: art.author || "Redaksi RADAMERTA",
        date: art.date || "-",
        ms: info.ms,
        year: info.year || "-",
        labels,
        href: art.href || "post.html",
      };
    });
  };

  const populateFilters = (items) => {
    const prevLabel = labelSel.value;
    const prevAuthor = authorSel.value;
    const prevYear = yearSel.value;

    const labels = Array.from(new Set(items.flatMap((i) => i.labels))).sort(
      (a, b) => a.localeCompare(b, "id"),
    );
    const authors = Array.from(new Set(items.map((i) => i.author))).sort(
      (a, b) => a.localeCompare(b, "id"),
    );
    const years = Array.from(
      new Set(items.map((i) => i.year).filter((y) => y && y !== "-")),
    ).sort((a, b) => Number(b) - Number(a));

    labelSel.innerHTML =
      `<option value="all">Semua Label</option>` +
      labels
        .map(
          (l) =>
            `<option value="${rmEscapeHtml(l)}">${rmEscapeHtml(l)}</option>`,
        )
        .join("");
    authorSel.innerHTML =
      `<option value="all">Semua Penulis</option>` +
      authors
        .map(
          (a) =>
            `<option value="${rmEscapeHtml(a)}">${rmEscapeHtml(a)}</option>`,
        )
        .join("");
    yearSel.innerHTML =
      `<option value="all">Semua Tahun</option>` +
      years
        .map(
          (y) =>
            `<option value="${rmEscapeHtml(y)}">${rmEscapeHtml(y)}</option>`,
        )
        .join("");

    if (Array.from(labelSel.options).some((o) => o.value === prevLabel))
      labelSel.value = prevLabel;
    if (Array.from(authorSel.options).some((o) => o.value === prevAuthor))
      authorSel.value = prevAuthor;
    if (Array.from(yearSel.options).some((o) => o.value === prevYear))
      yearSel.value = prevYear;
  };

  const renderSitemap = (refreshFilters = false) => {
    const allItems = getNormalizedSource();
    if (refreshFilters || labelSel.options.length <= 1) {
      populateFilters(allItems);
    }

    const selLabel = labelSel.value;
    const selAuthor = authorSel.value;
    const selYear = yearSel.value;
    const sortBy = sortSel.value;

    let filtered = allItems.filter((item) => {
      const okLabel = selLabel === "all" || item.labels.includes(selLabel);
      const okAuthor = selAuthor === "all" || item.author === selAuthor;
      const okYear = selYear === "all" || item.year === selYear;
      return okLabel && okAuthor && okYear;
    });

    filtered.sort((a, b) => {
      if (sortBy === "az") return a.title.localeCompare(b.title, "id");
      if (sortBy === "za") return b.title.localeCompare(a.title, "id");
      if (sortBy === "oldest") return a.ms - b.ms;
      return b.ms - a.ms; // default: newest
    });

    if (countEl) {
      countEl.textContent = `Menampilkan ${filtered.length} dari ${allItems.length} artikel`;
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" class="rm-sm-empty text-center text-xs sm:text-sm opacity-75 py-8">Tidak ada artikel yang cocok dengan filter yang dipilih.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map(
        (item, idx) => `
      <tr>
        <td class="rm-sm-col-no rm-mono-locked font-bold text-center whitespace-nowrap">${idx + 1}</td>
        <td class="rm-sm-col-title">
          <a href="${rmEscapeHtml(item.href)}" class="rm-sm-link">${rmEscapeHtml(item.title)}</a>
        </td>
        <td class="rm-sm-col-author">${rmEscapeHtml(item.author)}</td>
        <td class="rm-sm-col-date rm-mono-locked whitespace-nowrap">${rmEscapeHtml(item.date)}</td>
      </tr>
    `,
      )
      .join("");
  };

  [labelSel, authorSel, yearSel, sortSel].forEach((sel) => {
    sel.addEventListener("change", () => renderSitemap(false));
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      labelSel.value = "all";
      authorSel.value = "all";
      yearSel.value = "all";
      sortSel.value = "newest";
      renderSitemap(false);
    });
  }

  window.RM_REFRESH_SITEMAP = () => renderSitemap(true);
  renderSitemap(true);
}
