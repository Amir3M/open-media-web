"use strict";

/* OPEN MEDIA — admin dashboard (GitHub Contents API) */

const REPO = "Amir3M/open-media-web";
const API = "https://api.github.com";
const TOKEN_KEY = "om-token";

const ICONS = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.04 1.04 0 0 0 0-1.76L9.56 4.26A1.03 1.03 0 0 0 8 5.14z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 3.9M6.6 6.9A16.9 16.9 0 0 0 2 12s3.5 7 10 7c1.5 0 2.9-.4 4.1-1"/></svg>',
};

const els = {
  themeToggle: document.getElementById("themeToggle"),
  notice: document.getElementById("globalNotice"),
  loginCard: document.getElementById("loginCard"),
  tokenInput: document.getElementById("tokenInput"),
  loginBtn: document.getElementById("loginBtn"),
  dashboard: document.getElementById("dashboard"),
  connectionInfo: document.getElementById("connectionInfo"),
  logoutBtn: document.getElementById("logoutBtn"),
  form: document.getElementById("trackForm"),
  formTitle: document.getElementById("formTitle"),
  saveBtn: document.getElementById("saveBtn"),
  cancelEditBtn: document.getElementById("cancelEditBtn"),
  coverFile: document.getElementById("coverFile"),
  coverPreview: document.getElementById("coverPreview"),
  driveHint: document.getElementById("driveHint"),
  listHint: document.getElementById("listHint"),
  listSearch: document.getElementById("listSearch"),
  statusFilter: document.getElementById("statusFilter"),
  listSort: document.getElementById("listSort"),
  trackList: document.getElementById("trackList"),
  previewWrap: document.getElementById("previewWrap"),
  previewAudio: document.getElementById("previewAudio"),
  previewPlayBtn: document.getElementById("previewPlayBtn"),
  previewTitle: document.getElementById("previewTitle"),
  previewSub: document.getElementById("previewSub"),
  previewCoverSlot: document.getElementById("previewCoverSlot"),
  previewProgress: document.getElementById("previewProgress"),
  previewElapsed: document.getElementById("previewElapsed"),
  previewRemaining: document.getElementById("previewRemaining"),
  previewError: document.getElementById("previewError"),
  previewErrorText: document.getElementById("previewErrorText"),
  previewRetryBtn: document.getElementById("previewRetryBtn"),
};

const fields = {
  title: document.getElementById("fTitle"),
  artist: document.getElementById("fArtist"),
  album: document.getElementById("fAlbum"),
  genre: document.getElementById("fGenre"),
  language: document.getElementById("fLanguage"),
  duration: document.getElementById("fDuration"),
  releaseDate: document.getElementById("fReleaseDate"),
  quality: document.getElementById("fQuality"),
  description: document.getElementById("fDescription"),
  lyrics: document.getElementById("fLyrics"),
  cover: document.getElementById("fCover"),
  source: document.getElementById("fSource"),
  sourceUrl: document.getElementById("fSourceUrl"),
  streamUrl: document.getElementById("fStreamUrl"),
  status: document.getElementById("fStatus"),
};

let token = "";
let tracks = [];
let tracksSha = null;
let editingId = null;
let previewTrack = null;
let previewSeeking = false;
const selectedIds = new Set();
let visibleIds = [];

/* ---------- theme ---------- */

function renderThemeIcon() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  els.themeToggle.innerHTML = isLight ? ICONS.moon : ICONS.sun;
  els.themeToggle.setAttribute("aria-label", isLight ? "تم تیره" : "تم روشن");
}

els.themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("om-theme", next); } catch (e) { /* ignore */ }
  renderThemeIcon();
});

/* ---------- helpers ---------- */

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  return Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
}

function showNotice(kind, message) {
  els.notice.className = "notice visible " + kind;
  els.notice.textContent = message;
  els.notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function hideNotice() {
  els.notice.className = "notice";
  els.notice.textContent = "";
}

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
  return btoa(binary);
}

