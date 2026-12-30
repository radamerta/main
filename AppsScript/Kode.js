/**
 * ==========================================================================
 * RADAMERTA V1.1 — BACKEND ASISTEN AI + LOG PERTANYAAN (MAX 9) & RATING
 * Sheet1: Tanggal | Pertanyaan 1 | ... | Pertanyaan 9 | Rating
 * ==========================================================================
 */

var SHEET_NAME = "Sheet1";
var MAX_QUESTIONS = 9;

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonOut({
    status: "ok",
    service: "RADAMERTA AI Assistant (Sheet1 Question & Rating Logger)",
    time: new Date().toISOString()
  });
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var data = JSON.parse(raw);
    var action = data.action || "chat";

    if (action === "submitRating") {
      return handleSubmitRating(data);
    }
    if (action === "chat") {
      return handleChat(data);
    }
    return jsonOut({ error: "Aksi tidak dikenali." });
  } catch (err) {
    return jsonOut({ error: "Terjadi kesalahan server: " + err.message });
  }
}

/* --------------------------------------------------------------------------
 * A. HELPER SHEET1: TANGGAL | PERTANYAAN 1..9 | RATING
 * -------------------------------------------------------------------------- */
function getOrSetupMainSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) return null;
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (!sheet) return null;

  if (sheet.getLastRow() === 0) {
    var headers = ["Tanggal"];
    for (var i = 1; i <= MAX_QUESTIONS; i++) {
      headers.push("Pertanyaan " + i);
    }
    headers.push("Rating");
    sheet.appendRow(headers);
  }
  return sheet;
}

