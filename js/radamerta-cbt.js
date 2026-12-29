/* ==========================================================================
   [RADAMERTA CBT APP — TAHAP 4A & 4B + RANKING & VISUALISASI]
   Terisolasi dari radamerta.js agar beranda dan artikel blog tetap ringan.
   ========================================================================== */
const RM_CBT_SESSION_KEY = "rm_cbt_demo_user";

function rmCbtEsc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rmCbtShowView(viewName) {
  const views = {
    landing: document.getElementById("cbt-view-landing"),
    login: document.getElementById("cbt-view-login"),
    workspace: document.getElementById("cbt-view-workspace")
  };
  Object.entries(views).forEach(([key, el]) => {
    if (el) el.classList.toggle("hidden", key !== viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

const RM_CBT_SIDEBAR_GROUPS = [
  { key: "latihan", label: "Latihan", items: ["Paket A", "Paket B", "Paket C", "Paket D", "Paket E", "Paket F", "Paket G"] },
  { key: "khusus", label: "Tes Khusus", items: ["TIU", "TWK", "TKP", "SKD"] },
  { key: "tka", label: "TKA", items: ["SD", "SMP", "SMA/K"] },
  { key: "riwayat", label: "Riwayat", items: ["Latihan", "Tes Khusus", "TKA", "Transaksi"] },
  { key: "status", label: "Status", items: ["Free", "Premium"] }
];

const RM_CBT_DEMO_QUESTIONS = [
  { q: "Deret angka: 3, 7, 15, 31, 63, ... Angka selanjutnya yang tepat adalah?", opts: ["95", "112", "127", "128", "131"] },
  { q: "Nilai yang terkandung dalam sila keempat Pancasila menekankan pada prinsip?", opts: ["Individualisme ekonomi", "Musyawarah untuk mufakat", "Dominasi kelompok besar", "Sentralisasi kekuasaan", "Persaingan bebas"] },
  { q: "Jika sebuah tim menghadapi tenggat waktu mendadak, tindakan paling efektif adalah?", opts: ["Menunda hingga arahan baru", "Menyusun prioritas & membagi peran", "Bekerja sendiri tanpa laporan", "Mengurangi kualitas pekerjaan", "Menunggu anggota lain mulai"] },
  { q: "Sebuah buku berharga Rp80.000 mendapat diskon 15%. Harga yang harus dibayar adalah?", opts: ["Rp64.000", "Rp66.000", "Rp68.000", "Rp70.000", "Rp72.000"] },
  { q: "Hasil dari 3/4 + 2/5 dalam bentuk desimal adalah?", opts: ["1,05", "1,10", "1,15", "1,20", "1,25"] },
  { q: "Lembaga yang berwenang melakukan uji materi undang-undang terhadap UUD 1945 adalah?", opts: ["MA", "MK", "KY", "DPR", "BPK"] },
  { q: "Rata-rata nilai 5 siswa adalah 78. Jika 1 siswa baru bernilai 90 bergabung, rata-rata baru adalah?", opts: ["79", "80", "81", "82", "83"] },
  { q: "Dalam penulisan surat resmi, penggunaan ejaan yang sesuai EYD V terdapat pada?", opts: ["Di mohon kehadirannya", "Atas perhatiannya diucapkan terimakasih", "Terima kasih atas perhatian Bapak/Ibu", "Yth. Bapak kepala sekolah", "Silahkan mengisi daftar hadir"] },
  { q: "Sikap terbaik ketika menerima kritik konstruktif atas laporan kerja adalah?", opts: ["Mengabaikan pendapat tersebut", "Mengevaluasi dan memperbaiki data", "Menyalahkan sistem lama", "Menghindari diskusi tim", "Menolak revisi sepenuhnya"] },
  { q: "Dua dadu dilempar bersamaan. Peluang munculnya jumlah mata dadu 7 adalah?", opts: ["1/12", "1/9", "1/6", "5/36", "7/36"] }
];

const RM_CBT_DEMO_SCORES = [
  { label: "Lat A", val: 68 },
  { label: "Lat B", val: 74 },
  { label: "TIU", val: 82 },
  { label: "TWK", val: 79 },
  { label: "TKP", val: 88 },
  { label: "SKD", val: 85 }
];

const RM_CBT_HISTORY_ROWS = {
  Latihan: [
    { date: "14 Mei 2025", name: "Latihan Paket A", dur: "24 mnt", score: "72 / 100", status: "Lulus" },
    { date: "15 Mei 2025", name: "Latihan Paket B", dur: "21 mnt", score: "80 / 100", status: "Lulus" }
  ],
  "Tes Khusus": [
    { date: "12 Mei 2025", name: "Simulasi TIU", dur: "35 mnt", score: "125 / 175", status: "Lulus" },
    { date: "16 Mei 2025", name: "Simulasi SKD Full", dur: "92 mnt", score: "418 / 550", status: "Lulus" }
  ],
  TKA: [
    { date: "10 Mei 2025", name: "TKA SMA/K Numerasi", dur: "40 mnt", score: "86 / 100", status: "Sangat Baik" }
  ],
  Transaksi: [
    { date: "01 Mei 2025", name: "Aktivasi Akun Free", dur: "Aktif", score: "Rp0", status: "Berhasil" },
    { date: "16 Mei 2025", name: "Paket Simulasi Premium (Demo)", dur: "30 Hari", score: "Rp49.000", status: "Menunggu" }
  ]
};

const RM_CBT_RANKING_TOP10 = [
  { name: "Raka Pratama", origin: "Bandung • SKD", score: 492, max: 550, cat: "SKD" },
  { name: "Nabila Azzahra", origin: "Yogyakarta • SKD", score: 486, max: 550, cat: "SKD" },
  { name: "Dimas Kurniawan", origin: "Surabaya • TIU", score: 478, max: 550, cat: "TIU" },
  { name: "Aulia Rahma", origin: "Jakarta • SKD", score: 471, max: 550, cat: "SKD" },
  { name: "Fajar Nugroho", origin: "Semarang • TKP", score: 465, max: 550, cat: "TKP" },
  { name: "Sinta Permata", origin: "Malang • TWK", score: 459, max: 550, cat: "TWK" },
  { name: "Hafiz Ramadhan", origin: "Medan • TKA", score: 452, max: 550, cat: "TKA" },
  { name: "Putri Maharani", origin: "Makassar • SKD", score: 447, max: 550, cat: "SKD" },
  { name: "Ilham Saputra", origin: "Denpasar • TIU", score: 442, max: 550, cat: "TIU" },
  { name: "Dewi Lestari", origin: "Padang • TKA", score: 438, max: 550, cat: "TKA" }
];

const RM_CBT_RANKING_BOTTOM10 = [
  { name: "Peserta #241 (Anonim)", origin: "Umum • SKD", score: 178, max: 550, cat: "SKD" },
  { name: "Peserta #242 (Anonim)", origin: "Umum • TIU", score: 186, max: 550, cat: "TIU" },
  { name: "Peserta #243 (Anonim)", origin: "Umum • TWK", score: 194, max: 550, cat: "TWK" },
  { name: "Peserta #244 (Anonim)", origin: "Umum • TKA", score: 205, max: 550, cat: "TKA" },
  { name: "Peserta #245 (Anonim)", origin: "Umum • SKD", score: 212, max: 550, cat: "SKD" },
  { name: "Peserta #246 (Anonim)", origin: "Umum • TKP", score: 221, max: 550, cat: "TKP" },
  { name: "Peserta #247 (Anonim)", origin: "Umum • TIU", score: 229, max: 550, cat: "TIU" },
  { name: "Peserta #248 (Anonim)", origin: "Umum • TWK", score: 238, max: 550, cat: "TWK" },
  { name: "Peserta #249 (Anonim)", origin: "Umum • TKA", score: 245, max: 550, cat: "TKA" },
  { name: "Peserta #250 (Anonim)", origin: "Umum • SKD", score: 254, max: 550, cat: "SKD" }
];

const RM_CBT_RANK_DIST = [
  { range: "0–200", count: 14, pct: 22 },
  { range: "201–300", count: 38, pct: 50 },
  { range: "301–380", count: 74, pct: 88 },
  { range: "381–440", count: 82, pct: 100 },
  { range: "441–550", count: 42, pct: 58 }
];

const RM_CBT_SUBTEST_BENCH = [
  { name: "TIU (Rata-Rata 118)", pct: 67, target: "Target 80" },
  { name: "TWK (Rata-Rata 86)", pct: 57, target: "Target 65" },
  { name: "TKP (Rata-Rata 188)", pct: 84, target: "Target 166" },
  { name: "TKA (Rata-Rata 79)", pct: 79, target: "Target 75" }
];

window.RM_CBT_RENDER_WORKSPACE = function (userEmail) {
  const hostEl = document.getElementById("cbt-view-workspace");
  if (!hostEl) return;

  let activeMenu = "dashboard";
  let activeSub = "";
  let openGroup = ""; // Seluruh accordion sidebar tertutup saat awal
  let isCollapsed = false;
  let rankFilter = "Semua";
  let qIdx = 0;
  let answers = {};
  let doubts = {};
  let showResultBanner = false;
  let secondsLeft = 90 * 60;
  if (window.__rmCbtTimer) clearInterval(window.__rmCbtTimer);

  const fmtTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const renderDashboardHtml = () => `
    <div class="space-y-5">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rm-cbt-panel-card"><span class="block text-[11px] rm-cbt-muted text-slate-400">Total Simulasi</span><strong class="rm-mono text-2xl font-bold rm-cbt-heading text-white mt-1 block">14</strong></div>
        <div class="rm-cbt-panel-card"><span class="block text-[11px] rm-cbt-muted text-slate-400">Rata-Rata Skor</span><strong class="rm-mono text-2xl font-bold text-[var(--rm-accent)] mt-1 block">81,4</strong></div>
        <div class="rm-cbt-panel-card"><span class="block text-[11px] rm-cbt-muted text-slate-400">Peringkat Umum</span><strong class="rm-mono text-2xl font-bold rm-cbt-heading text-white mt-1 block">#28</strong></div>
        <div class="rm-cbt-panel-card"><span class="block text-[11px] rm-cbt-muted text-slate-400">Status Akun</span><strong class="rm-sub text-lg font-bold text-emerald-400 mt-1 block">Free (Demo)</strong></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-8 rm-cbt-panel-card">
          <div class="flex items-center justify-between gap-2 mb-4">
            <h3 class="rm-sub rm-cbt-heading text-sm sm:text-base font-bold text-white">Visualisasi Progres Skor</h3>
            <span class="rm-mono text-[11px] text-[var(--rm-accent)]">6 Simulasi Terakhir</span>
          </div>
          <div class="flex items-end justify-between gap-2 sm:gap-4 pt-2">
            ${RM_CBT_DEMO_SCORES.map(
              (s) => `
              <div class="rm-cbt-bar-col">
                <span class="rm-mono text-[10px] font-bold rm-cbt-heading text-white">${s.val}</span>
                <div class="rm-cbt-bar-track"><div class="rm-cbt-bar-fill" style="height:${s.val}%"></div></div>
                <span class="text-[10px] rm-cbt-muted text-slate-400 truncate">${s.label}</span>
              </div>
            `
            ).join("")}
          </div>
        </div>

        <div class="lg:col-span-4 rm-cbt-panel-card flex flex-col justify-between gap-3">
          <div>
            <h3 class="rm-sub rm-cbt-heading text-sm sm:text-base font-bold text-white">Mulai Cepat</h3>
            <p class="text-xs rm-cbt-muted text-slate-400 mt-1">Pilih sesi simulasi bergaya BKN CAT:</p>
          </div>
          <div class="space-y-2">
            <button type="button" class="rm-btn-primary w-full py-2 rounded-xl text-xs" data-quick-exam="latihan|Paket A">Latihan Paket A</button>
            <button type="button" class="w-full py-2 rounded-xl text-xs font-semibold border border-current/20 rm-cbt-heading text-white hover:border-[var(--rm-accent)]" data-quick-exam="khusus|SKD">Tes Khusus SKD</button>
            <button type="button" class="w-full py-2 rounded-xl text-xs font-semibold border border-current/20 rm-cbt-heading text-white hover:border-[var(--rm-accent)]" data-cbt-nav-inline="ranking">Lihat Ranking Nasional</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const renderRankingHtml = () => {
    const cats = ["Semua", "SKD", "TIU", "TWK", "TKP", "TKA"];
    const topFiltered = rankFilter === "Semua" ? RM_CBT_RANKING_TOP10 : RM_CBT_RANKING_TOP10.filter((r) => r.cat === rankFilter);
    const lowFiltered = rankFilter === "Semua" ? RM_CBT_RANKING_BOTTOM10 : RM_CBT_RANKING_BOTTOM10.filter((r) => r.cat === rankFilter);
    const p1 = RM_CBT_RANKING_TOP10[0];
    const p2 = RM_CBT_RANKING_TOP10[1];
    const p3 = RM_CBT_RANKING_TOP10[2];

    return `
      <div class="space-y-5">
        <!-- Ringkasan KPI & Filter -->
        <div class="rm-cbt-panel-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span class="rm-mono text-[10px] uppercase tracking-widest text-[var(--rm-accent)] font-bold">Leaderboard Publik (Prototype UI)</span>
            <h3 class="rm-h1 rm-cbt-heading text-lg sm:text-xl font-extrabold text-white mt-0.5">Ranking &amp; Analisis Sebaran Skor</h3>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${cats.map((c) => `<button type="button" class="rm-cbt-rank-filter ${rankFilter === c ? "is-active" : ""}" data-rank-cat="${c}">${c}</button>`).join("")}
          </div>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="rm-cbt-panel-card"><span class="block text-[11px] rm-cbt-muted text-slate-400">Total Peserta</span><strong class="rm-mono text-2xl font-bold rm-cbt-heading text-white mt-1 block">250</strong></div>
          <div class="rm-cbt-panel-card"><span class="block text-[11px] rm-cbt-muted text-slate-400">Skor Tertinggi</span><strong class="rm-mono text-2xl font-bold text-emerald-400 mt-1 block">492</strong></div>
          <div class="rm-cbt-panel-card"><span class="block text-[11px] rm-cbt-muted text-slate-400">Rata-Rata Umum</span><strong class="rm-mono text-2xl font-bold text-[var(--rm-accent)] mt-1 block">368</strong></div>
          <div class="rm-cbt-panel-card"><span class="block text-[11px] rm-cbt-muted text-slate-400">Skor Terendah</span><strong class="rm-mono text-2xl font-bold text-amber-400 mt-1 block">178</strong></div>
        </div>

        <!-- Podium Top 3 -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div class="rm-cbt-podium-card is-silver order-2 sm:order-1">
            <span class="rm-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">Peringkat #2</span>
            <strong class="rm-sub rm-cbt-heading text-sm font-bold text-white mt-1.5">${rmCbtEsc(p2.name)}</strong>
            <span class="text-[11px] rm-cbt-muted text-slate-400">${rmCbtEsc(p2.origin)}</span>
            <span class="rm-mono text-xl font-extrabold text-[var(--rm-accent)] mt-2">${p2.score}</span>
          </div>
          <div class="rm-cbt-podium-card is-gold order-1 sm:order-2 sm:pb-6">
            <span class="rm-mono text-[11px] font-bold uppercase tracking-wider text-amber-400">Juara #1</span>
            <strong class="rm-sub rm-cbt-heading text-base font-extrabold text-white mt-1.5">${rmCbtEsc(p1.name)}</strong>
            <span class="text-[11px] rm-cbt-muted text-slate-400">${rmCbtEsc(p1.origin)}</span>
            <span class="rm-mono text-2xl font-extrabold text-amber-400 mt-2">${p1.score}</span>
          </div>
          <div class="rm-cbt-podium-card is-bronze order-3">
            <span class="rm-mono text-[10px] font-bold uppercase tracking-wider text-amber-500">Peringkat #3</span>
            <strong class="rm-sub rm-cbt-heading text-sm font-bold text-white mt-1.5">${rmCbtEsc(p3.name)}</strong>
            <span class="text-[11px] rm-cbt-muted text-slate-400">${rmCbtEsc(p3.origin)}</span>
            <span class="rm-mono text-xl font-extrabold text-[var(--rm-accent)] mt-2">${p3.score}</span>
          </div>
        </div>

        <!-- Top 10 Tertinggi | Top 10 Terendah -->
        <div class="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div class="rm-cbt-panel-card space-y-2.5">
            <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-current/10">
              <h4 class="rm-sub rm-cbt-heading text-sm sm:text-base font-bold text-white">Top 10 Skor Tertinggi</h4>
              <span class="rm-mono text-[10px] font-bold text-emerald-400">TERBAIK</span>
            </div>
            ${topFiltered.length === 0 ? `<p class="text-xs rm-cbt-muted text-slate-400 py-4 text-center">Tidak ada data pada filter ini.</p>` : topFiltered.map((r, i) => `
              <div class="rm-cbt-rank-row">
                <span class="rm-cbt-rank-badge is-high">#${i + 1}</span>
                <div class="min-w-0">
                  <strong class="rm-sub rm-cbt-heading block text-xs font-bold text-white truncate">${rmCbtEsc(r.name)}</strong>
                  <span class="block text-[10px] rm-cbt-muted text-slate-400 truncate">${rmCbtEsc(r.origin)}</span>
                  <div class="rm-cbt-mini-track"><div class="rm-cbt-mini-fill is-high" style="width:${Math.round((r.score / r.max) * 100)}%"></div></div>
                </div>
                <strong class="rm-mono text-sm font-extrabold text-emerald-400">${r.score}</strong>
              </div>
            `).join("")}
          </div>

          <div class="rm-cbt-panel-card space-y-2.5">
            <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-current/10">
              <h4 class="rm-sub rm-cbt-heading text-sm sm:text-base font-bold text-white">Top 10 Skor Terendah</h4>
              <span class="rm-mono text-[10px] font-bold text-amber-400">EVALUASI</span>
            </div>
            ${lowFiltered.length === 0 ? `<p class="text-xs rm-cbt-muted text-slate-400 py-4 text-center">Tidak ada data pada filter ini.</p>` : lowFiltered.map((r, i) => `
              <div class="rm-cbt-rank-row">
                <span class="rm-cbt-rank-badge is-low">${i + 1}</span>
                <div class="min-w-0">
                  <strong class="rm-sub rm-cbt-heading block text-xs font-bold text-white truncate">${rmCbtEsc(r.name)}</strong>
                  <span class="block text-[10px] rm-cbt-muted text-slate-400 truncate">${rmCbtEsc(r.origin)}</span>
                  <div class="rm-cbt-mini-track"><div class="rm-cbt-mini-fill is-low" style="width:${Math.round((r.score / r.max) * 100)}%"></div></div>
                </div>
                <strong class="rm-mono text-sm font-extrabold text-amber-400">${r.score}</strong>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Visualisasi Distribusi Skor & Perbandingan Subtes -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-7 rm-cbt-panel-card">
            <div class="flex items-center justify-between gap-2 mb-4">
              <h4 class="rm-sub rm-cbt-heading text-sm sm:text-base font-bold text-white">Distribusi Rentang Skor Peserta</h4>
              <span class="rm-mono text-[10px] text-[var(--rm-accent)]">N = 250 Peserta</span>
            </div>
            <div class="flex items-end justify-between gap-2 sm:gap-3 pt-2">
              ${RM_CBT_RANK_DIST.map(
                (d) => `
                <div class="rm-cbt-bar-col">
                  <span class="rm-mono text-[10px] font-bold rm-cbt-heading text-white">${d.count}</span>
                  <div class="rm-cbt-dist-track"><div class="rm-cbt-dist-fill" style="height:${d.pct}%"></div></div>
                  <span class="text-[10px] rm-cbt-muted text-slate-400 whitespace-nowrap">${d.range}</span>
                </div>
              `
              ).join("")}
            </div>
          </div>

          <div class="lg:col-span-5 rm-cbt-panel-card space-y-3.5">
            <h4 class="rm-sub rm-cbt-heading text-sm sm:text-base font-bold text-white">Rata-Rata vs Target Passing Grade</h4>
            ${RM_CBT_SUBTEST_BENCH.map(
              (b) => `
              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span class="font-semibold rm-cbt-heading text-white">${b.name}</span>
                  <span class="rm-mono text-[10px] text-[var(--rm-accent)]">${b.target}</span>
                </div>
                <div class="rm-cbt-mini-track !h-2"><div class="rm-cbt-mini-fill is-theme" style="width:${b.pct}%"></div></div>
              </div>
            `
            ).join("")}
            <div class="rm-cbt-track-pill mt-2 text-xs">
              <span class="rm-cbt-muted text-slate-400 block">Estimasi Posisi Anda (${rmCbtEsc(userEmail)}):</span>
              <strong class="rm-cbt-heading text-white">Peringkat #28 dari 250 Peserta (Top 12%)</strong>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const renderExamHtml = (titleLabel) => {
    const q = RM_CBT_DEMO_QUESTIONS[qIdx];
    const answeredCount = Object.keys(answers).length;
    const doubtCount = Object.keys(doubts).filter((k) => doubts[k]).length;
    const emptyCount = RM_CBT_DEMO_QUESTIONS.length - answeredCount;
    const keys = ["A", "B", "C", "D", "E"];

    return `
      <div class="space-y-4">
        <div class="rm-cbt-panel-card flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="rm-mono text-[10px] uppercase tracking-widest text-[var(--rm-accent)] font-bold">Mode Ujian BKN CAT (Prototype UI)</span>
            <h3 class="rm-sub rm-cbt-heading text-base sm:text-lg font-bold text-white">${rmCbtEsc(titleLabel)}</h3>
          </div>
          <span class="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 rm-mono text-sm font-bold" id="cbt-exam-timer">${fmtTime(secondsLeft)}</span>
        </div>

        ${showResultBanner ? `<div class="rm-callout !m-0"><strong class="rm-sub block text-sm">Ringkasan Tampilan Selesai Ujian</strong><span class="text-xs">Dijawab: <strong>${answeredCount}</strong> | Ragu-Ragu: <strong>${doubtCount}</strong> | Kosong: <strong>${emptyCount}</strong> dari ${RM_CBT_DEMO_QUESTIONS.length} soal.</span></div>` : ""}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div class="lg:col-span-8 rm-cbt-panel-card space-y-4">
            <div class="flex items-center justify-between border-b border-current/10 pb-2.5">
              <strong class="rm-mono text-xs text-[var(--rm-accent)]">SOAL NOMOR ${qIdx + 1} / ${RM_CBT_DEMO_QUESTIONS.length}</strong>
              <span class="text-[11px] rm-cbt-muted text-slate-400">${doubts[qIdx] ? "Ditandai Ragu-Ragu" : (answers[qIdx] !== undefined ? `Jawaban: ${keys[answers[qIdx]]}` : "Belum Dijawab")}</span>
            </div>
            <p class="rm-cbt-heading text-sm sm:text-base font-medium leading-relaxed text-white">${rmCbtEsc(q.q)}</p>
            <div class="space-y-2">
              ${q.opts
                .map(
                  (opt, oi) => `
                <button type="button" class="rm-bkn-option ${answers[qIdx] === oi ? "is-selected" : ""}" data-bkn-opt="${oi}">
                  <span class="rm-bkn-opt-key">${keys[oi]}</span>
                  <span>${rmCbtEsc(opt)}</span>
                </button>
              `
                )
                .join("")}
            </div>
            <div class="pt-3 border-t border-current/10 flex flex-wrap items-center justify-between gap-2">
              <button type="button" class="px-4 py-2 rounded-xl text-xs font-semibold border border-current/20 rm-cbt-heading text-white ${qIdx === 0 ? "opacity-40 pointer-events-none" : ""}" id="cbt-q-prev">&larr; Sebelumnya</button>
              <button type="button" class="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:brightness-105" id="cbt-q-doubt">${doubts[qIdx] ? "Hapus Ragu" : "Ragu-Ragu"}</button>
              ${
                qIdx < RM_CBT_DEMO_QUESTIONS.length - 1
                  ? `<button type="button" class="rm-btn-primary px-4 py-2 rounded-xl text-xs" id="cbt-q-next">Selanjutnya &rarr;</button>`
                  : `<button type="button" class="rm-btn-primary px-4 py-2 rounded-xl text-xs" id="cbt-q-finish">Selesai &amp; Ringkasan</button>`
              }
            </div>
          </div>

          <aside class="lg:col-span-4 rm-cbt-panel-card space-y-4">
            <h4 class="rm-sub rm-cbt-heading text-sm font-bold text-white">Navigasi Nomor Soal</h4>
            <div class="grid grid-cols-5 gap-2">
              ${RM_CBT_DEMO_QUESTIONS.map((_, ni) => {
                const cls = doubts[ni] ? "is-doubt" : (answers[ni] !== undefined ? "is-answered" : "");
                return `<button type="button" class="rm-bkn-num ${cls} ${ni === qIdx ? "is-current" : ""}" data-bkn-jump="${ni}">${ni + 1}</button>`;
              }).join("")}
            </div>
            <div class="pt-3 border-t border-current/10 grid grid-cols-3 gap-2 text-center text-[10px]">
              <div class="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 font-bold">Dijawab: ${answeredCount}</div>
              <div class="p-2 rounded-lg bg-amber-500/15 text-amber-400 font-bold">Ragu: ${doubtCount}</div>
              <div class="p-2 rounded-lg bg-slate-500/15 rm-cbt-muted text-slate-300 font-bold">Kosong: ${emptyCount}</div>
            </div>
            <button type="button" class="w-full py-2 rounded-xl text-xs font-bold border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10" id="cbt-q-finish-side">Lihat Ringkasan Selesai</button>
          </aside>
        </div>
      </div>
    `;
  };

  const renderHistoryHtml = (cat) => {
    const rows = RM_CBT_HISTORY_ROWS[cat] || RM_CBT_HISTORY_ROWS.Latihan;
    return `
      <div class="space-y-4">
        <div class="rm-cbt-panel-card">
          <h3 class="rm-sub rm-cbt-heading text-base font-bold text-white">Riwayat ${rmCbtEsc(cat)}</h3>
          <p class="text-xs rm-cbt-muted text-slate-400 mt-1">Rekap data percobaan &amp; status simulasi pada kategori ${rmCbtEsc(cat)}.</p>
          <div class="rm-table-wrap mt-4">
            <table class="rm-table">
              <thead><tr><th>Tanggal</th><th>Program</th><th>Durasi</th><th>Hasil / Nilai</th><th>Status</th></tr></thead>
              <tbody>
                ${rows.map((r) => `<tr><td class="rm-mono-locked text-xs whitespace-nowrap">${r.date}</td><td class="font-semibold">${r.name}</td><td class="rm-mono-locked text-xs">${r.dur}</td><td class="rm-mono-locked font-bold">${r.score}</td><td><span class="rm-feed-count-badge">${r.status}</span></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  };

  const renderStatusHtml = (tier) => `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="rm-cbt-panel-card ${tier === "Free" ? "ring-2 ring-[var(--rm-accent)]" : ""}">
        <span class="rm-feed-count-badge">STATUS: FREE</span>
        <h3 class="rm-h1 rm-cbt-heading text-xl font-extrabold text-white mt-3">Rp0 / Selamanya</h3>
        <ul class="mt-4 space-y-2 text-xs rm-cbt-muted text-slate-300 list-disc pl-4">
          <li>Akses Latihan Paket A &amp; B</li>
          <li>Pratinjau Tes Khusus TIU / TWK</li>
          <li>Ringkasan Riwayat Dasar</li>
        </ul>
      </div>
      <div class="rm-cbt-panel-card ${tier === "Premium" ? "ring-2 ring-[var(--rm-accent)]" : ""}">
        <span class="rm-contrib-role-chip !mt-0">STATUS: PREMIUM</span>
        <h3 class="rm-h1 rm-cbt-heading text-xl font-extrabold text-white mt-3">Rp49.000 / Bulan</h3>
        <ul class="mt-4 space-y-2 text-xs rm-cbt-muted text-slate-300 list-disc pl-4">
          <li>Semua Paket Latihan A–G &amp; Full SKD</li>
          <li>Akses Penuh TKA SD, SMP &amp; SMA/SMK</li>
          <li>Analisis Pembahasan &amp; Grafik Riwayat Lengkap</li>
        </ul>
        <button type="button" class="rm-btn-primary w-full mt-5 py-2.5 rounded-xl text-xs font-bold">Aktifkan Premium (Demo)</button>
      </div>
    </div>
  `;

  const renderProfileHtml = () => `
    <div class="rm-cbt-panel-card max-w-2xl space-y-4">
      <div class="flex items-center gap-4">
        <span class="rm-cbt-feature-icon !w-14 !h-14 !rounded-2xl text-lg font-extrabold">${rmCbtEsc(userEmail.slice(0, 2).toUpperCase())}</span>
        <div class="min-w-0">
          <h3 class="rm-h1 rm-cbt-heading text-lg font-bold text-white truncate">Peserta Simulasi CBT</h3>
          <p class="rm-mono text-xs text-[var(--rm-accent)] truncate">${rmCbtEsc(userEmail)}</p>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-current/10 text-xs">
        <div class="rm-cbt-track-pill"><span class="rm-cbt-muted text-slate-400 block">Status Akun</span><strong class="rm-cbt-heading text-white mt-0.5 block">Free (Sesi Percobaan)</strong></div>
        <div class="rm-cbt-track-pill"><span class="rm-cbt-muted text-slate-400 block">Target Utama</span><strong class="rm-cbt-heading text-white mt-0.5 block">SKD / Mitra Statistik &amp; TKA</strong></div>
      </div>
      <button type="button" id="cbt-logout-inline" class="px-4 py-2 rounded-xl text-xs font-semibold border border-rose-500/40 text-rose-400 hover:bg-rose-500/10">Keluar &amp; Ganti Email</button>
    </div>
  `;

  const buildMainContent = () => {
    if (activeMenu === "dashboard") return renderDashboardHtml();
    if (activeMenu === "ranking") return renderRankingHtml();
    if (activeMenu === "latihan") return renderExamHtml(`Latihan ${activeSub}`);
    if (activeMenu === "khusus") return renderExamHtml(`Tes Khusus ${activeSub}`);
    if (activeMenu === "tka") return renderExamHtml(`TKA Jenjang ${activeSub}`);
    if (activeMenu === "riwayat") return renderHistoryHtml(activeSub || "Latihan");
    if (activeMenu === "status") return renderStatusHtml(activeSub || "Free");
    if (activeMenu === "profil") return renderProfileHtml();
    return renderDashboardHtml();
  };

  const renderShell = () => {
    const mobileOpen = hostEl.querySelector(".rm-cbt-workspace-shell")?.classList.contains("is-mobile-open");
    hostEl.innerHTML = `
      <div class="rm-cbt-workspace-shell ${isCollapsed ? "is-collapsed" : ""} ${mobileOpen ? "is-mobile-open" : ""}" id="rm-cbt-shell">
        <div class="rm-cbt-mobile-backdrop ${mobileOpen ? "" : "hidden"}" id="rm-cbt-backdrop"></div>

        <aside class="rm-cbt-sidebar p-4 flex flex-col justify-between gap-4" aria-label="Menu Sidebar CBT">
          <div class="space-y-1">
            <div class="pb-3 mb-2 border-b border-current/10">
              <strong class="rm-h1 rm-cbt-heading block text-sm font-extrabold text-white tracking-tight">RADAMERTA CBT</strong>
              <span class="rm-mono text-[10px] text-[var(--rm-accent)] truncate block">${rmCbtEsc(userEmail)}</span>
            </div>

            <button type="button" class="rm-cbt-nav-item ${activeMenu === "dashboard" ? "is-active" : ""}" data-cbt-nav="dashboard">
              <span>Dashboard</span>
            </button>

            ${RM_CBT_SIDEBAR_GROUPS.map((grp) => {
              const isOpen = openGroup === grp.key;
              return `
                <div>
                  <button type="button" class="rm-cbt-nav-item ${activeMenu === grp.key ? "is-active" : ""}" data-cbt-group="${grp.key}" aria-expanded="${isOpen}">
                    <span>${grp.label}</span>
                    <svg class="w-3.5 h-3.5 transition-transform ${isOpen ? "rotate-180" : ""}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 16L6 10H18L12 16Z"/></svg>
                  </button>
                  <div class="rm-cbt-subnav ${isOpen ? "" : "hidden"}">
                    ${grp.items.map((it) => `<button type="button" class="rm-cbt-subnav-btn ${activeMenu === grp.key && activeSub === it ? "is-active" : ""}" data-cbt-sub="${grp.key}|${it}">${it}</button>`).join("")}
                  </div>
                </div>
              `;
            }).join("")}

            <button type="button" class="rm-cbt-nav-item ${activeMenu === "ranking" ? "is-active" : ""}" data-cbt-nav="ranking">
              <span>Ranking</span>
              <span class="rm-mono text-[9px] px-1.5 py-0.5 rounded-full bg-white/15">TOP 10</span>
            </button>

            <button type="button" class="rm-cbt-nav-item ${activeMenu === "profil" ? "is-active" : ""}" data-cbt-nav="profil">
              <span>Profil</span>
            </button>
          </div>

          <button type="button" id="cbt-sidebar-logout" class="w-full py-2 rounded-xl text-xs font-semibold border border-rose-500/35 text-rose-400 hover:bg-rose-500/10">
            Keluar Sesi
          </button>
        </aside>

        <div class="min-w-0 flex flex-col">
          <div class="rm-cbt-topbar">
            <div class="flex items-center gap-2.5 min-w-0">
              <button type="button" id="cbt-sidebar-toggle" class="rm-icon-btn !w-9 !h-9 !bg-[var(--rm-primary)]" title="Tampilkan / Sembunyikan Sidebar" aria-label="Toggle Sidebar">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              <strong class="rm-sub rm-cbt-heading text-sm font-bold text-white truncate">
                ${activeMenu === "dashboard" ? "Dashboard Simulasi CBT" : (activeMenu === "ranking" ? "Ranking & Visualisasi Skor" : (activeSub ? `${activeMenu.toUpperCase()} — ${activeSub}` : activeMenu.toUpperCase()))}
              </strong>
            </div>
          </div>

          <div class="p-4 sm:p-6 flex-1">${buildMainContent()}</div>
        </div>
      </div>
    `;

    const shell = document.getElementById("rm-cbt-shell");
    const backdrop = document.getElementById("rm-cbt-backdrop");
    const toggleBtn = document.getElementById("cbt-sidebar-toggle");
    if (toggleBtn && shell) {
      toggleBtn.addEventListener("click", () => {
        if (window.innerWidth >= 1024) {
          isCollapsed = !isCollapsed;
          shell.classList.toggle("is-collapsed", isCollapsed);
        } else {
          const open = shell.classList.toggle("is-mobile-open");
          if (backdrop) backdrop.classList.toggle("hidden", !open);
        }
      });
    }
    if (backdrop && shell) {
      backdrop.addEventListener("click", () => {
        shell.classList.remove("is-mobile-open");
        backdrop.classList.add("hidden");
      });
    }

    hostEl.querySelectorAll("[data-cbt-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMenu = btn.getAttribute("data-cbt-nav");
        activeSub = "";
        showResultBanner = false;
        if (shell) shell.classList.remove("is-mobile-open");
        renderShell();
      });
    });

    hostEl.querySelectorAll("[data-cbt-nav-inline]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMenu = btn.getAttribute("data-cbt-nav-inline");
        activeSub = "";
        renderShell();
      });
    });

    hostEl.querySelectorAll("[data-rank-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rankFilter = btn.getAttribute("data-rank-cat");
        renderShell();
      });
    });

    hostEl.querySelectorAll("[data-cbt-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = btn.getAttribute("data-cbt-group");
        openGroup = openGroup === g ? "" : g;
        renderShell();
      });
    });

    hostEl.querySelectorAll("[data-cbt-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [grp, sub] = btn.getAttribute("data-cbt-sub").split("|");
        activeMenu = grp;
        activeSub = sub;
        qIdx = 0;
        showResultBanner = false;
        if (grp === "latihan" || grp === "khusus" || grp === "tka") secondsLeft = 90 * 60;
        if (shell) shell.classList.remove("is-mobile-open");
        renderShell();
      });
    });

    hostEl.querySelectorAll("[data-quick-exam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [grp, sub] = btn.getAttribute("data-quick-exam").split("|");
        activeMenu = grp;
        activeSub = sub;
        openGroup = grp;
        qIdx = 0;
        showResultBanner = false;
        renderShell();
      });
    });

    hostEl.querySelectorAll("[data-bkn-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        answers[qIdx] = Number(btn.getAttribute("data-bkn-opt"));
        renderShell();
      });
    });
    hostEl.querySelectorAll("[data-bkn-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        qIdx = Number(btn.getAttribute("data-bkn-jump"));
        renderShell();
      });
    });
    document.getElementById("cbt-q-prev")?.addEventListener("click", () => { if (qIdx > 0) { qIdx -= 1; renderShell(); } });
    document.getElementById("cbt-q-next")?.addEventListener("click", () => { if (qIdx < RM_CBT_DEMO_QUESTIONS.length - 1) { qIdx += 1; renderShell(); } });
    document.getElementById("cbt-q-doubt")?.addEventListener("click", () => { doubts[qIdx] = !doubts[qIdx]; renderShell(); });
    document.getElementById("cbt-q-finish")?.addEventListener("click", () => { showResultBanner = true; renderShell(); });
    document.getElementById("cbt-q-finish-side")?.addEventListener("click", () => { showResultBanner = true; renderShell(); });

    const doLogout = () => {
      sessionStorage.removeItem(RM_CBT_SESSION_KEY);
      if (window.__rmCbtTimer) clearInterval(window.__rmCbtTimer);
      rmCbtShowView("landing");
    };
    document.getElementById("cbt-sidebar-logout")?.addEventListener("click", doLogout);
    document.getElementById("cbt-logout-inline")?.addEventListener("click", doLogout);
  };

  window.__rmCbtTimer = setInterval(() => {
    if ((activeMenu === "latihan" || activeMenu === "khusus" || activeMenu === "tka") && secondsLeft > 0) {
      secondsLeft -= 1;
      const tEl = document.getElementById("cbt-exam-timer");
      if (tEl) tEl.textContent = fmtTime(secondsLeft);
    }
  }, 1000);

  renderShell();
};

function initCbtAppTahap4A() {
  const startBtn = document.getElementById("cbt-cta-start");
  const backBtn = document.getElementById("cbt-back-landing");
  const loginForm = document.getElementById("cbt-login-form");
  const emailInput = document.getElementById("cbt-login-email");
  if (!startBtn || !loginForm) return;

  startBtn.addEventListener("click", () => {
    const savedUser = sessionStorage.getItem(RM_CBT_SESSION_KEY);
    if (savedUser) {
      rmCbtShowView("workspace");
      window.RM_CBT_RENDER_WORKSPACE(savedUser);
      return;
    }
    rmCbtShowView("login");
    if (emailInput) setTimeout(() => emailInput.focus(), 60);
  });

  if (backBtn) backBtn.addEventListener("click", () => rmCbtShowView("landing"));

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = (emailInput?.value || "").trim().toLowerCase();
    if (!email || !email.includes("@")) return;
    sessionStorage.setItem(RM_CBT_SESSION_KEY, email);
    rmCbtShowView("workspace");
    window.RM_CBT_RENDER_WORKSPACE(email);
  });
}

document.addEventListener("DOMContentLoaded", initCbtAppTahap4A);