function decodeBase64Utf8(b64) {
  const binary = atob(String(b64).replace(/\s/g, ""));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/* Cover stored as repo-relative path (covers/…) or absolute URL.
   From /admin/ the relative path needs ../ prefix for preview. */
function coverSrc(cover) {
  if (!cover) return "";
  if (/^https?:\/\//i.test(cover) || cover.startsWith("data:")) return cover;
  return "../" + cover.replace(/^\//, "");
}

function rowCoverHtml(track) {
  if (track.cover) {
    return '<img class="row-cover" src="' + escapeHtml(coverSrc(track.cover)) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">';
  }
  return '<div class="player-cover-fallback" aria-hidden="true">' + ICONS.music + "</div>";
}

/* ---------- GitHub API ---------- */

async function gh(path, options) {
  const opts = options || {};
  const res = await fetch(API + path, {
    method: opts.method || "GET",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(opts.body ? { "Content-Type": "application/json" } : {}),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch (e) { /* empty body */ }
  if (!res.ok) {
    const message = data && data.message ? data.message : "HTTP " + res.status;
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
}

async function connect(candidate) {
  token = candidate;
  const repo = await gh("/repos/" + REPO);
  if (!repo.permissions || !repo.permissions.push) {
    throw new Error("این توکن به مخزن دسترسی نوشتن (push) ندارد.");
  }
  return repo;
}

async function loadTracks() {
  try {
    const file = await gh("/repos/" + REPO + "/contents/tracks.json");
    tracksSha = file.sha;
    const parsed = JSON.parse(decodeBase64Utf8(file.content));
    tracks = Array.isArray(parsed.tracks) ? parsed.tracks : [];
  } catch (err) {
    if (err.status === 404) {
      tracks = [];
      tracksSha = null;
    } else {
      throw err;
    }
  }
}

async function saveTracks(message) {
  const body = {
    message: message,
    content: encodeBase64Utf8(JSON.stringify({ tracks: tracks }, null, 2) + "\n"),
  };
  if (tracksSha) body.sha = tracksSha;
  const result = await gh("/repos/" + REPO + "/contents/tracks.json", { method: "PUT", body: body });
  tracksSha = result.content.sha;
}

async function uploadCover(file) {
  const safeName = file.name.replace(/[^\w.\-]+/g, "-").toLowerCase();
  const path = "covers/" + Date.now() + "-" + safeName;
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  await gh("/repos/" + REPO + "/contents/" + path, {
    method: "PUT",
    body: { message: "Upload cover " + path, content: btoa(binary) },
  });
  return path;
}

/* ---------- login / logout ---------- */

function enterDashboard(repo) {
  els.loginCard.classList.add("hidden");
  els.dashboard.classList.remove("hidden");
  els.connectionInfo.textContent = "متصل به مخزن " + repo.full_name;
}

async function doLogin(candidate, silent) {
  els.loginBtn.disabled = true;
  try {
    const repo = await connect(candidate);
    try { localStorage.setItem(TOKEN_KEY, candidate); } catch (e) { /* ignore */ }
    enterDashboard(repo);
    await loadTracks();
    renderList();
    if (!silent) showNotice("success", "اتصال برقرار شد. حالا می‌توانی آهنگ اضافه کنی.");
  } catch (err) {
    token = "";
    if (!silent) {
      showNotice("error", "اتصال ناموفق بود: " + err.message + " — توکن و دسترسی‌هایش را بررسی کن.");
    }
    els.loginCard.classList.remove("hidden");
    els.dashboard.classList.add("hidden");
  } finally {
    els.loginBtn.disabled = false;
  }
}

els.loginBtn.addEventListener("click", () => {
  const candidate = els.tokenInput.value.trim();
  if (!candidate) {
    showNotice("error", "اول توکن گیت‌هاب را وارد کن.");
    return;
  }
  hideNotice();
  doLogin(candidate, false);
});

els.logoutBtn.addEventListener("click", () => {
  token = "";
  tracks = [];
  tracksSha = null;
  try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
  els.tokenInput.value = "";
  els.dashboard.classList.add("hidden");
  els.loginCard.classList.remove("hidden");
  showNotice("info", "خارج شدی و توکن از مرورگر حذف شد.");
});

/* ---------- Google Drive conversion ---------- */

function convertDriveLink(url) {
  let match = String(url).match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (!match) match = String(url).match(/drive\.google\.com\/open\?[^#]*\bid=([\w-]+)/);
  if (!match) return null;
  return "https://drive.google.com/uc?export=download&id=" + match[1];
}

fields.streamUrl.addEventListener("change", () => {
  const url = fields.streamUrl.value.trim();
  if (url && !fields.duration.value.trim()) {
    const probe = new Audio();
    probe.preload = "metadata";
    probe.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(probe.duration) && probe.duration > 0 && !fields.duration.value.trim()) {
        fields.duration.value = formatTime(probe.duration);
      }
    });
    probe.src = url;
  }
});
fields.streamUrl.addEventListener("change", () => {
  const original = fields.streamUrl.value.trim();
  const converted = convertDriveLink(original);
  if (!converted || converted === original) return;
  fields.streamUrl.value = converted;
  if (!fields.source.value.trim()) fields.source.value = "Google Drive";
  if (!fields.sourceUrl.value.trim()) fields.sourceUrl.value = original;
  els.driveHint.textContent =
    "لینک گوگل درایو به لینک پخش مستقیم تبدیل شد. یادت باشد اشتراک‌گذاری فایل در درایو روی «Anyone with the link» باشد تا برای همه پخش شود.";
});

/* ---------- cover preview / upload ---------- */

function refreshCoverPreview() {
  const value = fields.cover.value.trim();
  if (value) {
    els.coverPreview.src = coverSrc(value);
    els.coverPreview.classList.add("visible");
  } else {
    els.coverPreview.removeAttribute("src");
    els.coverPreview.classList.remove("visible");
  }
}

fields.cover.addEventListener("input", refreshCoverPreview);
/* live card preview: exactly what listeners will see (cover, title, artist) */
function refreshCardPreview() {
  const titleEl = document.getElementById("cardPreviewTitle");
  if (!titleEl) return;
  titleEl.textContent = fields.title.value.trim() || "عنوان آهنگ";
  document.getElementById("cardPreviewArtist").textContent = fields.artist.value.trim() || "خواننده";
  const coverValue = fields.cover.value.trim();
  const img = document.getElementById("cardPreviewCover");
  img.onerror = () => { img.onerror = null; img.src = "../assets/default-cover.svg"; };
  img.src = coverValue ? coverSrc(coverValue) : "../assets/default-cover.svg";
  const badge = document.getElementById("cardPreviewBadge");
  const status = fields.status.value;
  badge.textContent = status === "published" ? "منتشرشده" : status === "incomplete" ? "اطلاعات ناقص" : "پیش‌نویس";
  badge.classList.toggle("is-published", status === "published");
}
[fields.title, fields.artist, fields.cover].forEach((f) => f.addEventListener("input", refreshCardPreview));
fields.status.addEventListener("change", refreshCardPreview);
refreshCardPreview();
els.coverPreview.addEventListener("error", () => els.coverPreview.classList.remove("visible"));

els.coverFile.addEventListener("change", async () => {
  const file = els.coverFile.files && els.coverFile.files[0];
  if (!file) return;
  els.coverFile.disabled = true;
  showNotice("info", "در حال آپلود کاور در مخزن…");
  try {
    const path = await uploadCover(file);
    fields.cover.value = path;
    refreshCoverPreview();
    refreshCardPreview();
    showNotice("success", "کاور آپلود شد: " + path);
  } catch (err) {
    showNotice("error", "آپلود کاور ناموفق بود: " + err.message);
  } finally {
    els.coverFile.disabled = false;
    els.coverFile.value = "";
  }
});

/* ---------- form ---------- */

/* unsaved new-track form draft, kept on this device only */
const FORM_DRAFT_KEY = "om-admin-form-draft";
function formDraftHintEl() {
  let hint = document.getElementById("formDraftHint");
  if (!hint) {
    hint = document.createElement("p");
    hint.id = "formDraftHint";
    hint.className = "hint hidden";
    hint.innerHTML = 'پیش‌نویس فرم روی همین دستگاه ذخیره شده و برگردانده شد. ' +
      '<button class="small-btn" type="button" id="formDraftClear">پاک کردن پیش‌نویس فرم</button>';
    els.formTitle.insertAdjacentElement("afterend", hint);
    hint.querySelector("#formDraftClear").addEventListener("click", () => {
      try { localStorage.removeItem(FORM_DRAFT_KEY); } catch (e) { /* ignore */ }
      hint.classList.add("hidden");
      resetForm(false);
    });
  }
  return hint;
}
function saveFormDraft() {
  if (editingId != null) return;
  const data = {};
  let has = false;
  Object.entries(fields).forEach(([key, el]) => {
    data[key] = el.value;
    if (key !== "status" && String(el.value || "").trim()) has = true;
  });
  try {
    if (has) localStorage.setItem(FORM_DRAFT_KEY, JSON.stringify(data));
    else localStorage.removeItem(FORM_DRAFT_KEY);
  } catch (e) { /* ignore */ }
}
function restoreFormDraft() {
  let data = null;
  try { data = JSON.parse(localStorage.getItem(FORM_DRAFT_KEY) || "null"); } catch (e) { /* ignore */ }
  if (!data || typeof data !== "object") return false;
  let has = false;
  Object.entries(fields).forEach(([key, el]) => {
    if (typeof data[key] === "string") {
      el.value = data[key];
      if (key !== "status" && data[key].trim()) has = true;
    }
  });
  if (!has) return false;
  refreshCoverPreview();
  refreshCardPreview();
  formDraftHintEl().classList.remove("hidden");
  return true;
}
els.form.addEventListener("input", saveFormDraft);
els.form.addEventListener("change", saveFormDraft);

function resetForm(clearDraft) {
  editingId = null;
  els.form.reset();
  fields.status.value = "draft";
  els.driveHint.textContent = "";
  els.formTitle.textContent = "افزودن آهنگ جدید";
  els.saveBtn.textContent = "ذخیره آهنگ";
  els.cancelEditBtn.classList.add("hidden");
  if (clearDraft) {
    try { localStorage.removeItem(FORM_DRAFT_KEY); } catch (e) { /* ignore */ }
    const hint = document.getElementById("formDraftHint");
    if (hint) hint.classList.add("hidden");
  }
  refreshCoverPreview();
  refreshCardPreview();
}

els.cancelEditBtn.addEventListener("click", () => { resetForm(false); restoreFormDraft(); });
restoreFormDraft();

function fillForm(track) {
  editingId = track.id;
  fields.title.value = track.title || "";
  fields.artist.value = track.artist || "";
  fields.album.value = track.album || "";
  fields.genre.value = track.genre || "";
  fields.language.value = track.language || "";
  fields.duration.value = track.duration || "";
  fields.releaseDate.value = track.releaseDate || "";
  fields.quality.value = track.quality || "";
  fields.description.value = track.description || "";
  fields.lyrics.value = track.lyrics || "";
  fields.cover.value = track.cover || "";
  fields.source.value = track.source || "";
  fields.sourceUrl.value = track.sourceUrl || "";
  fields.streamUrl.value = track.streamUrl || "";
  fields.status.value = track.status === "published" ? "published" : "draft";
  els.driveHint.textContent = "";
  els.formTitle.textContent = "ویرایش آهنگ";
  els.saveBtn.textContent = "ذخیره تغییرات";
  els.cancelEditBtn.classList.remove("hidden");
  refreshCoverPreview();
  refreshCardPreview();
  document.getElementById("formCard").scrollIntoView({ behavior: "smooth" });
  fields.title.focus();
}

function validateTrackForm(values) {
  if (!values.title) return "عنوان آهنگ را بنویس.";
  if (values.status === "published" && !values.streamUrl) return "برای انتشار آهنگ، لینک پخش را وارد کن.";
  const urlFields = [
    ["لینک پخش", values.streamUrl],
    ["کاور", values.cover],
    ["لینک منبع", values.sourceUrl],
  ];
  for (const [label, value] of urlFields) {
    if (value && !/^https?:\/\/[^\s]+\.[^\s]+$/.test(value)) {
      return label + " باید یک لینک کامل با http یا https باشد.";
    }
  }
  if (values.duration && !/^\d{1,3}:[0-5]\d(:[0-5]\d)?$/.test(values.duration)) {
    return "مدت را مثل 3:45 بنویس.";
  }
  return "";
}
function missingFields(track) {
  const missing = [];
  if (!String(track.artist || "").trim()) missing.push("خواننده");
  if (!String(track.genre || "").trim()) missing.push("ژانر");
  if (!String(track.cover || "").trim()) missing.push("کاور");
  if (!String(track.source || "").trim()) missing.push("منبع");
  if (!String(track.streamUrl || "").trim()) missing.push("لینک پخش");
  return missing;
}

els.form.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideNotice();

  const title = fields.title.value.trim();
  const streamUrl = fields.streamUrl.value.trim();
  const status = fields.status.value === "published" ? "published" : "draft";
  const validationError = validateTrackForm({
    title,
    streamUrl,
    status,
    cover: fields.cover.value.trim(),
    sourceUrl: fields.sourceUrl.value.trim(),
    duration: fields.duration.value.trim(),
  });
  if (validationError) {
    showNotice("error", validationError);
    return;
  }

  const duplicate = streamUrl && tracks.find(
    (t) => t.streamUrl === streamUrl && String(t.id) !== String(editingId)
  );
  if (duplicate) {
    const ok = window.confirm(
      "این لینک پخش قبلاً برای آهنگ «" + (duplicate.title || "") + "» ثبت شده. باز هم ذخیره شود؟"
    );
    if (!ok) return;
  }

  const sameTitleArtist = tracks.find(
    (t) => String(t.id) !== String(editingId) &&
      String(t.title || "").trim().toLowerCase() === title.toLowerCase() &&
      String(t.artist || "").trim().toLowerCase() === fields.artist.value.trim().toLowerCase() &&
      fields.artist.value.trim()
  );
  if (sameTitleArtist) {
    const ok = window.confirm(
      "آهنگی با همین عنوان و خواننده از قبل هست. باز هم ذخیره شود؟"
    );
    if (!ok) return;
  }

  // guard: source name and source URL entered swapped
  const sourceVal = fields.source.value.trim();
  const sourceUrlVal = fields.sourceUrl.value.trim();
  if (/^https?:\/\//.test(sourceVal) && !/^https?:\/\//.test(sourceUrlVal)) {
    fields.source.value = sourceUrlVal;
    fields.sourceUrl.value = sourceVal;
    showNotice("info", "نام منبع و لینک منبع جابه‌جا وارد شده بودند؛ خودکار درستشان کردم.");
  }

  const now = new Date().toISOString();
  const data = {
    title: title,
    artist: fields.artist.value.trim(),
    album: fields.album.value.trim(),
    genre: fields.genre.value.trim(),
    language: fields.language.value.trim(),
    duration: fields.duration.value.trim(),
    releaseDate: fields.releaseDate.value,
    quality: fields.quality.value.trim(),
    description: fields.description.value.trim(),
    lyrics: fields.lyrics.value.trim(),
    cover: fields.cover.value.trim(),
    source: fields.source.value.trim(),
    sourceUrl: fields.sourceUrl.value.trim(),
    streamUrl: streamUrl,
    status,
    updatedAt: now,
  };

  const previous = tracks.slice();
  if (editingId != null) {
    const index = tracks.findIndex((t) => String(t.id) === String(editingId));
    if (index === -1) {
      showNotice("error", "آهنگ در حال ویرایش پیدا نشد؛ فهرست را تازه کن.");
      return;
    }
    tracks[index] = Object.assign({}, tracks[index], data);
  } else {
    tracks.unshift(Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), createdAt: now }, data));
  }

  els.saveBtn.disabled = true;
  try {
    await saveTracks((editingId != null ? "Update track: " : "Add track: ") + title);
    showNotice("success", "آهنگ ذخیره شد. انتشار سایت حدود یک دقیقه طول می‌کشد.");
    resetForm(editingId == null);
    renderList();
  } catch (err) {
    tracks = previous;
    showNotice("error", "ذخیره ناموفق بود: " + err.message);
  } finally {
    els.saveBtn.disabled = false;
  }
});