function logQuestionToSheet(sessionId, questionText) {
  var sheet = getOrSetupMainSheet();
  if (!sheet || !questionText) return;

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(5000);
    var cache = CacheService.getScriptCache();
    var cacheKey = "rm_row_" + (sessionId || "anon");
    var rowNum = parseInt(cache.get(cacheKey), 10);

    if (rowNum && rowNum >= 2 && rowNum <= sheet.getLastRow()) {
      // Baca kolom Pertanyaan 1..9 (kolom 2 s.d. 10)
      var rowValues = sheet.getRange(rowNum, 2, 1, MAX_QUESTIONS).getValues()[0];
      var emptySlot = -1;
      for (var i = 0; i < MAX_QUESTIONS; i++) {
        if (!String(rowValues[i] || "").trim()) {
          emptySlot = i + 2; // Kolom 2 = Pertanyaan 1
          break;
        }
      }
      if (emptySlot !== -1) {
        sheet.getRange(rowNum, emptySlot).setValue(questionText);
        cache.put(cacheKey, String(rowNum), 21600);
      }
      // Jika sudah terisi 9 pertanyaan, berhenti menambah pada baris sesi ini (maks 9)
      return;
    }

    // Buat baris baru untuk sesi ini
    var newRow = [new Date(), questionText];
    for (var j = 2; j <= MAX_QUESTIONS; j++) newRow.push("");
    newRow.push(""); // Kolom Rating
    sheet.appendRow(newRow);
    var createdRow = sheet.getLastRow();
    cache.put(cacheKey, String(createdRow), 21600); // Simpan 6 jam
  } catch (err) {
    // Abaikan error log agar chat tetap jalan lancar
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function saveRatingToSheet(sessionId, rating) {
  var sheet = getOrSetupMainSheet();
  if (!sheet) return { average: rating.toFixed(1), total: 1 };

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(5000);
    var cache = CacheService.getScriptCache();
    var cacheKey = "rm_row_" + (sessionId || "anon");
    var rowNum = parseInt(cache.get(cacheKey), 10);

    if (rowNum && rowNum >= 2 && rowNum <= sheet.getLastRow()) {
      sheet.getRange(rowNum, MAX_QUESTIONS + 2).setValue(rating); // Kolom 11 = Rating
    } else {
      var newRow = [new Date(), "(Langsung memberi rating)"];
      for (var j = 2; j <= MAX_QUESTIONS; j++) newRow.push("");
      newRow.push(rating);
      sheet.appendRow(newRow);
      cache.put(cacheKey, String(sheet.getLastRow()), 21600);
    }

    var lastRow = sheet.getLastRow();
    var sum = 0;
    var count = 0;
    if (lastRow >= 2) {
      var ratingCol = sheet.getRange(2, MAX_QUESTIONS + 2, lastRow - 1, 1).getValues();
      for (var i = 0; i < ratingCol.length; i++) {
        var val = Number(ratingCol[i][0]) || 0;
        if (val >= 1 && val <= 5) {
          sum += val;
          count++;
        }
      }
    }

    return {
      average: count > 0 ? (sum / count).toFixed(1) : rating.toFixed(1),
      total: count
    };
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

/* --------------------------------------------------------------------------
 * B. PENCARIAN FEED BLOG INTERNAL & PEMANGGILAN GEMINI API
 * -------------------------------------------------------------------------- */
function searchInternalBlogFeed(query, blogUrl) {
  if (!blogUrl || !query) return "";
  try {
    var cleanBase = blogUrl.replace(/\/+$/, "");
    var feedUrl = cleanBase + "/feeds/posts/default?alt=json&max-results=30";
    var res = UrlFetchApp.fetch(feedUrl, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return "";

    var payload = JSON.parse(res.getContentText());
    var entries = (payload && payload.feed && payload.feed.entry) ? payload.feed.entry : [];

    var stopWords = {
      "apa": 1, "apakah": 1, "bagaimana": 1, "mengapa": 1, "kenapa": 1,
      "siapa": 1, "kapan": 1, "dimana": 1, "mana": 1, "berapa": 1,
      "yang": 1, "dan": 1, "atau": 1, "dengan": 1, "untuk": 1, "dari": 1,
      "dalam": 1, "pada": 1, "oleh": 1, "sebagai": 1, "tentang": 1,
      "adalah": 1, "ialah": 1, "yaitu": 1, "yakni": 1, "merupakan": 1,
      "bisa": 1, "dapat": 1, "cara": 1, "tips": 1, "jelaskan": 1,
      "sebutkan": 1, "tolong": 1, "kasih": 1, "buat": 1, "saya": 1,
      "aku": 1, "kamu": 1, "anda": 1, "kita": 1, "kami": 1, "mereka": 1,
      "ini": 1, "itu": 1, "tersebut": 1, "ada": 1, "tidak": 1, "bukan": 1,
      "juga": 1, "serta": 1, "agar": 1, "supaya": 1, "karena": 1, "jika": 1
    };

    var words = query
      .toLowerCase()
      .replace(/[^a-z0-9\s]/gi, " ")
      .split(/\s+/)
      .filter(function (w) {
        return w.length >= 3 && !stopWords[w];
      });

    if (words.length === 0) {
      words = query
        .toLowerCase()
        .replace(/[^a-z0-9\s]/gi, " ")
        .split(/\s+/)
        .filter(function (w) { return w.length >= 3; });
    }

    var matches = [];
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      var title = (entry.title && entry.title.$t) ? entry.title.$t : "";
      var summary = (entry.summary && entry.summary.$t)
        ? entry.summary.$t
        : ((entry.content && entry.content.$t) ? entry.content.$t : "");
      var plain = summary.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().substring(0, 320);

      var titleLower = title.toLowerCase();
      var plainLower = plain.toLowerCase();

      var altLink = "#";
      if (entry.link) {
        for (var j = 0; j < entry.link.length; j++) {
          if (entry.link[j].rel === "alternate") {
            altLink = entry.link[j].href;
            break;
          }
        }
      }

      var score = 0;
      for (var k = 0; k < words.length; k++) {
        if (titleLower.indexOf(words[k]) !== -1) score += 2;
        if (plainLower.indexOf(words[k]) !== -1) score += 1;
      }

      if (score > 0) {
        matches.push({ score: score, title: title, snippet: plain, url: altLink });
      }
    }

    matches.sort(function (a, b) { return b.score - a.score; });
    var top = matches.slice(0, 4);
    if (top.length === 0) return "";

    return top.map(function (m) {
      return "- Judul: " + m.title + "\n  URL: " + m.url + "\n  Ringkasan: " + m.snippet;
    }).join("\n");
  } catch (err) {
    return "";
  }
}

function callGemini(promptText) {
  var props = PropertiesService.getScriptProperties();
  var apiKey = props.getProperty("GEMINI_API_KEY");
  var model = props.getProperty("GEMINI_MODEL") || "gemini-3.1-flash-lite";

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY belum diisi di Script Properties Apps Script.");
  }

  var url = "https://generativelanguage.googleapis.com/v1beta/models/" +
            encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey);

  var body = {
    contents: [{ role: "user", parts: [{ text: promptText }] }],
    generationConfig: { temperature: 0.45, maxOutputTokens: 650 }
  };

  var options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  };

  var res = UrlFetchApp.fetch(url, options);
  var code = res.getResponseCode();

  // Retry 1x dengan jeda 1.5 detik jika antrean Gemini padat (429 / 503)
  if (code === 429 || code === 503) {
    Utilities.sleep(1500);
    res = UrlFetchApp.fetch(url, options);
    code = res.getResponseCode();
  }

  if (code === 429 || code === 503) {
    throw new Error("Antrean asisten sedang ramai sesaat. Silakan tunggu sekitar 10 detik lalu kirim ulang pertanyaan Anda.");
  }

  if (code !== 200) {
    throw new Error("Gemini API error (" + code + "). Periksa API key atau kuota harian.");
  }

  var json = JSON.parse(res.getContentText());
  var candidate = json.candidates && json.candidates[0];
  var part = candidate && candidate.content && candidate.content.parts && candidate.content.parts[0];
  return part && part.text ? part.text.trim() : "";
}

