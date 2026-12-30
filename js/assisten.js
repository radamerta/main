/* ==========================================================================
   [RADAMERTA V1.1 — ASISTEN AI: RADAR (PRIA/MALAM) & AMERTA (WANITA/PAGI)]
   Proxy Google Apps Script aman (API Key tidak pernah ada di sisi client)
   ========================================================================== */
(function () {
  const aiCfg = document.getElementById("rm-ai-config");
  const GAS_URL =
    (aiCfg &&
      aiCfg.getAttribute("data-gas-url") &&
      aiCfg.getAttribute("data-gas-url").trim()) ||
    "https://script.google.com/macros/s/AKfycby4NJgvRILQCxKEgELJhBe4irCLMW-EgqgUCLIcIaLhw-bKMr63VlpoHv5E-3F33ihg8Q/exec";
  const STORAGE_KEY = "radamerta_ai_session_v2";

  function makeDummyAvatar(initials, c1, c2) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">' +
      '<defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' +
      c1 +
      '"/><stop offset="100%" stop-color="' +
      c2 +
      '"/></linearGradient></defs>' +
      '<rect width="128" height="128" rx="64" fill="url(#ag)"/>' +
      '<text x="64" y="76" text-anchor="middle" font-family="sans-serif" font-size="40" font-weight="800" fill="#ffffff">' +
      initials +
      "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const ASSISTANTS = [
    {
      id: "Radar",
      name: "Radar",
      gender: "Pria",
      shortRole: "Staf Analis, Riset & Konsultan",
      fullRole: "Staf Analis, Riset & Konsultan Malam",
      shift: "Jam Kerja Utama: 18:00 – 05:59 WIB (Malam & Dini Hari)",
      img:
        (aiCfg && aiCfg.getAttribute("data-radar-img")) ||
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEipSMWSGMk_lyJfopI6ROBA4gQ0jqJQaAGs_75VULrAOhAyM7aKscLU0aj_3bp3wptkb9C8mJwKXqVRzg_wjZhsGLJqbtzUS_sOUr3zN9WjJmUGAdei3JsWpiF0RaNexawyBwIyi3TUjaTyvWE8mhGDXqu6RhXJ9ubnfn6Em95EoX-LOg/s1600/Gemini_Generated_Image_RR.png",
      fallbackImg: makeDummyAvatar("RD", "#1D4ED8", "#0F172A"),
      persona:
        "Objektif, teliti, dan solutif. Bertugas memindai inti data, membedah detail teknis artikel, menjawab konsultasi pembaca, serta memberi rekomendasi kata kunci referensi lanjutan.",
      jobdesk: [
        "Membedah detail teknis, data, dan rumus di artikel Radamerta.",
        "Membantu konsultasi mendalam dan pertanyaan riset di malam hari.",
        "Menyarankan kata kunci pencarian resmi jika topik belum tersedia di blog.",
      ],
      greet:
        "Selamat malam! Saya Radar (Staf Analis, Riset & Konsultan). Saya siap membantu membedah data, menjelaskan detail artikel, atau berdiskusi seputar referensi di Radamerta. Ada topik yang ingin ditelusuri?",
    },
    {
      id: "Amerta",
      name: "Amerta",
      gender: "Wanita",
      shortRole: "Staf Kurator, Edukasi & Layanan",
      fullRole: "Staf Kurator, Edukasi & Layanan Informasi",
      shift: "Jam Kerja Utama: 06:00 – 17:59 WIB (Pagi & Siang)",
      img:
        (aiCfg && aiCfg.getAttribute("data-amerta-img")) ||
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-8fK2d2aRiL6Aye2PiPERijqhlozdORUtegZv8DNeglrnr6N-Eg4Y9qqnaHGX2x0NayWKRRF-TzRsgrk_wesMelmOGS7QXJLqW2a-o8sUxcHpSrpOuIViTCl32Ya7mb84PkkAmbc8umKEmL8uzHMKdPCLpIEj8hkqcKBKuqCuRmeNuA/s1600/Gemini_Generated_Image_AAA.png",
      fallbackImg: makeDummyAvatar("AM", "#047857", "#0F172A"),
      persona:
        "Ramah, sistematis, dan komunikatif. Bertugas menyederhanakan konsep sulit, merangkum materi pembelajaran, serta memandu navigasi fitur dan artikel di Radamerta.",
      jobdesk: [
        "Menyederhanakan materi pelajaran dan merangkum artikel edukasi.",
        "Memandu pengunjung menemukan simulasi CBT, panduan, dan kalkulator.",
        "Melayani pertanyaan umum serta informasi layanan pembaca pagi–siang.",
      ],
      greet:
        "Halo, selamat datang! Saya Amerta (Staf Kurator, Edukasi & Layanan). Saya siap membantu merangkum materi, menjawab pertanyaan, atau memandu Anda menjelajahi Radamerta. Apa yang ingin dipelajari hari ini?",
    },
  ];

  function getDefaultIndexByHour() {
    const h = new Date().getHours();
    return h >= 6 && h < 18 ? 1 : 0; // Pagi/Siang/Sore = Amerta (1), Malam = Radar (0)
  }

  function getTimeWord() {
    const h = new Date().getHours();
    if (h >= 4 && h < 11) return "pagi";
    if (h >= 11 && h < 15) return "siang";
    if (h >= 15 && h < 18) return "sore";
    return "malam";
  }

  function getDynamicGreeting(ast) {
    return (
      "Halo, selamat " +
      getTimeWord() +
      " dan selamat datang di RADAMERTA. Saya " +
      ast.name +
      " sebagai asisten kamu hari ini. Beri tahu saya jika ada yang ingin kamu pelajari, rangkum, atau cari di sini."
    );
  }

  let currentIdx = getDefaultIndexByHour();
  let isManualOverride = false;
  let chatHistory = [];
  let replyCount = 0;
  let selectedRating = 0;
  let hasActiveSession = false;
  let sessionId =
    "rm_" +
    Date.now().toString(36) +
    "_" +
    Math.random().toString(36).slice(2, 6);

  const mainNavBtn = document.getElementById("rm-nf-ai-btn");
  const navCore = mainNavBtn ? mainNavBtn.querySelector(".rm-ai-core") : null;
  let navMascot = document.getElementById("rdmNavMascot");

  function setImgWithFallback(imgEl, ast) {
    if (!imgEl || !ast) return;
    imgEl.onerror = function () {
      imgEl.onerror = null;
      imgEl.src = ast.fallbackImg;
    };
    imgEl.src = ast.img || ast.fallbackImg;
  }

  if (mainNavBtn && navCore) {
    mainNavBtn.classList.add("rdm-mascot-ready");
    mainNavBtn.setAttribute("aria-label", "Buka Asisten AI Radamerta");
    mainNavBtn.setAttribute("title", "Tanya Asisten AI Radamerta");

    if (!navMascot) {
      navMascot = document.createElement("img");
      navMascot.id = "rdmNavMascot";
      navMascot.alt = "Maskot Asisten AI Radamerta";
      navMascot.width = 44;
      navMascot.height = 44;
      setImgWithFallback(navMascot, ASSISTANTS[currentIdx]);
      navCore.appendChild(navMascot);
    }
  }

  const chatBox = document.getElementById("rdmAiBox");
  if (!chatBox) return;

  const aiHeader = document.getElementById("rdmAiHeader");
  const resizeHandle = document.getElementById("rdmResizeHandle");
  const minBtn = document.getElementById("rdmMinBtn");
  const closeBtn = document.getElementById("rdmCloseBtn");
  const switchBtn = document.getElementById("rdmSwitchBtn");
  const savePdfBtn = document.getElementById("rdmPdfBtn");
  const profileTrigger = document.getElementById("rdmProfileTrigger");
  const profileDot = document.getElementById("rdmProfileDot");
  const headerAvatar = document.getElementById("rdmHeaderAvatar");
  const headerName = document.getElementById("rdmHeaderName");
  const headerRole = document.getElementById("rdmHeaderRole");
  const chatView = document.getElementById("rdmChatView");
  const profileView = document.getElementById("rdmProfileView");
  const backToChatBtn = document.getElementById("rdmBackToChatBtn");
  const msgContainer = document.getElementById("rdmAiMessages");
  const chatForm = document.getElementById("rdmAiForm");
  const chatInput = document.getElementById("rdmAiInput");
  const profImg = document.getElementById("rdmProfImg");
  const profName = document.getElementById("rdmProfName");
  const profRole = document.getElementById("rdmProfRole");
  const profHours = document.getElementById("rdmProfHours");
  const profDesc = document.getElementById("rdmProfDesc");
  const profJobs = document.getElementById("rdmProfJobs");
  const formAstName = document.getElementById("rdmFormAstName");
  const starBtns = document.querySelectorAll(".rdm-star-btn");
  const totalScoreBadge = document.getElementById("rdmTotalScoreBadge");
  const visitorNameInput = document.getElementById("rdmVisitorNameInput");
  const commentInput = document.getElementById("rdmCommentInput");
  const submitRateBtn = document.getElementById("rdmSubmitRateBtn");
  const reviewsWrap = document.getElementById("rdmReviewsWrap");
  const reviewsList = document.getElementById("rdmReviewsList");

  if (profileDot) {
    profileDot.innerHTML =
      "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z'/></svg>";
    profileDot.setAttribute("title", "Beri rating untuk asisten");
  }

  function saveSessionToLocal() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          sessionId: sessionId,
          currentIdx: currentIdx,
          isManualOverride: isManualOverride,
          chatHistory: chatHistory,
          replyCount: replyCount,
        }),
      );
    } catch (e) {}
  }

  function loadSessionFromLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (
        saved &&
        Array.isArray(saved.chatHistory) &&
        saved.chatHistory.length > 0
      ) {
        if (saved.sessionId) sessionId = saved.sessionId;
        currentIdx =
          saved.currentIdx === 0 || saved.currentIdx === 1
            ? saved.currentIdx
            : getDefaultIndexByHour();
        isManualOverride = Boolean(saved.isManualOverride);
        chatHistory = saved.chatHistory;
        replyCount = saved.replyCount || 0;
        hasActiveSession = chatHistory.some((m) => m.isUser === true);
        return true;
      }
    } catch (e) {}
    return false;
  }

  function clearSessionLocal() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    sessionId =
      "rm_" +
      Date.now().toString(36) +
      "_" +
      Math.random().toString(36).slice(2, 6);
    chatHistory = [];
    replyCount = 0;
    hasActiveSession = false;
    if (profileDot) profileDot.classList.remove("show");
  }

  function formatBotHtml(rawText) {
    const clean = String(rawText || "")
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/^#+\s*/gm, "");
    const lines = clean.split(/\n+/);
    let html = "";
    let inList = false;

    lines.forEach(function (line) {
      const trimmed = line.trim();
      if (!trimmed) return;
      if (/^([-•]|\d+\.)\s+/.test(trimmed)) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html +=
          "<li>" + escHtml(trimmed.replace(/^([-•]|\d+\.)\s+/, "")) + "</li>";
      } else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += "<p>" + escHtml(trimmed) + "</p>";
      }
    });
    if (inList) html += "</ul>";
    return html;
  }

  function renderBubble(content, isUser, isHtml) {
    if (!msgContainer) return null;
    const div = document.createElement("div");
    div.className = "rdm-msg " + (isUser ? "user" : "bot");
    if (isHtml) div.innerHTML = content;
    else div.textContent = content;
    msgContainer.appendChild(div);
    msgContainer.scrollTop = msgContainer.scrollHeight;
    return div;
  }

  function addAndSaveMessage(text, isUser, isHtml) {
    const htmlContent = isHtml ? text : formatBotHtml(text);
    renderBubble(isUser ? text : htmlContent, isUser, !isUser);
    chatHistory.push({
      text: isUser ? escHtml(text) : htmlContent,
      isUser: isUser,
    });
    if (isUser) hasActiveSession = true;
    saveSessionToLocal();
  }

  function updateAssistantUI(resetChat) {
    const ast = ASSISTANTS[currentIdx] || ASSISTANTS[1];
    setImgWithFallback(navMascot, ast);
    setImgWithFallback(headerAvatar, ast);
    setImgWithFallback(profImg, ast);

    if (headerName) headerName.textContent = ast.name;
    if (headerRole) headerRole.textContent = ast.shortRole;
    if (profName) profName.textContent = ast.name;
    if (profRole) profRole.textContent = ast.fullRole + " (" + ast.gender + ")";
    if (profHours) profHours.textContent = ast.shift;
    if (profDesc) profDesc.textContent = ast.persona;
    if (formAstName) formAstName.textContent = ast.name;
    if (profJobs) {
      profJobs.innerHTML = ast.jobdesk
        .map((j) => "<li>" + escHtml(j) + "</li>")
        .join("");
    }

    selectedRating = 0;
    starBtns.forEach((b) => b.classList.remove("active"));
    if (totalScoreBadge) totalScoreBadge.classList.remove("show");
    if (reviewsWrap) reviewsWrap.classList.remove("show");

    if (resetChat) {
      clearSessionLocal();
      if (msgContainer) msgContainer.innerHTML = "";
      addAndSaveMessage(getDynamicGreeting(ast), false, false);
    }
  }

  function getPageContext() {
    const singlePostEl = document.querySelector(
      "#rm-b1-article-body, .post-outer .post-body, article.post .entry-content, #article-content",
    );
    const isArticlePage = Boolean(singlePostEl);
    let text = "";
    if (singlePostEl) {
      text = singlePostEl.innerText
        .replace(/\s+/g, " ")
        .trim()
        .substring(0, 3200);
    }
    return {
      isArticlePage: isArticlePage,
      pageUrl: window.location.href,
      pageTitle: document.title,
      pageContent: text,
    };
  }

  function exportChatToPdf() {
    if (!chatHistory || chatHistory.length === 0) return;
    const oldSheet = document.getElementById("rm-chat-pdf-sheet");
    if (oldSheet) oldSheet.remove();

    const ast = ASSISTANTS[currentIdx] || ASSISTANTS[1];
    const now = new Date();
    const dateStr =
      now.toLocaleString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB";

    const sheet = document.createElement("div");
    sheet.id = "rm-chat-pdf-sheet";
    sheet.setAttribute("data-print-date", "Tanggal Unduh: " + dateStr);

    const msgsHtml = chatHistory
      .map(function (item) {
        const cls = item.isUser ? "is-user" : "is-bot";
        const sender = item.isUser
          ? "Anda"
          : ast.name + " (" + ast.shortRole + ")";
        const body = item.isUser ? "<p>" + item.text + "</p>" : item.text;
        return (
          "<div class='rm-cpdf-msg " +
          cls +
          "'><div class='rm-cpdf-sender'>" +
          escHtml(sender) +
          "</div>" +
          body +
          "</div>"
        );
      })
      .join("");

    sheet.innerHTML =
      "<div class='rm-cpdf-header'>" +
      "<h1>Transkrip Percakapan Asisten AI RADAMERTA</h1>" +
      "<div class='rm-cpdf-meta'>" +
      "<div class='rm-cpdf-meta-row'>Asisten: " +
      escHtml(ast.name) +
      " &#8212; " +
      escHtml(ast.fullRole) +
      "</div>" +
      "<div class='rm-cpdf-meta-row'>Tanggal Unduh: " +
      escHtml(dateStr) +
      "</div>" +
      "<div class='rm-cpdf-meta-row'>Halaman: " +
      escHtml(window.location.href) +
      "</div>" +
      "</div></div>" +
      "<div class='rm-cpdf-list'>" +
      msgsHtml +
      "</div>";

    document.body.appendChild(sheet);
    document.body.classList.add("rm-printing-chat-pdf");

    const cleanup = function () {
      document.body.classList.remove("rm-printing-chat-pdf");
      sheet.remove();
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    setTimeout(function () {
      window.print();
      setTimeout(function () {
        if (document.body.classList.contains("rm-printing-chat-pdf")) cleanup();
      }, 1500);
    }, 100);
  }

  function resetMobileBoxPosition() {
    if (window.innerWidth <= 767) {
      chatBox.style.left = "";
      chatBox.style.right = "";
      chatBox.style.top = "";
      chatBox.style.bottom = "";
      chatBox.style.width = "";
      chatBox.style.height = "";
    }
  }

  function openChat() {
    resetMobileBoxPosition();
    chatBox.classList.add("active");
    chatBox.setAttribute("aria-hidden", "false");
    document.body.classList.add("rdm-ai-active");
  }

  function minimizeChat() {
    const oldConfirm = document.getElementById("rdmConfirmBox");
    if (oldConfirm) oldConfirm.remove();
    chatBox.classList.remove("active");
    chatBox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("rdm-ai-active");
    if (profileView) profileView.classList.remove("active");
    if (chatView) chatView.style.display = "flex";
  }

  function openProfileView() {
    if (chatView) chatView.style.display = "none";
    if (profileView) {
      profileView.classList.add("active");
      profileView.scrollTop = 0;
    }
    if (profileDot) profileDot.classList.remove("show");
  }

  if (mainNavBtn) {
    mainNavBtn.addEventListener(
      "click",
      function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (chatBox.classList.contains("active")) minimizeChat();
        else openChat();
      },
      true,
    );
  }

  if (minBtn)
    minBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      minimizeChat();
    });
  if (savePdfBtn)
    savePdfBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      exportChatToPdf();
    });

  document.addEventListener("click", function (e) {
    if (!chatBox.classList.contains("active")) return;
    if (
      !chatBox.contains(e.target) &&
      (!mainNavBtn || !mainNavBtn.contains(e.target))
    ) {
      minimizeChat();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (profileView) profileView.classList.remove("active");
      if (chatView) chatView.style.display = "flex";
      const oldConfirm = document.getElementById("rdmConfirmBox");
      if (oldConfirm) {
        oldConfirm.remove();
        return;
      }

      const confirmDiv = document.createElement("div");
      confirmDiv.id = "rdmConfirmBox";
      confirmDiv.className = "rdm-close-confirm";
      confirmDiv.innerHTML =
        "<div>Terimakasih sudah berkunjung hari ini, penilaian Anda berharga untuk pengembangan saya.</div>" +
        "<div class='rdm-confirm-btns'>" +
        "<button type='button' class='rdm-btn-sm rdm-btn-rate' id='rdmGoRate'>&#9733; Rating</button>" +
        "<button type='button' class='rdm-btn-sm rdm-btn-clear' id='rdmNoClear'>Keluar</button>" +
        "</div>";
      msgContainer.appendChild(confirmDiv);
      msgContainer.scrollTop = msgContainer.scrollHeight;

      document.getElementById("rdmNoClear").addEventListener("click", (ev) => {
        ev.stopPropagation();
        confirmDiv.remove();
        updateAssistantUI(true);
        minimizeChat();
      });
      document.getElementById("rdmGoRate").addEventListener("click", (ev) => {
        ev.stopPropagation();
        confirmDiv.remove();
        openProfileView();
        setTimeout(() => {
          const rs = document.getElementById("rdmRatingSection");
          if (rs) rs.scrollIntoView({ behavior: "smooth" });
        }, 80);
      });
    });
  }

  if (switchBtn) {
    switchBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      isManualOverride = true;
      currentIdx = (currentIdx + 1) % ASSISTANTS.length;
      if (profileView) profileView.classList.remove("active");
      if (chatView) chatView.style.display = "flex";
      updateAssistantUI(true);
    });
  }

  let isDraggingFlag = false;
  if (profileTrigger) {
    profileTrigger.addEventListener("pointerdown", (e) => e.stopPropagation());
    profileTrigger.addEventListener("click", function (e) {
      e.stopPropagation();
      if (isDraggingFlag) return;
      if (profileView.classList.contains("active")) {
        profileView.classList.remove("active");
        chatView.style.display = "flex";
      } else {
        openProfileView();
      }
    });
  }

  if (backToChatBtn) {
    backToChatBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      profileView.classList.remove("active");
      chatView.style.display = "flex";
    });
  }

  // Geser Jendela (Desktop)
  if (aiHeader) {
    let startX = 0,
      startY = 0,
      initLeft = 0,
      initTop = 0,
      dragging = false;
    aiHeader.addEventListener("pointerdown", function (e) {
      if (
        window.innerWidth <= 767 ||
        e.target.closest(".rdm-ai-actions") ||
        e.target.closest("#rdmProfileTrigger")
      )
        return;
      const rect = chatBox.getBoundingClientRect();
      chatBox.style.left = rect.left + "px";
      chatBox.style.top = rect.top + "px";
      chatBox.style.right = "auto";
      chatBox.style.bottom = "auto";
      startX = e.clientX;
      startY = e.clientY;
      initLeft = rect.left;
      initTop = rect.top;
      dragging = true;
      isDraggingFlag = false;
      aiHeader.setPointerCapture(e.pointerId);
    });
    aiHeader.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      const dx = e.clientX - startX,
        dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) isDraggingFlag = true;
      chatBox.style.left =
        Math.min(
          Math.max(0, initLeft + dx),
          Math.max(0, window.innerWidth - chatBox.offsetWidth),
        ) + "px";
      chatBox.style.top =
        Math.min(
          Math.max(0, initTop + dy),
          Math.max(0, window.innerHeight - chatBox.offsetHeight),
        ) + "px";
    });
    const stopDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      try {
        aiHeader.releasePointerCapture(e.pointerId);
      } catch (err) {}
      setTimeout(() => {
        isDraggingFlag = false;
      }, 100);
    };
    aiHeader.addEventListener("pointerup", stopDrag);
    aiHeader.addEventListener("pointercancel", stopDrag);
  }

  // Resize Jendela (Desktop)
  if (resizeHandle) {
    let rStartX = 0,
      rStartY = 0,
      rInitW = 0,
      rInitH = 0,
      resizing = false;
    resizeHandle.addEventListener("pointerdown", function (e) {
      if (window.innerWidth <= 767) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = chatBox.getBoundingClientRect();
      chatBox.style.left = rect.left + "px";
      chatBox.style.top = rect.top + "px";
      chatBox.style.right = "auto";
      chatBox.style.bottom = "auto";
      rStartX = e.clientX;
      rStartY = e.clientY;
      rInitW = rect.width;
      rInitH = rect.height;
      resizing = true;
      resizeHandle.setPointerCapture(e.pointerId);
    });
    resizeHandle.addEventListener("pointermove", function (e) {
      if (!resizing) return;
      const rect = chatBox.getBoundingClientRect();
      chatBox.style.width =
        Math.min(
          Math.max(285, rInitW + (e.clientX - rStartX)),
          window.innerWidth - rect.left - 6,
        ) + "px";
      chatBox.style.height =
        Math.min(
          Math.max(350, rInitH + (e.clientY - rStartY)),
          window.innerHeight - rect.top - 6,
        ) + "px";
    });
    const stopResize = (e) => {
      if (!resizing) return;
      resizing = false;
      try {
        resizeHandle.releasePointerCapture(e.pointerId);
      } catch (err) {}
    };
    resizeHandle.addEventListener("pointerup", stopResize);
    resizeHandle.addEventListener("pointercancel", stopResize);
  }

  window.addEventListener("resize", resetMobileBoxPosition);

  // Rating Bintang 1-5
  starBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedRating = parseInt(this.getAttribute("data-val"), 10);
      starBtns.forEach((s) =>
        s.classList.toggle(
          "active",
          parseInt(s.getAttribute("data-val"), 10) <= selectedRating,
        ),
      );
    });
  });

  if (submitRateBtn) {
    submitRateBtn.addEventListener("click", async function (e) {
      e.stopPropagation();
      if (selectedRating < 1) {
        alert("Silakan pilih jumlah bintang (1 sampai 5) terlebih dahulu.");
        return;
      }
      const ast = ASSISTANTS[currentIdx];
      submitRateBtn.disabled = true;
      submitRateBtn.textContent = "Menyimpan penilaian...";
      try {
        const res = await fetch(GAS_URL, {
          method: "POST",
          body: JSON.stringify({
            action: "submitRating",
            sessionId: sessionId,
            assistantName: ast.name,
            rating: selectedRating,
            visitorName:
              (visitorNameInput?.value || "").trim() || "Pembaca Radamerta",
            comment: (commentInput?.value || "").trim(),
            pageUrl: window.location.href,
          }),
        });
        const data = await res.json();
        if (data.success && data.stats) {
          totalScoreBadge.textContent = data.stats.average + " / 5.0";
          totalScoreBadge.classList.add("show");
          if (commentInput) commentInput.value = "";
          if (
            data.stats.reviews &&
            data.stats.reviews.length > 0 &&
            reviewsList &&
            reviewsWrap
          ) {
            reviewsList.innerHTML = data.stats.reviews
              .map(
                (rev) =>
                  "<div class='rdm-rev-item'><div class='rdm-rev-head'><span>" +
                  escHtml(rev.name) +
                  "</span><span>&#9733; " +
                  escHtml(rev.rating) +
                  "</span></div><div class='rdm-rev-text'>" +
                  escHtml(rev.comment) +
                  "</div></div>",
              )
              .join("");
            reviewsWrap.classList.add("show");
          }
          submitRateBtn.textContent = "Terima kasih atas penilaian Anda!";

          // ATURAN 5: Kirim ucapan terima kasih, doa terbaik & salam sehat langsung ke ruang chat
          const ast = ASSISTANTS[currentIdx];
          const thankYouMsg = `Terima kasih banyak atas penilaian bintang ${selectedRating} untuk ${ast.name}! Salam sehat dan semoga sukses selalu.`;
          addAndSaveMessage(thankYouMsg, false, false);
        } else {
          submitRateBtn.textContent =
            data.error || "Gagal menyimpan penilaian.";
        }
      } catch (err) {
        submitRateBtn.textContent = "Gagal terhubung ke server.";
      }
      setTimeout(() => {
        submitRateBtn.disabled = false;
        submitRateBtn.textContent = "Kirim Penilaian";
      }, 2500);
    });
  }

  // Pengiriman Chat dengan Alur Sapaan Terkontrol & Cooldown 4 Detik
  const sendBtn = document.getElementById("rdmAiSend");
  const COOLDOWN_MS = 4000;
  let lastSendAt = 0;
  let isAiBusy = false;
  let cooldownTimer = null;

  function buildLoadingHtml(messageText) {
    return (
      "<div class='rdm-typing-wrap'>" +
      "<div class='rdm-typing-dots' aria-hidden='true'><span></span><span></span><span></span></div>" +
      "<div class='rdm-typing-text'>" +
      escHtml(messageText) +
      "</div>" +
      "</div>"
    );
  }

  function startSendCooldown() {
    if (!sendBtn) return;
    if (cooldownTimer) clearInterval(cooldownTimer);

    const updateBtn = () => {
      if (isAiBusy) {
        sendBtn.disabled = true;
        sendBtn.textContent = "Mencari...";
        return;
      }
      const remMs = COOLDOWN_MS - (Date.now() - lastSendAt);
      if (remMs <= 0) {
        clearInterval(cooldownTimer);
        cooldownTimer = null;
        sendBtn.disabled = false;
        sendBtn.textContent = "Kirim";
      } else {
        sendBtn.disabled = true;
        sendBtn.textContent = Math.ceil(remMs / 1000) + " dtk";
      }
    };

    updateBtn();
    cooldownTimer = setInterval(updateBtn, 250);
  }

  function getTimeGreeting() {
    const h = new Date().getHours();
    if (h >= 4 && h < 11) return "Selamat pagi";
    if (h >= 11 && h < 15) return "Selamat siang";
    if (h >= 15 && h < 18) return "Selamat sore";
    return "Selamat malam";
  }

  if (chatForm) {
    chatForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (isAiBusy) return;

      const text = (chatInput?.value || "").trim();
      if (!text) return;

      const nowMs = Date.now();
      const waitLeft = COOLDOWN_MS - (nowMs - lastSendAt);
      if (waitLeft > 0) {
        startSendCooldown();
        return;
      }

      isAiBusy = true;
      lastSendAt = nowMs;
      startSendCooldown();

      // Tampilkan pesan pengguna
      addAndSaveMessage(text, true, false);
      chatInput.value = "";

      const ast = ASSISTANTS[currentIdx] || ASSISTANTS[1];
      const ctx = getPageContext();
      const liveTime =
        new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }) + " WIB";

      // Animasi Loading Berpikir
      const loadingText = `${ast.name} sedang menelaah materi di Radamerta...`;
      const statusBubble = renderBubble(
        buildLoadingHtml(loadingText),
        false,
        true,
      );

      const payloadBase = {
        action: "chat",
        sessionId: sessionId,
        isFirstQuestion: false, // Diubah ke false karena sapaan pertama sudah dikirim oleh JS di atas
        message: text,
        personaName: ast.name,
        personaRole: ast.fullRole,
        personaPrompt:
          ast.persona +
          " Jawab langsung sesuai pertanyaan atau instruksi pengguna tanpa salam pembuka, tanpa menyebut jam/waktu, dan tanpa basa-basi.",
        liveTime: liveTime,
        isArticlePage: ctx.isArticlePage,
        pageUrl: ctx.pageUrl,
        pageTitle: ctx.pageTitle,
        pageContent: ctx.pageContent,
      };

      try {
        const fetchStart = Date.now();
        let res = await fetch(GAS_URL, {
          method: "POST",
          body: JSON.stringify(
            Object.assign({}, payloadBase, { searchPhase: "internal" }),
          ),
        });
        let data = await res.json();

        if (data.needExternal) {
          statusBubble.innerHTML = buildLoadingHtml(
            `${ast.name} sedang merangkum referensi edukasi tambahan...`,
          );
          msgContainer.scrollTop = msgContainer.scrollHeight;
          res = await fetch(GAS_URL, {
            method: "POST",
            body: JSON.stringify(
              Object.assign({}, payloadBase, { searchPhase: "external" }),
            ),
          });
          data = await res.json();
        }

        // ATURAN 3: Jeda 2-4 detik yang nyaman sebelum menampilkan jawaban
        const fetchElapsed = Date.now() - fetchStart;
        const targetDelay = Math.max(1800, 3000 - fetchElapsed);
        await new Promise((resolve) => setTimeout(resolve, targetDelay));

        if (data.reply) {
          replyCount += 1;
          let finalHtml = formatBotHtml(data.reply);
          if (replyCount >= 2 && replyCount <= 3) {
            finalHtml +=
              "<p style='font-size:11.5px;opacity:0.85;margin-top:8px;'><em>Merasa terbantu? Klik foto profil " +
              escHtml(ast.name) +
              " di atas untuk memberi rating bintang 1–5 ya.</em></p>";
            if (profileDot) profileDot.classList.add("show");
          }
          statusBubble.innerHTML = finalHtml;
          chatHistory.push({ text: finalHtml, isUser: false });
          saveSessionToLocal();
        } else {
          statusBubble.textContent =
            data.error || "Maaf, terjadi gangguan saat menyusun jawaban.";
        }
      } catch (err) {
        statusBubble.textContent =
          "Koneksi ke Asisten Radamerta sedang sibuk. Mohon coba sesaat lagi.";
      } finally {
        isAiBusy = false;
        lastSendAt = Date.now();
        startSendCooldown();
        msgContainer.scrollTop = msgContainer.scrollHeight;
      }
    });
  }

  if (loadSessionFromLocal()) {
    updateAssistantUI(false);
    if (msgContainer) msgContainer.innerHTML = "";
    chatHistory.forEach((item) =>
      renderBubble(item.text, item.isUser, !item.isUser),
    );
    if (replyCount >= 2 && replyCount <= 3 && profileDot)
      profileDot.classList.add("show");
  } else {
    updateAssistantUI(true);
  }

  setInterval(function () {
    if (!isManualOverride) {
      const autoIdx = getDefaultIndexByHour();
      if (autoIdx !== currentIdx) {
        currentIdx = autoIdx;
        updateAssistantUI(true);
      }
    }
  }, 60000);
})();