/* ---------- list ---------- */

function ensureBulkBar() {
  let bar = document.getElementById("bulkBar");
  if (bar) return bar;
  bar = document.createElement("div");
  bar.id = "bulkBar";
  bar.className = "bulk-bar hidden";
  bar.innerHTML =
    '<span class="bulk-count" id="bulkCount"></span>' +
    '<input class="bulk-genre" id="bulkArtist" type="text" placeholder="خواننده برای انتخاب‌شده‌ها" aria-label="خواننده گروهی">' +
    '<button class="small-btn" type="button" id="bulkArtistBtn">اعمال خواننده</button>' +
    '<input class="bulk-genre" id="bulkGenre" type="text" placeholder="ژانر برای انتخاب‌شده‌ها" aria-label="ژانر گروهی">' +
    '<button class="small-btn" type="button" id="bulkGenreBtn">اعمال ژانر</button>' +
    '<input class="bulk-genre" id="bulkAlbum" type="text" placeholder="آلبوم برای انتخاب‌شده‌ها" aria-label="آلبوم گروهی">' +
    '<button class="small-btn" type="button" id="bulkAlbumBtn">اعمال آلبوم</button>' +
    '<input class="bulk-genre" id="bulkLanguage" type="text" placeholder="زبان برای انتخاب‌شده‌ها" aria-label="زبان گروهی">' +
    '<button class="small-btn" type="button" id="bulkLanguageBtn">اعمال زبان</button>' +
    '<input class="bulk-genre" id="bulkSource" type="text" placeholder="منبع برای انتخاب‌شده‌ها" aria-label="منبع گروهی">' +
    '<button class="small-btn" type="button" id="bulkSourceBtn">اعمال منبع</button>' +
    '<input class="bulk-genre" id="bulkQuality" type="text" placeholder="کیفیت برای انتخاب‌شده‌ها (مثل 320)" aria-label="کیفیت گروهی">' +
    '<button class="small-btn" type="button" id="bulkQualityBtn">اعمال کیفیت</button>' +
    '<input class="bulk-genre" id="bulkRelease" type="date" aria-label="تاریخ انتشار گروهی">' +
    '<button class="small-btn" type="button" id="bulkReleaseBtn">اعمال تاریخ انتشار</button>' +
    '<button class="small-btn" type="button" id="bulkPublishBtn">منتشر کن</button>' +
    '<button class="small-btn" type="button" id="bulkDraftBtn">پیش‌نویس کن</button>' +
    '<button class="small-btn danger" type="button" id="bulkDeleteBtn">حذف انتخاب‌شده‌ها</button>' +
    '<button class="small-btn" type="button" id="bulkClearBtn">لغو انتخاب</button>';
  els.trackList.parentNode.insertBefore(bar, els.trackList);
  document.getElementById("bulkClearBtn").addEventListener("click", () => {
    selectedIds.clear();
    renderList();
  });
  document.getElementById("bulkArtistBtn").addEventListener("click", () => {
    const artist = document.getElementById("bulkArtist").value.trim();
    if (!artist) { showNotice("error", "اول نام خواننده را بنویس."); return; }
    applyBulk((t) => { t.artist = artist; }, "Bulk set artist: " + artist, "خواننده انتخاب‌شده‌ها به‌روز شد.");
  });
  document.getElementById("bulkGenreBtn").addEventListener("click", () => {
    const genre = document.getElementById("bulkGenre").value.trim();
    if (!genre) { showNotice("error", "اول ژانر را بنویس."); return; }
    applyBulk((t) => { t.genre = genre; }, "Bulk set genre: " + genre, "ژانر انتخاب‌شده‌ها به‌روز شد.");
  });
  document.getElementById("bulkAlbumBtn").addEventListener("click", () => {
    const album = document.getElementById("bulkAlbum").value.trim();
    if (!album) { showNotice("error", "اول نام آلبوم را بنویس."); return; }
    applyBulk((t) => { t.album = album; }, "Bulk set album: " + album, "آلبوم انتخاب‌شده‌ها به‌روز شد.");
  });
  document.getElementById("bulkLanguageBtn").addEventListener("click", () => {
    const language = document.getElementById("bulkLanguage").value.trim();
    if (!language) { showNotice("error", "اول زبان را بنویس."); return; }
    applyBulk((t) => { t.language = language; }, "Bulk set language: " + language, "زبان انتخاب‌شده‌ها به‌روز شد.");
  });
  document.getElementById("bulkSourceBtn").addEventListener("click", () => {
    const source = document.getElementById("bulkSource").value.trim();
    if (!source) { showNotice("error", "اول نام منبع را بنویس."); return; }
    applyBulk((t) => { t.source = source; }, "Bulk set source: " + source, "منبع انتخاب‌شده‌ها به‌روز شد.");
  });
  document.getElementById("bulkQualityBtn").addEventListener("click", () => {
    const quality = document.getElementById("bulkQuality").value.trim();
    if (!quality) { showNotice("error", "اول کیفیت را بنویس."); return; }
    applyBulk((t) => { t.quality = quality; }, "Bulk set quality: " + quality, "کیفیت انتخاب‌شده‌ها به‌روز شد.");
  });
  document.getElementById("bulkReleaseBtn").addEventListener("click", () => {
    const release = document.getElementById("bulkRelease").value.trim();
    if (!release) { showNotice("error", "اول تاریخ انتشار را بنویس."); return; }
    applyBulk((t) => { t.releaseDate = release; }, "Bulk set release date: " + release, "تاریخ انتشار انتخاب‌شده‌ها به‌روز شد.");
  });
  document.getElementById("bulkPublishBtn").addEventListener("click", () => {
    const missing = tracks.filter((t) => selectedIds.has(String(t.id)) && !String(t.streamUrl || "").trim()).length;
    if (missing) {
      showNotice("error", missing.toLocaleString("fa-IR") + " مورد از انتخاب‌شده‌ها برای انتشار به لینک پخش نیاز دارند.");
      return;
    }
    applyBulk((t) => { t.status = "published"; }, "Bulk publish", "انتخاب‌شده‌ها منتشر شدند.");
  });
  document.getElementById("bulkDraftBtn").addEventListener("click", () =>
    applyBulk((t) => { t.status = "draft"; }, "Bulk draft", "انتخاب‌شده‌ها پیش‌نویس شدند."));
  document.getElementById("bulkDeleteBtn").addEventListener("click", async () => {
    if (!selectedIds.size) return;
    const ok = window.confirm(selectedIds.size + " آهنگ انتخاب‌شده حذف شود؟ این کار برگشت ندارد.");
    if (!ok) return;
    const previous = JSON.parse(JSON.stringify(tracks));
    const count = selectedIds.size;
    tracks = tracks.filter((t) => !selectedIds.has(String(t.id)));
    if (editingId && selectedIds.has(String(editingId))) resetForm();
    try {
      await saveTracks("Bulk delete (" + count + " tracks)");
      showNotice("success", count + " آهنگ حذف شد. انتشار سایت حدود یک دقیقه طول می‌کشد.");
      selectedIds.clear();
    } catch (err) {
      tracks = previous;
      showNotice("error", "حذف گروهی ناموفق بود: " + err.message);
    }
    renderList();
  });
  return bar;
}
async function applyBulk(mutator, message, successText) {
  if (!selectedIds.size) return;
  const previous = JSON.parse(JSON.stringify(tracks));
  const now = new Date().toISOString();
  let changed = 0;
  tracks.forEach((t) => {
    if (selectedIds.has(String(t.id))) { mutator(t); t.updatedAt = now; changed++; }
  });
  if (!changed) return;
  try {
    await saveTracks(message + " (" + changed + " tracks)");
    showNotice("success", successText + " انتشار سایت حدود یک دقیقه طول می‌کشد.");
    selectedIds.clear();
  } catch (err) {
    tracks = previous;
    showNotice("error", "عملیات گروهی ناموفق بود: " + err.message);
  }
  renderList();
}
function renderBulkBar() {
  const bar = ensureBulkBar();
  bar.classList.toggle("hidden", selectedIds.size === 0);
  const count = document.getElementById("bulkCount");
  if (count) count.textContent = selectedIds.size + " آهنگ انتخاب شده";
}