function handleChat(data) {
  var props = PropertiesService.getScriptProperties();
  var blogUrl = (props.getProperty("BLOG_URL") || "https://radamerta.id").trim();
  var phase = data.searchPhase || "internal";
  var userMsg = String(data.message || "").trim().substring(0, 800);
  var sessionId = String(data.sessionId || "").trim();

  if (!userMsg) return jsonOut({ error: "Pesan kosong." });

  if (phase === "internal") {
    logQuestionToSheet(sessionId, userMsg);
  }

  var personaName = data.personaName || "Amerta";
  var personaRole = data.personaRole || "Asisten Edukasi RADAMERTA";
  var personaPrompt = data.personaPrompt || "";
  var liveTime = data.liveTime || "";
  var pageTitle = data.pageTitle || "";
  var pageUrl = data.pageUrl || "";
  var pageContent = String(data.pageContent || "").substring(0, 2800);
  var isFirst = (data.isFirstQuestion === true || data.isFirstQuestion === "true");

  var greetingRule = isFirst
    ? "ATURAN SAPAAN (PERTANYAAN PERTAMA):\n" +
      "- Karena ini pertanyaan pertama pembaca, awali jawabanmu DENGAN SATU KALIMAT SAPAAN RAMAH: sebutkan salam waktu ('Selamat pagi/siang/malam'), jam saat ini (" + liveTime + "), dan perkenalkan dirimu singkat: 'Saya " + personaName + ", asisten kamu di sini.'\n" +
      "- Setelah kalimat pembuka tersebut, langsung lanjutkan jawaban pertanyaan.\n\n"
    : "ATURAN SAPAAN (PERCAKAPAN LANJUTAN - SANGAT PENTING):\n" +
      "- DILARANG KERAS menyapa ulang (JANGAN katakan halo/selamat pagi/malam lagi).\n" +
      "- DILARANG KERAS menyebutkan nama dirimu lagi.\n" +
      "- DILARANG KERAS menyebutkan jam/waktu lagi.\n" +
      "- LANGSUNG JAWAB ke inti pokok pertanyaan tanpa basa-basi pembuka!\n\n";

  if (phase === "internal") {
    var feedMatches = searchInternalBlogFeed(userMsg, blogUrl);
    var contextBlock = "";

    if (pageContent) {
      contextBlock += "ISI HALAMAN YANG SEDANG DIBACA:\nJudul: " + pageTitle + "\nURL: " + pageUrl + "\nIsi: " + pageContent + "\n\n";
    }
    if (feedMatches) {
      contextBlock += "ARTIKEL TERKAIT DI BLOG RADAMERTA:\n" + feedMatches + "\n";
    }

    if (!contextBlock) return jsonOut({ needExternal: true });

    var internalPrompt = "Kamu adalah " + personaName + " (" + personaRole + ") di portal pendidikan RADAMERTA.\n" +
      "Karakter: " + personaPrompt + "\n" +
      "Waktu saat ini: " + liveTime + "\n\n" +
      greetingRule +
      "TUGAS FASE INTERNAL:\n" +
      "1. Jawab pertanyaan pembaca HANYA berdasarkan konteks artikel/blog RADAMERTA di bawah ini.\n" +
      "2. Jika jawabannya ADA di konteks, jawab terstruktur tanpa simbol markdown ** atau ##. Boleh menyertakan URL INTERNAL RADAMERTA saja.\n" +
      "3. Jika jawabannya TIDAK ADA di konteks tersebut, balas PERSIS hanya dengan satu kata: NEED_EXTERNAL\n\n" +
      contextBlock +
      "\nPERTANYAAN PEMBACA:\n" + userMsg;

    var internalReply = callGemini(internalPrompt);
    if (!internalReply || internalReply.indexOf("NEED_EXTERNAL") !== -1) {
      return jsonOut({ needExternal: true });
    }
    return jsonOut({ reply: internalReply });
  }

  // Fase Eksternal
  var externalPrompt = "Kamu adalah " + personaName + " (" + personaRole + ") di portal pendidikan RADAMERTA.\n" +
    "Karakter: " + personaPrompt + "\n" +
    "Waktu saat ini: " + liveTime + "\n\n" +
    greetingRule +
    "ATURAN WAJIB FASE EKSTERNAL:\n" +
    "1. Informasi tidak ditemukan di blog RADAMERTA, jadi jawab menggunakan pengetahuan umum yang akurat, ramah, dan mudah dipahami pelajar/mahasiswa.\n" +
    "2. DILARANG mencantumkan URL eksternal atau link website di luar domain RADAMERTA.\n" +
    "3. Di akhir jawaban, berikan 2-3 saran kata kunci pencarian yang bisa dicari pembaca di Google.\n" +
    "4. Gunakan Bahasa Indonesia yang jernih tanpa simbol markdown ** atau ##.\n\n" +
    "PERTANYAAN PEMBACA:\n" + userMsg;

  var externalReply = callGemini(externalPrompt);
  return jsonOut({ reply: externalReply || "Maaf, saya belum bisa menyusun jawaban saat ini." });
}

function handleSubmitRating(data) {
  var rating = Math.min(5, Math.max(1, parseInt(data.rating, 10) || 0));
  var sessionId = String(data.sessionId || "").trim();
  var visitor = String(data.visitorName || "Pembaca Radamerta").trim().substring(0, 60);
  var comment = String(data.comment || "").trim().substring(0, 400);

  if (rating < 1) return jsonOut({ success: false, error: "Rating tidak valid." });

  var stats = saveRatingToSheet(sessionId, rating);
  var reviews = comment ? [{ name: visitor, rating: rating, comment: comment }] : [];

  return jsonOut({
    success: true,
    stats: {
      average: stats.average,
      total: stats.total,
      reviews: reviews
    }
  });
}
