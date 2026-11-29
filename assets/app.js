(() => {
  "use strict";
  const config = window.RUAH_CONFIG || {};
  const $ = (selector) => document.querySelector(selector);
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const safeUrl = (value) => {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(raw, window.location.href);
      if (!["http:", "https:"].includes(url.protocol)) return "";
      return url.href;
    } catch (_) { return ""; }
  };
  const normalize = (value) => String(value ?? "").trim().toLocaleLowerCase();

  function renderCourses(courses) {
    const grid = $("#courseGrid");
    const filters = $("#courseFilters");
    const search = $("#courseSearch");
    const empty = $("#courseEmpty");
    const validCourses = (Array.isArray(courses) ? courses : [])
      .filter((item) => item && item.title)
      .sort((a, b) => Number(a.order || 999) - Number(b.order || 999));

    const categories = [...new Set(validCourses.map((c) => c.category || "其他"))];
    filters.innerHTML = [
      '<button class="filter-btn active" type="button" data-filter="all" aria-pressed="true">全部課程</button>',
      ...categories.map((category) =>
        `<button class="filter-btn" type="button" data-filter="${escapeHtml(category)}" aria-pressed="false">${escapeHtml(category)}</button>`
      )
    ].join("");

    grid.innerHTML = validCourses.map((course) => {
      const url = safeUrl(course.url);
      const link = url
        ? `<a class="card-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">進入教學系統 ↗</a>`
        : '<span class="card-link" aria-label="此課程尚未設定網址">連結待設定</span>';
      const searchable = [course.title, course.category, course.description].join(" ");
      return `<article class="course-card" data-category="${escapeHtml(course.category || "其他")}" data-search="${escapeHtml(searchable)}">
        <div class="card-top"><span class="course-icon" aria-hidden="true">${escapeHtml(course.icon || "✦")}</span><span class="course-tag">${escapeHtml(course.category || "其他")}</span></div>
        <h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description || "")}</p>${link}
      </article>`;
    }).join("");

    let activeFilter = "all";
    function applyFilters() {
      const query = normalize(search.value);
      let count = 0;
      grid.querySelectorAll(".course-card").forEach((card) => {
        const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
        const queryMatch = !query || normalize(card.dataset.search).includes(query);
        const show = categoryMatch && queryMatch;
        card.hidden = !show;
        if (show) count++;
      });
      empty.hidden = count !== 0;
    }
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      activeFilter = button.dataset.filter;
      filters.querySelectorAll("button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyFilters();
    });
    search.addEventListener("input", applyFilters);
    $("#courseCount").textContent = String(validCourses.length);
  }

  function renderAnnouncements(items) {
    const target = $("#announcementList");
    const active = (Array.isArray(items) ? items : []).filter((item) =>
      item && item.active !== false && String(item.active).toLowerCase() !== "false"
    );
    target.innerHTML = active.length ? active.map((item) =>
      `<article class="announcement-item"><div class="announcement-date">${escapeHtml(item.date || "")}</div>
      <div><h4>${escapeHtml(item.title || "")}</h4><p>${escapeHtml(item.content || "")}</p></div></article>`
    ).join("") : '<p class="footer-note">目前沒有公告。</p>';
  }

  function renderResources(items) {
    const target = $("#resourceList");
    const valid = (Array.isArray(items) ? items : []).filter((item) => item && item.title && safeUrl(item.url));
    target.innerHTML = valid.length ? valid.map((item) =>
      `<a class="resource-link" href="${escapeHtml(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer">
        <span class="resource-symbol" aria-hidden="true">${escapeHtml(item.icon || "↗")}</span>
        <span class="resource-copy"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.description || "")}</small></span>
        <span class="resource-arrow" aria-hidden="true">↗</span></a>`
    ).join("") : '<p class="footer-note">尚未設定相關資訊連結。</p>';
  }

  // 簡單 CSV 解析器，支援雙引號包住的逗號及換行。
  function parseCSV(text) {
    const rows = [];
    let row = [], field = "", quoted = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i], next = text[i + 1];
      if (char === '"' && quoted && next === '"') { field += '"'; i++; }
      else if (char === '"') quoted = !quoted;
      else if (char === "," && !quoted) { row.push(field); field = ""; }
      else if ((char === "\n" || char === "\r") && !quoted) {
        if (char === "\r" && next === "\n") i++;
        row.push(field); field = "";
        if (row.some((cell) => cell.trim() !== "")) rows.push(row);
        row = [];
      } else field += char;
    }
    row.push(field);
    if (row.some((cell) => cell.trim() !== "")) rows.push(row);
    if (!rows.length) return [];
    const headers = rows.shift().map((header) => header.trim().replace(/^\uFEFF/, ""));
    return rows.map((cells) => Object.fromEntries(headers.map((header, i) => [header, (cells[i] || "").trim()])));
  }

  async function loadSheetData(csvUrl) {
    const response = await fetch(csvUrl, { cache: "no-store" });
    if (!response.ok) throw new Error(`CSV 載入失敗：HTTP ${response.status}`);
    const rows = parseCSV(await response.text());
    const group = (type) => rows.filter((row) => normalize(row.type) === type);
    const truthy = (value) => !["false", "0", "no", "否", "停用"].includes(normalize(value));
    const courses = group("course").map((r) => ({
      title: r.title, category: r.category, icon: r.icon, description: r.description,
      url: r.url, order: Number(r.order || 999)
    }));
    const announcements = group("announcement").map((r) => ({
      date: r.date, title: r.title, content: r.description, active: truthy(r.active)
    }));
    const resources = group("resource").map((r) => ({
      title: r.title, category: r.category, icon: r.icon, description: r.description, url: r.url
    }));
    return {
      courses: courses.length ? courses : config.courses,
      announcements: announcements.length ? announcements : config.announcements,
      resources: resources.length ? resources : config.resources
    };
  }

  async function start() {
    let data = {
      courses: config.courses || [],
      announcements: config.announcements || [],
      resources: config.resources || []
    };
    const csvUrl = String(config.googleSheetsCsvUrl || "").trim();
    if (csvUrl) {
      try {
        const sheetData = await loadSheetData(csvUrl);
        // 若試算表只包含某一類資料，保留設定檔內其他類別的預設內容。
        data = {
          courses: sheetData.courses || data.courses,
          announcements: sheetData.announcements || data.announcements,
          resources: sheetData.resources || data.resources
        };
      } catch (error) {
        console.warn("無法讀取 Google Sheets，改用預設資料。", error);
      }
    }
    renderCourses(data.courses);
    renderAnnouncements(data.announcements);
    renderResources(data.resources);
    $("#year").textContent = String(new Date().getFullYear());
  }

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "✕ 關閉" : "☰ 選單";
  });
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰ 選單";
  }));

  start();
})();