function renderSelectAll() {
  let bar = document.getElementById("selectAllBar");
  if (!bar) {
    bar = document.createElement("label");
    bar.id = "selectAllBar";
    bar.className = "select-all-bar";
    bar.innerHTML = '<input type="checkbox" id="selectAllBox"> <span id="selectAllLabel"></span>';
    const bulk = ensureBulkBar();
    bulk.parentNode.insertBefore(bar, bulk);
    document.getElementById("selectAllBox").addEventListener("change", (e) => {
      if (e.target.checked) visibleIds.forEach((id) => selectedIds.add(id));
      else visibleIds.forEach((id) => selectedIds.delete(id));
      renderList();
    });
  }
  const box = document.getElementById("selectAllBox");
  const label = document.getElementById("selectAllLabel");
  const selectedVisible = visibleIds.filter((id) => selectedIds.has(id)).length;
  box.checked = visibleIds.length > 0 && selectedVisible === visibleIds.length;
  box.indeterminate = selectedVisible > 0 && selectedVisible < visibleIds.length;
  box.disabled = visibleIds.length === 0;
  if (label) label.textContent = "انتخاب همهٔ آهنگ‌های نمایان (" + visibleIds.length + ")";
}

function renderGenreRename() {
  const select = document.getElementById("genreRenameFrom");
  if (!select) return;
  const counts = {};
  tracks.forEach((t) => {
    const g = String(t.genre || "").trim();
    if (g) counts[g] = (counts[g] || 0) + 1;
  });
  const current = select.value;
  select.innerHTML = Object.keys(counts).sort().map((g) =>
    '<option value="' + escapeHtml(g) + '">' + escapeHtml(g) + " (" + counts[g] + ")</option>").join("");
  if (counts[current]) select.value = current;
}
const genreRenameBtn = document.getElementById("genreRenameBtn");
if (genreRenameBtn) genreRenameBtn.addEventListener("click", async () => {
  const from = document.getElementById("genreRenameFrom").value;
  const to = document.getElementById("genreRenameTo").value.trim();
  if (!from) { showNotice("error", "ژانری برای تغییر نام نیست."); return; }
  if (!to || to === from) { showNotice("error", "نام تازه ژانر را بنویس."); return; }
  const affected = tracks.filter((t) => String(t.genre || "").trim() === from);
  if (!window.confirm("ژانر «" + from + "» در " + affected.length + " آهنگ به «" + to + "» تغییر کند؟")) return;
  const previous = JSON.parse(JSON.stringify(tracks));
  const now = new Date().toISOString();
  affected.forEach((t) => { t.genre = to; t.updatedAt = now; });
  try {
    await saveTracks("Rename genre " + from + " -> " + to + " (" + affected.length + " tracks)");
    showNotice("success", "نام ژانر در " + affected.length + " آهنگ عوض شد. انتشار سایت حدود یک دقیقه طول می‌کشد.");
    document.getElementById("genreRenameTo").value = "";
  } catch (err) {
    tracks = previous;
    showNotice("error", "تغییر نام ژانر ناموفق بود: " + err.message);
  }
  renderList();
});

function renderArtistRename() {
  const select = document.getElementById("artistRenameFrom");
  if (!select) return;
  const counts = {};
  tracks.forEach((t) => {
    const a = String(t.artist || "").trim();
    if (a) counts[a] = (counts[a] || 0) + 1;
  });
  const current = select.value;
  select.innerHTML = Object.keys(counts).sort().map((a) =>
    '<option value="' + escapeHtml(a) + '">' + escapeHtml(a) + " (" + counts[a] + ")</option>").join("");
  if (counts[current]) select.value = current;
}
const artistRenameBtn = document.getElementById("artistRenameBtn");
if (artistRenameBtn) artistRenameBtn.addEventListener("click", async () => {
  const from = document.getElementById("artistRenameFrom").value;
  const to = document.getElementById("artistRenameTo").value.trim();
  if (!from) { showNotice("error", "خواننده‌ای برای تغییر نام نیست."); return; }
  if (!to || to === from) { showNotice("error", "نام تازه خواننده را بنویس."); return; }
  const affected = tracks.filter((t) => String(t.artist || "").trim() === from);
  if (!window.confirm("نام خواننده «" + from + "» در " + affected.length + " آهنگ به «" + to + "» تغییر کند؟")) return;
  const previous = JSON.parse(JSON.stringify(tracks));
  const now = new Date().toISOString();
  affected.forEach((t) => { t.artist = to; t.updatedAt = now; });
  try {
    await saveTracks("Rename artist " + from + " -> " + to + " (" + affected.length + " tracks)");
    showNotice("success", "نام خواننده در " + affected.length + " آهنگ عوض شد. انتشار سایت حدود یک دقیقه طول می‌کشد.");
    document.getElementById("artistRenameTo").value = "";
  } catch (err) {
    tracks = previous;
    showNotice("error", "تغییر نام خواننده ناموفق بود: " + err.message);
  }
  renderList();
});

function renderList() {
  renderGenreRename();
  renderArtistRename();
  const query = els.listSearch.value.trim().toLowerCase();
  const status = els.statusFilter.value;
  const sortMode = els.listSort ? els.listSort.value : "catalog";
  const visible = tracks.filter((t) => {
    if (status === "incomplete") { if (!missingFields(t).length) return false; }
    else if (status === "nocover") { if (String(t.cover || "").trim()) return false; }
    else if (status === "nogenre") { if (String(t.genre || "").trim()) return false; }
    else if (status !== "all" && t.status !== status) return false;
    if (!query) return true;
    return [t.title, t.artist, t.genre, t.source, t.album, t.language, t.description, t.lyrics]
      .some((v) => String(v || "").toLowerCase().includes(query));
  });

  const incomplete = tracks.filter((t) => t.status === "published" && missingFields(t).length);
  const totalSec = tracks.reduce((sum, t) => {
    const parts = String(t.duration || "").split(":").map(Number);
    if (parts.length === 2 && parts.every(Number.isFinite)) return sum + parts[0] * 60 + parts[1];
    if (parts.length === 3 && parts.every(Number.isFinite)) return sum + parts[0] * 3600 + parts[1] * 60 + parts[2];
    return sum;
  }, 0);
  const artistCount = new Set(tracks.map((t) => String(t.artist || "").trim()).filter(Boolean)).size;
  const genreCount = new Set(tracks.map((t) => String(t.genre || "").trim()).filter(Boolean)).size;
  els.listHint.textContent =
    tracks.length === 0
      ? "هنوز آهنگی ثبت نشده. اولین آهنگ را با فرم بالا اضافه کن."
      : tracks.length + " آهنگ ثبت شده؛ " +
        tracks.filter((t) => t.status === "published").length + " منتشرشده؛ " +
        artistCount + " خواننده، " + genreCount + " ژانر، مجموع مدت حدود " +
        Math.round(totalSec / 60) + " دقیقه" +
        (incomplete.length
          ? "؛ " + incomplete.length + " آهنگ منتشرشده اطلاعات ناقص دارد."
          : "؛ اطلاعات همه منتشرشده‌ها کامل است.");

  if (sortMode === "new") visible.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  else if (sortMode === "old") visible.sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")));
  else if (sortMode === "title") visible.sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), "fa"));
  else if (sortMode === "artist") visible.sort((a, b) => String(a.artist || "").localeCompare(String(b.artist || ""), "fa"));
  else if (sortMode === "draft") visible.sort((a, b) => (a.status === "draft" ? 0 : 1) - (b.status === "draft" ? 0 : 1));

  visibleIds = visible.map((t) => String(t.id));
  renderBulkBar();
  renderSelectAll();
  if (visible.length === 0) {
    els.trackList.innerHTML = '<div class="state-box"><div>آهنگی با این فیلتر نیست.</div></div>';
    return;
  }

  els.trackList.innerHTML = visible.map((t) => {
    const published = t.status === "published";
    const ready = Boolean(String(t.streamUrl || "").trim());
    const sourceUrl = String(t.sourceUrl || "").trim();
    return (
      '<div class="admin-row" data-id="' + escapeHtml(t.id) + '">' +
      '<input class="row-check" type="checkbox" data-select="' + escapeHtml(t.id) + '"' +
      (selectedIds.has(String(t.id)) ? " checked" : "") +
      ' aria-label="انتخاب ' + escapeHtml(t.title) + '">' +
      rowCoverHtml(t) +
      '<div class="row-info">' +
      '<div class="row-title">' + escapeHtml(t.title) + "</div>" +
      '<div class="row-sub">' +
      escapeHtml([t.artist, t.source ? "منبع: " + t.source : "",
        String(t.lyrics || "").trim() ? "متن دارد" : "",
        missingFields(t).length ? "ناقص: " + missingFields(t).join("، ") : ""].filter(Boolean).join(" · ")) +
      "</div>" +
      "</div>" +
      '<span class="status-chip ' + (published ? "published" : "draft") + '">' +
      (published ? "منتشرشده" : "پیش‌نویس") +
      "</span>" +
      '<div class="row-actions">' +
      (sortMode === "catalog" && !query && status === "all"
        ? '<button class="small-btn" type="button" data-action="up" aria-label="بردن بالاتر در کاتالوگ"' +
          (tracks.indexOf(t) === 0 ? " disabled" : "") + ">" + ICONS.up + "</button>" +
          '<button class="small-btn" type="button" data-action="down" aria-label="بردن پایین‌تر در کاتالوگ"' +
          (tracks.indexOf(t) === tracks.length - 1 ? " disabled" : "") + ">" + ICONS.down + "</button>"
        : "") +
      (/^https?:\/\/[^\s]+$/.test(sourceUrl)
        ? '<a class="small-btn" href="' + escapeHtml(sourceUrl) + '" target="_blank" rel="noopener noreferrer">صفحهٔ منبع</a>'
        : "") +
      '<button class="small-btn" type="button" data-action="preview"' + (ready ? "" : " disabled") + ">" + ICONS.play + "پیش‌نمایش</button>" +
      '<button class="small-btn" type="button" data-action="toggle"' + (published || ready ? "" : " disabled") + ">" +
      (published ? ICONS.eyeOff + "پیش‌نویس کن" : ICONS.eye + "منتشر کن") +
      "</button>" +
      '<button class="small-btn" type="button" data-action="edit">' + ICONS.edit + "ویرایش</button>" +
      '<button class="small-btn" type="button" data-action="duplicate">تکثیر</button>' +
      (published ? '<button class="small-btn" type="button" data-action="copyLink">کپی لینک عمومی</button>' : "") +
      '<button class="small-btn danger" type="button" data-action="delete">' + ICONS.trash + "حذف</button>" +
      "</div>" +
      "</div>"
    );
  }).join("");

  els.trackList.querySelectorAll("[data-select]").forEach((box) => {
    box.addEventListener("change", () => {
      if (box.checked) selectedIds.add(String(box.getAttribute("data-select")));
      else selectedIds.delete(String(box.getAttribute("data-select")));
      renderBulkBar();
      renderSelectAll();
    });
  });
  els.trackList.querySelectorAll(".admin-row").forEach((row) => {
    const id = row.getAttribute("data-id");
    row.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => handleRowAction(id, btn.getAttribute("data-action"), btn));
    });
  });
}

async function handleRowAction(id, action, btn) {
  const track = tracks.find((t) => String(t.id) === String(id));
  if (!track) return;

  if (action === "preview") {
    startPreview(track);
    return;
  }
  if (action === "edit") {
    fillForm(track);
    return;
  }
  if (action === "copyLink") {
    const url = location.origin + location.pathname.replace(/admin\/?$/, "") + "?track=" + encodeURIComponent(track.id);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url)
        .then(() => showNotice("success", "لینک عمومی آهنگ کپی شد."))
        .catch(() => showNotice("error", url));
    } else showNotice("error", url);
    return;
  }
  if (action === "delete") {
    const ok = window.confirm("آهنگ «" + (track.title || "") + "» حذف شود؟");
    if (!ok) return;
  }

  const previous = tracks.slice();
  if (action === "delete") {
    tracks = tracks.filter((t) => String(t.id) !== String(id));
    if (String(editingId) === String(id)) resetForm();
  } else if (action === "toggle") {
    track.status = track.status === "published" ? "draft" : "published";
    track.updatedAt = new Date().toISOString();
  } else if (action === "up" || action === "down") {
    const i = tracks.indexOf(track);
    const j = i + (action === "up" ? -1 : 1);
    if (j < 0 || j >= tracks.length) return;
    tracks[i] = tracks[j]; tracks[j] = track;
  } else if (action === "duplicate") {
    const copy = JSON.parse(JSON.stringify(track));
    copy.id = "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    copy.title = (track.title || "") + " (کپی)";
    copy.status = "draft";
    copy.createdAt = new Date().toISOString();
    copy.updatedAt = copy.createdAt;
    tracks.splice(tracks.indexOf(track) + 1, 0, copy);
  }

  btn.disabled = true;
  try {
    await saveTracks(
      action === "delete"
        ? "Delete track: " + (track.title || "")
        : action === "duplicate"
          ? "Duplicate track as draft: " + (track.title || "")
          : action === "up" || action === "down"
            ? "Reorder catalog: " + (track.title || "")
          : "Set status " + track.status + ": " + (track.title || "")
    );
    showNotice("success", action === "delete" ? "آهنگ حذف شد." : action === "duplicate" ? "کپی پیش‌نویس ساخته شد؛ ویرایشش کن و منتشر کن." : action === "up" || action === "down" ? "ترتیب کاتالوگ به‌روز شد." : "وضعیت انتشار به‌روز شد.");
    renderList();
  } catch (err) {
    tracks = previous;
    showNotice("error", "عملیات ناموفق بود: " + err.message);
    renderList();
  }
}

const selectVisibleBtn = document.getElementById("selectVisibleBtn");
if (selectVisibleBtn) selectVisibleBtn.addEventListener("click", () => {
  els.trackList.querySelectorAll(".admin-row").forEach((row) =>
    selectedIds.add(String(row.getAttribute("data-id"))));
  renderList();
});
els.listSearch.addEventListener("input", renderList);
els.statusFilter.addEventListener("change", renderList);
if (els.listSort) {
  try {
    const savedSort = localStorage.getItem("om-admin-sort");
    if (savedSort) els.listSort.value = savedSort;
  } catch (e) { /* ignore */ }
  els.listSort.addEventListener("change", () => {
    try { localStorage.setItem("om-admin-sort", els.listSort.value); } catch (e) { /* ignore */ }
    renderList();
  });
}

/* ---------- preview player ---------- */

function setPreviewIcon() {
  const playing = previewTrack && !els.previewAudio.paused && !els.previewAudio.ended;
  els.previewPlayBtn.innerHTML = playing ? ICONS.pause : ICONS.play;
  els.previewPlayBtn.setAttribute("aria-label", playing ? "مکث" : "پخش");
}

function startPreview(track) {
  previewTrack = track;
  els.previewWrap.classList.remove("hidden");
  els.previewError.classList.remove("visible");
  els.previewTitle.textContent = track.title || "";
  els.previewSub.textContent = [track.artist, track.source ? "منبع: " + track.source : ""]
    .filter(Boolean)
    .join(" · ");
  els.previewCoverSlot.innerHTML = track.cover
    ? '<img class="player-cover" src="' + escapeHtml(coverSrc(track.cover)) + '" alt="" onerror="this.style.display=\'none\'">'
    : '<div class="player-cover-fallback" aria-hidden="true">' + ICONS.music + "</div>";
  els.previewProgress.value = 0;
  els.previewElapsed.textContent = "0:00";
  els.previewRemaining.textContent = "-0:00";
  els.previewAudio.src = track.streamUrl;
  els.previewAudio.load();
  const promise = els.previewAudio.play();
  if (promise && promise.catch) {
    promise.catch(() => {
      els.previewErrorText.textContent = "پیش‌نمایش پخش نشد. لینک پخش را بررسی کن.";
      els.previewError.classList.add("visible");
      setPreviewIcon();
    });
  }
  setPreviewIcon();
}

els.previewPlayBtn.addEventListener("click", () => {
  if (!previewTrack) return;
  if (els.previewAudio.paused) {
    els.previewError.classList.remove("visible");
    const promise = els.previewAudio.play();
    if (promise && promise.catch) {
      promise.catch(() => {
        els.previewErrorText.textContent = "پخش ادامه پیدا نکرد. دوباره تلاش کن.";
        els.previewError.classList.add("visible");
      });
    }
  } else {
    els.previewAudio.pause();
  }
});

els.previewRetryBtn.addEventListener("click", () => {
  if (previewTrack) startPreview(previewTrack);
});

els.previewAudio.addEventListener("play", setPreviewIcon);
els.previewAudio.addEventListener("pause", setPreviewIcon);
els.previewAudio.addEventListener("ended", setPreviewIcon);
els.previewAudio.addEventListener("error", () => {
  if (!previewTrack) return;
  els.previewErrorText.textContent = "پیش‌نمایش با خطا روبه‌رو شد. شاید لینک منبع در دسترس نیست.";
  els.previewError.classList.add("visible");
  setPreviewIcon();
});
els.previewAudio.addEventListener("loadedmetadata", () => {
  els.previewRemaining.textContent = "-" + formatTime(els.previewAudio.duration);
});
els.previewAudio.addEventListener("timeupdate", () => {
  if (previewSeeking) return;
  const duration = els.previewAudio.duration;
  if (Number.isFinite(duration) && duration > 0) {
    els.previewProgress.value = (els.previewAudio.currentTime / duration) * 100;
    els.previewRemaining.textContent = "-" + formatTime(duration - els.previewAudio.currentTime);
  }
  els.previewElapsed.textContent = formatTime(els.previewAudio.currentTime);
});
els.previewProgress.addEventListener("input", () => {
  previewSeeking = true;
  const duration = els.previewAudio.duration;
  if (Number.isFinite(duration) && duration > 0) {
    els.previewElapsed.textContent = formatTime((els.previewProgress.value / 100) * duration);
  }
});
els.previewProgress.addEventListener("change", () => {
  const duration = els.previewAudio.duration;
  if (Number.isFinite(duration) && duration > 0) {
    els.previewAudio.currentTime = (els.previewProgress.value / 100) * duration;
  }
  previewSeeking = false;
});

/* ---------- init ---------- */

renderThemeIcon();
setPreviewIcon();
resetForm(false);
restoreFormDraft();

(function autoLogin() {
  let saved = "";
  try { saved = localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { /* ignore */ }
  if (saved) doLogin(saved, true);
})();

/* ---------- auto update ---------- */
if ("serviceWorker" in navigator) {
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("../sw.js", { updateViaCache: "none" })
      .then((reg) => {
        reg.update().catch(() => {});
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") reg.update().catch(() => {});
        });
        setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
      })
      .catch(() => {});
  });
}

/* ---------- catalog backup download ---------- */
(function () {
  var btn = document.getElementById("catalogBackupBtn");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var payload = JSON.stringify({ exportedAt: new Date().toISOString(), tracks: tracks }, null, 2);
    var blob = new Blob([payload], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "open-media-catalog-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  });
})();

/* ---------- catalog health check: stream + cover reachability ---------- */
(function () {
  var btn = document.getElementById("healthCheckBtn");
  var box = document.getElementById("healthResult");
  if (!btn || !box) return;
  function checkAudio(url) {
    return new Promise(function (resolve) {
      if (!url) { resolve(false); return; }
      var audio = new Audio();
      var done = false;
      var finish = function (ok) {
        if (done) return; done = true;
        audio.removeAttribute("src");
        resolve(ok);
      };
      audio.preload = "metadata";
      audio.addEventListener("loadedmetadata", function () { finish(true); });
      audio.addEventListener("error", function () { finish(false); });
      setTimeout(function () { finish(false); }, 9000);
      audio.src = url;
    });
  }
  function checkImage(url) {
    return new Promise(function (resolve) {
      if (!url) { resolve(null); return; }
      var img = new Image();
      var done = false;
      var finish = function (ok) { if (!done) { done = true; resolve(ok); } };
      img.addEventListener("load", function () { finish(true); });
      img.addEventListener("error", function () { finish(false); });
      setTimeout(function () { finish(false); }, 9000);
      img.src = url;
    });
  }
  btn.addEventListener("click", async function () {
    if (!tracks.length) { box.textContent = "آهنگی برای بررسی نیست."; return; }
    btn.disabled = true;
    var problems = [];
    var okCount = 0;
    var byStream = {};
    tracks.forEach(function (t) {
      var url = String(t.streamUrl || "").trim();
      if (!url) return;
      if (!byStream[url]) byStream[url] = [];
      byStream[url].push(t.title || t.id);
    });
    Object.keys(byStream).forEach(function (url) {
      if (byStream[url].length > 1) {
        problems.push("لینک پخش تکراری برای: " + byStream[url].join("، "));
      }
    });
    var byCover = {};
    var byTitleArtist = {};
    tracks.forEach(function (t) {
      var cover = String(t.cover || "").trim();
      if (cover) {
        if (!byCover[cover]) byCover[cover] = [];
        byCover[cover].push(t.title || t.id);
      }
      var key = String(t.title || "").trim().toLowerCase() + "|" +
        String(t.artist || "").trim().toLowerCase();
      if (key !== "|") {
        if (!byTitleArtist[key]) byTitleArtist[key] = [];
        byTitleArtist[key].push((t.title || t.id) + (t.artist ? " — " + t.artist : ""));
      }
    });
    Object.keys(byCover).forEach(function (cover) {
      if (byCover[cover].length > 1) {
        problems.push("کاور تکراری برای: " + byCover[cover].join("، "));
      }
    });
    Object.keys(byTitleArtist).forEach(function (key) {
      if (byTitleArtist[key].length > 1) {
        problems.push("عنوان و خواننده تکراری: " + byTitleArtist[key][0] +
          " (" + byTitleArtist[key].length.toLocaleString("fa-IR") + " بار)");
      }
    });
    for (var i = 0; i < tracks.length; i += 1) {
      var t = tracks[i];
      box.textContent = "در حال بررسی " + (i + 1).toLocaleString("fa-IR") +
        " از " + tracks.length.toLocaleString("fa-IR") + "…";
      var streamOk = await checkAudio(t.streamUrl);
      var coverOk = await checkImage(t.cover);
      if (streamOk && coverOk !== false) okCount += 1;
      if (!streamOk) problems.push("لینک پخش: " + (t.title || t.id));
      if (coverOk === false) problems.push("کاور: " + (t.title || t.id));
    }
    btn.disabled = false;
    box.innerHTML = problems.length
      ? "<strong>" + okCount.toLocaleString("fa-IR") + " آهنگ سالم، " +
        problems.length.toLocaleString("fa-IR") + " مشکل:</strong><br>" +
        problems.map(escapeHtml).join("<br>")
      : "همه " + okCount.toLocaleString("fa-IR") + " آهنگ سالم‌اند؛ لینک پخش و کاورها در دسترس‌اند.";
  });
})();

/* ---------- bulk-fill missing durations from stream metadata ---------- */
(function () {
  var btn = document.getElementById("fillDurationsBtn");
  var box = document.getElementById("healthResult");
  if (!btn || !box) return;
  function probeDuration(url) {
    return new Promise(function (resolve) {
      var audio = new Audio();
      var done = false;
      var finish = function (sec) {
        if (done) return; done = true;
        audio.removeAttribute("src");
        resolve(sec);
      };
      audio.preload = "metadata";
      audio.addEventListener("loadedmetadata", function () {
        finish(Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : null);
      });
      audio.addEventListener("error", function () { finish(null); });
      setTimeout(function () { finish(null); }, 9000);
      audio.src = url;
    });
  }
  btn.addEventListener("click", async function () {
    var missing = tracks.filter(function (t) {
      return !String(t.duration || "").trim() && String(t.streamUrl || "").trim();
    });
    if (!missing.length) { box.textContent = "مدت خالی‌ای نیست؛ همه آهنگ‌ها مدت دارند."; return; }
    btn.disabled = true;
    var filled = [];
    var failed = [];
    for (var i = 0; i < missing.length; i += 1) {
      box.textContent = "در حال خواندن مدت " + (i + 1).toLocaleString("fa-IR") +
        " از " + missing.length.toLocaleString("fa-IR") + "…";
      var sec = await probeDuration(missing[i].streamUrl);
      if (sec) { missing[i].duration = formatTime(sec); filled.push(missing[i]); }
      else failed.push(missing[i].title || missing[i].id);
    }
    if (!filled.length) {
      btn.disabled = false;
      box.textContent = "مدت هیچ‌کدام خوانده نشد؛ چیزی ذخیره نشد.";
      return;
    }
    try {
      await saveTracks("Fill missing durations (" + filled.length + " tracks)");
      renderList();
      box.textContent = "مدت " + filled.length.toLocaleString("fa-IR") + " آهنگ پر و ذخیره شد." +
        (failed.length ? " خوانده نشد: " + failed.join("، ") : "");
    } catch (err) {
      filled.forEach(function (t) { t.duration = ""; });
      box.textContent = "ذخیره مدت‌ها ناموفق بود؛ تغییرها برگشتند.";
    } finally { btn.disabled = false; }
  });
})();

/* ---------- catalog CSV export ---------- */
(function () {
  var btn = document.getElementById("catalogCsvBtn");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var cols = ["id","title","artist","album","genre","language","duration","quality",
      "releaseDate","status","source","sourceUrl","cover","streamUrl","createdAt"];
    var cell = function (v) {
      var text = String(v == null ? "" : v);
      return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
    };
    var lines = [cols.join(",")].concat(tracks.map(function (t) {
      return cols.map(function (c) { return cell(t[c]); }).join(",");
    }));
    var blob = new Blob(["\ufeff" + lines.join("\n") + "\n"], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "open-media-catalog-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  });
})();

/* ---------- catalog restore from JSON backup ---------- */
(function () {
  var btn = document.getElementById("catalogRestoreBtn");
  var mergeBtn = document.getElementById("catalogMergeBtn");
  var input = document.getElementById("catalogRestoreFile");
  if (!btn || !input) return;
  var mergeMode = false;
  btn.addEventListener("click", function () { mergeMode = false; input.click(); });
  if (mergeBtn) mergeBtn.addEventListener("click", function () { mergeMode = true; input.click(); });
  input.addEventListener("change", async function () {
    var file = input.files && input.files[0];
    input.value = "";
    if (!file) return;
    var imported;
    try {
      var parsed = JSON.parse(await file.text());
      imported = Array.isArray(parsed) ? parsed : parsed.tracks;
    } catch (e) { showNotice("error", "فایل پشتیبان خوانا نیست (JSON نامعتبر)."); return; }
    if (!Array.isArray(imported) || !imported.length) {
      showNotice("error", "در فایل پشتیبان آهنگی پیدا نشد."); return;
    }
    var invalid = imported.filter(function (t) {
      if (!t || typeof t !== "object" || !String(t.title || "").trim()) return true;
      var streamUrl = String(t.streamUrl || "").trim();
      return (t.status !== "draft" || streamUrl) && !/^https?:\/\//.test(streamUrl);
    });
    if (invalid.length) {
      showNotice("error", invalid.length.toLocaleString("fa-IR") +
        " آهنگ در فایل پشتیبان عنوان یا لینک پخش معتبر ندارد؛ چیزی عوض نشد.");
      return;
    }
    var ids = new Set();
    imported.forEach(function (t, i) {
      if (!t.id || ids.has(String(t.id))) t.id = "restored-" + Date.now() + "-" + i;
      ids.add(String(t.id));
      if (t.status !== "draft") t.status = "published";
    });
    var previous = tracks;
    if (mergeMode) {
      var existingIds = new Set(tracks.map(function (t) { return String(t.id); }));
      var existingUrls = new Set(tracks.map(function (t) { return String(t.streamUrl || ""); }));
      var catalogKey = function (t) {
        return JSON.stringify([String(t.artist || "").trim().toLowerCase(), String(t.title || "").trim().toLowerCase()]);
      };
      var existingTitles = new Set(tracks.map(catalogKey));
      var fresh = [];
      var skipped = 0;
      imported.forEach(function (t, i) {
        var streamUrl = String(t.streamUrl || "").trim();
        var key = catalogKey(t);
        if (streamUrl ? existingUrls.has(streamUrl) : existingTitles.has(key)) { skipped += 1; return; }
        if (!t.id || existingIds.has(String(t.id))) t.id = "merged-" + Date.now() + "-" + i;
        existingIds.add(String(t.id));
        if (streamUrl) existingUrls.add(streamUrl);
        existingTitles.add(key);
        fresh.push(t);
      });
      if (!fresh.length) {
        showNotice("info", "آهنگ تازه‌ای برای ادغام نبود؛ همه " +
          skipped.toLocaleString("fa-IR") + " آهنگ از قبل در کاتالوگ بودند.");
        return;
      }
      if (!window.confirm(fresh.length.toLocaleString("fa-IR") +
        " آهنگ تازه از پشتیبان به کاتالوگ اضافه شود؟ (" +
        skipped.toLocaleString("fa-IR") + " تکراری رد می‌شود)")) return;
      tracks = fresh.concat(tracks);
      btn.disabled = true;
      if (mergeBtn) mergeBtn.disabled = true;
      try {
        await saveTracks("Merge catalog backup (+" + fresh.length + " tracks)");
        renderList();
        showNotice("success", fresh.length.toLocaleString("fa-IR") +
          " آهنگ تازه ادغام شد؛ " + skipped.toLocaleString("fa-IR") + " تکراری رد شد.");
      } catch (err) {
        tracks = previous;
        renderList();
        showNotice("error", "ادغام ذخیره نشد؛ کاتالوگ قبلی سر جایش ماند.");
      } finally {
        btn.disabled = false;
        if (mergeBtn) mergeBtn.disabled = false;
      }
      return;
    }
    if (!window.confirm("کاتالوگ فعلی (" + tracks.length.toLocaleString("fa-IR") +
      " آهنگ) با پشتیبان (" + imported.length.toLocaleString("fa-IR") +
      " آهنگ) جایگزین شود؟")) return;
    tracks = imported;
    btn.disabled = true;
    try {
      await saveTracks("Restore catalog from backup (" + imported.length + " tracks)");
      renderList();
      showNotice("success", "کاتالوگ از پشتیبان بازگردانی شد: " +
        imported.length.toLocaleString("fa-IR") + " آهنگ.");
    } catch (err) {
      tracks = previous;
      renderList();
      showNotice("error", "بازگردانی ذخیره نشد؛ کاتالوگ قبلی سر جایش ماند.");
    } finally { btn.disabled = false; }
  });
})();
