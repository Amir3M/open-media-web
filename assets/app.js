"use strict";

/* OPEN MEDIA — public player */

const ICONS = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.04 1.04 0 0 0 0-1.76L9.56 4.26A1.03 1.03 0 0 0 8 5.14z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
  source: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9"/><path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7.1 7.1L13 18.1"/></svg>',
  empty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.04 1.04 0 0 0 0-1.76L8.56 4.26A1.03 1.03 0 0 0 7 5.14z"/><rect x="18.5" y="5" width="2.6" height="14" rx="1"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 5.14v13.72c0 .8-.87 1.3-1.56.88L4.94 12.88a1.04 1.04 0 0 1 0-1.76l10.5-6.86A1.03 1.03 0 0 1 17 5.14z"/><rect x="2.9" y="5" width="2.6" height="14" rx="1"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2.5 20h19z"/><path d="M12 10v4M12 17.2v.3"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
  repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
  sleep: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2.5h6"/></svg>',
  queue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h13M4 12h13M4 18h8"/><path d="m17 15 5 3-5 3z" fill="currentColor" stroke="none"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  radio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="19" r="1.9"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c5 0 8.5 4.6 9.5 7a12.6 12.6 0 0 1-2.7 3.4M6.6 6.9A12.4 12.4 0 0 0 2.5 12c1 2.4 4.5 7 9.5 7 1.5 0 2.9-.4 4.1-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  heartFilled: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
};

const els = {
  grid: document.getElementById("trackGrid"),
  genreFilter: document.getElementById("genreFilter"),
  stateBox: document.getElementById("stateBox"),
  topbar: document.querySelector(".topbar"),
  search: document.getElementById("searchInput"),
  searchRow: document.getElementById("searchRow"),
  searchToggle: document.getElementById("searchToggle"),
  searchClear: document.getElementById("searchClear"),
  profile: document.getElementById("statsSection"),
  profileBtn: document.getElementById("profileBtn"),
  profileBack: document.getElementById("profileBack"),
  sectionTitle: document.getElementById("sectionTitle"),
  themeToggle: document.getElementById("themeToggle"),
  audio: document.getElementById("audio"),
  playBtn: document.getElementById("playBtn"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  progress: document.getElementById("progressRange"),
  elapsed: document.getElementById("elapsedLabel"),
  remaining: document.getElementById("remainingLabel"),
  volume: document.getElementById("volumeRange"),
  playerTitle: document.getElementById("playerTitle"),
  playerSub: document.getElementById("playerSub"),
  playerCoverSlot: document.getElementById("playerCoverSlot"),
  playerError: document.getElementById("playerError"),
  playerErrorText: document.getElementById("playerErrorText"),
  playerWrap: document.getElementById("playerWrap"),
  player: document.getElementById("player"),
  miniBtn: document.getElementById("miniBtn"),
  retryBtn: document.getElementById("retryBtn"),
  shuffleBtn: document.getElementById("shuffleBtn"),
  repeatBtn: document.getElementById("repeatBtn"),
  playerFavBtn: document.getElementById("playerFavBtn"),
  sleepBtn: document.getElementById("sleepBtn"),
};

let allTracks = [];
let activeGenre = "";
let activeArtist = "";
let activeAlbum = "";
let sortMode = "catalog";
let searchFavOnly = false;
let displayLimit = 60;
let displaySignature = "";
try { const sm = localStorage.getItem("om-sort"); if (["catalog","new","old","title","artist","short","long","played","recent","release","rating"].includes(sm)) sortMode = sm; } catch (e) {}
let currentTrack = null;
let seeking = false;
let queueIds = [];
let shuffleOn = false;
let repeatMode = "off"; // off | all | one
let playHistory = [];
let playAttempted = false;
let playbackRate = 1;
let abLoop = null; // { id, a, b|null }
let pendingSeek = null; // { id, at } from a shared ?track=&t= link
try { const r = Number(localStorage.getItem("om-rate")); if ([0.75,1,1.25,1.5,2].includes(r)) playbackRate = r; } catch (e) {}
try {
  shuffleOn = localStorage.getItem("om-shuffle") === "1";
  const savedRepeat = localStorage.getItem("om-repeat");
  if (savedRepeat === "all" || savedRepeat === "one") repeatMode = savedRepeat;
} catch (e) { /* ignore */ }
const omSettings = { autoplayNext: true, resume: true, dataSaver: false, endlessSimilar: false, crossfade: false, reduceMotion: false, showNew: true, showRecent: true, showForYou: true, showArtists: true, showAlbums: true };
try {
  omSettings.autoplayNext = localStorage.getItem("om-autoplay-next") !== "0";
  omSettings.resume = localStorage.getItem("om-resume") !== "0";
  omSettings.dataSaver = localStorage.getItem("om-data-saver") === "1";
  omSettings.endlessSimilar = localStorage.getItem("om-endless-similar") === "1";
  omSettings.crossfade = localStorage.getItem("om-crossfade") === "1";
  omSettings.reduceMotion = localStorage.getItem("om-reduce-motion") === "1";
  omSettings.showNew = localStorage.getItem("om-show-new") !== "0";
  omSettings.showRecent = localStorage.getItem("om-show-recent") !== "0";
  omSettings.showForYou = localStorage.getItem("om-show-foryou") !== "0";
  omSettings.showArtists = localStorage.getItem("om-show-artists") !== "0";
  omSettings.showAlbums = localStorage.getItem("om-show-albums") !== "0";
} catch (e) { /* ignore */ }
document.documentElement.classList.toggle("reduce-motion", !!omSettings.reduceMotion);
let textSize = "normal";
try { const ts = localStorage.getItem("om-text-size"); if (["normal","large","xlarge"].includes(ts)) textSize = ts; } catch (e) {}
function applyTextSize() {
  document.documentElement.style.fontSize = textSize === "xlarge" ? "19px" : textSize === "large" ? "17.5px" : "";
}
applyTextSize();

/* ---------- favorites (on-device) ---------- */

const FAV_FILTER = "__fav";
const LATER_FILTER = "__later";
let laterTracks = new Set();
try { const sv = JSON.parse(localStorage.getItem("om-later") || "[]"); if (Array.isArray(sv)) laterTracks = new Set(sv.map(String)); } catch (e) {}
function saveLater() { try { localStorage.setItem("om-later", JSON.stringify(Array.from(laterTracks))); } catch (e) {} }
function laterCount() { return allTracks.filter((t) => laterTracks.has(String(t.id))).length; }
function toggleLater(id) { const k = String(id); const on = !laterTracks.has(k); if (on) laterTracks.add(k); else laterTracks.delete(k); saveLater(); showToast(on ? "به «بعداً گوش بده» اضافه شد" : "از «بعداً گوش بده» حذف شد"); renderGenreFilter(); renderTracks(); }
let trackRatings = {};
try { const rv = JSON.parse(localStorage.getItem("om-ratings") || "{}"); if (rv && typeof rv === "object") trackRatings = rv; } catch (e) {}
function ratingOf(id) { const n = Number(trackRatings[String(id)]); return n >= 1 && n <= 5 ? n : 0; }
function setRating(id, n) { const k = String(id); if (ratingOf(k) === n) delete trackRatings[k]; else trackRatings[k] = n; try { localStorage.setItem("om-ratings", JSON.stringify(trackRatings)); } catch (e) {} showToast(ratingOf(k) ? "امتیاز تو: " + faNum(ratingOf(k)) + " از ۵" : "امتیاز پاک شد"); }
const HIDDEN_FILTER = "__hidden";
let hiddenTracks = new Set();
try { const hv = JSON.parse(localStorage.getItem("om-hidden") || "[]"); if (Array.isArray(hv)) hiddenTracks = new Set(hv.map(String)); } catch (e) {}
function saveHidden() { try { localStorage.setItem("om-hidden", JSON.stringify(Array.from(hiddenTracks))); } catch (e) {} }
function hiddenCount() { return allTracks.filter((t) => hiddenTracks.has(String(t.id))).length; }
function toggleHide(id) {
  const k = String(id);
  const on = !hiddenTracks.has(k);
  if (on) hiddenTracks.add(k); else hiddenTracks.delete(k);
  saveHidden();
  if (!on && activeGenre === HIDDEN_FILTER && hiddenCount() === 0) activeGenre = "";
  renderGenreFilter(); renderTracks();
  showToast(on ? "آهنگ مخفی شد؛ از چیپ «مخفی‌ها» پیداست" : "آهنگ دوباره نمایان شد",
    { label: "برگردان", fn: () => toggleHide(k) });
}
let trackNotes = {};
try { const nv = JSON.parse(localStorage.getItem("om-notes") || "{}"); if (nv && typeof nv === "object") trackNotes = nv; } catch (e) {}
function noteOf(id) { return String(trackNotes[String(id)] || ""); }
function saveNotes() { try { localStorage.setItem("om-notes", JSON.stringify(trackNotes)); } catch (e) {} }
function openNoteEditor(track) {
  openModal(
    '<h3 class="modal-title">یادداشت من</h3>' +
    '<p class="modal-text">' + escapeHtml(track.title) + (track.artist ? " — " + escapeHtml(track.artist) : "") + "</p>" +
    '<textarea class="modal-input modal-textarea" id="noteInput" rows="4" maxlength="500" placeholder="چیزی درباره این آهنگ بنویس… فقط روی همین دستگاه می‌ماند.">' +
    escapeHtml(noteOf(track.id)) + "</textarea>" +
    '<div class="modal-actions">' +
    '<button class="pill-btn secondary" id="modalCancel" type="button">انصراف</button>' +
    '<button class="pill-btn" id="noteSave" type="button">ذخیره یادداشت</button></div>'
  );
  const input = document.getElementById("noteInput");
  input.focus();
  document.getElementById("modalCancel").addEventListener("click", closeModal);
  document.getElementById("noteSave").addEventListener("click", () => {
    const text = input.value.trim().slice(0, 500);
    if (text) trackNotes[String(track.id)] = text; else delete trackNotes[String(track.id)];
    saveNotes();
    closeModal();
    showToast(text ? "یادداشت ذخیره شد" : "یادداشت پاک شد");
    if (sheetTrack && String(sheetTrack.id) === String(track.id) && !sheet.classList.contains("hidden")) openSheet(sheetTrack);
  });
}
let favorites = new Set();
try {
  const saved = JSON.parse(localStorage.getItem("om-favorites") || "[]");
  if (Array.isArray(saved)) favorites = new Set(saved.map(String));
} catch (e) { /* ignore */ }

function saveFavorites() {
  try { localStorage.setItem("om-favorites", JSON.stringify(Array.from(favorites))); } catch (e) { /* ignore */ }
}

function toggleFavorite(id) {
  const key = String(id);
  if (favorites.has(key)) {
    favorites.delete(key);
  } else {
    favorites.add(key);
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }
  }
  saveFavorites();
  renderStats();
  renderForYou();
  renderGenreFilter();
  renderArtists();
  renderTracks();
  renderPlayerFav();
}

function renderPlayerFav() {
  if (!els.playerFavBtn) return;
  const isFav = !!(currentTrack && favorites.has(String(currentTrack.id)));
  els.playerFavBtn.innerHTML = isFav ? ICONS.heartFilled : ICONS.heart;
  els.playerFavBtn.classList.toggle("is-fav", isFav);
  els.playerFavBtn.setAttribute("aria-pressed", String(isFav));
  els.playerFavBtn.setAttribute("aria-label", isFav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها");
  els.playerFavBtn.disabled = !currentTrack;
}

function favoriteCount() {
  return allTracks.filter((t) => favorites.has(String(t.id))).length;
}

/* ---------- followed artists (on-device) ---------- */

const FOLLOW_FILTER = "__followed";
let followedArtists = new Set();
try {
  const savedFollowed = JSON.parse(localStorage.getItem("om-followed-artists") || "[]");
  if (Array.isArray(savedFollowed)) followedArtists = new Set(savedFollowed.map(String));
} catch (e) { /* ignore */ }

function isFollowedArtist(name) {
  return followedArtists.has(String(name || "").trim());
}

function followedTrackCount() {
  return allTracks.filter((t) => isFollowedArtist(t.artist)).length;
}

function toggleFollowArtist(name) {
  const key = String(name || "").trim();
  if (!key) return;
  if (followedArtists.has(key)) {
    followedArtists.delete(key);
  } else {
    followedArtists.add(key);
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }
  }
  try { localStorage.setItem("om-followed-artists", JSON.stringify(Array.from(followedArtists))); } catch (e) { /* ignore */ }
  renderForYou();
  renderGenreFilter();
  renderArtists();
  renderTracks();
}

/* ---------- personal playlists (on-device, with file backup) ---------- */

const PLAYLIST_PREFIX = "__pl:";
let playlists = [];
try {
  const savedPlaylists = JSON.parse(localStorage.getItem("om-playlists") || "[]");
  if (Array.isArray(savedPlaylists)) {
    playlists = savedPlaylists
      .filter((p) => p && p.id && p.name)
      .map((p) => ({
        id: String(p.id),
        name: String(p.name),
        trackIds: Array.isArray(p.trackIds) ? p.trackIds.map(String) : [],
      }));
  }
} catch (e) { /* ignore */ }

function savePlaylists() {
  try { localStorage.setItem("om-playlists", JSON.stringify(playlists)); } catch (e) { /* ignore */ }
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }
}

function activePlaylist() {
  if (!activeGenre.startsWith(PLAYLIST_PREFIX)) return null;
  return playlists.find((p) => p.id === activeGenre.slice(PLAYLIST_PREFIX.length)) || null;
}

function playlistTracks(playlist) {
  const byId = new Map(allTracks.map((t) => [String(t.id), t]));
  return playlist.trackIds.map((id) => byId.get(id)).filter(Boolean);
}

let toastTimer = null;
function showToast(message, action) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerHTML = "";
  const label = document.createElement("span");
  label.textContent = message;
  toast.appendChild(label);
  toast.classList.toggle("has-action", !!(action && action.fn));
  if (action && action.fn) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toast-action";
    btn.textContent = action.label || "برگردان";
    btn.addEventListener("click", () => {
      clearTimeout(toastTimer);
      toast.classList.add("hidden");
      action.fn();
    });
    toast.appendChild(btn);
  }
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), action && action.fn ? 5500 : 2600);
}

function shareLink(title, url) {
  if (navigator.share) {
    navigator.share({ title, text: title + " در OPEN MEDIA", url }).catch(() => {});
  } else if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => showToast("لینک کپی شد")).catch(() => showToast(url));
  } else showToast(url);
}

/* ---------- focus management (sheet + modal) ---------- */
let lastFocusedEl = null;
function lockScroll(on) { document.body.classList.toggle("no-scroll", !!on); }
function trapTab(container, e) {
  if (e.key !== "Tab") return;
  const focusables = Array.from(container.querySelectorAll(
    'button:not([disabled]), a[href], input:not([disabled]), select, [tabindex]:not([tabindex="-1"])'
  )).filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
function rememberFocus() {
  if (document.activeElement && document.activeElement !== document.body) lastFocusedEl = document.activeElement;
}
function restoreFocus() {
  if (lastFocusedEl && document.contains(lastFocusedEl)) lastFocusedEl.focus();
  lastFocusedEl = null;
}

/* modal */
const modal = document.getElementById("modal");
const modalCard = document.getElementById("modalCard");
function openModal(html) {
  if (modal.classList.contains("hidden")) rememberFocus();
  modalCard.innerHTML = html;
  modal.classList.remove("hidden");
  lockScroll(true);
  const input = modalCard.querySelector("input");
  if (input) { input.focus(); input.select(); }
  else { const firstBtn = modalCard.querySelector("button"); if (firstBtn) firstBtn.focus(); }
}
function closeModal() {
  window.__omSuppressCardClick = 0;
  modal.classList.add("hidden");
  modalCard.innerHTML = "";
  if (typeof sheet !== "undefined" && sheet.classList.contains("hidden")) lockScroll(false);
  restoreFocus();
}
if (modal) {
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("keydown", (e) => trapTab(modalCard, e));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      e.preventDefault();
      closeModal();
    }
  });
}

function promptPlaylistName(title, initial, onSave, opts) {
  openModal(
    '<h3 class="modal-title">' + escapeHtml(title) + "</h3>" +
    '<input class="modal-input" id="modalInput" type="text" maxlength="' + ((opts && opts.maxLength) || 60) + '" placeholder="' + escapeHtml((opts && opts.placeholder) || "اسم پلی‌لیست") + '" value="' + escapeHtml(initial || "") + '">' +
    '<div class="modal-actions">' +
    '<button class="pill-btn secondary" id="modalCancel" type="button">انصراف</button>' +
    '<button class="pill-btn" id="modalSave" type="button">ذخیره</button></div>'
  );
  const input = document.getElementById("modalInput");
  const save = () => {
    const name = input.value.trim();
    if (!name && !(opts && opts.allowEmpty)) { input.focus(); return; }
    closeModal();
    onSave(name);
  };
  document.getElementById("modalCancel").addEventListener("click", closeModal);
  document.getElementById("modalSave").addEventListener("click", save);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") save(); });
}

function createPlaylist(name) {
  const playlist = { id: "pl" + Date.now().toString(36), name, trackIds: [] };
  playlists.push(playlist);
  savePlaylists();
  renderPlaylists();
  return playlist;
}

let playlistQuery = "";
function renderPlaylists() {
  const row = document.getElementById("playlistRow");
  if (!row) return;
  const searchWrap = document.getElementById("playlistSearchWrap");
  if (searchWrap) searchWrap.classList.toggle("hidden", playlists.length <= 3 && !playlistQuery);
  const q = normalizeText(playlistQuery).replace(/\s+/g, "");
  const ordered = playlists.slice()
    .filter((p) => !q || normalizeText(p.name).replace(/\s+/g, "").includes(q))
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  const cards = ordered.map((p) => {
    const tracks = playlistTracks(p);
    const coverTracks = tracks.filter((t) => t.cover).slice(0, 4);
    const chosenCover = p.coverTrackId ? tracks.find((t) => String(t.id) === String(p.coverTrackId) && t.cover) : null;
    const cover = chosenCover
      ? '<img src="' + escapeHtml(chosenCover.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.src=\'assets/default-cover.svg\'">'
      : coverTracks.length >= 4
      ? '<span class="playlist-collage">' + coverTracks.map((t) =>
          '<img src="' + escapeHtml(t.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.src=\'assets/default-cover.svg\'">').join("") + "</span>"
      : coverTracks.length
        ? '<img src="' + escapeHtml(coverTracks[0].cover) + '" alt="" loading="lazy" decoding="async" onerror="this.src=\'assets/default-cover.svg\'">'
        : '<img src="assets/default-cover.svg" alt="" loading="lazy" decoding="async">';
    const isActive = activeGenre === PLAYLIST_PREFIX + p.id;
    return '<button class="playlist-card' + (isActive ? " is-active" : "") + '" type="button" data-playlist="' +
      escapeHtml(p.id) + '" aria-pressed="' + isActive + '">' +
      '<span class="playlist-cover">' + cover + "</span>" +
      '<span class="playlist-name">' + escapeHtml(p.name) + "</span>" +
      '<span class="playlist-count">' + (p.pinned ? "سنجاق · " : "") + faNum(tracks.length) + " آهنگ" +
      (() => {
        const plays = tracks.reduce((sum, t) => sum + (Number(listenStats.plays[String(t.id)]) || 0), 0);
        if (plays > 0) return " · " + faNum(plays) + " پخش";
        const total = tracks.reduce((sum, t) => sum + durationSecOf(t), 0);
        return !p.pinned && total > 0 ? " · " + faDuration(total) : "";
      })() + "</span></button>";
  }).join("");
  row.innerHTML = (q && !ordered.length
      ? '<p class="playlist-empty">پلی‌لیستی با این اسم پیدا نشد.</p>' : "") + cards +
    '<button class="playlist-card playlist-new" type="button" id="newPlaylistBtn">' +
    '<span class="playlist-cover playlist-plus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span>' +
    '<span class="playlist-name">پلی‌لیست جدید</span>' +
    '<span class="playlist-count">روی همین دستگاه</span></button>';
  row.querySelectorAll("[data-playlist]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = PLAYLIST_PREFIX + btn.getAttribute("data-playlist");
      activeGenre = activeGenre === value ? "" : value;
      activeArtist = "";
      renderGenreFilter();
      renderPlaylists();
      renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  document.getElementById("newPlaylistBtn").addEventListener("click", () => {
    promptPlaylistName("پلی‌لیست جدید", "", (name) => {
      const playlist = createPlaylist(name);
      activeGenre = PLAYLIST_PREFIX + playlist.id;
      renderGenreFilter();
      renderPlaylists();
      renderTracks();
      showToast("پلی‌لیست «" + name + "» ساخته شد");
    });
  });
  renderPlaylistTools();
}

const playlistSearchInput = document.getElementById("playlistSearch");
if (playlistSearchInput) playlistSearchInput.addEventListener("input", () => {
  playlistQuery = playlistSearchInput.value.trim();
  renderPlaylists();
});

function renderPlaylistTools() {
  const tools = document.getElementById("playlistTools");
  if (!tools) return;
  const playlist = activePlaylist();
  if (!playlist) {
    tools.classList.add("hidden");
    tools.innerHTML = "";
    return;
  }
  tools.classList.remove("hidden");
  tools.innerHTML =
    '<button class="pill-btn" id="plPlayAll" type="button">' + ICONS.play + "پخش پلی‌لیست</button>" +
    '<button class="pill-btn secondary" id="plShuffle" type="button">' + ICONS.shuffle + "تصادفی</button>" +
    '<button class="pill-btn secondary" id="plRename" type="button">تغییر اسم</button>' +
    '<button class="pill-btn secondary" id="plNote" type="button">' + (playlist.note ? "ویرایش یادداشت" : "افزودن یادداشت") + "</button>" +
    '<button class="pill-btn secondary" id="plCover" type="button">کاور پلی‌لیست</button>' +
    (playlist.note ? '<p class="playlist-note">' + escapeHtml(playlist.note) + "</p>" : "") +
    '<button class="pill-btn secondary" id="plDuplicate" type="button">تکثیر</button>' +
    '<button class="pill-btn secondary" id="plShare" type="button">' + ICONS.share + "اشتراک‌گذاری</button>" +
    '<button class="pill-btn secondary" id="plCopyList" type="button">کپی فهرست</button>' +
    '<button class="pill-btn secondary" id="plExportM3u" type="button">خروجی M3U</button>' +
    '<button class="pill-btn secondary" id="plSortTitle" type="button">مرتب‌سازی الفبایی</button>' +
    (new Set(playlist.trackIds.map(String)).size < playlist.trackIds.length
      ? '<button class="pill-btn secondary" id="plDedupe" type="button">حذف تکراری‌ها (' +
        faNum(playlist.trackIds.length - new Set(playlist.trackIds.map(String)).size) + ")</button>"
      : "") +
    '<button class="pill-btn secondary" id="plPin" type="button" aria-pressed="' + !!playlist.pinned + '">' +
    (playlist.pinned ? "برداشتن سنجاق" : "سنجاق بالا") + "</button>" +
    '<button class="pill-btn danger" id="plDelete" type="button">حذف پلی‌لیست</button>';
  document.getElementById("plPlayAll").addEventListener("click", () => {
    const tracks = playlistTracks(playlist);
    if (tracks.length) playList(tracks, false);
    else showToast("این پلی‌لیست هنوز آهنگی ندارد");
  });
  document.getElementById("plPin").addEventListener("click", () => {
    playlist.pinned = !playlist.pinned;
    savePlaylists();
    renderPlaylists();
    showToast(playlist.pinned ? "پلی‌لیست سنجاق شد" : "سنجاق برداشته شد");
  });
  document.getElementById("plShuffle").addEventListener("click", () => {
    const tracks = playlistTracks(playlist);
    if (tracks.length) playList(tracks, true);
    else showToast("این پلی‌لیست هنوز آهنگی ندارد");
  });
  document.getElementById("plRename").addEventListener("click", () => {
    promptPlaylistName("تغییر اسم پلی‌لیست", playlist.name, (name) => {
      playlist.name = name;
      savePlaylists();
      renderPlaylists();
      renderTracks();
    });
  });
  document.getElementById("plNote").addEventListener("click", () => {
    promptPlaylistName("یادداشت پلی‌لیست", playlist.note || "", (note) => {
      playlist.note = note;
      savePlaylists();
      renderPlaylistTools();
      showToast(note ? "یادداشت پلی‌لیست ذخیره شد" : "یادداشت پلی‌لیست پاک شد");
    }, { allowEmpty: true, maxLength: 140, placeholder: "مثلاً برای رانندگی شبانه" });
  });
  document.getElementById("plCover").addEventListener("click", () => {
    const tracks = playlistTracks(playlist).filter((t) => t.cover);
    if (!tracks.length) { showToast("این پلی‌لیست هنوز آهنگی با کاور ندارد"); return; }
    openModal(
      '<h3 class="modal-title">کاور پلی‌لیست</h3>' +
      '<p class="modal-text">یکی از کاورهای آهنگ‌های پلی‌لیست را انتخاب کن، یا بگذار خودکار باشد.</p>' +
      '<div class="cover-pick-grid">' +
      tracks.map((t) =>
        '<button class="cover-pick' + (String(playlist.coverTrackId || "") === String(t.id) ? " is-on" : "") +
        '" type="button" data-cover-track="' + escapeHtml(t.id) + '" aria-label="کاور ' + escapeHtml(t.title) + '">' +
        '<img src="' + escapeHtml(t.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.src=\'assets/default-cover.svg\'">' +
        '<span>' + escapeHtml(t.title) + "</span></button>").join("") +
      "</div>" +
      '<div class="modal-actions">' +
      '<button class="pill-btn secondary" id="coverAuto" type="button">خودکار (کلاژ)</button>' +
      '<button class="pill-btn secondary" id="modalCancel" type="button">بستن</button></div>'
    );
    modalCard.querySelectorAll("[data-cover-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playlist.coverTrackId = btn.getAttribute("data-cover-track");
        savePlaylists(); closeModal(); renderPlaylists();
        showToast("کاور پلی‌لیست انتخاب شد");
      });
    });
    document.getElementById("coverAuto").addEventListener("click", () => {
      delete playlist.coverTrackId;
      savePlaylists(); closeModal(); renderPlaylists();
      showToast("کاور پلی‌لیست خودکار شد");
    });
    document.getElementById("modalCancel").addEventListener("click", closeModal);
  });
  document.getElementById("plDuplicate").addEventListener("click", () => {
    const copy = createPlaylist(playlist.name + " (کپی)");
    copy.trackIds = playlist.trackIds.slice();
    copy.note = playlist.note || "";
    if (playlist.coverTrackId) copy.coverTrackId = playlist.coverTrackId;
    savePlaylists();
    activeGenre = PLAYLIST_PREFIX + copy.id;
    renderGenreFilter();
    renderPlaylists();
    renderTracks();
    showToast("پلی‌لیست تکثیر شد");
  });
  document.getElementById("plShare").addEventListener("click", () => {
    const ids = playlistTracks(playlist).map((t) => t.id).join(",");
    if (!ids) { showToast("پلی‌لیست خالی را نمی‌شود به اشتراک گذاشت"); return; }
    const url = location.origin + location.pathname + "?shared=" +
      encodeURIComponent(playlist.name) + "|" + encodeURIComponent(ids);
    if (navigator.share) {
      navigator.share({ title: playlist.name, text: "پلی‌لیست «" + playlist.name + "» در OPEN MEDIA", url }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => showToast("لینک پلی‌لیست کپی شد")).catch(() => showToast(url));
    } else showToast(url);
  });
  document.getElementById("plCopyList").addEventListener("click", () => {
    const tracks = playlistTracks(playlist);
    if (!tracks.length) { showToast("این پلی‌لیست هنوز آهنگی ندارد"); return; }
    let totalSec = 0;
    const lines = tracks.map((t, i) => {
      const parts = String(t.duration || "").split(":").map(Number);
      if (parts.length === 2 && parts.every(Number.isFinite)) totalSec += parts[0] * 60 + parts[1];
      if (parts.length === 3 && parts.every(Number.isFinite)) totalSec += parts[0] * 3600 + parts[1] * 60 + parts[2];
      return faNum(i + 1) + ". " + t.title + (t.artist ? " — " + t.artist : "");
    });
    const total = totalSec >= 3600
      ? faNum(Math.floor(totalSec / 3600)) + " ساعت و " + faNum(Math.round((totalSec % 3600) / 60)) + " دقیقه"
      : faNum(Math.round(totalSec / 60)) + " دقیقه";
    const text = "پلی‌لیست «" + playlist.name + "» — " + faNum(tracks.length) + " آهنگ، حدود " + total +
      "\n" + lines.join("\n") + "\nOPEN MEDIA";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast("فهرست پلی‌لیست کپی شد"))
        .catch(() => showToast("کپی نشد؛ دوباره تلاش کن"));
    } else if (navigator.share) {
      navigator.share({ title: playlist.name, text }).catch(() => {});
    } else showToast("کپی در این مرورگر ممکن نیست");
  });
  document.getElementById("plExportM3u").addEventListener("click", () => {
    const tracks = playlistTracks(playlist);
    if (!tracks.length) { showToast("این پلی‌لیست هنوز آهنگی ندارد"); return; }
    downloadM3u(tracks, playlist.name);
    showToast("فایل M3U پلی‌لیست دانلود شد");
  });
  document.getElementById("plSortTitle").addEventListener("click", () => {
    const byId = new Map(allTracks.map((t) => [String(t.id), t]));
    playlist.trackIds = playlist.trackIds.slice().sort((a, b) => {
      const ta = byId.get(String(a)); const tb = byId.get(String(b));
      return String((ta && ta.title) || "").localeCompare(String((tb && tb.title) || ""), "fa");
    });
    savePlaylists(); renderTracks();
    showToast("پلی‌لیست الفبایی مرتب شد");
  });
  const dedupeBtn = document.getElementById("plDedupe");
  if (dedupeBtn) dedupeBtn.addEventListener("click", () => {
    const before = playlist.trackIds.slice();
    const seen = new Set();
    playlist.trackIds = playlist.trackIds.filter((id) => {
      const k = String(id);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    const removed = before.length - playlist.trackIds.length;
    savePlaylists(); renderPlaylists(); renderTracks();
    showToast(faNum(removed) + " آهنگ تکراری از پلی‌لیست حذف شد", { label: "برگردان", fn: () => {
      playlist.trackIds = before;
      savePlaylists(); renderPlaylists(); renderTracks();
    } });
  });
  document.getElementById("plDelete").addEventListener("click", () => {
    openModal(
      '<h3 class="modal-title">حذف «' + escapeHtml(playlist.name) + "»؟</h3>" +
      '<p class="modal-text">فقط پلی‌لیست حذف می‌شود؛ آهنگ‌ها سر جایشان می‌مانند.</p>' +
      '<div class="modal-actions">' +
      '<button class="pill-btn secondary" id="modalCancel" type="button">انصراف</button>' +
      '<button class="pill-btn danger" id="modalDelete" type="button">حذف کن</button></div>'
    );
    document.getElementById("modalCancel").addEventListener("click", closeModal);
    document.getElementById("modalDelete").addEventListener("click", () => {
      const deletedAt = playlists.findIndex((p) => p.id === playlist.id);
      const deleted = playlist;
      playlists = playlists.filter((p) => p.id !== playlist.id);
      activeGenre = "";
      savePlaylists();
      closeModal();
      renderGenreFilter();
      renderPlaylists();
      renderTracks();
      showToast("پلی‌لیست «" + deleted.name + "» حذف شد", { label: "برگردان", fn: () => {
        if (!playlists.some((p) => p.id === deleted.id)) {
          playlists.splice(Math.min(Math.max(deletedAt, 0), playlists.length), 0, deleted);
          savePlaylists();
          renderGenreFilter();
          renderPlaylists();
          renderTracks();
        }
      } });
    });
  });
}

function openTrackMenu(track) {
  const isFav = favorites.has(String(track.id));
  const isCurrent = currentTrack && String(currentTrack.id) === String(track.id);
  const item = (action, label) =>
    '<button class="modal-item" type="button" data-menu="' + action + '"><span>' + label + "</span></button>";
  openModal(
    '<h3 class="modal-title">' + escapeHtml(track.title) + "</h3>" +
    (track.artist ? '<p class="modal-text">' + escapeHtml(track.artist) + "</p>" : "") +
    '<div class="menu-rate" role="group" aria-label="امتیاز تو به این آهنگ"><span class="menu-rate-label">امتیاز تو</span>' +
    [1,2,3,4,5].map((n) => '<button class="star-btn' + (n <= ratingOf(track.id) ? " is-on" : "") + '" type="button" data-menu-rate="' + n + '" aria-pressed="' + (n <= ratingOf(track.id)) + '" aria-label="امتیاز ' + n + ' از ۵"><svg viewBox="0 0 24 24" fill="' + (n <= ratingOf(track.id) ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/></svg></button>').join("") +
    "</div>" +
    item("play", isCurrent && !els.audio.paused ? "مکث" : "پخش") +
    item("sheet", "صفحه پخش") +
    item("playlist", "افزودن به پلی‌لیست") +
    item("next", "بعدی پخش شود") +
    item("queue", "افزودن به صف") +
    item("fav", isFav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها") +
    item("later", laterTracks.has(String(track.id)) ? "حذف از «بعداً گوش بده»" : "بعداً گوش بده") +
    item("hide", hiddenTracks.has(String(track.id)) ? "نمایان‌کردن آهنگ" : "مخفی‌کردن آهنگ") +
    item("note", noteOf(track.id) ? "یادداشت من •" : "یادداشت من") +
    (track.artist ? item("artist", "همه آهنگ‌های " + escapeHtml(track.artist)) : "") +
    (track.genre ? item("genre", "آهنگ‌های ژانر " + escapeHtml(track.genre)) : "") +
    (track.genre ? item("radio-genre", "رادیو ژانر " + escapeHtml(track.genre)) : "") +
    (track.artist ? item("radio-artist", "رادیو " + escapeHtml(track.artist)) : "") +
    item("copy", "کپی نام آهنگ") +
    item("share", "اشتراک‌گذاری") +
    '<div class="modal-actions"><button class="pill-btn secondary" id="modalCancel" type="button">بستن</button></div>'
  );
  modalCard.querySelectorAll("[data-menu-rate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setRating(track.id, Number(btn.getAttribute("data-menu-rate")));
      const r = ratingOf(track.id);
      modalCard.querySelectorAll("[data-menu-rate]").forEach((b) => {
        const n = Number(b.getAttribute("data-menu-rate"));
        b.classList.toggle("is-on", n <= r);
        b.setAttribute("aria-pressed", String(n <= r));
        const svg = b.querySelector("svg");
        if (svg) svg.setAttribute("fill", n <= r ? "currentColor" : "none");
      });
    });
  });
  modalCard.querySelectorAll("[data-menu]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-menu");
      if (action === "playlist") { addTrackToPlaylist(track); return; }
      if (action === "note") { openNoteEditor(track); return; }
      closeModal();
      if (action === "play") toggleTrack(track);
      else if (action === "sheet") openSheet(track);
      else if (action === "next") playNextInQueue(track);
      else if (action === "queue") addToQueueEnd(track);
      else if (action === "fav") toggleFavorite(track.id);
      else if (action === "later") toggleLater(track.id);
      else if (action === "hide") toggleHide(track.id);
      else if (action === "share") shareTrack(track);
      else if (action === "radio-genre") {
        const g = String(track.genre || "").trim();
        const pool = allTracks.filter((t) => {
          const tg = String(t.genre || "").trim();
          return tg === g || (tg && genreFamily(tg) === genreFamily(g));
        });
        playList(pool.length ? pool : [track], true);
        showToast("رادیو " + g + " شروع شد");
      }
      else if (action === "radio-artist") {
        const seen = new Set([String(track.id)]);
        const pool = [track];
        allTracks.filter((t) => String(t.artist || "").trim() === String(track.artist || "").trim())
          .concat(similarTracks(track)).forEach((t) => {
            if (!seen.has(String(t.id))) { seen.add(String(t.id)); pool.push(t); }
          });
        playList(pool.slice(0, 30), true);
        showToast("رادیو " + track.artist + " شروع شد");
      }
      else if (action === "copy") {
        const text = (track.artist ? track.artist + " - " : "") + track.title;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast("نام آهنگ کپی شد")).catch(() => showToast(text));
        } else showToast(text);
      }
      else if (action === "genre") {
        activeGenre = String(track.genre || "").trim();
        activeArtist = ""; activeAlbum = "";
        if (els.search) els.search.value = "";
        if (els.searchClear) els.searchClear.classList.add("hidden");
        renderGenreFilter(); renderPlaylists(); renderTracks();
        document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
      }
      else if (action === "artist") {
        activeArtist = String(track.artist || "").trim();
        activeGenre = "";
        if (els.search) els.search.value = "";
        if (els.searchClear) els.searchClear.classList.add("hidden");
        renderGenreFilter(); renderPlaylists(); renderTracks();
        document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
  document.getElementById("modalCancel").addEventListener("click", closeModal);
}

function addTrackToPlaylist(track) {
  const items = playlists.map((p) => {
    const has = p.trackIds.includes(String(track.id));
    return '<button class="modal-item" type="button" data-add-to="' + escapeHtml(p.id) + '">' +
      '<span>' + escapeHtml(p.name) + "</span>" +
      '<span class="modal-item-count">' + (has ? "داخلش هست" : faNum(playlistTracks(p).length) + " آهنگ") + "</span></button>";
  }).join("");
  openModal(
    '<h3 class="modal-title">افزودن به پلی‌لیست</h3>' +
    (items || '<p class="modal-text">هنوز پلی‌لیستی نداری؛ اول یکی بساز.</p>') +
    '<button class="modal-item modal-item-new" type="button" id="modalNewPlaylist">' +
    "<span>پلی‌لیست جدید…</span></button>" +
    '<div class="modal-actions"><button class="pill-btn secondary" id="modalCancel" type="button">بستن</button></div>'
  );
  modalCard.querySelectorAll("[data-add-to]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const playlist = playlists.find((p) => p.id === btn.getAttribute("data-add-to"));
      if (!playlist) return;
      if (playlist.trackIds.includes(String(track.id))) {
        showToast("این آهنگ از قبل در «" + playlist.name + "» هست");
      } else {
        playlist.trackIds.push(String(track.id));
        savePlaylists();
        renderPlaylists();
        renderTracks();
        showToast("به «" + playlist.name + "» اضافه شد");
      }
      closeModal();
    });
  });
  document.getElementById("modalNewPlaylist").addEventListener("click", () => {
    promptPlaylistName("پلی‌لیست جدید", "", (name) => {
      const playlist = createPlaylist(name);
      playlist.trackIds.push(String(track.id));
      savePlaylists();
      renderPlaylists();
      renderTracks();
      showToast("به «" + name + "» اضافه شد");
    });
  });
  document.getElementById("modalCancel").addEventListener("click", closeModal);
}

function moveInActivePlaylist(trackId, dir) {
  const playlist = activePlaylist();
  if (!playlist) return;
  const i = playlist.trackIds.indexOf(String(trackId));
  const j = i + dir;
  if (i < 0 || j < 0 || j >= playlist.trackIds.length) return;
  const tmp = playlist.trackIds[i];
  playlist.trackIds[i] = playlist.trackIds[j];
  playlist.trackIds[j] = tmp;
  savePlaylists();
  renderTracks();
}
function removeFromActivePlaylist(trackId) {
  const playlist = activePlaylist();
  if (!playlist) return;
  const removedAt = playlist.trackIds.indexOf(String(trackId));
  if (removedAt < 0) return;
  playlist.trackIds.splice(removedAt, 1);
  savePlaylists();
  renderPlaylists();
  renderTracks();
  showToast("از «" + playlist.name + "» حذف شد", { label: "برگردان", fn: () => {
    if (!playlist.trackIds.includes(String(trackId))) {
      playlist.trackIds.splice(Math.min(removedAt, playlist.trackIds.length), 0, String(trackId));
      savePlaylists();
      renderPlaylists();
      renderTracks();
    }
  } });
}

function downloadM3u(tracks, name) {
  const lines = ["#EXTM3U", "#PLAYLIST:" + name];
  tracks.forEach((t) => {
    const parts = String(t.duration || "").split(":").map(Number);
    let sec = -1;
    if (parts.length === 2 && parts.every(Number.isFinite)) sec = parts[0] * 60 + parts[1];
    if (parts.length === 3 && parts.every(Number.isFinite)) sec = parts[0] * 3600 + parts[1] * 60 + parts[2];
    lines.push("#EXTINF:" + sec + "," + (t.artist ? t.artist + " - " : "") + t.title);
    lines.push(t.streamUrl || "");
  });
  const blob = new Blob([lines.join("\n") + "\n"], { type: "audio/x-mpegurl" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = (String(name).replace(/[\\/:*?"<>|]/g, "-") || "playlist") + ".m3u";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* backup export / import (playlists + favorites + followed artists) */
function renderBackupStatus() {
  let exported = 0;
  try { exported = Number(localStorage.getItem("om-last-export")); } catch (e) { /* ignore */ }
  const date = new Date(exported);
  const hasBackup = exported > 0 && Number.isFinite(date.getTime());
  const current = hasBackup && Date.now() - exported <= 14 * 86400000;
  const status = document.getElementById("backupStatus");
  status.parentElement.classList.toggle("is-current", current);
  document.getElementById("backupStatusIcon").setAttribute("href", current ? "#icon-check" : "#icon-clock");
  if (!hasBackup) {
    status.textContent = "هنوز پشتیبان نگرفتی";
    return;
  }
  const formatted = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(date);
  status.textContent = "آخرین پشتیبان " + formatted + (current ? "" : "، بیش از دو هفته پیش");
}

function exportBackup() {
  const data = {
    app: "OPEN MEDIA",
    version: 1,
    exportedAt: new Date().toISOString(),
    playlists,
    favorites: Array.from(favorites),
    later: Array.from(laterTracks),
    hidden: Array.from(hiddenTracks),
    notes: Object.assign({}, trackNotes),
    ratings: Object.assign({}, trackRatings),
    followedArtists: Array.from(followedArtists),
    stats: listenStats,
    profile: loadProfile(),
    settings: Object.assign({}, omSettings),
    theme: (() => { try { return localStorage.getItem("om-theme") || "dark"; } catch (e) { return "dark"; } })(),
    textSize,
    recent: recentIds.slice(),
    searches: recentSearches.slice(),
    weeklyGoal: (() => { try { const g = Number(localStorage.getItem("om-weekly-goal")); return [30,60,90,120,180].includes(g) ? g : 60; } catch (e) { return 60; } })(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const profName = (loadProfile().name || "").trim();
  a.download = profName ? "open-media-" + profName.replace(/\s+/g, "-") + ".json" : "open-media-backup.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  try { localStorage.setItem("om-last-export", String(Date.now())); } catch (e) { /* ignore */ }
  showToast("فایل پشتیبان دانلود شد");
  renderBackupStatus();
}

function importBackup(file) {
  file.text().then((text) => {
    const data = JSON.parse(text);
    if (!data || typeof data !== "object") throw new Error("bad file");
    let addedPlaylists = 0;
    if (Array.isArray(data.playlists)) {
      data.playlists.forEach((p) => {
        if (!p || !p.name) return;
        const existing = playlists.find((x) => x.name === String(p.name));
        const ids = Array.isArray(p.trackIds) ? p.trackIds.map(String) : [];
        if (existing) {
          ids.forEach((id) => { if (!existing.trackIds.includes(id)) existing.trackIds.push(id); });
        } else {
          playlists.push({ id: "pl" + Date.now().toString(36) + addedPlaylists, name: String(p.name), trackIds: ids });
          addedPlaylists += 1;
        }
      });
    }
    if (Array.isArray(data.favorites)) data.favorites.forEach((id) => favorites.add(String(id)));
    if (Array.isArray(data.later)) data.later.forEach((id) => laterTracks.add(String(id)));
    if (Array.isArray(data.hidden)) data.hidden.forEach((id) => hiddenTracks.add(String(id)));
    if (data.notes && typeof data.notes === "object") Object.entries(data.notes).forEach(([id, text]) => {
      const clean = String(text || "").trim().slice(0, 500);
      if (clean && !noteOf(id)) trackNotes[String(id)] = clean;
    });
    if (data.ratings && typeof data.ratings === "object") Object.entries(data.ratings).forEach(([id, n]) => { const v = Number(n); if (v >= 1 && v <= 5) trackRatings[String(id)] = Math.max(ratingOf(id), v); });
    if (Array.isArray(data.followedArtists)) data.followedArtists.forEach((n) => followedArtists.add(String(n)));
    if (data.stats && typeof data.stats === "object") {
      if (data.stats.plays && typeof data.stats.plays === "object") {
        Object.entries(data.stats.plays).forEach(([id, n]) => {
          listenStats.plays[String(id)] = Math.max(Number(listenStats.plays[String(id)]) || 0, Number(n) || 0);
        });
      }
      listenStats.seconds = Math.max(listenStats.seconds, Number(data.stats.seconds) || 0);
      if (data.stats.daily && typeof data.stats.daily === "object") {
        if (!listenStats.daily) listenStats.daily = {};
        Object.entries(data.stats.daily).forEach(([day, sec]) => {
          listenStats.daily[day] = Math.max(Number(listenStats.daily[day]) || 0, Number(sec) || 0);
        });
      }
      saveStats(true);
    }
    if (data.profile && typeof data.profile === "object") saveProfile(data.profile);
    if (data.settings && typeof data.settings === "object") {
      const settingKeys = { autoplayNext: "om-autoplay-next", resume: "om-resume", dataSaver: "om-data-saver", endlessSimilar: "om-endless-similar", crossfade: "om-crossfade", reduceMotion: "om-reduce-motion", showNew: "om-show-new", showRecent: "om-show-recent", showForYou: "om-show-foryou", showArtists: "om-show-artists", showAlbums: "om-show-albums" };
      Object.entries(settingKeys).forEach(([key, storageKey]) => {
        if (typeof data.settings[key] === "boolean") {
          omSettings[key] = data.settings[key];
          try { localStorage.setItem(storageKey, omSettings[key] ? "1" : "0"); } catch (e) { /* ignore */ }
        }
      });
      document.documentElement.classList.toggle("reduce-motion", !!omSettings.reduceMotion);
    }
    if (["dark", "light", "auto"].includes(data.theme)) applyThemeChoice(data.theme);
    if (["normal", "large", "xlarge"].includes(data.textSize)) {
      textSize = data.textSize;
      try { localStorage.setItem("om-text-size", textSize); } catch (e) { /* ignore */ }
      applyTextSize();
    }
    if (Array.isArray(data.recent)) {
      data.recent.map(String).reverse().forEach((id) => {
        if (!recentIds.includes(id)) recentIds.unshift(id);
      });
      recentIds = recentIds.slice(0, 20);
      try { localStorage.setItem("om-recent", JSON.stringify(recentIds)); } catch (e) { /* ignore */ }
    }
    if ([30,60,90,120,180].includes(Number(data.weeklyGoal))) {
      try { localStorage.setItem("om-weekly-goal", String(Number(data.weeklyGoal))); } catch (e) { /* ignore */ }
    }
    if (Array.isArray(data.searches)) {
      data.searches.map(String).reverse().forEach((q) => {
        if (q && !recentSearches.includes(q)) recentSearches.unshift(q);
      });
      recentSearches = recentSearches.slice(0, 8);
      try { localStorage.setItem("om-searches", JSON.stringify(recentSearches)); } catch (e) { /* ignore */ }
    }
    savePlaylists();
    saveFavorites();
    saveLater();
    saveHidden();
    saveNotes();
    try { localStorage.setItem("om-ratings", JSON.stringify(trackRatings)); } catch (e) { /* ignore */ }
    try { localStorage.setItem("om-followed-artists", JSON.stringify(Array.from(followedArtists))); } catch (e) { /* ignore */ }
    renderGenreFilter();
    renderArtists();
    renderAlbums();
    renderPlaylists();
    renderStats();
    renderNewest();
    renderRecent();
    renderForYou();
    renderTracks();
    showToast("پشتیبان برگردانده شد");
  }).catch(() => showToast("این فایل پشتیبان معتبر نیست"));
}

function importM3u(file) {
  file.text().then((text) => {
    let name = "پلی‌لیست واردشده";
    const entries = [];
    let pendingTitle = "";
    String(text).split(/\r?\n/).forEach((raw) => {
      const line = raw.trim();
      if (!line) return;
      if (line.startsWith("#PLAYLIST:")) name = line.slice(10).trim() || name;
      else if (line.startsWith("#EXTINF:")) {
        const comma = line.indexOf(",");
        pendingTitle = comma >= 0 ? line.slice(comma + 1).trim() : "";
      } else if (!line.startsWith("#")) {
        entries.push({ url: line, title: pendingTitle });
        pendingTitle = "";
      }
    });
    const byUrl = new Map(allTracks.map((t) => [String(t.streamUrl || "").trim(), t]));
    const matched = [];
    let unmatched = 0;
    entries.forEach((entry) => {
      let track = byUrl.get(entry.url);
      if (!track && entry.title) {
        const wanted = normalizeText(entry.title);
        track = allTracks.find((t) => {
          const full = normalizeText((t.artist || "") + " - " + (t.title || ""));
          const titleOnly = normalizeText(t.title || "");
          return wanted === full || wanted === titleOnly ||
            (titleOnly && wanted.includes(titleOnly));
        });
      }
      if (track && !matched.includes(String(track.id))) matched.push(String(track.id));
      else if (!track) unmatched += 1;
    });
    if (!matched.length) {
      showToast("هیچ آهنگی از این فایل در کاتالوگ پیدا نشد");
      return;
    }
    const playlist = createPlaylist(name);
    playlist.trackIds = matched;
    savePlaylists();
    renderPlaylists();
    showToast("پلی‌لیست «" + name + "» ساخته شد: " + faNum(matched.length) + " آهنگ" +
      (unmatched ? "، " + faNum(unmatched) + " پیدا نشد" : ""));
  }).catch(() => showToast("این فایل M3U خوانده نشد"));
}
const importM3uBtn = document.getElementById("importM3uBtn");
const importM3uFile = document.getElementById("importM3uFile");
if (importM3uBtn && importM3uFile) {
  importM3uBtn.addEventListener("click", () => importM3uFile.click());
  importM3uFile.addEventListener("change", () => {
    if (importM3uFile.files && importM3uFile.files[0]) importM3u(importM3uFile.files[0]);
    importM3uFile.value = "";
  });
}
document.getElementById("exportBtn").addEventListener("click", exportBackup);
document.getElementById("profileBackupBtn").addEventListener("click", exportBackup);
const importBtn = document.getElementById("importBtn");
const importFile = document.getElementById("importFile");
if (importBtn && importFile) {
  importBtn.addEventListener("click", () => importFile.click());
  importFile.addEventListener("change", () => {
    if (importFile.files && importFile.files[0]) importBackup(importFile.files[0]);
    importFile.value = "";
  });
}



/* ---------- listening stats (on-device) ---------- */
let listenStats = { plays: {}, seconds: 0, daily: {}, history: [] };
try {
  const savedStats = JSON.parse(localStorage.getItem("om-stats") || "null");
  if (savedStats && typeof savedStats === "object") {
    listenStats = {
      plays: savedStats.plays && typeof savedStats.plays === "object" ? savedStats.plays : {},
      seconds: Number(savedStats.seconds) || 0,
      daily: savedStats.daily && typeof savedStats.daily === "object" ? savedStats.daily : {},
      history: Array.isArray(savedStats.history) ? savedStats.history : [],
    };
  }
} catch (e) { /* ignore */ }
let statsSaveAt = 0;
function saveStats(force) {
  const now = Date.now();
  if (!force && now - statsSaveAt < 5000) return;
  statsSaveAt = now;
  try { localStorage.setItem("om-stats", JSON.stringify(listenStats)); } catch (e) { /* ignore */ }
}
function totalPlays() {
  return Object.values(listenStats.plays).reduce((sum, n) => sum + (Number(n) || 0), 0);
}
function dayKey(date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") +
    "-" + String(date.getDate()).padStart(2, "0");
}
function weeklyChartHtml() {
  const daily = listenStats.daily || {};
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(); d.setDate(d.getDate() - i);
    days.push({ date: d, sec: Number(daily[dayKey(d)]) || 0, today: i === 0 });
  }
  if (!days.some((d) => d.sec >= 30)) return "";
  const max = Math.max.apply(null, days.map((d) => d.sec).concat([60]));
  const fullDay = new Intl.DateTimeFormat("fa-IR", { weekday: "long" });
  const shortDay = new Intl.DateTimeFormat("fa-IR", { weekday: "narrow" });
  const bars = days.map((d) => {
    const mins = Math.round(d.sec / 60);
    const label = d.today ? "امروز" : fullDay.format(d.date);
    const compact = d.today ? label : shortDay.format(d.date);
    const time = label + "، " + faNum(mins) + " دقیقه";
    const h = Math.max(4, Math.round((d.sec / max) * 100));
    return '<div class="week-col" role="img" aria-label="' + escapeHtml(time) + '" title="' + escapeHtml(time) + '">' +
      '<span class="week-mins">' + (mins ? faNum(mins) : "") + "</span>" +
      '<span class="week-bar-track"><span class="week-bar' + (d.today ? " is-today" : "") +
      '" style="height:' + h + '%"></span></span>' +
      '<span class="week-day"><span class="week-day-full">' + escapeHtml(label) + '</span>' +
      '<span class="week-day-short">' + escapeHtml(compact) + "</span></span></div>";
  }).join("");
  return '<div class="week-chart" aria-label="گوش دادن هفت روز گذشته">' +
    '<div class="week-title">۷ روز گذشته (دقیقه)</div><div class="week-bars">' + bars + "</div></div>";
}
function renderStats() {
  const box = document.getElementById("statsBox");
  const plays = totalPlays();
  if (!plays && listenStats.seconds < 30) {
    box.innerHTML = '<p class="profile-empty"><span class="metric-icon">' +
      '<svg class="ui-icon" aria-hidden="true"><use href="#icon-headphones"/></svg></span>' +
      'بعد از پخش اولین آهنگ، آمار شنیدنت اینجا نمایش داده می‌شه.</p>';
    return;
  }
  const byId = new Map(allTracks.map((t) => [String(t.id), t]));
  let topTrack = null; let topCount = 0;
  Object.entries(listenStats.plays).forEach(([id, n]) => {
    if (byId.has(id) && Number(n) > topCount) { topTrack = byId.get(id); topCount = Number(n); }
  });
  const artistPlays = {};
  Object.entries(listenStats.plays).forEach(([id, n]) => {
    const t = byId.get(id);
    if (t && t.artist) artistPlays[t.artist] = (artistPlays[t.artist] || 0) + (Number(n) || 0);
  });
  const topArtist = Object.entries(artistPlays).sort((a, b) => b[1] - a[1])[0] || null;
  const genrePlays = {};
  Object.entries(listenStats.plays).forEach(([id, n]) => {
    const t = byId.get(id);
    const g = t ? String(t.genre || "").trim() : "";
    if (g) genrePlays[g] = (genrePlays[g] || 0) + (Number(n) || 0);
  });
  const topGenres = Object.entries(genrePlays).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const timeLabel = faDuration(listenStats.seconds);
  const nowTs = Date.now();
  const periodTop = (days) => {
    const counts = {};
    (listenStats.history || []).forEach((e) => {
      if (nowTs - e.ts <= days * 86400000) counts[e.id] = (counts[e.id] || 0) + 1;
    });
    return Object.entries(counts).filter(([id]) => byId.has(id)).sort((a, b) => b[1] - a[1]).slice(0, 5);
  };
  const periodHtml = [["هفته", 7], ["ماه", 30], ["سال", 365]].map(([label, days]) => {
    const top = periodTop(days);
    if (!top.length) return "";
    return '<div class="period-top"><h4>بیشترین شنیده‌شده‌های ' + label + '</h4><ol>' +
      top.map(([id, n]) => { const t = byId.get(id);
        return "<li><strong>" + escapeHtml(t.title) + "</strong>" +
          (t.artist ? " — " + escapeHtml(t.artist) : "") + " (" + faNum(n) + " بار)</li>"; }).join("") +
      "</ol></div>";
  }).join("");
  /* listening streak + weekly goal (from on-device daily seconds) */
  const dailySec = listenStats.daily || {};
  let streak = 0;
  for (let i = 0; i < 35; i += 1) {
    const d = new Date(); d.setDate(d.getDate() - i);
    if ((Number(dailySec[dayKey(d)]) || 0) >= 60) streak += 1;
    else if (i === 0) continue; /* today not counted yet, streak can end yesterday */
    else break;
  }
  let weekSec = 0;
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(); d.setDate(d.getDate() - i);
    weekSec += Number(dailySec[dayKey(d)]) || 0;
  }
  const weekMins = Math.floor(weekSec / 60);
  let goalMins = 60;
  try { const g = Number(localStorage.getItem("om-weekly-goal")); if ([30,60,90,120,180].includes(g)) goalMins = g; } catch (e) {}
  const goalPct = Math.min(100, Math.round((weekMins / goalMins) * 100));
  const goalHtml = weekSec >= 30
    ? '<div class="goal-box"><div class="goal-head"><span>هدف هفته: ' + faNum(goalMins) +
      ' دقیقه</span><span>' + faNum(weekMins) + ' از ' + faNum(goalMins) + ' دقیقه</span></div>' +
      '<div class="goal-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
      goalPct + '" aria-label="پیشرفت هدف هفتگی"><span class="goal-fill" style="width:' + goalPct + '%"></span></div>' +
      (streak >= 2 ? '<p class="goal-streak">' + faNum(streak) + ' روز پشت سر هم گوش دادی</p>' : "") +
      (goalPct >= 100 ? '<p class="goal-streak">هدف این هفته کامل شد</p>' : "") +
      '<button class="tool-btn goal-change" id="goalChangeBtn" type="button">تغییر هدف</button></div>'
    : "";
  const weekdayNames = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"];
  const weekdayCounts = [0, 0, 0, 0, 0, 0, 0];
  (listenStats.history || []).forEach((e) => {
    const d = new Date(e.ts);
    if (Number.isFinite(d.getTime())) weekdayCounts[d.getDay()] += 1;
  });
  const weekdayTotal = weekdayCounts.reduce((a, b) => a + b, 0);
  const weekdayMax = Math.max.apply(null, weekdayCounts.concat([1]));
  const bestWeekday = weekdayTotal >= 5
    ? weekdayNames[weekdayCounts.indexOf(Math.max.apply(null, weekdayCounts))] : "";
  const weekdayHtml = weekdayTotal >= 5
    ? '<div class="goal-box"><div class="goal-head"><span>روزهای گوش دادن تو</span>' +
      '<span>بیشتر: ' + bestWeekday + '</span></div>' +
      '<div class="weekday-bars" role="img" aria-label="بیشترین گوش دادن در ' + bestWeekday + '">' +
      [6, 0, 1, 2, 3, 4, 5].map((day) =>
        '<span class="weekday-col"><span class="weekday-bar" style="height:' +
        Math.max(8, Math.round((weekdayCounts[day] / weekdayMax) * 100)) + '%"></span>' +
        '<span class="weekday-label">' + weekdayNames[day].slice(0, 2) + "</span></span>").join("") +
      "</div></div>"
    : "";
  const hourBuckets = [["صبح", 0], ["ظهر", 0], ["عصر", 0], ["شب", 0]];
  (listenStats.history || []).forEach((e) => {
    const h = new Date(e.ts).getHours();
    if (!Number.isFinite(h)) return;
    hourBuckets[h >= 5 && h < 12 ? 0 : h >= 12 && h < 17 ? 1 : h >= 17 && h < 22 ? 2 : 3][1] += 1;
  });
  const hourTotal = hourBuckets.reduce((a, b) => a + b[1], 0);
  const hourMax = Math.max.apply(null, hourBuckets.map((b) => b[1]).concat([1]));
  const bestHour = hourTotal >= 5 ? hourBuckets.slice().sort((a, b) => b[1] - a[1])[0][0] : "";
  const hourHtml = hourTotal >= 5
    ? '<div class="goal-box"><div class="goal-head"><span>ساعت‌های گوش دادن تو</span>' +
      '<span>بیشتر: ' + bestHour + '</span></div>' +
      '<div class="weekday-bars" role="img" aria-label="بیشترین گوش دادن در ' + bestHour + '">' +
      hourBuckets.map(([label, n]) =>
        '<span class="weekday-col"><span class="weekday-bar" style="height:' +
        Math.max(8, Math.round((n / hourMax) * 100)) + '%"></span>' +
        '<span class="weekday-label">' + label + " · " + faNum(n) + "</span></span>").join("") +
      "</div></div>"
    : "";
  /* monthly recap (last 30 days, on-device history) */
  const monthHist = (listenStats.history || []).filter((e) => nowTs - e.ts <= 30 * 86400000 && byId.has(String(e.id)));
  let monthSec = 0; let activeDays = 0;
  for (let i = 0; i < 30; i += 1) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const s = Number(dailySec[dayKey(d)]) || 0;
    monthSec += s;
    if (s >= 60) activeDays += 1;
  }
  const monthArtists = new Set(); const monthGenres = new Set(); const monthCounts = {};
  monthHist.forEach((e) => {
    const t = byId.get(String(e.id));
    if (t.artist) monthArtists.add(t.artist);
    if (t.genre) monthGenres.add(t.genre);
    monthCounts[e.id] = (monthCounts[e.id] || 0) + 1;
  });
  const monthTop = Object.entries(monthCounts).sort((a, b) => b[1] - a[1])[0] || null;
  const monthTopTrack = monthTop ? byId.get(String(monthTop[0])) : null;
  const recapText = monthHist.length >= 5
    ? "خلاصه ماه من در OPEN MEDIA: " + faNum(monthHist.length) + " بار پخش، " +
      faNum(monthArtists.size) + " خواننده" +
      (monthGenres.size ? "، " + faNum(monthGenres.size) + " ژانر" : "") +
      (monthSec >= 60 ? "، حدود " + faNum(Math.round(monthSec / 60)) + " دقیقه گوش دادن" : "") +
      (activeDays ? " در " + faNum(activeDays) + " روز" : "") +
      (monthTopTrack ? ". پرپخش‌ترین: «" + monthTopTrack.title + "»" +
        (monthTopTrack.artist ? " از " + monthTopTrack.artist : "") : "")
    : "";
  const recapHtml = recapText
    ? '<div class="goal-box"><div class="goal-head"><span>خلاصه ماه تو</span>' +
      '<span>۳۰ روز گذشته</span></div>' +
      '<p class="goal-streak" style="margin:0 0 10px">' + escapeHtml(recapText) + "</p>" +
      '<button class="tool-btn" id="recapShareBtn" type="button">اشتراک‌گذاری خلاصه ماه</button></div>'
    : "";
  box.innerHTML =
    '<div class="stats-grid">' +
    '<div class="stat-tile"><span class="metric-icon">' + ICONS.play + '</span>' +
    '<span class="stat-value">' + faNum(plays) + '</span><span class="stat-label">بار پخش</span></div>' +
    '<div class="stat-tile"><span class="metric-icon is-warm">' +
    '<svg class="ui-icon" aria-hidden="true"><use href="#icon-headphones"/></svg></span>' +
    '<span class="stat-value">' + timeLabel + '</span><span class="stat-label">گوش دادن</span></div>' +
    '<div class="stat-tile"><span class="metric-icon">' + ICONS.heart + '</span>' +
    '<span class="stat-value">' + faNum(favorites.size ? favoriteCount() : 0) + '</span><span class="stat-label">علاقه‌مندی</span></div>' +
    "</div>" + weeklyChartHtml() + goalHtml + recapHtml + weekdayHtml + hourHtml +
    (topGenres.length
      ? '<div class="fav-genres"><span class="fav-genres-label">ژانرهای محبوب تو:</span>' +
        topGenres.map(([g, n]) =>
          '<button class="similar-artist-chip" type="button" data-fav-genre="' + escapeHtml(g) + '">' +
          escapeHtml(g) + " · " + faNum(n) + " بار</button>").join("") + "</div>"
      : "") +
    periodHtml +
    ((listenStats.history || []).length
      ? '<button class="tool-btn history-export" id="historyExportBtn" type="button">خروجی تاریخچه گوش دادن (CSV)</button>'
      : "") +
    (topTrack
      ? '<button class="stat-top" id="statTopBtn" type="button">' + ICONS.play +
        '<span class="stat-top-text">پرپخش‌ترین: <strong>' + escapeHtml(topTrack.title) + "</strong>" +
        (topTrack.artist ? " — " + escapeHtml(topTrack.artist) : "") +
        " (" + faNum(topCount) + " بار)</span></button>"
      : "");
  if (topArtist) {
    box.innerHTML += '<button class="stat-top" id="statArtistBtn" type="button">' + ICONS.music +
      '<span class="stat-top-text">پرشنونده‌ترین خواننده: <strong>' + escapeHtml(topArtist[0]) +
      "</strong> (" + faNum(topArtist[1]) + " بار)</span></button>";
  }
  const topList = Object.entries(listenStats.plays)
    .map(([id, n]) => ({ track: byId.get(id), n: Number(n) || 0 }))
    .filter((x) => x.track && x.n > 0)
    .sort((a, b) => b.n - a.n).slice(0, 5);
  if (topList.length >= 2) {
    box.innerHTML += '<div class="top-list"><div class="week-title">پُرپخش‌ترین‌های تو</div>' +
      topList.map((x, i) =>
        '<button class="top-row" type="button" data-top-id="' + escapeHtml(x.track.id) + '">' +
        '<span class="top-rank">' + faNum(i + 1) + "</span>" +
        '<span class="top-text"><span class="top-title">' + escapeHtml(x.track.title) + "</span>" +
        '<span class="top-artist">' + escapeHtml(x.track.artist || "") + "</span></span>" +
        '<span class="top-count">' + faNum(x.n) + " بار</span></button>").join("") + "</div>";
    box.querySelectorAll("[data-top-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const track = byId.get(btn.getAttribute("data-top-id"));
        if (!track) return;
        queueIds = topList.map((x) => x.track.id);
        playTrack(track, { keepQueue: true });
      });
    });
  }
  /* attach after all innerHTML appends, which would otherwise drop listeners */
  if (topArtist) {
    const artistBtn = document.getElementById("statArtistBtn");
    if (artistBtn) artistBtn.addEventListener("click", () => showProfileTracks(topArtist[0], ""));
  }
  box.querySelectorAll("[data-fav-genre]").forEach((btn) => {
    btn.addEventListener("click", () => showProfileTracks("", btn.getAttribute("data-fav-genre")));
  });
  const topBtn = document.getElementById("statTopBtn");
  if (topBtn && topTrack) topBtn.addEventListener("click", () => playTrack(topTrack));
  const goalBtn = document.getElementById("goalChangeBtn");
  if (goalBtn) goalBtn.addEventListener("click", () => {
    const goals = [30, 60, 90, 120, 180];
    const next = goals[(goals.indexOf(goalMins) + 1) % goals.length];
    try { localStorage.setItem("om-weekly-goal", String(next)); } catch (e) {}
    showToast("هدف هفته شد " + faNum(next) + " دقیقه");
    renderStats();
  });
  const recapBtn = document.getElementById("recapShareBtn");
  if (recapBtn) recapBtn.addEventListener("click", () => {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      navigator.share({ title: "خلاصه ماه من", text: recapText, url }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(recapText + "\n" + url)
        .then(() => showToast("خلاصه ماه کپی شد"))
        .catch(() => showToast("کپی نشد؛ دوباره تلاش کن"));
    } else showToast(recapText);
  });
  const histBtn = document.getElementById("historyExportBtn");
  if (histBtn) histBtn.addEventListener("click", () => {
    const esc = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
    const rows = [["تاریخ و ساعت", "آهنگ", "خواننده", "ژانر"].join(",")];
    (listenStats.history || []).slice().reverse().forEach((e) => {
      const t = byId.get(String(e.id));
      if (!t) return;
      rows.push([esc(new Date(e.ts).toLocaleString("fa-IR")), esc(t.title), esc(t.artist || ""), esc(t.genre || "")].join(","));
    });
    const blob = new Blob(["\ufeff" + rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "open-media-history.csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    showToast("تاریخچه دانلود شد");
  });
}

/* ---------- for you: personal mix + discovery (on-device signals) ---------- */
function mixTracks() {
  const favGenres = new Set(allTracks.filter((t) => favorites.has(String(t.id)))
    .map((t) => String(t.genre || "").trim()).filter(Boolean));
  return allTracks.map((t) => {
    let score = Math.random() * 2;
    if (favorites.has(String(t.id))) score += 3;
    if (isFollowedArtist(t.artist)) score += 2;
    score += Math.min(3, Number(listenStats.plays[String(t.id)]) || 0);
    if (recentIds.includes(String(t.id))) score += 1;
    if (favGenres.has(String(t.genre || "").trim())) score += 1;
    return { t, score };
  }).sort((a, b) => b.score - a.score).slice(0, 20).map((x) => x.t);
}
function discoverTracks() {
  const favGenres = new Set(allTracks.filter((t) => favorites.has(String(t.id)) || isFollowedArtist(t.artist))
    .map((t) => String(t.genre || "").trim()).filter(Boolean));
  const fresh = allTracks.filter((t) => !favorites.has(String(t.id)) &&
    !(Number(listenStats.plays[String(t.id)]) > 0));
  const pool = fresh.length >= 3 ? fresh : allTracks.filter((t) => !favorites.has(String(t.id)));
  return pool.map((t) => ({ t, score: Math.random() * 2 + (favGenres.has(String(t.genre || "").trim()) ? 2 : 0) }))
    .sort((a, b) => b.score - a.score).slice(0, 20).map((x) => x.t);
}
function topPlayedTracks() {
  return allTracks
    .map((t) => ({ t, n: Number(listenStats.plays[String(t.id)]) || 0 }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 20)
    .map((x) => x.t);
}
function unheardTracks() {
  return allTracks.filter((t) => !(Number(listenStats.plays[String(t.id)]) > 0));
}
function becauseListened() {
  const top = topPlayedTracks();
  for (const seed of top) {
    const similar = similarTracks(seed);
    const fresh = similar.filter((t) => !(Number(listenStats.plays[String(t.id)]) > 0));
    const tracks = (fresh.length >= 2 ? fresh : similar).slice(0, 20);
    if (tracks.length >= 2) return { seed, tracks };
  }
  return null;
}
function weeklyMixTracks() {
  const byId = new Map(allTracks.map((t) => [String(t.id), t]));
  const counts = {};
  (listenStats.history || []).forEach((e) => {
    if (Date.now() - e.ts <= 7 * 86400000 && byId.has(String(e.id))) {
      counts[String(e.id)] = (counts[String(e.id)] || 0) + 1;
    }
  });
  const played = Object.entries(counts).sort((a, b) => b[1] - a[1])
    .map(([id]) => byId.get(id)).filter(Boolean);
  if (played.length < 2) return [];
  const seen = new Set(played.map((t) => String(t.id)));
  const weekGenres = new Set(played.map((t) => String(t.genre || "").trim()).filter(Boolean));
  const fill = allTracks.filter((t) => !seen.has(String(t.id)) &&
    (weekGenres.has(String(t.genre || "").trim()) || favorites.has(String(t.id))))
    .sort((a, b) => (Number(listenStats.plays[String(b.id)]) || 0) -
      (Number(listenStats.plays[String(a.id)]) || 0));
  return played.concat(fill).slice(0, 20);
}
function playList(tracks, shuffle) {
  if (!tracks.length) return;
  queueIds = tracks.map((t) => t.id);
  if (shuffle && !shuffleOn) els.shuffleBtn.click();
  if (!shuffle && shuffleOn) els.shuffleBtn.click();
  playTrack(shuffle ? tracks[Math.floor(Math.random() * tracks.length)] : tracks[0], { keepQueue: true });
}
function renderForYou() {
  const section = document.getElementById("forYouSection");
  const box = document.getElementById("forYouBox");
  if (!section || !box) return;
  const hasSignals = favoriteCount() > 0 || followedArtists.size > 0 || totalPlays() > 0 || recentIds.length > 0;
  if (!allTracks.length || !omSettings.showForYou) {
    section.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  section.classList.remove("hidden");
  /* deterministic daily pick: same track for everyone all day, changes tomorrow */
  const dayNumber = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const daily = allTracks[((dayNumber % allTracks.length) + allTracks.length) % allTracks.length];
  box.innerHTML =
    '<button class="foryou-card foryou-daily" id="dailyBtn" type="button">' +
    '<span class="foryou-daily-cover">' +
    (daily.cover
      ? '<img src="' + escapeHtml(daily.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.src=\'assets/default-cover.svg\'">'
      : '<img src="assets/default-cover.svg" alt="" loading="lazy" decoding="async">') +
    '</span><span class="foryou-daily-text"><span class="foryou-sub">پیشنهاد امروز</span>' +
    '<span class="foryou-title">' + escapeHtml(daily.title) + '</span>' +
    '<span class="foryou-sub">' + escapeHtml(daily.artist || "") + '</span></span>' +
    '<span class="foryou-daily-play">' + ICONS.play + '</span></button>' +
    (hasSignals && allTracks.length >= 3
      ? '<button class="foryou-card" id="mixBtn" type="button">' + ICONS.shuffle +
        '<span class="foryou-title">میکس تو</span><span class="foryou-sub">از علاقه‌مندی‌ها و خواننده‌هایت</span></button>' +
        '<button class="foryou-card" id="discoverBtn" type="button">' + ICONS.music +
        '<span class="foryou-title">کشف کن</span><span class="foryou-sub">آهنگ‌هایی که هنوز نشنیدی</span></button>'
      : "") +
    (topPlayedTracks().length >= 2
      ? '<button class="foryou-card" id="smartTopBtn" type="button">' + ICONS.play +
        '<span class="foryou-title">پرپخش‌ترین‌ها</span><span class="foryou-sub">پلی‌لیست هوشمند · ' +
        faNum(topPlayedTracks().length) + ' آهنگ</span></button>'
      : "") +
    (totalPlays() > 0 && unheardTracks().length
      ? '<button class="foryou-card" id="smartUnheardBtn" type="button">' + ICONS.music +
        '<span class="foryou-title">نشنیده‌ها</span><span class="foryou-sub">پلی‌لیست هوشمند · ' +
        faNum(unheardTracks().length) + ' آهنگ</span></button>'
      : "") +
    (weeklyMixTracks().length >= 2
      ? '<button class="foryou-card" id="weeklyMixBtn" type="button">' + ICONS.shuffle +
        '<span class="foryou-title">میکس هفته تو</span><span class="foryou-sub">از گوش‌دادن‌های ۷ روز گذشته · ' +
        faNum(weeklyMixTracks().length) + ' آهنگ</span></button>'
      : "") +
    (becauseListened()
      ? '<button class="foryou-card foryou-because" id="becauseBtn" type="button">' + ICONS.music +
        '<span class="foryou-title">چون گوش دادی به «' + escapeHtml(becauseListened().seed.title) + '»</span>' +
        '<span class="foryou-sub">' + faNum(becauseListened().tracks.length) +
        ' آهنگ مشابه از همان حال‌وهوا</span></button>'
      : "");
  const smartLists = [];
  if (hasSignals && allTracks.length >= 3) {
    smartLists.push(["mix", "میکس تو"], ["discover", "کشف کن"]);
  }
  if (topPlayedTracks().length >= 2) smartLists.push(["top", "پرپخش‌ترین‌ها"]);
  if (totalPlays() > 0 && unheardTracks().length) smartLists.push(["unheard", "نشنیده‌ها"]);
  if (weeklyMixTracks().length >= 2) smartLists.push(["weekly", "میکس هفته تو"]);
  if (becauseListened()) smartLists.push(["because", "چون گوش دادی"]);
  if (smartLists.length) {
    box.innerHTML += '<div class="smart-save-row"><span class="fav-genres-label">ذخیره به‌صورت پلی‌لیست:</span>' +
      smartLists.map(([key, label]) =>
        '<button class="similar-artist-chip" type="button" data-smart-save="' + key + '">' +
        escapeHtml(label) + "</button>").join("") + "</div>";
    box.querySelectorAll("[data-smart-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-smart-save");
        const names = { mix: "میکس تو", discover: "کشف کن", top: "پرپخش‌ترین‌ها",
          unheard: "نشنیده‌ها", because: "چون گوش دادی", weekly: "میکس هفته تو" };
        const tracks = key === "weekly" ? weeklyMixTracks()
          : key === "mix" ? mixTracks()
          : key === "discover" ? discoverTracks()
          : key === "top" ? topPlayedTracks()
          : key === "unheard" ? unheardTracks()
          : (becauseListened() ? becauseListened().tracks : []);
        if (!tracks.length) { showToast("اینجا هنوز آهنگی نیست"); return; }
        let name = names[key] || "پلی‌لیست هوشمند";
        if (playlists.some((p) => p.name === name)) {
          let n = 2;
          while (playlists.some((p) => p.name === name + " " + faNum(n))) n += 1;
          name = name + " " + faNum(n);
        }
        const playlist = createPlaylist(name);
        playlist.trackIds = tracks.map((t) => String(t.id));
        savePlaylists();
        renderPlaylists();
        showToast("پلی‌لیست «" + name + "» با " + faNum(tracks.length) + " آهنگ ذخیره شد");
      });
    });
  }
  document.getElementById("dailyBtn").addEventListener("click", () => playTrack(daily));
  const mixBtn = document.getElementById("mixBtn");
  if (mixBtn) mixBtn.addEventListener("click", () => {
    playList(mixTracks(), true);
    showToast("میکس تو شروع شد");
  });
  const smartTopBtn = document.getElementById("smartTopBtn");
  if (smartTopBtn) smartTopBtn.addEventListener("click", () => {
    playList(topPlayedTracks(), false);
    showToast("پرپخش‌ترین‌ها شروع شد");
  });
  const smartUnheardBtn = document.getElementById("smartUnheardBtn");
  if (smartUnheardBtn) smartUnheardBtn.addEventListener("click", () => {
    playList(unheardTracks(), true);
    showToast("نشنیده‌ها شروع شد");
  });
  const becauseBtn = document.getElementById("becauseBtn");
  if (becauseBtn) becauseBtn.addEventListener("click", () => {
    const rec = becauseListened();
    if (rec) { playList(rec.tracks, true); showToast("پیشنهاد مشابه شروع شد"); }
  });
  const weeklyMixBtn = document.getElementById("weeklyMixBtn");
  if (weeklyMixBtn) weeklyMixBtn.addEventListener("click", () => {
    playList(weeklyMixTracks(), true);
    showToast("میکس هفته تو شروع شد");
  });
  const discoverBtn = document.getElementById("discoverBtn");
  if (discoverBtn) discoverBtn.addEventListener("click", () => {
    playList(discoverTracks(), true);
    showToast("کشف آهنگ‌های تازه شروع شد");
  });
}

/* ---------- recently played + resume (on-device) ---------- */
let recentIds = [];
try {
  const savedRecent = JSON.parse(localStorage.getItem("om-recent") || "[]");
  if (Array.isArray(savedRecent)) recentIds = savedRecent.map(String);
} catch (e) { /* ignore */ }

let trackPositions = {};
try {
  const savedPos = JSON.parse(localStorage.getItem("om-positions") || "{}");
  if (savedPos && typeof savedPos === "object") trackPositions = savedPos;
} catch (e) { /* ignore */ }
function savedPosition(id) {
  const pos = trackPositions[String(id)];
  if (!pos) return 0;
  const t = Number(pos.t) || 0; const d = Number(pos.d) || 0;
  return t > 10 && (!d || t < d - 15) ? t : 0;
}
function noteRecent(track) {
  const id = String(track.id);
  recentIds = [id].concat(recentIds.filter((x) => x !== id)).slice(0, 20);
  try { localStorage.setItem("om-recent", JSON.stringify(recentIds)); } catch (e) { /* ignore */ }
  renderRecent();
}

const clearRecentBtn = document.getElementById("clearRecentBtn");
if (clearRecentBtn) clearRecentBtn.addEventListener("click", () => {
  const previousRecent = recentIds.slice();
  recentIds = [];
  try { localStorage.removeItem("om-recent"); } catch (e) { /* ignore */ }
  renderRecent();
  renderForYou();
  showToast("اخیراً گوش دادی پاک شد", { label: "برگردان", fn: () => {
    recentIds = previousRecent;
    try { localStorage.setItem("om-recent", JSON.stringify(recentIds)); } catch (e) { /* ignore */ }
    renderRecent();
    renderForYou();
  } });
});
const playRecentBtn = document.getElementById("playRecentBtn");
if (playRecentBtn) playRecentBtn.addEventListener("click", () => {
  const byId = new Map(allTracks.map((t) => [String(t.id), t]));
  const tracks = recentIds.map((id) => byId.get(id)).filter(Boolean);
  if (tracks.length) playList(tracks, false);
});
function renderRecent() {
  const section = document.getElementById("recentSection");
  const row = document.getElementById("recentRow");
  if (!section || !row) return;
  const byId = new Map(allTracks.map((t) => [String(t.id), t]));
  const tracks = recentIds.map((id) => byId.get(id)).filter(Boolean).slice(0, 12);
  if (!tracks.length || !omSettings.showRecent) {
    section.classList.add("hidden");
    row.innerHTML = "";
    return;
  }
  section.classList.remove("hidden");
  row.innerHTML = tracks.map((t) =>
    '<span class="recent-wrap">' +
    '<button class="playlist-card" type="button" data-recent="' + escapeHtml(t.id) + '">' +
    '<span class="playlist-cover">' +
    (t.cover
      ? '<img src="' + escapeHtml(t.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.src=\'assets/default-cover.svg\'">'
      : '<img src="assets/default-cover.svg" alt="" loading="lazy" decoding="async">') +
    "</span>" +
    (savedPosition(t.id) && trackPositions[String(t.id)] && trackPositions[String(t.id)].d
      ? '<span class="recent-progress"><span style="width:' +
        Math.min(100, Math.round((savedPosition(t.id) / trackPositions[String(t.id)].d) * 100)) + '%"></span></span>'
      : "") +
    '<span class="playlist-name">' + escapeHtml(t.title) + "</span>" +
    '<span class="playlist-count">' + escapeHtml(t.artist || "") + "</span></button>" +
    '<button class="recent-remove" type="button" data-recent-remove="' + escapeHtml(t.id) +
    '" aria-label="حذف از اخیراً گوش دادی"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>'
  ).join("");
  row.querySelectorAll("[data-recent-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-recent-remove");
      const index = recentIds.indexOf(id);
      if (index === -1) return;
      recentIds.splice(index, 1);
      try { localStorage.setItem("om-recent", JSON.stringify(recentIds)); } catch (e) { /* ignore */ }
      renderRecent();
      showToast("از اخیراً گوش دادی حذف شد", {
        label: "برگردان",
        fn: () => {
          recentIds.splice(Math.min(index, recentIds.length), 0, id);
          try { localStorage.setItem("om-recent", JSON.stringify(recentIds)); } catch (e) { /* ignore */ }
          renderRecent();
        },
      });
    });
  });
  row.querySelectorAll("[data-recent]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const track = allTracks.find((t) => String(t.id) === btn.getAttribute("data-recent"));
      if (track) playTrack(track);
    });
  });
}

function newestTracks() {
  return allTracks.slice().sort((a, b) =>
    String(b.createdAt || "").localeCompare(String(a.createdAt || ""))).slice(0, 10);
}
function renderNewest() {
  const section = document.getElementById("newSection");
  const row = document.getElementById("newRow");
  if (!section || !row) return;
  const tracks = newestTracks();
  if (tracks.length < 3 || !omSettings.showNew) {
    section.classList.add("hidden");
    row.innerHTML = "";
    return;
  }
  section.classList.remove("hidden");
  row.innerHTML = tracks.map((t) =>
    '<button class="playlist-card" type="button" data-new="' + escapeHtml(t.id) + '">' +
    '<span class="playlist-cover">' +
    (t.cover
      ? '<img src="' + escapeHtml(t.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.src=\'assets/default-cover.svg\'">'
      : '<img src="assets/default-cover.svg" alt="" loading="lazy" decoding="async">') +
    "</span>" +
    '<span class="playlist-name">' + escapeHtml(t.title) + "</span>" +
    '<span class="playlist-count">' + escapeHtml(t.artist || "") + "</span></button>"
  ).join("");
  row.querySelectorAll("[data-new]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const list = newestTracks();
      const track = list.find((t) => String(t.id) === btn.getAttribute("data-new"));
      if (!track) return;
      queueIds = list.map((t) => t.id);
      playTrack(track, { keepQueue: true });
    });
  });
  const playBtn = document.getElementById("playNewBtn");
  if (playBtn) playBtn.onclick = () => playList(newestTracks(), false);
}

let lastSaveAt = 0;
function saveLastPosition() {
  if (!currentTrack) return;
  const now = Date.now();
  if (now - lastSaveAt < 4000) return;
  lastSaveAt = now;
  const t = Math.floor(els.audio.currentTime || 0);
  const d = Number.isFinite(els.audio.duration) ? Math.floor(els.audio.duration) : 0;
  try {
    localStorage.setItem("om-last", JSON.stringify({ id: String(currentTrack.id), time: t }));
    if (t > 10 && (!d || t < d - 15)) trackPositions[String(currentTrack.id)] = { t, d };
    else delete trackPositions[String(currentTrack.id)];
    const keys = Object.keys(trackPositions);
    if (keys.length > 100) keys.slice(0, keys.length - 100).forEach((k) => delete trackPositions[k]);
    localStorage.setItem("om-positions", JSON.stringify(trackPositions));
  } catch (e) { /* ignore */ }
}

function restoreLastTrack() {
  let last = null;
  try { last = JSON.parse(localStorage.getItem("om-last") || "null"); } catch (e) { /* ignore */ }
  if (!last || !last.id || currentTrack) return;
  const track = allTracks.find((t) => String(t.id) === String(last.id));
  if (!track) return;
  currentTrack = track;
  queueIds = allTracks.map((t) => t.id);
  updateSkipButtons();
  preloadNextTrack();
  updateMediaSession(track);
  els.playerWrap.classList.remove("hidden");
  updatePlayerInfo(track);
  els.audio.src = track.streamUrl;
  els.audio.load();
  const seekTo = Number(last.time) || 0;
  if (seekTo > 5) {
    els.audio.addEventListener("loadedmetadata", function onMeta() {
      els.audio.removeEventListener("loadedmetadata", onMeta);
      if (Number.isFinite(els.audio.duration) && seekTo < els.audio.duration - 5) {
        els.audio.currentTime = seekTo;
      }
    });
  }
  setPlayIcon();
  renderTracks();
}


/* ---------- artist view (exact filter + header) ---------- */
function renderArtistTools() {
  const box = document.getElementById("artistTools");
  if (!box) return;
  if (!activeArtist) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  const tracks = allTracks.filter((t) => String(t.artist || "").trim() === activeArtist);
  if (!tracks.length) { activeArtist = ""; box.classList.add("hidden"); box.innerHTML = ""; return; }
  const withCover = tracks.find((t) => t.cover);
  const avatar = withCover
    ? '<img src="' + escapeHtml(withCover.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.outerHTML=\'<span class=&quot;artist-initial&quot;>' + escapeHtml(activeArtist.charAt(0)) + '</span>\'">'
    : '<span class="artist-initial">' + escapeHtml(activeArtist.charAt(0)) + "</span>";
  const followed = isFollowedArtist(activeArtist);
  const genres = [...new Set(tracks.map((t) => String(t.genre || "").trim()).filter(Boolean))];
  const families = new Set(genres.map((g) => genreFamily(g)).filter((f) => f >= 0));
  const similarArtists = [...new Set(allTracks
    .filter((t) => {
      const a = String(t.artist || "").trim();
      if (!a || a === activeArtist) return false;
      const g = String(t.genre || "").trim();
      return genres.includes(g) || (g && families.has(genreFamily(g)));
    })
    .map((t) => String(t.artist).trim()))].slice(0, 6);
  box.classList.remove("hidden");
  box.innerHTML =
    '<span class="artist-hero-avatar">' + avatar + "</span>" +
    '<span class="artist-hero-text"><span class="artist-hero-name">' + escapeHtml(activeArtist) + "</span>" +
    '<span class="artist-hero-sub">' + faNum(tracks.length) + " آهنگ" +
    (tracks.reduce((sum, t) => sum + durationSecOf(t), 0)
      ? " · " + faDuration(tracks.reduce((sum, t) => sum + durationSecOf(t), 0)) : "") +
    (genres.length ? " · " + escapeHtml(genres.slice(0, 3).join("، ")) : "") + "</span></span>" +
    '<span class="artist-hero-actions">' +
    '<button class="pill-btn" id="artistPlayAll" type="button">' + ICONS.play + "پخش همه</button>" +
    '<button class="pill-btn secondary" id="artistShuffle" type="button">' + ICONS.shuffle + "تصادفی</button>" +
    '<button class="pill-btn secondary" id="artistRadio" type="button">' + ICONS.radio + "رادیو خواننده</button>" +
    '<button class="artist-follow' + (followed ? " is-on" : "") + '" id="artistFollow" type="button" aria-pressed="' + followed + '">' +
    (followed ? ICONS.check + "دنبال می‌کنی" : "دنبال کن") + "</button>" +
    '<button class="pill-btn secondary" id="artistAddPlaylist" type="button">افزودن همه به پلی‌لیست</button>' +
    '<button class="pill-btn secondary" id="artistShare" type="button">' + ICONS.share + "اشتراک‌گذاری</button>" +
    '<button class="pill-btn secondary" id="artistClear" type="button">همه آهنگ‌ها</button></span>' +
    (similarArtists.length
      ? '<span class="similar-artists"><span class="similar-artists-label">خواننده‌های مشابه:</span>' +
        similarArtists.map((a) => '<button class="similar-artist-chip" type="button" data-similar-artist="' +
          escapeHtml(a) + '">' + escapeHtml(a) + "</button>").join("") + "</span>"
      : "");
  document.getElementById("artistPlayAll").addEventListener("click", () => {
    playList(visibleTracks().length ? visibleTracks() : tracks, false);
  });
  document.getElementById("artistShuffle").addEventListener("click", () => {
    playList(tracks, true);
    showToast("پخش تصادفی " + activeArtist);
  });
  document.getElementById("artistRadio").addEventListener("click", () => {
    const seen = new Set();
    const pool = [];
    const push = (t) => { if (!seen.has(String(t.id))) { seen.add(String(t.id)); pool.push(t); } };
    tracks.forEach(push);
    allTracks.filter((t) => similarArtists.includes(String(t.artist || "").trim())).forEach(push);
    allTracks.filter((t) => {
      const g = String(t.genre || "").trim();
      return g && (genres.includes(g) || families.has(genreFamily(g)));
    }).forEach(push);
    if (pool.length < 3) allTracks.forEach(push);
    playList(pool.slice(0, 30), true);
    showToast("رادیو " + activeArtist + " شروع شد");
  });
  document.getElementById("artistFollow").addEventListener("click", () => toggleFollowArtist(activeArtist));
  document.getElementById("artistAddPlaylist").addEventListener("click", addVisibleToPlaylist);
  document.getElementById("artistShare").addEventListener("click", () => {
    shareLink(activeArtist, location.origin + location.pathname +
      "?artist=" + encodeURIComponent(activeArtist));
  });
  box.querySelectorAll("[data-similar-artist]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeArtist = btn.getAttribute("data-similar-artist");
      activeGenre = "";
      renderGenreFilter(); renderPlaylists(); renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  document.getElementById("artistClear").addEventListener("click", () => {
    activeArtist = "";
    renderGenreFilter(); renderPlaylists(); renderTracks();
  });
}

/* ---------- genre radio ---------- */
function addVisibleToPlaylist() {
  const tracks = visibleTracks();
  if (!tracks.length) { showToast("اینجا هنوز آهنگی نیست"); return; }
  const items = playlists.map((p) =>
    '<button class="modal-item" type="button" data-bulk-add="' + escapeHtml(p.id) + '">' +
    "<span>" + escapeHtml(p.name) + '</span><span class="modal-item-count">' +
    faNum(playlistTracks(p).length) + " آهنگ</span></button>").join("");
  openModal('<h3 class="modal-title">افزودن ' + faNum(tracks.length) + ' آهنگ به…</h3>' +
    (items || '<p class="modal-text">هنوز پلی‌لیستی نداری؛ اول یکی بساز.</p>') +
    '<button class="modal-item modal-item-new" type="button" id="bulkNewPlaylist">+ پلی‌لیست جدید</button>' +
    '<div class="modal-actions"><button class="pill-btn secondary" id="modalCancel" type="button">بستن</button></div>');
  const finish = (playlist) => {
    let added = 0;
    tracks.forEach((t) => {
      if (!playlist.trackIds.includes(String(t.id))) { playlist.trackIds.push(String(t.id)); added++; }
    });
    savePlaylists();
    closeModal();
    renderPlaylists();
    showToast(added ? faNum(added) + " آهنگ به «" + playlist.name + "» اضافه شد" : "همه‌شان از قبل داخلش بودند");
  };
  modalCard.querySelectorAll("[data-bulk-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = playlists.find((x) => x.id === btn.getAttribute("data-bulk-add"));
      if (p) finish(p);
    });
  });
  document.getElementById("bulkNewPlaylist").addEventListener("click", () => {
    promptPlaylistName("پلی‌لیست جدید", "", (name) => finish(createPlaylist(name)));
  });
  document.getElementById("modalCancel").addEventListener("click", closeModal);
}

function renderGenreTools() {
  const tools = document.getElementById("genreTools");
  if (!tools) return;
  const isGenre = activeGenre && activeGenre !== FAV_FILTER && activeGenre !== FOLLOW_FILTER && activeGenre !== LATER_FILTER &&
    activeGenre !== HIDDEN_FILTER && !activeGenre.startsWith(PLAYLIST_PREFIX);
  const isFav = activeGenre === FAV_FILTER;
  const isFollow = activeGenre === FOLLOW_FILTER;
  const isLater = activeGenre === LATER_FILTER;
  const isHiddenView = activeGenre === HIDDEN_FILTER;
  if (!isGenre && !isFav && !isFollow && !isLater && !isHiddenView && !activeAlbum) {
    tools.classList.add("hidden");
    tools.innerHTML = "";
    return;
  }
  tools.classList.remove("hidden");
  if (isHiddenView) {
    tools.innerHTML =
      '<button class="pill-btn" id="unhideAllBtn" type="button">' + ICONS.eyeOff +
      "نمایان‌کردن همه مخفی‌ها (" + faNum(hiddenCount()) + ")</button>";
    document.getElementById("unhideAllBtn").addEventListener("click", () => {
      const before = Array.from(hiddenTracks);
      hiddenTracks.clear();
      saveHidden();
      activeGenre = "";
      renderGenreFilter(); renderTracks();
      showToast("همه آهنگ‌های مخفی نمایان شدند", { label: "برگردان", fn: () => {
        hiddenTracks = new Set(before); saveHidden(); renderGenreFilter(); renderTracks();
      } });
    });
    return;
  }
  if (activeAlbum && !isGenre && !isFav && !isFollow && !isLater) {
    tools.innerHTML =
      '<button class="pill-btn" id="albumPlayAll" type="button">' + ICONS.play +
      "پخش آلبوم</button>" +
      '<button class="pill-btn secondary" id="albumShuffle" type="button">' + ICONS.shuffle +
      "تصادفی</button>" +
      '<button class="pill-btn secondary" id="albumShareBtn" type="button">' + ICONS.share +
      "اشتراک‌گذاری</button>" +
      '<button class="pill-btn secondary" id="albumClear" type="button">همه آهنگ‌ها</button>';
    document.getElementById("albumPlayAll").addEventListener("click", () => {
      const tracks = visibleTracks();
      if (tracks.length) playList(tracks, false);
    });
    document.getElementById("albumShuffle").addEventListener("click", () => {
      const tracks = visibleTracks();
      if (tracks.length) playList(tracks, true);
    });
    document.getElementById("albumShareBtn").addEventListener("click", () => {
      shareLink("آلبوم " + activeAlbum, location.origin + location.pathname +
        "?album=" + encodeURIComponent(activeAlbum));
    });
    document.getElementById("albumClear").addEventListener("click", () => {
      activeAlbum = "";
      renderAlbums(); renderTracks();
    });
    return;
  }
  if (isGenre) {
    tools.innerHTML =
      '<button class="pill-btn" id="genreRadioBtn" type="button">' + ICONS.shuffle +
      "رادیو " + escapeHtml(activeGenre) + "</button>" +
      '<button class="pill-btn secondary" id="bulkAddBtn" type="button">افزودن همه به پلی‌لیست</button>' +
      '<button class="pill-btn secondary" id="genreShareBtn" type="button">' + ICONS.share + "اشتراک‌گذاری</button>";
    document.getElementById("bulkAddBtn").addEventListener("click", addVisibleToPlaylist);
    document.getElementById("genreShareBtn").addEventListener("click", () => {
      shareLink(activeGenre, location.origin + location.pathname +
        "?genre=" + encodeURIComponent(activeGenre));
    });
    document.getElementById("genreRadioBtn").addEventListener("click", () => {
      const tracks = visibleTracks();
      if (!tracks.length) return;
      playList(tracks, true);
      showToast("رادیو " + activeGenre + " شروع شد");
    });
    const similarGenres = Array.from(new Set(allTracks.map((t) => String(t.genre || "").trim()).filter(Boolean)))
      .filter((g) => g !== activeGenre && genreFamily(g) === genreFamily(activeGenre));
    if (similarGenres.length) {
      const wrap = document.createElement("div");
      wrap.className = "similar-genres";
      wrap.innerHTML = '<span class="similar-genres-label">ژانرهای مشابه:</span>' +
        similarGenres.map((g) => '<button class="similar-artist-chip" type="button" data-similar-genre="' +
          escapeHtml(g) + '">' + escapeHtml(g) + "</button>").join("");
      tools.appendChild(wrap);
      wrap.querySelectorAll("[data-similar-genre]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeGenre = btn.getAttribute("data-similar-genre");
          activeArtist = ""; activeAlbum = "";
          renderGenreFilter(); renderPlaylists(); renderTracks();
          document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }
    return;
  }
  const label = isFav ? "علاقه‌مندی‌ها" : isLater ? "بعداً گوش بده" : "خواننده‌های من";
  tools.innerHTML =
    '<button class="pill-btn" id="filterPlayAll" type="button">' + ICONS.play +
    "پخش " + label + "</button>" +
    '<button class="pill-btn secondary" id="filterShuffle" type="button">' + ICONS.shuffle +
    "تصادفی</button>" +
    '<button class="pill-btn secondary" id="bulkAddBtn" type="button">افزودن همه به پلی‌لیست</button>' +
    '<button class="pill-btn secondary" id="filterShare" type="button">' + ICONS.share + "اشتراک‌گذاری</button>" +
    '<button class="pill-btn secondary" id="filterM3u" type="button">خروجی M3U</button>';
  document.getElementById("bulkAddBtn").addEventListener("click", addVisibleToPlaylist);
  document.getElementById("filterM3u").addEventListener("click", () => {
    const tracks = visibleTracks();
    if (!tracks.length) { showToast("اینجا هنوز آهنگی نیست"); return; }
    downloadM3u(tracks, label);
    showToast("فایل M3U دانلود شد");
  });
  document.getElementById("filterShare").addEventListener("click", () => {
    const tracks = visibleTracks();
    if (!tracks.length) { showToast("اینجا هنوز آهنگی نیست"); return; }
    const url = location.origin + location.pathname + "?shared=" +
      encodeURIComponent(label) + "|" + encodeURIComponent(tracks.map((t) => t.id).join(","));
    if (navigator.share) {
      navigator.share({ title: label, text: label + " در OPEN MEDIA", url }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => showToast("لینک کپی شد")).catch(() => showToast(url));
    } else showToast(url);
  });
  document.getElementById("filterPlayAll").addEventListener("click", () => {
    const tracks = visibleTracks();
    if (tracks.length) playList(tracks, false);
    else showToast("اینجا هنوز آهنگی نیست");
  });
  document.getElementById("filterShuffle").addEventListener("click", () => {
    const tracks = visibleTracks();
    if (tracks.length) playList(tracks, true);
    else showToast("اینجا هنوز آهنگی نیست");
  });
}

/* greeting by local time (Spotify-style home banner) */
(function setGreeting() {
  const el = document.getElementById("featuredGreeting");
  if (!el) return;
  const h = new Date().getHours();
  el.dataset.base = h < 5 ? "شب بخیر" : h < 11 ? "صبح بخیر" : h < 14 ? "ظهر بخیر" : h < 19 ? "عصر بخیر" : "شب بخیر";
  el.textContent = el.dataset.base;
})();

/* ---------- theme ---------- */

function renderThemeIcon() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  document.querySelector('meta[name="theme-color"]').content = isLight ? "#f2f5ef" : "#0e1516";
  els.themeToggle.innerHTML = isLight ? ICONS.moon : ICONS.sun;
  els.themeToggle.setAttribute("aria-label", isLight ? "تم تیره" : "تم روشن");
  els.themeToggle.setAttribute("aria-pressed", String(isLight));
}

function applyThemeChoice(choice) {
  const resolved = choice === "auto"
    ? (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
    : choice;
  document.documentElement.setAttribute("data-theme", resolved);
  try { localStorage.setItem("om-theme", choice); } catch (e) { /* ignore */ }
  renderThemeIcon();
}
els.themeToggle.addEventListener("click", () => {
  applyThemeChoice(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
});
if (window.matchMedia) {
  const schemeQuery = window.matchMedia("(prefers-color-scheme: light)");
  const onSchemeChange = () => {
    let saved = null;
    try { saved = localStorage.getItem("om-theme"); } catch (e) { /* ignore */ }
    if (saved === "auto") applyThemeChoice("auto");
  };
  if (schemeQuery.addEventListener) schemeQuery.addEventListener("change", onSchemeChange);
}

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
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m + ":" + String(s).padStart(2, "0");
}

function coverHtml(track, cls) {
  if (track.cover) {
    return '<img class="' + cls + '" src="' + escapeHtml(track.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.outerHTML=window.__omCoverFallback(\'' + cls + '\')">';
  }
  return window.__omCoverFallback(cls);
}

window.__omCoverFallback = function (cls) {
  return '<img class="' + cls + '" src="assets/default-cover.svg" alt="" loading="lazy" decoding="async">';
};

/* ---------- catalog ---------- */

function showState(kind, title, text, withRetry, action) {
  els.grid.innerHTML = "";
  els.stateBox.classList.remove("hidden");
  els.stateBox.innerHTML =
    (kind === "error" ? ICONS.alert : ICONS.empty) +
    '<div class="state-title">' + escapeHtml(title) + "</div>" +
    "<div>" + escapeHtml(text) + "</div>" +
    (withRetry ? '<button class="pill-btn" id="stateRetry" type="button">تلاش دوباره</button>' : "") +
    (action ? '<button class="pill-btn" id="stateAction" type="button">' + escapeHtml(action.label) + "</button>" : "");
  if (withRetry) {
    document.getElementById("stateRetry").addEventListener("click", loadCatalog);
  }
  if (action) document.getElementById("stateAction").addEventListener("click", action.fn);
}

function renderGenreFilter() {
  if (!els.genreFilter) return;
  const counts = new Map();
  allTracks.forEach((t) => {
    if (hiddenTracks.has(String(t.id))) return;
    const genre = String(t.genre || "").trim();
    if (genre) counts.set(genre, (counts.get(genre) || 0) + 1);
  });
  if (allTracks.length === 0) {
    els.genreFilter.classList.add("hidden");
    els.genreFilter.innerHTML = "";
    activeGenre = "";
    return;
  }
  if (activeGenre === HIDDEN_FILTER && hiddenCount() === 0) activeGenre = "";
  if (activeGenre && activeGenre !== FAV_FILTER && activeGenre !== FOLLOW_FILTER && activeGenre !== LATER_FILTER && activeGenre !== HIDDEN_FILTER && !activeGenre.startsWith(PLAYLIST_PREFIX) && !counts.has(activeGenre)) activeGenre = "";
  const chip = (value, label, count) =>
    '<button class="genre-chip' + (activeGenre === value ? " is-active" : "") +
    '" type="button" data-genre="' + escapeHtml(value) + '" aria-pressed="' +
    (activeGenre === value) + '">' + escapeHtml(label) +
    ' <span class="genre-count">' + faNum(count) + "</span></button>";
  const favChip =
    '<button class="genre-chip fav-chip' + (activeGenre === FAV_FILTER ? " is-active" : "") +
    '" type="button" data-genre="' + FAV_FILTER + '" aria-pressed="' +
    (activeGenre === FAV_FILTER) + '">' +
    (activeGenre === FAV_FILTER ? ICONS.heartFilled : ICONS.heart) +
    "علاقه‌مندی‌ها" +
    ' <span class="genre-count">' + faNum(favoriteCount()) + "</span></button>";
  const followChip =
    '<button class="genre-chip follow-chip' + (activeGenre === FOLLOW_FILTER ? " is-active" : "") +
    '" type="button" data-genre="' + FOLLOW_FILTER + '" aria-pressed="' +
    (activeGenre === FOLLOW_FILTER) + '">' +
    (activeGenre === FOLLOW_FILTER ? ICONS.check : ICONS.music) +
    "خواننده‌های من" +
    ' <span class="genre-count">' + faNum(followedTrackCount()) + "</span></button>";
  const laterChip =
    '<button class="genre-chip later-chip' + (activeGenre === LATER_FILTER ? " is-active" : "") +
    '" type="button" data-genre="' + LATER_FILTER + '" aria-pressed="' +
    (activeGenre === LATER_FILTER) + '">' + ICONS.bookmark + "بعداً گوش بده" +
    ' <span class="genre-count">' + faNum(laterCount()) + "</span></button>";
  const hiddenChip = hiddenCount() > 0
    ? '<button class="genre-chip hidden-chip' + (activeGenre === HIDDEN_FILTER ? " is-active" : "") +
      '" type="button" data-genre="' + HIDDEN_FILTER + '" aria-pressed="' +
      (activeGenre === HIDDEN_FILTER) + '">' + ICONS.eyeOff + "مخفی‌ها" +
      ' <span class="genre-count">' + faNum(hiddenCount()) + "</span></button>"
    : "";
  els.genreFilter.innerHTML =
    chip("", "همه", allTracks.length - hiddenCount()) +
    favChip +
    laterChip +
    followChip +
    hiddenChip +
    Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([genre, count]) => chip(genre, genre, count))
      .join("");
  els.genreFilter.classList.remove("hidden");
  els.genreFilter.querySelectorAll("[data-genre]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGenre = btn.getAttribute("data-genre") || "";
      activeArtist = "";
      renderGenreFilter();
      renderPlaylists();
      renderTracks();
    });
  });
  const genreRow = document.getElementById("genreRow");
  if (genreRow) {
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    genreRow.innerHTML = sorted.map(([genre, count]) => {
      const sample = allTracks.find((t) => String(t.genre || "").trim() === genre);
      const genreSec = allTracks.filter((t) => String(t.genre || "").trim() === genre)
        .reduce((sum, t) => sum + durationSecOf(t), 0);
      return '<div class="genre-card' + (activeGenre === genre ? " is-active" : "") + '">' +
        '<button class="genre-card-main" type="button" data-genre-card="' + escapeHtml(genre) +
        '" aria-pressed="' + (activeGenre === genre) + '">' +
        (sample ? coverHtml(sample, "genre-card-cover") : "") +
        '<span class="genre-card-name">' + escapeHtml(genre) + "</span>" +
        '<span class="genre-card-count">' + faNum(count) + " آهنگ" +
        (genreSec > 0 ? " · " + faDuration(genreSec) : "") + "</span></button>" +
        '<button class="genre-card-play" type="button" data-genre-play="' + escapeHtml(genre) +
        '" aria-label="پخش تصادفی ' + escapeHtml(genre) + '">' + ICONS.play + "</button></div>";
    }).join("");
    genreRow.querySelectorAll("[data-genre-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const genre = btn.getAttribute("data-genre-play") || "";
        const tracks = allTracks.filter((t) => String(t.genre || "").trim() === genre);
        if (!tracks.length) return;
        playList(tracks, true);
        showToast("رادیو " + genre + " شروع شد");
      });
    });
    genreRow.querySelectorAll("[data-genre-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const genre = btn.getAttribute("data-genre-card") || "";
        activeGenre = activeGenre === genre ? "" : genre;
        activeArtist = "";
        renderGenreFilter();
        renderPlaylists();
        renderTracks();
        document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }
}

function normalizeText(value) {
  return String(value == null ? "" : value)
    .toLowerCase()
    .replace(/[\u064A\u0649]/g, "\u06CC") // Arabic yeh -> Persian yeh
    .replace(/\u0643/g, "\u06A9") // Arabic kaf -> Persian kaf
    .replace(/\u0629/g, "\u0647")
    .replace(/[\u064B-\u0652\u0640]/g, "") // diacritics + tatweel
    .replace(/[\u200C\u200D]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesQuery(track, query) {
  if (!query) return true;
  const fields = [track.title, track.artist, track.genre, track.album, track.language, track.source, track.description, track.lyrics, noteOf(track.id)]
    .map(normalizeText).filter(Boolean);
  const haystack = fields.join(" ");
  const compactHay = haystack.replace(/\s+/g, "");
  const compactQuery = query.replace(/\s+/g, "");
  if (compactQuery && compactHay.includes(compactQuery)) return true;
  // Every word must appear somewhere (title + artist + genre combos work).
  return query.split(" ").filter(Boolean).every((word) =>
    haystack.includes(word) || compactHay.includes(word.replace(/\s+/g, "")));
}

function visibleTracks() {
  const query = els.search ? normalizeText(els.search.value) : "";
  const playlist = activePlaylist();
  const base = playlist ? playlistTracks(playlist) : allTracks;
  const filtered = base.filter((t) => {
    const isHidden = hiddenTracks.has(String(t.id));
    if (activeGenre === HIDDEN_FILTER) {
      if (!isHidden) return false;
      return !query || matchesQuery(t, query);
    }
    if (isHidden) return false;
    if (searchFavOnly && !favorites.has(String(t.id))) return false;
    if (playlist) {
      if (!query) return true;
      return matchesQuery(t, query);
    }
    if (activeArtist && String(t.artist || "").trim() !== activeArtist) return false;
    if (activeAlbum && String(t.album || "").trim() !== activeAlbum) return false;
    if (activeGenre === FAV_FILTER && !favorites.has(String(t.id))) return false;
    if (activeGenre === FOLLOW_FILTER && !isFollowedArtist(t.artist)) return false;
    if (activeGenre === LATER_FILTER && !laterTracks.has(String(t.id))) return false;
    if (activeGenre && activeGenre !== FAV_FILTER && activeGenre !== FOLLOW_FILTER && activeGenre !== LATER_FILTER && activeGenre !== HIDDEN_FILTER && String(t.genre || "").trim() !== activeGenre) return false;
    if (!query) return true;
    return matchesQuery(t, query);
  });
  if (playlist) return filtered;
  const byDate = (a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
  if (sortMode === "old") return filtered.slice().sort(byDate);
  if (sortMode === "title") return filtered.slice().sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), "fa"));
  if (sortMode === "artist") return filtered.slice().sort((a, b) => String(a.artist || "").localeCompare(String(b.artist || ""), "fa"));
  if (sortMode === "new") return filtered.slice().sort((a, b) => byDate(b, a));
  if (sortMode === "release") return filtered.slice().sort((a, b) =>
    String(b.releaseDate || b.createdAt || "").localeCompare(String(a.releaseDate || a.createdAt || "")));
  if (sortMode === "rating") return filtered.slice().sort((a, b) => ratingOf(b.id) - ratingOf(a.id));
  if (sortMode === "played") return filtered.slice().sort((a, b) =>
    (Number(listenStats.plays[String(b.id)]) || 0) - (Number(listenStats.plays[String(a.id)]) || 0));
  if (sortMode === "recent") return filtered.slice().sort((a, b) => {
    const ia = recentIds.indexOf(String(a.id)); const ib = recentIds.indexOf(String(b.id));
    if (ia === -1 && ib === -1) return 0;
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
  const durationSec = (t) => {
    const parts = String(t.duration || "").split(":").map(Number);
    if (!parts.length || parts.some((n) => !Number.isFinite(n))) return null;
    return parts.reduce((sum, n) => sum * 60 + n, 0);
  };
  if (sortMode === "short" || sortMode === "long") {
    const dir = sortMode === "short" ? 1 : -1;
    return filtered.slice().sort((a, b) => {
      const da = durationSec(a); const db = durationSec(b);
      if (da === null && db === null) return 0;
      if (da === null) return 1;
      if (db === null) return -1;
      return (da - db) * dir;
    });
  }
  if (query) {
    const rank = (t) => {
      const title = normalizeText(t.title);
      if (title.startsWith(query)) return 0;
      if (title.includes(query)) return 1;
      if (normalizeText(t.artist).includes(query)) return 2;
      if (normalizeText(t.genre).includes(query)) return 3;
      return 4;
    };
    return filtered.slice().sort((a, b) => rank(a) - rank(b));
  }
  return filtered;
}

function renderAlbums() {
  const section = document.getElementById("albumSection");
  const row = document.getElementById("albumRow");
  if (!section || !row) return;
  const albums = new Map();
  allTracks.forEach((t) => {
    const name = String(t.album || "").trim();
    if (!name) return;
    if (!albums.has(name)) albums.set(name, []);
    albums.get(name).push(t);
  });
  if (!albums.size || !omSettings.showAlbums) { section.classList.add("hidden"); if (!albums.size) { row.innerHTML = ""; activeAlbum = ""; } return; }
  section.classList.remove("hidden");
  row.innerHTML = Array.from(albums.entries()).map(([name, tracks]) => {
    const sample = tracks.find((t) => t.cover) || tracks[0];
    const artist = String(tracks[0].artist || "").trim();
    return '<div class="genre-card' + (activeAlbum === name ? " is-active" : "") + '">' +
      '<button class="genre-card-main" type="button" data-album-card="' + escapeHtml(name) +
      '" aria-pressed="' + (activeAlbum === name) + '">' +
      coverHtml(sample, "genre-card-cover") +
      '<span class="genre-card-name">' + escapeHtml(name) + "</span>" +
      '<span class="genre-card-count">' + escapeHtml(artist) + " • " + faNum(tracks.length) + " آهنگ</span></button>" +
      '<button class="genre-card-play" type="button" data-album-play="' + escapeHtml(name) +
      '" aria-label="پخش آلبوم ' + escapeHtml(name) + '">' + ICONS.play + "</button></div>";
  }).join("");
  row.querySelectorAll("[data-album-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-album-card") || "";
      activeAlbum = activeAlbum === name ? "" : name;
      activeArtist = ""; activeGenre = "";
      renderAlbums(); renderGenreFilter(); renderPlaylists(); renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  row.querySelectorAll("[data-album-play]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-album-play") || "";
      const tracks = albums.get(name) || [];
      if (tracks.length) { playList(tracks, false); showToast("آلبوم " + name + " شروع شد"); }
    });
  });
}
function renderArtists() {
  const row = document.getElementById("artistRow");
  const section = document.getElementById("artistSection");
  if (section) section.classList.toggle("hidden", !omSettings.showArtists);
  if (!row) return;
  const names = [...new Set(allTracks.map((t) => String(t.artist || "").trim()).filter(Boolean))];
  // followed artists first, original order kept inside each group
  const artists = names.filter((n) => isFollowedArtist(n)).concat(names.filter((n) => !isFollowedArtist(n)));
  row.innerHTML = artists.map((name) => {
    const track = allTracks.find((t) => String(t.artist || "").trim() === name && t.cover);
    const img = track
      ? '<img src="' + escapeHtml(track.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.outerHTML=\'<span class=&quot;artist-initial&quot;>' + escapeHtml(name.charAt(0)) + '</span>\'">'
      : '<span class="artist-initial">' + escapeHtml(name.charAt(0)) + "</span>";
    const followed = isFollowedArtist(name);
    const count = allTracks.filter((t) => String(t.artist || "").trim() === name).length;
    return '<div class="artist-item' + (followed ? " is-followed" : "") + '">' +
      '<button class="artist-main" type="button" data-artist="' + escapeHtml(name) +
      '" aria-label="آهنگ‌های ' + escapeHtml(name) + '">' +
      '<span class="artist-avatar">' + img + "</span></button>" +
      '<button class="artist-play" type="button" data-artist-play="' + escapeHtml(name) +
      '" aria-label="پخش آهنگ‌های ' + escapeHtml(name) + '">' + ICONS.play + "</button>" +
      '<button class="artist-main artist-main-text" type="button" data-artist="' + escapeHtml(name) +
      '" aria-label="آهنگ‌های ' + escapeHtml(name) + '">' +
      '<span class="artist-name">' + escapeHtml(name) + "</span>" +
      '<span class="artist-count">' + faNum(count) + " آهنگ</span></button>" +
      '<button class="artist-follow' + (followed ? " is-on" : "") + '" type="button" data-follow="' +
      escapeHtml(name) + '" aria-pressed="' + followed + '">' +
      (followed ? ICONS.check + "دنبال می‌کنی" : "دنبال کن") + "</button></div>";
  }).join("");
  row.querySelectorAll("[data-artist]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-artist") || "";
      activeArtist = activeArtist === name ? "" : name;
      if (activeArtist) {
        activeGenre = "";
        if (els.search) els.search.value = "";
        if (els.searchClear) els.searchClear.classList.add("hidden");
      }
      renderGenreFilter();
      renderPlaylists();
      renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  row.querySelectorAll("[data-artist-play]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-artist-play") || "";
      const list = allTracks.filter((t) => String(t.artist || "").trim() === name);
      if (list.length) { playList(list, false); showToast("پخش آهنگ‌های " + name); }
    });
  });
  row.querySelectorAll("[data-follow]").forEach((btn) => {
    btn.addEventListener("click", () => toggleFollowArtist(btn.getAttribute("data-follow")));
  });
}

function clearAllFilters() {
  activeGenre = ""; activeArtist = ""; activeAlbum = ""; searchFavOnly = false;
  if (els.search) els.search.value = "";
  if (els.searchClear) els.searchClear.classList.add("hidden");
  const favBtn = document.getElementById("searchFav");
  if (favBtn) { favBtn.classList.remove("is-on"); favBtn.innerHTML = ICONS.heart; favBtn.setAttribute("aria-pressed", "false"); }
  renderAlbums(); renderGenreFilter(); renderPlaylists(); renderArtists(); renderTracks();
}

function highlightText(text, query) {
  const safe = escapeHtml(text || "");
  const terms = String(query || "").trim().split(/\s+/).filter((w) => w.length >= 2);
  if (!terms.length) return safe;
  let out = safe;
  terms.forEach((term) => {
    const re = new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    out = out.replace(re, '<mark class="search-mark">$1</mark>');
  });
  return out;
}
function renderTracks() {
  renderGenreTools();
  renderArtistTools();
  const visible = visibleTracks();
  const signature = [els.search ? els.search.value.trim() : "", activeGenre, activeArtist, activeAlbum, sortMode, searchFavOnly ? "fav" : ""].join("|");
  if (signature !== displaySignature) { displaySignature = signature; displayLimit = 60; }
  if (els.sectionTitle) {
    const query = els.search ? els.search.value.trim() : "";
    els.sectionTitle.textContent = activeAlbum && !query
      ? "آلبوم " + activeAlbum
      : activeArtist && !query
      ? "آهنگ‌های " + activeArtist
      : query
      ? "نتایج جست‌وجو (" + visible.length.toLocaleString("fa-IR") + ")"
      : searchFavOnly
      ? "علاقه‌مندی‌ها (" + visible.length.toLocaleString("fa-IR") + ")"
      : activeGenre === FAV_FILTER
        ? "علاقه‌مندی‌ها"
        : activeGenre === FOLLOW_FILTER
          ? "خواننده‌های من"
          : activeGenre === LATER_FILTER
            ? "بعداً گوش بده"
            : activeGenre === HIDDEN_FILTER
              ? "مخفی‌ها"
          : activePlaylist()
            ? activePlaylist().name
            : activeGenre || "همه آهنگ‌ها";
  }
  if (allTracks.length === 0) {
    showState("empty", "هنوز آهنگی منتشر نشده", "به‌زودی اولین آهنگ‌ها اینجا می‌آیند.", false);
    return;
  }
  if (visible.length === 0) {
    if (activeGenre === FAV_FILTER) {
      showState("empty", "هنوز علاقه‌مندی نداری", "روی قلب هر آهنگ بزن تا اینجا جمع شوند؛ روی همین دستگاه ذخیره می‌شوند.", false, { label: "نمایش همه آهنگ‌ها", fn: clearAllFilters });
    } else if (activePlaylist()) {
      showState("empty", "این پلی‌لیست خالی است", "روی هر آهنگ بزن و از صفحه پخش «افزودن به پلی‌لیست» را انتخاب کن.", false, { label: "نمایش همه آهنگ‌ها", fn: clearAllFilters });
    } else if (activeGenre === LATER_FILTER) {
      showState("empty", "هنوز چیزی برای بعد نگه نداشتی", "از منوی سه‌نقطه هر آهنگ «بعداً گوش بده» را بزن تا اینجا جمع شوند؛ روی همین دستگاه ذخیره می‌شوند.", false, { label: "نمایش همه آهنگ‌ها", fn: clearAllFilters });
    } else if (activeGenre === HIDDEN_FILTER) {
      showState("empty", "آهنگ مخفی‌ای نیست", "از منوی سه‌نقطه هر آهنگ می‌توانی آن را مخفی کنی تا در فهرست‌ها دیده نشود.", false, { label: "نمایش همه آهنگ‌ها", fn: clearAllFilters });
    } else if (activeGenre === FOLLOW_FILTER) {
      showState("empty", "هنوز خواننده‌ای را دنبال نکردی", "از ردیف خواننده‌ها روی «دنبال کن» بزن تا آهنگ‌هایش اینجا جمع شوند؛ روی همین دستگاه ذخیره می‌شود.", false, { label: "نمایش همه آهنگ‌ها", fn: clearAllFilters });
    } else {
      showState("empty", "چیزی پیدا نشد", "برای این جست‌وجو آهنگی نیست؛ عبارت دیگری امتحان کن.", false, { label: "نمایش همه آهنگ‌ها", fn: clearAllFilters });
    }
    return;
  }

  const searchTools = document.getElementById("searchTools");
  if (searchTools) {
    const q = els.search ? els.search.value.trim() : "";
    if (q && visible.length > 1) {
      searchTools.classList.remove("hidden");
      const totalSec = visible.reduce((sum, t) => sum + durationSecOf(t), 0);
      searchTools.innerHTML =
        '<button class="pill-btn" id="searchPlayAll" type="button">' + ICONS.play + "پخش نتایج</button>" +
        '<button class="pill-btn secondary" id="searchShuffle" type="button">' + ICONS.shuffle + "تصادفی</button>" +
        '<button class="pill-btn secondary" id="searchAddQueue" type="button">' + ICONS.queue + "افزودن نتایج به صف</button>" +
        (totalSec ? '<span class="search-total">' + faNum(visible.length) + " آهنگ • " + faDuration(totalSec) + "</span>" : "");
      document.getElementById("searchPlayAll").addEventListener("click", () => playList(visibleTracks(), false));
      document.getElementById("searchShuffle").addEventListener("click", () => playList(visibleTracks(), true));
      document.getElementById("searchAddQueue").addEventListener("click", () => {
        const list = visibleTracks();
        if (!currentTrack) { playList(list, false); return; }
        if (!queueIds.length) queueIds = queueTracks().map((t) => t.id);
        let added = 0;
        list.forEach((t) => {
          if (!queueIds.some((id) => String(id) === String(t.id))) { queueIds.push(t.id); added += 1; }
        });
        updateSkipButtons();
        showToast(added ? faNum(added) + " آهنگ به صف اضافه شد" : "همه نتایج از قبل در صف‌اند");
      });
    } else {
      searchTools.classList.add("hidden");
      searchTools.innerHTML = "";
    }
  }
  els.stateBox.classList.add("hidden");
  els.grid.innerHTML = visible.slice(0, displayLimit).map((t) => {
    const isCurrent = currentTrack && currentTrack.id === t.id;
    const isPlaying = isCurrent && !els.audio.paused;
    const isFav = favorites.has(String(t.id));
    const isNew = t.createdAt && (Date.now() - Date.parse(t.createdAt)) < 7 * 24 * 3600 * 1000;
    return (
      '<article class="track-card' + (isCurrent ? " is-playing" : "") + '" data-id="' + escapeHtml(t.id) +
      '" tabindex="0" role="button" aria-label="صفحه پخش ' + escapeHtml(t.title) + '">' +
      coverHtml(t, "cover") +
      (isNew ? '<span class="new-badge">جدید</span>' : "") +

      '<button class="fav-btn' + (isFav ? " is-fav" : "") + '" type="button" data-fav="' + escapeHtml(t.id) +
      '" aria-pressed="' + isFav + '" aria-label="' + (isFav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها") + '">' +
      (isFav ? ICONS.heartFilled : ICONS.heart) +
      "</button>" +
      '<button class="card-menu-btn" type="button" data-menu-btn="' + escapeHtml(t.id) +
      '" aria-label="گزینه‌های بیشتر برای ' + escapeHtml(t.title) + '">' + ICONS.dots + "</button>" +
      (activePlaylist()
        ? '<button class="pl-remove-btn" type="button" data-pl-remove="' + escapeHtml(t.id) +
          '" aria-label="حذف از این پلی‌لیست">' + ICONS.x + "</button>" +
          '<button class="pl-move-btn pl-move-up" type="button" data-pl-move="-1" data-pl-id="' + escapeHtml(t.id) +
          '" aria-label="بردن بالاتر در پلی‌لیست">' + ICONS.up + "</button>" +
          '<button class="pl-move-btn pl-move-down" type="button" data-pl-move="1" data-pl-id="' + escapeHtml(t.id) +
          '" aria-label="بردن پایین‌تر در پلی‌لیست">' + ICONS.down + "</button>"
        : "") +
      '<div class="track-copy">' +
      '<div class="track-title">' + highlightText(t.title, els.search ? els.search.value : "") + "</div>" +
      '<div class="track-artist">' + highlightText(t.artist || "", els.search ? els.search.value : "") +
      (ratingOf(t.id)
        ? ' <span class="rate-inline" aria-label="امتیاز تو ' + faNum(ratingOf(t.id)) + ' از ۵">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/></svg>' +
          faNum(ratingOf(t.id)) + "</span>"
        : "") + "</div>" +
      "</div>" +
      '<button class="card-play" type="button" data-play="' + escapeHtml(t.id) + '">' +
      (isPlaying ? ICONS.pause + "مکث" : ICONS.play + "پخش") +
      "</button>" +
      "</article>"
    );
  }).join("");

  if (visible.length > displayLimit) {
    const wrap = document.createElement("div");
    wrap.className = "show-more-wrap";
    wrap.innerHTML = '<button class="pill-btn secondary" id="showMoreBtn" type="button">نمایش بیشتر (' +
      faNum(visible.length - displayLimit) + " آهنگ دیگر)</button>";
    els.grid.appendChild(wrap);
    document.getElementById("showMoreBtn").addEventListener("click", () => {
      displayLimit += 60;
      renderTracks();
    });
  }
  els.grid.querySelectorAll(".track-card").forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.target !== card) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const track = allTracks.find((t) => String(t.id) === card.getAttribute("data-id"));
        if (track) openSheet(track);
      }
    });
    let pressTimer = null;
    let pressStart = null;
    card.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return;
      if (e.target.closest("button")) return;
      pressStart = { x: e.clientX, y: e.clientY };
      clearTimeout(pressTimer);
      pressTimer = setTimeout(() => {
        pressTimer = null;
        window.__omSuppressCardClick = Date.now();
        const track = allTracks.find((t) => String(t.id) === card.getAttribute("data-id"));
        if (track) openTrackMenu(track);
        if (navigator.vibrate) { try { navigator.vibrate(12); } catch (err) { /* ignore */ } }
      }, 550);
    });
    card.addEventListener("pointermove", (e) => {
      if (pressTimer && pressStart && Math.hypot(e.clientX - pressStart.x, e.clientY - pressStart.y) > 12) {
        clearTimeout(pressTimer); pressTimer = null;
      }
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach((ev) =>
      card.addEventListener(ev, () => { clearTimeout(pressTimer); pressTimer = null; }));
    card.addEventListener("contextmenu", (e) => e.preventDefault());
    card.addEventListener("click", (e) => {
      if (window.__omSuppressCardClick && Date.now() - window.__omSuppressCardClick < 700) return;
      if (e.target.closest("[data-play]") || e.target.closest("[data-fav]") || e.target.closest("[data-menu-btn]") || e.target.closest("[data-pl-remove]") || e.target.closest("[data-pl-move]")) return;
      const track = allTracks.find((t) => String(t.id) === card.getAttribute("data-id"));
      if (track) openSheet(track);
    });
  });
  els.grid.querySelectorAll("[data-play]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const track = allTracks.find((t) => String(t.id) === btn.getAttribute("data-play"));
      if (track) toggleTrack(track);
    });
  });
  els.grid.querySelectorAll("[data-fav]").forEach((btn) => {
    btn.addEventListener("click", () => toggleFavorite(btn.getAttribute("data-fav")));
  });
  els.grid.querySelectorAll("[data-menu-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const track = allTracks.find((t) => String(t.id) === btn.getAttribute("data-menu-btn"));
      if (track) openTrackMenu(track);
    });
  });
  els.grid.querySelectorAll("[data-pl-remove]").forEach((btn) => {
    btn.addEventListener("click", () => removeFromActivePlaylist(btn.getAttribute("data-pl-remove")));
  });
  els.grid.querySelectorAll("[data-pl-move]").forEach((btn) => {
    btn.addEventListener("click", () =>
      moveInActivePlaylist(btn.getAttribute("data-pl-id"), Number(btn.getAttribute("data-pl-move"))));
  });
}

async function loadCatalog() {
  els.stateBox.classList.add("hidden");
  els.grid.innerHTML = Array.from({ length: 6 }, () =>
    '<div class="track-card skeleton" aria-hidden="true"><div class="cover skeleton-block"></div>' +
    '<div class="skeleton-line"></div><div class="skeleton-line short"></div></div>'
  ).join("");
  try {
    const res = await fetch("tracks.json?v=" + Date.now(), { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const tracks = Array.isArray(data.tracks) ? data.tracks : [];
    allTracks = tracks.filter((t) => t && t.status === "published" && t.streamUrl);
    renderGenreFilter();
    renderArtists();
    renderAlbums();
    renderPlaylists();
    renderNewest();
    renderRecent();
    renderStats();
    renderForYou();
    renderTracks();
    restoreLastTrack();
    const params = new URLSearchParams(location.search);
    /* new tracks since the last visit (on-device seen list) */
    try {
      const seenRaw = localStorage.getItem("om-seen-ids");
      const seen = seenRaw ? new Set(JSON.parse(seenRaw).map(String)) : null;
      const fresh = seen ? allTracks.filter((t) => !seen.has(String(t.id))) : [];
      localStorage.setItem("om-seen-ids", JSON.stringify(allTracks.map((t) => String(t.id))));
      if (fresh.length && !params.get("track") && !params.get("shared")) {
        const label = fresh.length === 1
          ? "آهنگ تازه: «" + (fresh[0].title || "") + "»" +
            (fresh[0].artist ? " از " + fresh[0].artist : "")
          : faNum(fresh.length) + " آهنگ تازه از آخرین بازدیدت اضافه شده";
        showToast(label, { label: "ببین", fn: () => {
          activeGenre = ""; activeArtist = ""; activeAlbum = "";
          if (els.search) els.search.value = "";
          sortMode = "new";
          const sel = document.getElementById("sortSelect");
          if (sel) sel.value = "new";
          try { localStorage.setItem("om-sort", "new"); } catch (e) { /* ignore */ }
          renderGenreFilter(); renderPlaylists(); renderTracks();
          document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
        } });
      }
    } catch (e) { /* seen list is best-effort */ }
    const view = params.get("view");
    if (view === "favorites") {
      activeGenre = FAV_FILTER;
      renderGenreFilter();
      renderTracks();
    } else if (view === "shuffle" && allTracks.length) {
      playList(allTracks, true);
    }
    const shared = params.get("shared");
    if (shared && shared.includes("|")) {
      const [rawName, rawIds] = shared.split("|");
      const ids = (rawIds || "").split(",").filter((id) =>
        allTracks.some((t) => String(t.id) === id));
      if (ids.length) {
        const name = (rawName || "پلی‌لیست اشتراکی").slice(0, 60);
        openModal(
          '<h3 class="modal-title">پلی‌لیست «' + escapeHtml(name) + "»</h3>" +
          '<p class="modal-text">' + faNum(ids.length) + " آهنگ دارد. به پلی‌لیست‌هایت اضافه شود؟</p>" +
          '<div class="modal-actions">' +
          '<button class="pill-btn secondary" id="modalCancel" type="button">نه</button>' +
          '<button class="pill-btn" id="sharedImport" type="button">اضافه کن</button></div>'
        );
        document.getElementById("modalCancel").addEventListener("click", closeModal);
        document.getElementById("sharedImport").addEventListener("click", () => {
          const copy = createPlaylist(name);
          copy.trackIds = ids.slice();
          savePlaylists();
          activeGenre = PLAYLIST_PREFIX + copy.id;
          closeModal();
          renderGenreFilter(); renderPlaylists(); renderTracks();
          showToast("پلی‌لیست «" + name + "» اضافه شد");
        });
      }
    }
    const wantedArtist = params.get("artist");
    if (wantedArtist && allTracks.some((t) => String(t.artist || "").trim() === wantedArtist)) {
      activeArtist = wantedArtist;
      activeGenre = "";
      renderGenreFilter(); renderPlaylists(); renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ block: "start" });
    }
    const wantedGenre = params.get("genre");
    if (wantedGenre && allTracks.some((t) => String(t.genre || "").trim() === wantedGenre)) {
      activeGenre = wantedGenre;
      activeArtist = "";
      renderGenreFilter(); renderPlaylists(); renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ block: "start" });
    }
    const wantedAlbum = params.get("album");
    if (wantedAlbum && allTracks.some((t) => String(t.album || "").trim() === wantedAlbum)) {
      activeAlbum = wantedAlbum;
      activeGenre = "";
      activeArtist = "";
      renderAlbums(); renderGenreFilter(); renderPlaylists(); renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ block: "start" });
    }
    const sharedQuery = (params.get("q") || params.get("text") || params.get("title") || "")
      .replace(/https?:\/\/\S+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
    if (sharedQuery && els.search) {
      els.search.value = sharedQuery;
      setSearchOpen(true);
      if (els.searchClear) els.searchClear.classList.remove("hidden");
      renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ block: "start" });
    }
    const wanted = params.get("track");
    if (wanted) {
      const track = allTracks.find((t) => String(t.id) === wanted);
      if (track) {
        const at = Math.floor(Number(params.get("t")));
        if (Number.isFinite(at) && at >= 5) pendingSeek = { id: String(track.id), at };
        openSheet(track, { fromHistory: true });
      }
    }
  } catch (err) {
    showState("error", "کاتالوگ بارگذاری نشد", "اتصال اینترنت را بررسی کن و دوباره تلاش کن.", true);
  }
}

/* ---------- catalog auto-refresh (new dashboard posts appear without reload) ---------- */
let catalogSignature = "";
let catalogRefreshAt = 0;
let catalogRefreshing = false;
function signatureOf(tracks) {
  return tracks.map((t) => String(t.id) + ":" + (t.updatedAt || "")).join("|");
}
async function refreshCatalog() {
  if (catalogRefreshing || !allTracks.length) return;
  const now = Date.now();
  if (now - catalogRefreshAt < 60000) return;
  catalogRefreshAt = now;
  catalogRefreshing = true;
  try {
    const res = await fetch("tracks.json?v=" + now, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const tracks = (Array.isArray(data.tracks) ? data.tracks : [])
      .filter((t) => t && t.status === "published" && t.streamUrl);
    if (!tracks.length) return;
    const sig = signatureOf(tracks);
    if (!catalogSignature) { catalogSignature = signatureOf(allTracks); }
    if (sig === catalogSignature) return;
    const known = new Set(allTracks.map((t) => String(t.id)));
    const fresh = tracks.filter((t) => !known.has(String(t.id)));
    allTracks = tracks;
    catalogSignature = sig;
    try {
      localStorage.setItem("om-seen-ids", JSON.stringify(allTracks.map((t) => String(t.id))));
    } catch (e) { /* ignore */ }
    renderGenreFilter(); renderArtists(); renderAlbums(); renderPlaylists();
    renderNewest(); renderRecent(); renderStats(); renderForYou(); renderTracks();
    if (fresh.length) {
      showToast(fresh.length === 1
        ? "آهنگ تازه اضافه شد: «" + (fresh[0].title || "") + "»"
        : faNum(fresh.length) + " آهنگ تازه اضافه شد");
    }
  } catch (e) { /* offline: keep current catalog */ }
  finally { catalogRefreshing = false; }
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshCatalog();
});
setInterval(() => { if (document.visibilityState === "visible") refreshCatalog(); }, 10 * 60 * 1000);

/* ---------- player ---------- */

function setPlayIcon() {
  const playing = currentTrack && !els.audio.paused && !els.audio.ended;
  els.playBtn.innerHTML = playing ? ICONS.pause : ICONS.play;
  els.playBtn.setAttribute("aria-label", playing ? "مکث" : "پخش");
}

function showPlayerError(message) {
  els.playerErrorText.textContent = message;
  els.playerError.classList.add("visible");
}

function hidePlayerError() {
  els.playerError.classList.remove("visible");
}

function updatePlayerInfo(track) {
  els.playerTitle.textContent = track.title || "";
  const parts = [];
  if (track.artist) parts.push(escapeHtml(track.artist));
  if (track.source) {
    const sourceText = "منبع: " + escapeHtml(track.source);
    parts.push(
      track.sourceUrl
        ? '<a href="' + escapeHtml(track.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + sourceText + "</a>"
        : sourceText
    );
  }
  els.playerSub.innerHTML = parts.join(" · ");
  els.playerCoverSlot.innerHTML = coverHtml(track, "player-cover");
  els.playBtn.disabled = false;
  renderPlayerFav();
}

/* remaining-time label toggles to total duration (tap it), remembered on device */
let showTotalTime = false;
try { showTotalTime = localStorage.getItem("om-time-mode") === "total"; } catch (e) { /* ignore */ }
function timeEndLabel(duration, current) {
  if (!Number.isFinite(duration) || duration <= 0) return showTotalTime ? "0:00" : "-0:00";
  return showTotalTime ? formatTime(duration) : "-" + formatTime(Math.max(0, duration - current));
}
function toggleTimeMode() {
  showTotalTime = !showTotalTime;
  try { localStorage.setItem("om-time-mode", showTotalTime ? "total" : "remaining"); } catch (e) { /* ignore */ }
  els.remaining.textContent = timeEndLabel(els.audio.duration, els.audio.currentTime);
  const sr = document.getElementById("sheetRemaining");
  if (sr) sr.textContent = timeEndLabel(els.audio.duration, els.audio.currentTime);
  showToast(showTotalTime ? "نمایش مدت کل آهنگ" : "نمایش زمان باقی‌مانده");
}
if (els.remaining) {
  els.remaining.setAttribute("role", "button");
  els.remaining.setAttribute("tabindex", "0");
  els.remaining.setAttribute("aria-label", "تغییر نمایش زمان باقی‌مانده و مدت کل");
  els.remaining.title = "زمان باقی‌مانده / مدت کل";
  els.remaining.style.cursor = "pointer";
  els.remaining.addEventListener("click", toggleTimeMode);
  els.remaining.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleTimeMode(); }
  });
}

function paintProgress() {
  const pct = Number(els.progress.value) || 0;
  els.progress.style.setProperty("--fill", pct + "%");
  const fill = document.getElementById("miniProgressFill");
  if (fill) fill.style.width = Math.min(100, Math.max(0, pct)) + "%";
}

/* update only playing highlight on cards; avoids full grid re-render (and image reload / focus loss) on play/pause */
function refreshPlayingState() {
  document.querySelectorAll(".track-card").forEach((card) => {
    const isCurrent = !!(currentTrack && String(currentTrack.id) === card.getAttribute("data-id"));
    card.classList.toggle("is-playing", isCurrent);
    const btn = card.querySelector("[data-play]");
    if (btn) btn.innerHTML = (isCurrent && !els.audio.paused ? ICONS.pause + "مکث" : ICONS.play + "پخش");
  });
}
function playTrack(track, opts) {
  playAttempted = true;
  if (!currentTrack || String(currentTrack.id) !== String(track.id) || els.audio.ended) {
    listenStats.plays[String(track.id)] = (Number(listenStats.plays[String(track.id)]) || 0) + 1;
    if (!Array.isArray(listenStats.history)) listenStats.history = [];
    listenStats.history.push({ id: String(track.id), ts: Date.now() });
    if (listenStats.history.length > 5000) listenStats.history = listenStats.history.slice(-5000);
    saveStats(true);
    renderStats();
  }
  if (shuffleOn && currentTrack && String(currentTrack.id) !== String(track.id) && !(opts && opts.fromHistory)) {
    playHistory.push(currentTrack.id);
    if (playHistory.length > 100) playHistory.shift();
  }
  if (abLoop && String(abLoop.id) !== String(track.id)) abLoop = null;
  currentTrack = track;
  noteRecent(track);
  if (!(opts && opts.keepQueue) || !queueIds.length) {
    const vis = visibleTracks();
    queueIds = (vis.some((t) => t.id === track.id) ? vis : allTracks).map((t) => t.id);
  }
  updateSkipButtons();
  updateMediaSession(track);
  els.playerWrap.classList.remove("hidden");
  hidePlayerError();
  updatePlayerInfo(track);
  els.progress.value = 0;
  paintProgress();
  els.elapsed.textContent = "0:00";
  els.remaining.textContent = timeEndLabel(NaN, 0);
  els.audio.src = track.streamUrl;
  els.audio.load();
  els.audio.playbackRate = playbackRate;
  let resumeExact = false;
  let resumeAt = opts && opts.restart ? 0 : (omSettings.resume ? savedPosition(track.id) : 0);
  if (pendingSeek && String(pendingSeek.id) === String(track.id)) {
    resumeAt = pendingSeek.at; resumeExact = true;
    pendingSeek = null;
  }
  if (resumeAt > 0) {
    els.audio.addEventListener("loadedmetadata", function onMeta() {
      els.audio.removeEventListener("loadedmetadata", onMeta);
      if (currentTrack && String(currentTrack.id) === String(track.id) &&
          Number.isFinite(els.audio.duration) && resumeAt < els.audio.duration - (resumeExact ? 2 : 15)) {
        els.audio.currentTime = resumeAt;
      }
    });
  }
  const promise = els.audio.play();
  maybeFadeIn();
  if (promise && promise.catch) {
    promise.catch(() => {
      showPlayerError("پخش این آهنگ شروع نشد. اتصال یا لینک منبع را بررسی کن.");
      setPlayIcon();
      refreshPlayingState();
    });
  }
  setPlayIcon();
  refreshPlayingState();
  gaplessPreloadedFor = "";
  preloadNextTrack(false);
}

let preloadAudio = null;
let gaplessPreloadedFor = "";
function preloadNextTrack(full) {
  try {
    if (omSettings.dataSaver) return;
    const conn = navigator.connection;
    if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ""))) return;
    const q = queueTracks();
    if (!currentTrack || q.length < 2 || shuffleOn) return;
    const i = q.findIndex((t) => String(t.id) === String(currentTrack.id));
    const next = q[(i + 1) % q.length];
    if (!next || !next.streamUrl || String(next.id) === String(currentTrack.id)) return;
    if (!preloadAudio) preloadAudio = new Audio();
    preloadAudio.preload = full ? "auto" : "metadata";
    if (preloadAudio.src !== next.streamUrl) preloadAudio.src = next.streamUrl;
    else if (full) preloadAudio.load();
    if (next.cover) { const img = new Image(); img.src = next.cover; }
  } catch (e) { /* preload is best-effort */ }
}

function queueTracks() {
  const byId = new Map(allTracks.map((t) => [String(t.id), t]));
  const q = queueIds.map((id) => byId.get(String(id))).filter(Boolean);
  return q.length ? q : allTracks;
}

function updateSkipButtons() {
  const many = queueTracks().length > 1;
  if (els.prevBtn) els.prevBtn.disabled = !many;
  if (els.nextBtn) els.nextBtn.disabled = !many;
  if (els.shuffleBtn) els.shuffleBtn.disabled = !many;
}

function randomNextTrack() {
  const q = queueTracks();
  if (q.length === 0) return null;
  if (q.length === 1) return q[0];
  /* shuffle bag: avoid the current track and recently played ones,
     so shuffle does not repeat a song too soon */
  const avoidCount = Math.min(q.length - 2, Math.max(1, Math.floor(q.length / 2)));
  const recent = new Set((typeof playHistory !== "undefined" ? playHistory : []).slice(-avoidCount).map(String));
  let pool = q.filter((t) =>
    !(currentTrack && String(t.id) === String(currentTrack.id)) && !recent.has(String(t.id)));
  if (!pool.length) pool = q.filter((t) => !(currentTrack && String(t.id) === String(currentTrack.id)));
  return pool[Math.floor(Math.random() * pool.length)];
}

function stepTrack(dir) {
  const q = queueTracks();
  if (!currentTrack || q.length === 0) return;
  if (shuffleOn && dir > 0) {
    const pick = randomNextTrack();
    if (pick) playTrack(pick, { keepQueue: true, restart: true });
    return;
  }
  if (shuffleOn && dir < 0 && playHistory.length) {
    const prevId = playHistory.pop();
    const prev = q.find((t) => String(t.id) === String(prevId)) ||
      allTracks.find((t) => String(t.id) === String(prevId));
    if (prev) { playTrack(prev, { fromHistory: true, keepQueue: true, restart: true }); return; }
  }
  const i = q.findIndex((t) => String(t.id) === String(currentTrack.id));
  const next = q[(i + dir + q.length) % q.length];
  if (next) playTrack(next, { keepQueue: true, restart: true });
}

function updateMediaSession(track) {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title || "OPEN MEDIA",
      artist: track.artist || "",
      album: track.album || "OPEN MEDIA",
      artwork: track.cover ? [{ src: track.cover }] : [],
    });
    navigator.mediaSession.setActionHandler("play", () => els.audio.play());
    navigator.mediaSession.setActionHandler("pause", () => els.audio.pause());
    navigator.mediaSession.setActionHandler("nexttrack", () => stepTrack(1));
    navigator.mediaSession.setActionHandler("previoustrack", () => stepTrack(-1));
    navigator.mediaSession.setActionHandler("seekbackward", (d) => {
      els.audio.currentTime = Math.max(0, els.audio.currentTime - ((d && d.seekOffset) || 10));
    });
    navigator.mediaSession.setActionHandler("seekforward", (d) => {
      const dur = els.audio.duration;
      const target = els.audio.currentTime + ((d && d.seekOffset) || 10);
      els.audio.currentTime = Number.isFinite(dur) && dur > 0 ? Math.min(dur, target) : target;
    });
    navigator.mediaSession.setActionHandler("seekto", (d) => {
      if (!d || typeof d.seekTime !== "number") return;
      if (d.fastSeek && els.audio.fastSeek) els.audio.fastSeek(d.seekTime);
      else els.audio.currentTime = d.seekTime;
    });
    navigator.mediaSession.setActionHandler("stop", () => {
      els.audio.pause();
      els.audio.currentTime = 0;
    });
  } catch (e) { /* unsupported */ }
}

let lastPositionStateAt = 0;
function updatePositionState(force) {
  if (!("mediaSession" in navigator) || !navigator.mediaSession.setPositionState) return;
  const now = Date.now();
  if (!force && now - lastPositionStateAt < 5000) return;
  lastPositionStateAt = now;
  const dur = els.audio.duration;
  if (!Number.isFinite(dur) || dur <= 0) return;
  try {
    navigator.mediaSession.setPositionState({
      duration: dur,
      playbackRate: els.audio.playbackRate || 1,
      position: Math.min(Math.max(0, els.audio.currentTime || 0), dur),
    });
  } catch (e) { /* unsupported */ }
}
function updateTabTitle() {
  if (currentTrack && !els.audio.paused && !els.audio.ended) {
    document.title = (currentTrack.title || "") +
      (currentTrack.artist ? " — " + currentTrack.artist : "") + " | OPEN MEDIA";
  } else {
    document.title = "OPEN MEDIA";
  }
}

function toggleTrack(track) {
  if (currentTrack && currentTrack.id === track.id && els.audio.src) {
    if (pendingSeek && String(pendingSeek.id) === String(track.id)) {
      const at = pendingSeek.at;
      pendingSeek = null;
      const applySeek = () => {
        if (Number.isFinite(els.audio.duration) && at < els.audio.duration - 2) {
          els.audio.currentTime = at;
        }
      };
      if (els.audio.readyState >= 1) applySeek();
      else els.audio.addEventListener("loadedmetadata", function onMeta() {
        els.audio.removeEventListener("loadedmetadata", onMeta);
        applySeek();
      });
    }
    if (els.audio.paused) {
      hidePlayerError();
      const promise = els.audio.play();
      if (promise && promise.catch) {
        promise.catch(() => showPlayerError("پخش ادامه پیدا نکرد. دوباره تلاش کن."));
      }
    } else {
      els.audio.pause();
    }
    return;
  }
  playTrack(track);
}

els.playBtn.addEventListener("click", () => {
  if (currentTrack) toggleTrack(currentTrack);
});

if (els.prevBtn) {
  els.prevBtn.innerHTML = ICONS.prev;
  els.prevBtn.addEventListener("click", () => {
    if (els.audio.currentTime > 3) { els.audio.currentTime = 0; return; }
    stepTrack(-1);
  });
}
if (els.nextBtn) {
  els.nextBtn.innerHTML = ICONS.next;
  els.nextBtn.addEventListener("click", () => stepTrack(1));
}
function renderModeButtons() {
  if (els.shuffleBtn) {
    els.shuffleBtn.innerHTML = ICONS.shuffle;
    els.shuffleBtn.classList.toggle("is-on", shuffleOn);
    els.shuffleBtn.setAttribute("aria-pressed", String(shuffleOn));
    els.shuffleBtn.setAttribute("aria-label", shuffleOn ? "خاموش کردن پخش تصادفی" : "پخش تصادفی");
  }
  if (els.repeatBtn) {
    els.repeatBtn.innerHTML = ICONS.repeat +
      (repeatMode === "one" ? '<span class="repeat-one" aria-hidden="true">۱</span>' : "");
    els.repeatBtn.classList.toggle("is-on", repeatMode !== "off");
    els.repeatBtn.setAttribute("aria-pressed", String(repeatMode !== "off"));
    els.repeatBtn.setAttribute("aria-label",
      repeatMode === "one" ? "تکرار همین آهنگ؛ برای خاموش کردن بزن" :
      repeatMode === "all" ? "تکرار همه؛ برای تکرار همین آهنگ بزن" : "تکرار");
  }
}
if (els.shuffleBtn) {
  els.shuffleBtn.addEventListener("click", () => {
    shuffleOn = !shuffleOn;
    playHistory = [];
    try { localStorage.setItem("om-shuffle", shuffleOn ? "1" : "0"); } catch (e) { /* ignore */ }
    renderModeButtons();
  });
}
if (els.repeatBtn) {
  els.repeatBtn.addEventListener("click", () => {
    repeatMode = repeatMode === "off" ? "all" : repeatMode === "all" ? "one" : "off";
    try { localStorage.setItem("om-repeat", repeatMode); } catch (e) { /* ignore */ }
    renderModeButtons();
  });
}
renderModeButtons();
updateSkipButtons();
if (els.playerFavBtn) {
  els.playerFavBtn.addEventListener("click", () => {
    if (currentTrack) toggleFavorite(currentTrack.id);
  });
}
renderPlayerFav();

els.retryBtn.addEventListener("click", () => {
  if (currentTrack) playTrack(currentTrack);
});

els.audio.addEventListener("play", () => { hidePlayerError(); setPlayIcon(); refreshPlayingState(); updateTabTitle(); updatePositionState(true); });
/* keep the screen awake while music plays (released on pause) */
let wakeLockSentinel = null;
async function acquireWakeLock() {
  try {
    if (!("wakeLock" in navigator) || wakeLockSentinel || els.audio.paused) return;
    wakeLockSentinel = await navigator.wakeLock.request("screen");
    wakeLockSentinel.addEventListener("release", () => { wakeLockSentinel = null; });
  } catch (e) { wakeLockSentinel = null; }
}
function releaseWakeLock() {
  if (wakeLockSentinel) { const w = wakeLockSentinel; wakeLockSentinel = null; w.release().catch(() => {}); }
}
els.audio.addEventListener("play", acquireWakeLock);
els.audio.addEventListener("pause", releaseWakeLock);
els.audio.addEventListener("ended", releaseWakeLock);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && !els.audio.paused) acquireWakeLock();
});
/* optional crossfade: fade out the last seconds, fade in the next track (single audio element) */
let fadeBaseVolume = null;
let fadeOutActive = false;
let fadeInTimer = null;
function userVolume() {
  const v = Number(els.volume && els.volume.value);
  return Number.isFinite(v) && v >= 0 && v <= 1 ? v : 1;
}
function restoreFadeVolume() {
  if (fadeInTimer) { clearInterval(fadeInTimer); fadeInTimer = null; }
  if (fadeBaseVolume !== null) els.audio.volume = fadeBaseVolume;
  fadeBaseVolume = null;
  fadeOutActive = false;
}
function maybeFadeIn() {
  if (!omSettings.crossfade || !fadeOutActive) return;
  const base = fadeBaseVolume !== null ? fadeBaseVolume : userVolume();
  fadeOutActive = false;
  els.audio.volume = 0;
  const started = Date.now();
  if (fadeInTimer) clearInterval(fadeInTimer);
  fadeInTimer = setInterval(() => {
    const ratio = Math.min(1, (Date.now() - started) / 2000);
    els.audio.volume = base * ratio;
    if (ratio >= 1) { clearInterval(fadeInTimer); fadeInTimer = null; fadeBaseVolume = null; }
  }, 100);
}
els.audio.addEventListener("timeupdate", () => {
  if (!omSettings.crossfade || els.audio.paused) return;
  if (typeof sleepPreFadeVolume !== "undefined" && sleepPreFadeVolume !== null) return;
  const d = els.audio.duration;
  if (!Number.isFinite(d) || d <= 8 || repeatMode === "one" || !omSettings.autoplayNext) return;
  const remaining = d - els.audio.currentTime;
  if (remaining <= 4 && remaining > 0) {
    if (fadeBaseVolume === null) fadeBaseVolume = userVolume();
    fadeOutActive = true;
    els.audio.volume = fadeBaseVolume * Math.max(0, remaining / 4);
  } else if (fadeOutActive && remaining > 4) {
    restoreFadeVolume();
  }
});
els.audio.addEventListener("pause", () => {
  /* a pause event fires when the next track loads; let the fade-in ramp finish to base volume */
  if (fadeInTimer) return;
  if (fadeOutActive) restoreFadeVolume();
});
els.audio.addEventListener("ended", () => {
  setTimeout(() => { if (els.audio.paused && (fadeOutActive || fadeInTimer)) restoreFadeVolume(); }, 900);
});
["waiting", "stalled", "loadstart"].forEach((ev) =>
  els.audio.addEventListener(ev, () => {
    if (currentTrack && !els.audio.paused) els.player.classList.add("is-buffering");
  }));
["playing", "canplay", "pause", "ended", "error"].forEach((ev) =>
  els.audio.addEventListener(ev, () => els.player.classList.remove("is-buffering")));
els.audio.addEventListener("pause", () => { lastSaveAt = 0; lastTickAt = 0; saveStats(true); renderStats(); saveLastPosition(); setPlayIcon(); refreshPlayingState(); updateTabTitle(); updatePositionState(true); });
function playSimilarNext() {
  if (!omSettings.endlessSimilar || !currentTrack) return false;
  const inQueue = new Set(queueIds.map(String));
  const candidates = similarTracks(currentTrack);
  const pick = candidates.find((t) => !inQueue.has(String(t.id))) || candidates[0];
  if (!pick) return false;
  if (!inQueue.has(String(pick.id))) queueIds.push(pick.id);
  playTrack(pick, { keepQueue: true, restart: true });
  showToast("ادامه با آهنگ مشابه: " + (pick.title || ""));
  return true;
}
els.audio.addEventListener("ended", () => {
  if (currentTrack) {
    delete trackPositions[String(currentTrack.id)];
    try { localStorage.setItem("om-positions", JSON.stringify(trackPositions)); } catch (e) { /* ignore */ }
    renderRecent();
  }
  if (!currentTrack) { setPlayIcon(); refreshPlayingState(); return; }
  if (sleepMinutes === -1) {
    stopSleepTimer(false);
    showToast("تایمر خواب: پخش متوقف شد");
    setPlayIcon(); refreshPlayingState();
    return;
  }
  if (repeatMode === "one") {
    els.audio.currentTime = 0;
    const promise = els.audio.play();
    if (promise && promise.catch) promise.catch(() => { setPlayIcon(); refreshPlayingState(); });
    return;
  }
  if (!omSettings.autoplayNext) { setPlayIcon(); refreshPlayingState(); return; }
  const q = queueTracks();
  if (q.length > 1) {
    if (shuffleOn || repeatMode === "all") { stepTrack(1); return; }
    const i = q.findIndex((t) => String(t.id) === String(currentTrack.id));
    if (i >= 0 && i < q.length - 1) { stepTrack(1); return; }
    if (playSimilarNext()) return;
    setPlayIcon(); refreshPlayingState();
    return;
  }
  if (repeatMode === "all") { playTrack(currentTrack, { keepQueue: true }); return; }
  if (playSimilarNext()) return;
  setPlayIcon(); refreshPlayingState();
});
els.audio.addEventListener("error", () => {
  if (!currentTrack || !playAttempted) return;
  showPlayerError("پخش این آهنگ با خطا روبه‌رو شد. شاید لینک منبع در دسترس نیست.");
  setPlayIcon();
  refreshPlayingState();
});

els.audio.addEventListener("loadedmetadata", () => {
  els.remaining.textContent = timeEndLabel(els.audio.duration, els.audio.currentTime);
  updatePositionState(true);
});
els.audio.addEventListener("ratechange", () => updatePositionState(true));
els.audio.addEventListener("seeked", () => updatePositionState(true));

let lastTickAt = 0;
els.audio.addEventListener("timeupdate", () => {
  const nowTick = Date.now();
  if (!els.audio.paused && lastTickAt && nowTick - lastTickAt < 2000) {
    const delta = (nowTick - lastTickAt) / 1000;
    listenStats.seconds += delta;
    if (!listenStats.daily) listenStats.daily = {};
    const key = dayKey(new Date());
    listenStats.daily[key] = (Number(listenStats.daily[key]) || 0) + delta;
    const dayKeys = Object.keys(listenStats.daily).sort();
    if (dayKeys.length > 35) dayKeys.slice(0, dayKeys.length - 35)
      .forEach((k) => delete listenStats.daily[k]);
    saveStats(false);
  }
  lastTickAt = nowTick;
  if (seeking) return;
  const duration = els.audio.duration;
  if (Number.isFinite(duration) && duration > 0) {
    els.progress.value = (els.audio.currentTime / duration) * 100;
    paintProgress();
    els.remaining.textContent = timeEndLabel(duration, els.audio.currentTime);
  }
  els.elapsed.textContent = formatTime(els.audio.currentTime);
  if (abLoop && abLoop.b && currentTrack && String(abLoop.id) === String(currentTrack.id) &&
      els.audio.currentTime >= abLoop.b) {
    els.audio.currentTime = abLoop.a;
  }
  saveLastPosition();
  updatePositionState(false);
  if (currentTrack && Number.isFinite(duration) && duration > 0 &&
      duration - els.audio.currentTime <= 30 && !els.audio.paused &&
      gaplessPreloadedFor !== String(currentTrack.id)) {
    gaplessPreloadedFor = String(currentTrack.id);
    preloadNextTrack(true);
  }
});

els.progress.addEventListener("input", () => {
  seeking = true;
  paintProgress();
  const duration = els.audio.duration;
  if (Number.isFinite(duration) && duration > 0) {
    els.elapsed.textContent = formatTime((els.progress.value / 100) * duration);
  }
});

els.progress.addEventListener("change", () => {
  const duration = els.audio.duration;
  if (Number.isFinite(duration) && duration > 0) {
    els.audio.currentTime = (els.progress.value / 100) * duration;
  }
  seeking = false;
});

const CHEVRON_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const CHEVRON_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
function setMiniIcon() {
  const mini = els.player.classList.contains("mini");
  els.miniBtn.innerHTML = mini ? CHEVRON_UP : CHEVRON_DOWN;
  els.miniBtn.setAttribute("aria-label", mini ? "بزرگ کردن پلیر" : "کوچک کردن پلیر");
  els.miniBtn.setAttribute("aria-expanded", String(!mini));
}
els.miniBtn.addEventListener("click", () => {
  els.player.classList.toggle("mini");
  setMiniIcon();
});
setMiniIcon();
paintProgress();
/* tap cover / title in the bottom player opens the full sheet */
[els.playerCoverSlot, document.querySelector(".player-info")].forEach((el) => {
  if (!el) return;
  el.classList.add("player-open-sheet");
  el.setAttribute("role", "button");
  el.setAttribute("tabindex", "0");
  el.setAttribute("aria-label", "باز کردن صفحه پخش");
  const open = () => { if (currentTrack) openSheet(currentTrack); };
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });
});

try {
  const savedVolume = Number(localStorage.getItem("om-volume"));
  if (Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 1 &&
      localStorage.getItem("om-volume") !== null) {
    els.audio.volume = savedVolume;
    els.volume.value = savedVolume;
  }
} catch (e) { /* ignore */ }
els.volume.addEventListener("input", () => {
  els.audio.volume = Number(els.volume.value);
  if (sleepPreFadeVolume !== null) sleepPreFadeVolume = els.audio.volume;
  if (typeof fadeBaseVolume !== "undefined" && fadeBaseVolume !== null) fadeBaseVolume = els.audio.volume;
  try { localStorage.setItem("om-volume", String(els.audio.volume)); } catch (e) { /* ignore */ }
});

/* ---------- sleep timer (v26) ---------- */

const SLEEP_OPTIONS = [0, 15, 30, 45, 60, -1]; // minutes; 0 = off, -1 = end of track
let sleepMinutes = 0;
let sleepEndsAt = 0;
let sleepInterval = null;
let sleepPreFadeVolume = null;

function faNum(n) {
  return Number(n).toLocaleString("fa-IR");
}

function renderSleepBtn() {
  if (!els.sleepBtn) return;
  const on = sleepMinutes !== 0;
  const endOfTrack = sleepMinutes === -1;
  const remainMin = sleepMinutes > 0 ? Math.max(1, Math.ceil((sleepEndsAt - Date.now()) / 60000)) : 0;
  els.sleepBtn.innerHTML = ICONS.sleep +
    (on ? '<span class="sleep-badge" aria-hidden="true">' + (endOfTrack ? "پایان" : faNum(remainMin)) + "</span>" : "");
  els.sleepBtn.classList.toggle("is-on", on);
  els.sleepBtn.setAttribute("aria-pressed", String(on));
  els.sleepBtn.setAttribute("aria-label", endOfTrack
    ? "تایمر خواب: توقف در پایان این آهنگ. برای تغییر بزن"
    : on
      ? "تایمر خواب روشن است؛ " + faNum(remainMin) + " دقیقه مانده. برای تغییر بزن"
      : "تایمر خواب");
}

function restoreSleepVolume() {
  if (sleepPreFadeVolume !== null) {
    els.audio.volume = sleepPreFadeVolume;
    sleepPreFadeVolume = null;
  }
}

function stopSleepTimer(pausePlayback) {
  if (sleepInterval) { clearInterval(sleepInterval); sleepInterval = null; }
  sleepMinutes = 0;
  sleepEndsAt = 0;
  restoreSleepVolume();
  if (pausePlayback) els.audio.pause();
  renderSleepBtn();
}

function sleepTick() {
  const remaining = sleepEndsAt - Date.now();
  if (remaining <= 0) { stopSleepTimer(true); return; }
  if (remaining <= 30000) {
    /* gentle 30-second fade-out before the sleep timer stops playback */
    if (sleepPreFadeVolume === null) sleepPreFadeVolume = els.audio.volume;
    els.audio.volume = sleepPreFadeVolume * (remaining / 30000);
  } else {
    restoreSleepVolume();
  }
  renderSleepBtn();
}

function setSleepTimer(minutes) {
  if (sleepInterval) { clearInterval(sleepInterval); sleepInterval = null; }
  restoreSleepVolume();
  sleepMinutes = minutes;
  if (minutes === -1) {
    sleepEndsAt = 0;
    showToast("در پایان این آهنگ پخش متوقف می‌شود");
  } else if (minutes > 0) {
    sleepEndsAt = Date.now() + minutes * 60000;
    sleepInterval = setInterval(sleepTick, 500);
  } else {
    sleepEndsAt = 0;
  }
  renderSleepBtn();
}

if (els.sleepBtn) {
  els.sleepBtn.addEventListener("click", () => {
    const i = SLEEP_OPTIONS.indexOf(sleepMinutes);
    setSleepTimer(SLEEP_OPTIONS[(i + 1) % SLEEP_OPTIONS.length]);
  });
}
renderSleepBtn();

/* ---------- play all ---------- */

const playAllBtn = document.getElementById("playAllBtn");
if (playAllBtn) playAllBtn.addEventListener("click", () => {
  const first = document.querySelector("[data-play]");
  if (first) first.click();
});
const shuffleAllBtn = document.getElementById("shuffleAllBtn");
if (shuffleAllBtn) shuffleAllBtn.addEventListener("click", () => {
  const tracks = visibleTracks();
  if (!tracks.length) { showToast("آهنگی برای پخش نیست"); return; }
  playList(tracks, true);
});

/* ---------- now playing sheet ---------- */
const sheet = document.getElementById("sheet");
const sheetBody = document.getElementById("sheetBody");
let sheetTrack = null;
const GENRE_FAMILIES = [
  ["electronic", "house", "techno", "trance", "ambient", "drum & bass", "dubstep", "edm", "dance"],
  ["pop", "r&b", "soul", "hip-hop", "rap", "funk"],
  ["rock", "metal", "punk", "alternative", "indie"],
  ["acoustic", "folk", "country", "reggae", "jazz", "blues", "classical"],
  ["پاپ", "سنتی", "راک", "رپ", "هیپ‌هاپ"],
];
function genreFamily(genre) {
  const g = String(genre || "").trim().toLowerCase();
  if (!g) return -1;
  return GENRE_FAMILIES.findIndex((fam) => fam.some((k) => g.includes(k)));
}
function similarTracks(track) {
  const genre = String(track.genre || "").trim();
  const artist = String(track.artist || "").trim();
  const family = genreFamily(genre);
  return allTracks
    .filter((t) => String(t.id) !== String(track.id))
    .map((t) => ({
      t,
      score: (artist && String(t.artist || "").trim() === artist ? 3 : 0) +
        (genre && String(t.genre || "").trim() === genre ? 2 : 0) +
        (family >= 0 && genreFamily(t.genre) === family ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((x) => x.t);
}
function applyCoverTint(track) {
  const card = sheet.querySelector(".sheet-card");
  if (!card) return;
  card.style.setProperty("--sheet-tint", "transparent");
  if (!track.cover) return;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    try {
      const cv = document.createElement("canvas");
      cv.width = 16; cv.height = 16;
      const ctx = cv.getContext("2d");
      ctx.drawImage(img, 0, 0, 16, 16);
      const d = ctx.getImageData(0, 0, 16, 16).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
      if (!n) return;
      card.style.setProperty("--sheet-tint",
        "rgba(" + Math.round(r / n) + "," + Math.round(g / n) + "," + Math.round(b / n) + ",0.22)");
    } catch (e) { /* cover host without CORS: keep neutral sheet */ }
  };
  img.src = track.cover;
}
function openSheet(track, { fromHistory = false } = {}) {
  const wasHidden = sheet.classList.contains("hidden");
  if (wasHidden) rememberFocus();
  sheetTrack = track;
  sheet.setAttribute("aria-label", "صفحه پخش " + (track.title || ""));
  const rows = [];
  if (track.album) rows.push(["آلبوم", track.album, "album"]);
  if (track.genre) rows.push(["ژانر", track.genre, "genre"]);
  if (track.duration) rows.push(["مدت", track.duration]);
  if (track.quality) rows.push(["کیفیت", track.quality]);
  if (track.releaseDate) rows.push(["تاریخ انتشار", track.releaseDate]);
  if (track.language) rows.push(["زبان", track.language]);
  const isCurrent = currentTrack && currentTrack.id === track.id;
  const isPlaying = isCurrent && !els.audio.paused;
  const isFav = favorites.has(String(track.id));
  const queueNow = queueTracks();
  const queueIndex = queueNow.findIndex((t) => String(t.id) === String(track.id));
  const nextUp = !shuffleOn && queueIndex >= 0 && queueNow.length > 1
    ? queueNow[(queueIndex + 1) % queueNow.length] : null;
  sheetBody.innerHTML =
    '<div class="sheet-cover">' + coverHtml(track, "sheet-cover-img") + "</div>" +
    '<div class="sheet-head"><div class="sheet-head-text">' +
    '<h3 class="sheet-title">' + escapeHtml(track.title) + "</h3>" +
    (track.artist ? '<button class="sheet-artist sheet-artist-link" type="button" id="sheetArtist" aria-label="همه آهنگ‌های ' + escapeHtml(track.artist) + '">' + escapeHtml(track.artist) + "</button>" : "") + "</div>" +
    '<button class="mode-btn sheet-fav" type="button" id="sheetShare" aria-label="اشتراک‌گذاری آهنگ">' + ICONS.share + "</button>" +
    '<button class="mode-btn sheet-fav' + (isFav ? " is-fav" : "") + '" type="button" id="sheetFav" aria-pressed="' + isFav +
    '" aria-label="' + (isFav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها") + '">' +
    (isFav ? ICONS.heartFilled : ICONS.heart) + "</button></div>" +
    '<div class="sheet-rating" role="group" aria-label="امتیاز من به این آهنگ"><span class="sheet-rating-label">امتیاز من</span>' +
    [1,2,3,4,5].map((n) => '<button class="star-btn' + (n <= ratingOf(track.id) ? " is-on" : "") + '" type="button" data-rate="' + n + '" aria-pressed="' + (n <= ratingOf(track.id)) + '" aria-label="امتیاز ' + n + ' از ۵"><svg viewBox="0 0 24 24" fill="' + (n <= ratingOf(track.id) ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/></svg></button>').join("") + "</div>" +
    '<div class="sheet-chips">' +
    (savedPosition(track.id) > 0 || (isCurrent && els.audio.currentTime > 10)
      ? '<button class="artist-follow sheet-follow" type="button" id="sheetRestart">از ابتدا</button>'
      : "") +
    (track.artist ? '<button class="artist-follow sheet-follow' + (isFollowedArtist(track.artist) ? " is-on" : "") +
      '" type="button" id="sheetFollow" aria-pressed="' + isFollowedArtist(track.artist) + '">' +
      (isFollowedArtist(track.artist) ? ICONS.check + "دنبال می‌کنی" : "دنبال کن") + "</button>" : "") +
    '<button class="artist-follow sheet-follow" type="button" id="sheetSpeed" aria-label="سرعت پخش">سرعت ' +
      faNum(playbackRate) + "×</button>" +
    '<button class="artist-follow sheet-follow" type="button" id="sheetBack10" aria-label="۱۰ ثانیه عقب" dir="ltr">-10s</button>' +
    '<button class="artist-follow sheet-follow" type="button" id="sheetFwd10" aria-label="۱۰ ثانیه جلو" dir="ltr">+10s</button></div>' +
    '<div class="sheet-progress" dir="ltr"><span id="sheetElapsed">0:00</span>' +
      '<input type="range" id="sheetSeek" min="0" max="100" step="0.1" value="0" aria-label="پیشرفت پخش">' +
      '<span id="sheetRemaining" role="button" tabindex="0" title="زمان باقی‌مانده / مدت کل" aria-label="تغییر نمایش زمان باقی‌مانده و مدت کل" style="cursor:pointer">-0:00</span></div>' +
    '<div class="sheet-controls" dir="ltr">' +
      '<button class="mode-btn' + (shuffleOn ? " is-on" : "") + '" id="sheetShuffle" type="button" aria-label="پخش تصادفی" aria-pressed="' + shuffleOn + '">' + ICONS.shuffle + "</button>" +
      '<button class="skip-btn" id="sheetNext" type="button" aria-label="آهنگ بعدی">' + ICONS.next + "</button>" +
      '<button class="sheet-play-main" id="sheetPlay" type="button" aria-label="' + (isPlaying ? "مکث" : "پخش") + '">' +
        (isPlaying ? ICONS.pause : ICONS.play) + "</button>" +
      '<button class="skip-btn" id="sheetPrev" type="button" aria-label="آهنگ قبلی">' + ICONS.prev + "</button>" +
      '<button class="mode-btn' + (repeatMode !== "off" ? " is-on" : "") + '" id="sheetRepeat" type="button" aria-label="تکرار" aria-pressed="' + (repeatMode !== "off") + '">' +
        ICONS.repeat + (repeatMode === "one" ? '<span class="repeat-one" aria-hidden="true">۱</span>' : "") + "</button>" +
    "</div>" +
    '<div class="sheet-actions"><a class="sheet-download" href="' + escapeHtml(track.streamUrl) + '" download target="_blank" rel="noopener noreferrer">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 19h16"/></svg>' +
      "دانلود آهنگ</a>" +
    '<button class="sheet-sleep" type="button" id="sheetAddPlaylist">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
      "پلی‌لیست</button>" +
    '<button class="sheet-sleep" type="button" id="sheetPlayNext">' + ICONS.queue + "بعدی پخش شود</button>" +
    '<button class="sheet-sleep" type="button" id="sheetAddQueue">' + ICONS.queue + "افزودن به صف</button>" +
    '<button class="sheet-sleep' + (laterTracks.has(String(track.id)) ? " is-on" : "") +
      '" type="button" id="sheetLater" aria-pressed="' + laterTracks.has(String(track.id)) + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>' +
      (laterTracks.has(String(track.id)) ? "در «بعداً گوش بده»" : "بعداً گوش بده") + "</button>" +
    '<button class="sheet-sleep" type="button" id="sheetRadio">' + ICONS.shuffle + "رادیو این آهنگ</button>" +
    (document.fullscreenEnabled
      ? '<button class="sheet-sleep" type="button" id="sheetFullscreen">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>' +
        (document.fullscreenElement ? "خروج از تمام‌صفحه" : "تمام‌صفحه") + "</button>"
      : "") +
    '<button class="sheet-sleep" type="button" id="sheetCopyInfo">' + ICONS.source + "کپی اطلاعات آهنگ</button>" +
    '<button class="sheet-sleep' + (noteOf(track.id) ? " is-on" : "") + '" type="button" id="sheetNote">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>' +
      "یادداشت من</button>" +
    '<button class="sheet-sleep' + (abLoop && String(abLoop.id) === String(track.id) ? " is-on" : "") +
      '" type="button" id="sheetAB" aria-pressed="' + !!(abLoop && String(abLoop.id) === String(track.id)) + '">' +
      ICONS.repeat + (abLoop && String(abLoop.id) === String(track.id)
        ? (abLoop.b ? "تکرار بخش: " + formatTime(abLoop.a) + " تا " + formatTime(abLoop.b) : "نقطه شروع: " + formatTime(abLoop.a) + "؛ پایان را بزن")
        : "تکرار بخش A-B") + "</button>" +
    '<button class="sheet-sleep' + (sleepMinutes !== 0 ? " is-on" : "") + '" type="button" id="sheetSleep" aria-pressed="' + (sleepMinutes !== 0) + '">' +
      ICONS.sleep + (sleepMinutes === -1 ? "خواب: پایان آهنگ" : sleepMinutes > 0 ? "خواب: " + faNum(Math.max(1, Math.ceil((sleepEndsAt - Date.now()) / 60000))) + " دقیقه" : "تایمر خواب") +
      "</button></div>" +
    (track.description ? '<p class="sheet-desc">' + escapeHtml(track.description) + "</p>" : "") +
    (noteOf(track.id) ? '<button class="sheet-note" type="button" id="sheetNoteBox"><span class="sheet-note-label">یادداشت من</span>' +
      escapeHtml(noteOf(track.id)) + "</button>" : "") +
    (track.lyrics ? '<div class="sheet-lyrics"><div class="sheet-lyrics-head"><h4 class="sheet-lyrics-title">متن آهنگ</h4>' +
      '<span class="sheet-lyrics-tools"><button class="lyrics-tool" type="button" id="lyricsSizeBtn" aria-pressed="' + (localStorage.getItem("om-lyrics-large") === "1") + '">' +
      (localStorage.getItem("om-lyrics-large") === "1" ? "متن معمولی" : "متن بزرگ") + '</button>' +
      '<button class="lyrics-tool" type="button" id="lyricsCopyBtn">کپی متن</button></span></div>' +
      '<p class="sheet-lyrics-text' + (localStorage.getItem("om-lyrics-large") === "1" ? " is-large" : "") + '">' +
      escapeHtml(track.lyrics) + "</p></div>" : "") +
    (rows.length ? '<dl class="sheet-rows">' + rows.map(([k, v, kind]) =>
      "<div><dt>" + k + "</dt><dd>" + (kind
        ? '<button class="sheet-row-link" type="button" data-sheet-filter="' + kind + '">' + escapeHtml(v) + "</button>"
        : escapeHtml(v)) + "</dd></div>").join("") + "</dl>" : "") +
    (track.source ? '<p class="sheet-source">منبع: ' +
      (track.sourceUrl && /^https?:\/\//.test(track.sourceUrl)
        ? '<a href="' + escapeHtml(track.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(track.source) + "</a>"
        : escapeHtml(track.source)) + "</p>" : "") +
    (nextUp && String(nextUp.id) !== String(track.id)
      ? '<h4 class="sheet-similar-title">بعدی در صف</h4><div class="sheet-similar">' +
        '<button class="similar-item" type="button" data-next-up="' + escapeHtml(nextUp.id) + '">' +
        '<span class="similar-cover">' + coverHtml(nextUp, "similar-cover-img") + "</span>" +
        '<span class="queue-text"><span class="queue-title">' + escapeHtml(nextUp.title) + "</span>" +
        '<span class="queue-artist">' + escapeHtml(nextUp.artist || "") + "</span></span>" +
        ICONS.play + "</button></div>"
      : "") +
    (similarTracks(track).length
      ? '<h4 class="sheet-similar-title">آهنگ‌های مشابه</h4><div class="sheet-similar">' +
        similarTracks(track).map((t) =>
          '<button class="similar-item" type="button" data-similar="' + escapeHtml(t.id) + '">' +
          '<span class="similar-cover">' + coverHtml(t, "similar-cover-img") + "</span>" +
          '<span class="queue-text"><span class="queue-title">' + escapeHtml(t.title) + "</span>" +
          '<span class="queue-artist">' + escapeHtml(t.artist || "") + "</span></span>" +
          ICONS.play + "</button>").join("") + "</div>"
      : "");
  if (!fromHistory) {
    const url = new URL(location.href);
    if (url.searchParams.get("track") !== String(track.id)) url.searchParams.delete("t");
    url.searchParams.set("track", track.id);
    try {
      if (wasHidden) history.pushState({ ...history.state, omSheet: true }, "", url);
      else history.replaceState(history.state, "", url);
    } catch (e) { /* ignore */ }
  }
  sheet.classList.remove("hidden");
  applyCoverTint(track);
  lockScroll(true);
  if (wasHidden) { const cb = document.getElementById("sheetClose"); if (cb) cb.focus(); }
  const ensureCurrent = () => {
    if (!currentTrack || currentTrack.id !== track.id) playTrack(track);
  };
  document.getElementById("sheetShuffle").addEventListener("click", () => {
    els.shuffleBtn.click();
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetRepeat").addEventListener("click", () => {
    els.repeatBtn.click();
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetPrev").addEventListener("click", () => {
    ensureCurrent();
    if (els.audio.currentTime > 3) { els.audio.currentTime = 0; return; }
    stepTrack(-1);
    if (currentTrack) openSheet(currentTrack);
  });
  document.getElementById("sheetNext").addEventListener("click", () => {
    ensureCurrent();
    stepTrack(1);
    if (currentTrack) openSheet(currentTrack);
  });
  const sheetFollowBtn = document.getElementById("sheetFollow");
  if (sheetFollowBtn) sheetFollowBtn.addEventListener("click", () => {
    toggleFollowArtist(track.artist);
    if (sheetTrack) openSheet(sheetTrack);
  });
  sheetBody.querySelectorAll("[data-rate]").forEach((btn) => {
    btn.addEventListener("click", () => { setRating(track.id, Number(btn.getAttribute("data-rate"))); if (sheetTrack) openSheet(sheetTrack); });
  });
  const sheetArtistBtn = document.getElementById("sheetArtist");
  if (sheetArtistBtn) sheetArtistBtn.addEventListener("click", () => {
    activeArtist = String(track.artist || "").trim();
    activeGenre = ""; activeAlbum = "";
    if (els.search) els.search.value = "";
    if (els.searchClear) els.searchClear.classList.add("hidden");
    closeSheet();
    renderGenreFilter(); renderPlaylists(); renderTracks();
    document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  sheetBody.querySelectorAll("[data-sheet-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kind = btn.getAttribute("data-sheet-filter");
      activeArtist = "";
      if (kind === "album") { activeAlbum = String(track.album || "").trim(); activeGenre = ""; }
      else { activeGenre = String(track.genre || "").trim(); activeAlbum = ""; }
      if (els.search) els.search.value = "";
      if (els.searchClear) els.searchClear.classList.add("hidden");
      closeSheet();
      renderAlbums(); renderGenreFilter(); renderPlaylists(); renderTracks();
      document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  document.getElementById("sheetShare").addEventListener("click", () => shareTrack(track));
  sheetBody.querySelectorAll("[data-next-up]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = allTracks.find((t) => String(t.id) === btn.getAttribute("data-next-up"));
      if (!next) return;
      playTrack(next, { keepQueue: true, restart: true });
      openSheet(next);
    });
  });
  sheetBody.querySelectorAll("[data-similar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = allTracks.find((t) => String(t.id) === btn.getAttribute("data-similar"));
      if (!next) return;
      playTrack(next);
      openSheet(next);
    });
  });
  document.getElementById("sheetAddPlaylist").addEventListener("click", () => addTrackToPlaylist(track));
  document.getElementById("sheetNote").addEventListener("click", () => openNoteEditor(track));
  const sheetFsBtn = document.getElementById("sheetFullscreen");
  if (sheetFsBtn) sheetFsBtn.addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => showToast("تمام‌صفحه روی این مرورگر نشد"));
    }
  });
  const sheetNoteBox = document.getElementById("sheetNoteBox");
  if (sheetNoteBox) sheetNoteBox.addEventListener("click", () => openNoteEditor(track));
  document.getElementById("sheetRadio").addEventListener("click", () => {
    const similar = similarTracks(track);
    const rest = allTracks.filter((t) => String(t.id) !== String(track.id) &&
      !similar.some((x) => String(x.id) === String(t.id)));
    const shuffledRest = rest.slice();
    for (let i = shuffledRest.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledRest[i], shuffledRest[j]] = [shuffledRest[j], shuffledRest[i]];
    }
    const radio = [track].concat(similar, shuffledRest);
    playList(radio, false);
    showToast("رادیو «" + track.title + "» شروع شد");
    if (sheetTrack) openSheet(track);
  });
  document.getElementById("sheetSpeed").addEventListener("click", () => {
    const rates = [1, 1.25, 1.5, 2, 0.75];
    playbackRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    els.audio.playbackRate = playbackRate;
    try { localStorage.setItem("om-rate", String(playbackRate)); } catch (e) { /* ignore */ }
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetBack10").addEventListener("click", () => {
    if (!currentTrack || String(currentTrack.id) !== String(track.id)) playTrack(track);
    els.audio.currentTime = Math.max(0, els.audio.currentTime - 10);
  });
  document.getElementById("sheetFwd10").addEventListener("click", () => {
    if (!currentTrack || String(currentTrack.id) !== String(track.id)) playTrack(track);
    const d = els.audio.duration;
    els.audio.currentTime = Number.isFinite(d) && d > 0 ? Math.min(d, els.audio.currentTime + 10) : els.audio.currentTime + 10;
  });
  const sheetRestartBtn = document.getElementById("sheetRestart");
  if (sheetRestartBtn) sheetRestartBtn.addEventListener("click", () => {
    delete trackPositions[String(track.id)];
    try { localStorage.setItem("om-positions", JSON.stringify(trackPositions)); } catch (e) { /* ignore */ }
    if (currentTrack && String(currentTrack.id) === String(track.id)) {
      els.audio.currentTime = 0;
      const promise = els.audio.play();
      if (promise && promise.catch) promise.catch(() => {});
      paintProgress();
    } else {
      playTrack(track, { restart: true });
    }
    renderRecent();
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetAB").addEventListener("click", () => {
    if (!currentTrack || String(currentTrack.id) !== String(track.id)) {
      playTrack(track);
      showToast("اول آهنگ شروع شد؛ در نقطه شروع بخش دوباره بزن");
      return;
    }
    if (!abLoop || String(abLoop.id) !== String(track.id)) {
      abLoop = { id: String(track.id), a: els.audio.currentTime, b: null };
      showToast("نقطه شروع بخش ثبت شد؛ در نقطه پایان دوباره بزن");
    } else if (!abLoop.b) {
      if (els.audio.currentTime <= abLoop.a + 1) {
        showToast("نقطه پایان باید بعد از شروع باشد");
        return;
      }
      abLoop.b = els.audio.currentTime;
      els.audio.currentTime = abLoop.a;
      showToast("تکرار بخش فعال شد");
    } else {
      abLoop = null;
      showToast("تکرار بخش خاموش شد");
    }
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetPlayNext").addEventListener("click", () => playNextInQueue(track));
  document.getElementById("sheetAddQueue").addEventListener("click", () => addToQueueEnd(track));
  document.getElementById("sheetCopyInfo").addEventListener("click", async () => {
    const lines = [track.title, track.artist ? "خواننده: " + track.artist : "",
      track.album ? "آلبوم: " + track.album : "", track.genre ? "ژانر: " + track.genre : "",
      track.duration ? "مدت: " + track.duration : "", track.source ? "منبع: " + track.source : ""]
      .filter(Boolean).join("\n");
    try { await navigator.clipboard.writeText(lines); showToast("اطلاعات آهنگ کپی شد"); }
    catch (e) { showToast("کپی نشد؛ مرورگر اجازه نداد"); }
  });
  const lyricsCopyBtn = document.getElementById("lyricsCopyBtn");
  if (lyricsCopyBtn) lyricsCopyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText((track.title || "") + (track.artist ? " — " + track.artist : "") + "\n\n" + track.lyrics); showToast("متن آهنگ کپی شد"); }
    catch (e) { showToast("کپی نشد؛ مرورگر اجازه نداد"); }
  });
  const lyricsSizeBtn = document.getElementById("lyricsSizeBtn");
  if (lyricsSizeBtn) lyricsSizeBtn.addEventListener("click", () => {
    try { localStorage.setItem("om-lyrics-large", localStorage.getItem("om-lyrics-large") === "1" ? "0" : "1"); } catch (e) {}
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetLater").addEventListener("click", () => {
    toggleLater(track.id);
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetSleep").addEventListener("click", () => {
    els.sleepBtn.click();
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetFav").addEventListener("click", () => {
    toggleFavorite(track.id);
    if (sheetTrack) openSheet(sheetTrack);
  });
  document.getElementById("sheetPlay").addEventListener("click", () => {
    toggleTrack(track);
    setTimeout(() => { if (sheetTrack) openSheet(sheetTrack); }, 60);
  });
  const seek = document.getElementById("sheetSeek");
  const syncSheet = () => {
    if (!sheetTrack || sheet.classList.contains("hidden")) return;
    const d = els.audio.duration;
    if (Number.isFinite(d) && d > 0 && currentTrack && currentTrack.id === sheetTrack.id) {
      seek.value = (els.audio.currentTime / d) * 100;
      seek.style.setProperty("--fill", seek.value + "%");
      document.getElementById("sheetElapsed").textContent = formatTime(els.audio.currentTime);
      document.getElementById("sheetRemaining").textContent = timeEndLabel(d, els.audio.currentTime);
    }
  };
  syncSheet();
  const sheetRem = document.getElementById("sheetRemaining");
  if (sheetRem) {
    sheetRem.addEventListener("click", toggleTimeMode);
    sheetRem.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleTimeMode(); }
    });
  }
  seek.addEventListener("input", () => {
    seek.style.setProperty("--fill", seek.value + "%");
    const d = els.audio.duration;
    if (currentTrack && currentTrack.id === track.id && Number.isFinite(d) && d > 0) {
      els.audio.currentTime = (seek.value / 100) * d;
    }
  });
  seek.addEventListener("change", () => {
    if (!currentTrack || currentTrack.id !== track.id) {
      const pct = Number(seek.value) / 100;
      playTrack(track);
      els.audio.addEventListener("loadedmetadata", function onMeta() {
        els.audio.removeEventListener("loadedmetadata", onMeta);
        if (Number.isFinite(els.audio.duration)) els.audio.currentTime = pct * els.audio.duration;
      });
    }
  });
  clearInterval(window.__sheetTimer);
  window.__sheetTimer = setInterval(syncSheet, 500);
}
function closeSheet({ fromHistory = false } = {}) {
  if (sheet.classList.contains("hidden")) return;
  sheet.classList.add("hidden");
  sheetTrack = null;
  clearInterval(window.__sheetTimer);
  if (modal.classList.contains("hidden")) lockScroll(false);
  restoreFocus();
  if (fromHistory) return;
  if (history.state?.omSheet) {
    history.back();
    return;
  }
  const url = new URL(location.href);
  url.searchParams.delete("track");
  url.searchParams.delete("t");
  try { history.replaceState(history.state, "", url); } catch (e) { /* ignore */ }
}
function shareTrack(track) {
  let url = location.origin + location.pathname + "?track=" + encodeURIComponent(track.id);
  const at = currentTrack && String(currentTrack.id) === String(track.id)
    ? Math.floor(els.audio.currentTime || 0) : 0;
  if (at >= 10) url += "&t=" + at;
  const title = (track.title || "OPEN MEDIA") + (track.artist ? " — " + track.artist : "");
  if (navigator.share) {
    navigator.share({ title, text: title + " در OPEN MEDIA", url }).catch(() => {});
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url)
      .then(() => showToast("لینک آهنگ کپی شد"))
      .catch(() => showToast(url));
  } else {
    showToast(url);
  }
}
document.getElementById("sheetClose").addEventListener("click", closeSheet);
/* swipe down (from the top, sheet not scrolled) closes the now-playing sheet */
(function initSheetSwipe() {
  const card = sheet.querySelector(".sheet-card");
  if (!card) return;
  let startY = null;
  let dy = 0;
  card.addEventListener("touchstart", (e) => {
    startY = card.scrollTop <= 0 && e.touches.length === 1 ? e.touches[0].clientY : null;
    dy = 0;
  }, { passive: true });
  card.addEventListener("touchmove", (e) => {
    if (startY === null || e.touches.length !== 1) return;
    dy = e.touches[0].clientY - startY;
    if (dy > 0 && card.scrollTop <= 0) {
      card.style.transform = "translateY(" + Math.min(dy * 0.65, 220) + "px)";
    } else {
      card.style.transform = "";
    }
  }, { passive: true });
  const endSwipe = () => {
    const shouldClose = startY !== null && dy > 95;
    startY = null; dy = 0;
    card.style.transform = "";
    if (shouldClose) closeSheet();
  };
  card.addEventListener("touchend", endSwipe);
  card.addEventListener("touchcancel", endSwipe);
})();
sheet.addEventListener("keydown", (e) => trapTab(sheet, e));
sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });

/* ---------- init ---------- */

/* ---------- search ---------- */

/* voice search (only where the browser supports it) */
(function initVoiceSearch() {
  const micBtn = document.getElementById("searchMic");
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!micBtn || !Ctor) return;
  micBtn.classList.remove("hidden");
  let recognition = null;
  micBtn.addEventListener("click", () => {
    if (recognition) { try { recognition.stop(); } catch (e) { /* ignore */ } return; }
    recognition = new Ctor();
    recognition.lang = "fa-IR";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    micBtn.classList.add("is-listening");
    micBtn.setAttribute("aria-label", "در حال گوش دادن؛ برای توقف بزن");
    showToast("بگو… اسم آهنگ یا خواننده را بگو");
    recognition.onresult = (event) => {
      const text = event.results && event.results[0] && event.results[0][0]
        ? String(event.results[0][0].transcript || "").trim() : "";
      if (text) { saveRecentSearch(text); applySearch(text); }
    };
    recognition.onerror = () => showToast("جست‌وجوی صوتی انجام نشد؛ دوباره امتحان کن");
    recognition.onend = () => {
      recognition = null;
      micBtn.classList.remove("is-listening");
      micBtn.setAttribute("aria-label", "جست‌وجوی صوتی");
    };
    try { recognition.start(); } catch (e) { recognition = null; micBtn.classList.remove("is-listening"); }
  });
})();
function setSearchOpen(open) {
  els.searchRow.hidden = !open;
  els.searchToggle.setAttribute("aria-expanded", String(open));
  els.topbar.classList.toggle("search-open", open);
  if (!open) hideSuggest();
}
function focusSearch() {
  setSearchOpen(true);
  els.search.focus();
  els.search.select();
}
els.searchToggle.addEventListener("click", () => {
  if (els.searchRow.hidden) focusSearch();
  else setSearchOpen(false);
});
function clearSearch() {
  if (!els.search) return;
  els.search.value = "";
  if (els.searchClear) els.searchClear.classList.add("hidden");
  renderTracks();
}
/* ---------- search suggestions + recent searches (on-device) ---------- */
let recentSearches = [];
try {
  const savedSearches = JSON.parse(localStorage.getItem("om-searches") || "[]");
  if (Array.isArray(savedSearches)) recentSearches = savedSearches.map(String).slice(0, 8);
} catch (e) { /* ignore */ }
function saveRecentSearch(q) {
  const value = String(q || "").trim();
  if (value.length < 2) return;
  recentSearches = [value].concat(recentSearches.filter((x) => normalizeText(x) !== normalizeText(value))).slice(0, 8);
  try { localStorage.setItem("om-searches", JSON.stringify(recentSearches)); } catch (e) { /* ignore */ }
}
let suggestActive = -1;
function hideSuggest() {
  suggestActive = -1;
  const box = document.getElementById("searchSuggest");
  if (box) { box.classList.add("hidden"); box.innerHTML = ""; }
  if (els.search) els.search.setAttribute("aria-expanded", "false");
}
function applySearch(value) {
  if (!els.search) return;
  els.search.value = value;
  activeArtist = "";
  if (els.searchClear) els.searchClear.classList.toggle("hidden", !value);
  hideSuggest();
  renderGenreFilter(); renderPlaylists(); renderTracks();
  document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
}
function renderSuggest() {
  const box = document.getElementById("searchSuggest");
  if (!box || !els.search) return;
  const query = normalizeText(els.search.value);
  let items = [];
  let head = "";
  if (!query) {
    if (!recentSearches.length) { hideSuggest(); return; }
    head = '<div class="suggest-head"><span>جست‌وجوهای اخیر</span>' +
      '<button class="suggest-clear" id="suggestClear" type="button">پاک کردن</button></div>';
    items = recentSearches.map((q) => ({ kind: "recent", label: q, sub: "", value: q }));
  } else {
    const seen = new Set();
    const push = (kind, label, sub, value) => {
      const key = kind + ":" + normalizeText(label);
      if (!label || seen.has(key) || items.length >= 8) return;
      seen.add(key); items.push({ kind, label, sub, value });
    };
    allTracks.forEach((t) => {
      if (normalizeText(t.artist).includes(query)) push("artist", String(t.artist || "").trim(), "خواننده", String(t.artist || "").trim());
    });
    allTracks.forEach((t) => {
      if (normalizeText(t.genre).includes(query)) push("genre", String(t.genre || "").trim(), "ژانر", String(t.genre || "").trim());
    });
    allTracks.forEach((t) => {
      if (normalizeText(t.title).includes(query)) push("track", t.title, t.artist || "", t.title);
    });
    if (!items.length) { hideSuggest(); return; }
  }
  box.innerHTML = head + items.map((it, i) => {
    const inner = ICONS.search + '<span class="suggest-label">' + escapeHtml(it.label) + "</span>" +
      (it.sub ? '<span class="suggest-sub">' + escapeHtml(it.sub) + "</span>" : "");
    if (it.kind === "recent") {
      return '<div class="suggest-row"><button class="suggest-item" type="button" role="option" data-suggest="' + i + '">' +
        inner + "</button>" +
        '<button class="suggest-remove" type="button" data-suggest-remove="' + i +
        '" aria-label="حذف «' + escapeHtml(it.label) + '» از جست‌وجوهای اخیر">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
    }
    return '<button class="suggest-item" type="button" role="option" data-suggest="' + i + '">' + inner + "</button>";
  }).join("");
  suggestActive = -1;
  box.classList.remove("hidden");
  els.search.setAttribute("aria-expanded", "true");
  box.querySelectorAll("[data-suggest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const it = items[Number(btn.getAttribute("data-suggest"))];
      if (!it) return;
      saveRecentSearch(it.value);
      if (it.kind === "artist") {
        activeArtist = it.value; activeGenre = ""; els.search.value = "";
        if (els.searchClear) els.searchClear.classList.add("hidden");
        hideSuggest(); renderGenreFilter(); renderPlaylists(); renderTracks();
        document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (it.kind === "genre") {
        activeGenre = it.value; activeArtist = ""; els.search.value = "";
        if (els.searchClear) els.searchClear.classList.add("hidden");
        hideSuggest(); renderGenreFilter(); renderPlaylists(); renderTracks();
        document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        applySearch(it.value);
      }
    });
  });
  box.querySelectorAll("[data-suggest-remove]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const it = items[Number(btn.getAttribute("data-suggest-remove"))];
      if (!it) return;
      recentSearches = recentSearches.filter((x) => normalizeText(x) !== normalizeText(it.value));
      try {
        if (recentSearches.length) localStorage.setItem("om-searches", JSON.stringify(recentSearches));
        else localStorage.removeItem("om-searches");
      } catch (e) { /* ignore */ }
      renderSuggest();
      if (els.search) els.search.focus();
    });
  });
  const clearBtn = document.getElementById("suggestClear");
  if (clearBtn) clearBtn.addEventListener("click", () => {
    recentSearches = [];
    try { localStorage.removeItem("om-searches"); } catch (e) { /* ignore */ }
    hideSuggest();
  });
}
if (els.search) {
  els.search.addEventListener("input", () => {
    if (els.searchClear) els.searchClear.classList.toggle("hidden", !els.search.value);
    renderTracks();
    renderSuggest();
  });
  els.search.addEventListener("focus", renderSuggest);
  els.search.addEventListener("keydown", (e) => {
    const box = document.getElementById("searchSuggest");
    const items = box ? box.querySelectorAll("[data-suggest]") : [];
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && items.length) {
      e.preventDefault();
      suggestActive = e.key === "ArrowDown"
        ? Math.min(items.length - 1, suggestActive + 1)
        : Math.max(0, suggestActive - 1);
      items.forEach((btn, i) => {
        btn.classList.toggle("is-active", i === suggestActive);
        btn.setAttribute("aria-selected", String(i === suggestActive));
      });
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      clearSearch();
      setSearchOpen(false);
      els.searchToggle.focus();
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (suggestActive >= 0 && items[suggestActive]) { items[suggestActive].click(); return; }
      saveRecentSearch(els.search.value); hideSuggest(); els.search.blur();
      els.sectionTitle.scrollIntoView({ block: "start" });
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-row")) hideSuggest();
  });
}
if (els.searchClear) {
  els.searchClear.addEventListener("click", () => { clearSearch(); focusSearch(); });
}
const searchFavBtn = document.getElementById("searchFav");
if (searchFavBtn) {
  searchFavBtn.innerHTML = ICONS.heart;
  searchFavBtn.addEventListener("click", () => {
    searchFavOnly = !searchFavOnly;
    searchFavBtn.classList.toggle("is-on", searchFavOnly);
    searchFavBtn.innerHTML = searchFavOnly ? ICONS.heartFilled : ICONS.heart;
    searchFavBtn.setAttribute("aria-pressed", String(searchFavOnly));
    renderTracks();
    if (searchFavOnly && !favoriteCount()) showToast("هنوز علاقه‌مندی نداری؛ روی قلب آهنگ‌ها بزن");
  });
}
document.addEventListener("keydown", (e) => {
  if (!els.profile.hidden || !modal.classList.contains("hidden") || !sheet.classList.contains("hidden")) return;
  const tag = (e.target && e.target.tagName) || "";
  if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && !e.metaKey && !e.ctrlKey) {
    e.preventDefault();
    focusSearch();
  }
});
els.playerCoverSlot.innerHTML = window.__omCoverFallback("player-cover");
setPlayIcon();
renderThemeIcon();
loadCatalog();

/* ---------- play queue ---------- */
function materializeQueue() {
  if (!queueIds.length) queueIds = queueTracks().map((t) => t.id);
  return queueTracks();
}
function durationSecOf(track) {
  const parts = String((track && track.duration) || "").split(":").map(Number);
  if (parts.some((n) => !Number.isFinite(n))) return 0;
  return parts.reduce((acc, n) => acc * 60 + n, 0);
}
function faDuration(totalSec) {
  const sec = Math.max(0, Math.round(totalSec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  if (h) return faNum(h) + " ساعت و " + faNum(m) + " دقیقه";
  if (m) return faNum(m) + " دقیقه";
  return faNum(sec) + " ثانیه";
}
function openQueue() {
  const q = materializeQueue();
  const items = q.map((t, i) => {
    const isCurrent = currentTrack && String(currentTrack.id) === String(t.id);
    const tools = isCurrent
      ? '<span class="modal-item-count">در حال پخش</span>'
      : '<span class="queue-tools">' +
        '<button class="queue-tool" type="button" data-queue-move="-1" data-queue-i="' + i + '" aria-label="بردن بالاتر در صف"' + (i === 0 ? " disabled" : "") + ">" + ICONS.up + "</button>" +
        '<button class="queue-tool" type="button" data-queue-move="1" data-queue-i="' + i + '" aria-label="بردن پایین‌تر در صف"' + (i === q.length - 1 ? " disabled" : "") + ">" + ICONS.down + "</button>" +
        '<button class="queue-tool" type="button" data-queue-remove="' + i + '" aria-label="حذف از صف">' + ICONS.x + "</button></span>";
    return '<div class="modal-item queue-item' + (isCurrent ? " is-current" : "") + '">' +
      '<button class="queue-main" type="button" data-queue-index="' + i + '">' +
      '<span class="queue-text"><span class="queue-title">' + escapeHtml(t.title) + "</span>" +
      '<span class="queue-artist">' + escapeHtml(t.artist || "") + "</span></span></button>" +
      (t.duration ? '<span class="queue-duration" dir="ltr">' + escapeHtml(String(t.duration).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])) + "</span>" : "") +
      tools + "</div>";
  }).join("");
  const totalSec = q.reduce((sum, t) => sum + durationSecOf(t), 0);
  const curIdx = currentTrack ? q.findIndex((t) => String(t.id) === String(currentTrack.id)) : -1;
  let remainSec = curIdx >= 0
    ? q.slice(curIdx + 1).reduce((sum, t) => sum + durationSecOf(t), 0)
    : totalSec;
  if (curIdx >= 0 && Number.isFinite(els.audio.duration) && els.audio.duration > 0) {
    remainSec += Math.max(0, els.audio.duration - (els.audio.currentTime || 0));
  } else if (curIdx >= 0) remainSec += durationSecOf(q[curIdx]);
  const summary = q.length
    ? '<p class="modal-text queue-summary">' + faNum(q.length) + " آهنگ" +
      (totalSec ? " • مدت کل " + faDuration(totalSec) : "") +
      (curIdx >= 0 && remainSec ? " • باقی‌مانده " + faDuration(remainSec) : "") + "</p>"
    : "";
  openModal('<h3 class="modal-title">صف پخش</h3>' + summary +
    '<div class="modal-actions queue-actions">' +
    (q.length ? '<button class="pill-btn" id="queueSavePlaylist" type="button">ذخیره پلی‌لیست</button>' : "") +
    (q.length > 2 ? '<button class="pill-btn secondary" id="queueShuffle" type="button">بر زدن صف</button>' : "") +
    (q.length - Math.max(curIdx + 1, 0) > 1 ? '<button class="pill-btn secondary" id="queueReverse" type="button">برعکس بعدی‌ها</button>' : "") +
    (curIdx > 0 ? '<button class="pill-btn secondary" id="queueClearPlayed" type="button">حذف پخش‌شده‌ها</button>' : "") +
    (new Set(q.map((t) => String(t.id))).size < q.length ? '<button class="pill-btn secondary" id="queueDedupe" type="button">حذف تکراری‌ها</button>' : "") +
    (q.length > 1 ? '<button class="pill-btn secondary" id="queueClear" type="button">پاک کردن صف</button>' : "") +
    '<button class="pill-btn secondary" id="modalCancel" type="button">بستن</button></div>' +
    (items || '<p class="modal-text">صف خالی است.</p>'));
  modalCard.querySelectorAll("[data-queue-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const track = q[Number(btn.getAttribute("data-queue-index"))];
      closeModal();
      if (track) playTrack(track, { keepQueue: true });
    });
  });
  modalCard.querySelectorAll("[data-queue-move]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.getAttribute("data-queue-i"));
      const j = i + Number(btn.getAttribute("data-queue-move"));
      if (j < 0 || j >= queueIds.length) return;
      const tmp = queueIds[i]; queueIds[i] = queueIds[j]; queueIds[j] = tmp;
      openQueue();
    });
  });
  modalCard.querySelectorAll("[data-queue-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      queueIds.splice(Number(btn.getAttribute("data-queue-remove")), 1);
      updateSkipButtons();
      openQueue();
    });
  });
  const reverseBtn = document.getElementById("queueReverse");
  if (reverseBtn) reverseBtn.addEventListener("click", () => {
    const start = Math.max(curIdx + 1, 0);
    const upcoming = queueIds.slice(start).reverse();
    queueIds = queueIds.slice(0, start).concat(upcoming);
    updateSkipButtons();
    openQueue();
    showToast("ترتیب آهنگ‌های بعدی برعکس شد");
  });
  const savePlBtn = document.getElementById("queueSavePlaylist");
  if (savePlBtn) savePlBtn.addEventListener("click", () => {
    const ids = q.map((t) => t.id);
    promptPlaylistName("ذخیره صف به‌صورت پلی‌لیست", "صف پخش من", (name) => {
      const playlist = createPlaylist(name);
      playlist.trackIds = ids.slice();
      savePlaylists();
      renderPlaylists();
      showToast("پلی‌لیست «" + name + "» با " + faNum(ids.length) + " آهنگ ساخته شد");
    });
  });
  const shuffleQueueBtn = document.getElementById("queueShuffle");
  if (shuffleQueueBtn) shuffleQueueBtn.addEventListener("click", () => {
    /* shuffle only what is still ahead; current track and history stay put */
    const start = curIdx >= 0 ? curIdx + 1 : 0;
    const tail = queueIds.slice(start);
    for (let i = tail.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = tail[i]; tail[i] = tail[j]; tail[j] = tmp;
    }
    queueIds = queueIds.slice(0, start).concat(tail);
    openQueue();
    showToast("صف بر زده شد");
  });
  const clearPlayedBtn = document.getElementById("queueClearPlayed");
  if (clearPlayedBtn) clearPlayedBtn.addEventListener("click", () => {
    queueIds = queueIds.slice(curIdx);
    updateSkipButtons();
    openQueue();
    showToast("آهنگ‌های پخش‌شده از صف حذف شدند");
  });
  const dedupeBtn = document.getElementById("queueDedupe");
  if (dedupeBtn) dedupeBtn.addEventListener("click", () => {
    const seen = new Set();
    queueIds = queueIds.filter((id) => {
      const k = String(id);
      if (seen.has(k)) return false;
      seen.add(k); return true;
    });
    updateSkipButtons();
    openQueue();
    showToast("آهنگ‌های تکراری از صف حذف شدند");
  });
  const clearBtn = document.getElementById("queueClear");
  if (clearBtn) clearBtn.addEventListener("click", () => {
    queueIds = currentTrack ? [currentTrack.id] : [];
    updateSkipButtons();
    openQueue();
    showToast("صف پخش پاک شد");
  });
  document.getElementById("modalCancel").addEventListener("click", closeModal);
}
const queueBtn = document.getElementById("queueBtn");
if (queueBtn) {
  queueBtn.innerHTML = ICONS.queue;
  queueBtn.addEventListener("click", openQueue);
}
function addToQueueEnd(track) {
  if (!currentTrack) { playTrack(track); return; }
  if (!queueIds.length) queueIds = queueTracks().map((t) => t.id);
  if (queueIds.some((id) => String(id) === String(track.id))) {
    showToast("«" + track.title + "» از قبل در صف است");
    return;
  }
  queueIds.push(track.id);
  updateSkipButtons();
  showToast("«" + track.title + "» به صف اضافه شد");
}
function playNextInQueue(track) {
  if (!currentTrack || String(currentTrack.id) === String(track.id)) {
    playTrack(track);
    return;
  }
  if (!queueIds.length) queueIds = allTracks.map((t) => t.id);
  queueIds = queueIds.filter((id) => String(id) !== String(track.id));
  const i = queueIds.findIndex((id) => String(id) === String(currentTrack.id));
  queueIds.splice(i + 1, 0, track.id);
  showToast("«" + track.title + "» بعدی پخش می‌شود");
}

/* ---------- sort + offline ---------- */
const sortSelect = document.getElementById("sortSelect");
if (sortSelect) {
  sortSelect.value = sortMode;
  sortSelect.addEventListener("change", () => {
    sortMode = sortSelect.value;
    try { localStorage.setItem("om-sort", sortMode); } catch (e) { /* ignore */ }
    renderTracks();
  });
}
window.addEventListener("offline", () => showToast("اینترنت قطع شد؛ پخش ممکن است متوقف شود"));
window.addEventListener("online", () => showToast("اینترنت وصل شد"));

/* ---------- keyboard shortcuts ---------- */
document.addEventListener("keydown", (e) => {
  if (e.defaultPrevented || !modal.classList.contains("hidden")) return;
  if (e.key === "Escape") {
    if (!sheet.classList.contains("hidden")) closeSheet();
    else if (!els.profile.hidden) closeProfile();
    return;
  }
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
  const key = e.key.toLowerCase();
  if (key === " " && tag !== "BUTTON" && tag !== "A") {
    if (currentTrack) { e.preventDefault(); toggleTrack(currentTrack); }
  } else if (key === "arrowleft") {
    const step = e.shiftKey ? 30 : 10;
    if (currentTrack && Number.isFinite(els.audio.duration)) {
      els.audio.currentTime = Math.min(els.audio.duration, els.audio.currentTime + step);
      if (e.shiftKey) showToast(faNum(step) + " ثانیه جلو");
    }
  } else if (key === "arrowright") {
    const step = e.shiftKey ? 30 : 10;
    if (currentTrack) {
      els.audio.currentTime = Math.max(0, els.audio.currentTime - step);
      if (e.shiftKey) showToast(faNum(step) + " ثانیه عقب");
    }
  } else if (key === "n") {
    if (currentTrack) stepTrack(1);
  } else if (key === "p") {
    if (currentTrack) stepTrack(-1);
  } else if (key === "f" || key === "l") {
    if (currentTrack) toggleFavorite(currentTrack.id);
  } else if (key === "c") {
    if (currentTrack) shareTrack(currentTrack);
  } else if (key === "h") {
    if (els.profile.hidden) els.profileBtn.click();
  } else if (key === "s") {
    els.shuffleBtn.click();
    showToast(shuffleOn ? "پخش تصادفی روشن شد" : "پخش تصادفی خاموش شد");
    if (!sheet.classList.contains("hidden") && sheetTrack) openSheet(sheetTrack);
  } else if (key === "r") {
    els.repeatBtn.click();
    showToast(repeatMode === "one" ? "تکرار همین آهنگ" : repeatMode === "all" ? "تکرار همه" : "تکرار خاموش شد");
    if (!sheet.classList.contains("hidden") && sheetTrack) openSheet(sheetTrack);
  } else if (key === "q") {
    openQueue();
  } else if (key === "t") {
    els.sleepBtn.click();
    showToast(sleepMinutes === -1 ? "تایمر خواب: پایان این آهنگ"
      : sleepMinutes > 0 ? "تایمر خواب: " + faNum(sleepMinutes) + " دقیقه" : "تایمر خواب خاموش شد");
  } else if (key === "arrowup" || key === "arrowdown") {
    e.preventDefault();
    const delta = key === "arrowup" ? 0.1 : -0.1;
    els.audio.muted = false;
    els.audio.volume = Math.min(1, Math.max(0, Math.round((els.audio.volume + delta) * 10) / 10));
    els.volume.value = els.audio.volume;
    if (sleepPreFadeVolume !== null) sleepPreFadeVolume = els.audio.volume;
    try { localStorage.setItem("om-volume", String(els.audio.volume)); } catch (err) { /* ignore */ }
    showToast("صدا: " + faNum(Math.round(els.audio.volume * 100)) + "٪");
  } else if (key === "[" || key === "]") {
    const rates = [0.75, 1, 1.25, 1.5, 2];
    const i = rates.indexOf(playbackRate);
    playbackRate = rates[Math.min(rates.length - 1, Math.max(0, (i === -1 ? 1 : i) + (key === "]" ? 1 : -1)))];
    els.audio.playbackRate = playbackRate;
    try { localStorage.setItem("om-rate", String(playbackRate)); } catch (err) { /* ignore */ }
    showToast("سرعت پخش: " + faNum(playbackRate) + "×");
    if (!sheet.classList.contains("hidden") && sheetTrack) openSheet(sheetTrack);
  } else if (key === "o") {
    if (currentTrack && sheet.classList.contains("hidden")) openSheet(currentTrack);
  } else if (key === "b") {
    if (currentTrack) toggleLater(currentTrack.id);
  } else if (key === "x") {
    if (currentTrack) toggleHide(currentTrack.id);
  } else if (key === "e") {
    if (currentTrack) openNoteEditor(currentTrack);
  } else if (key === "m") {
    toggleMute();
  } else if (/^[0-9]$/.test(key)) {
    if (currentTrack && Number.isFinite(els.audio.duration) && els.audio.duration > 0) {
      els.audio.currentTime = (Number(key) / 10) * els.audio.duration;
      paintProgress();
      showToast(faNum(Number(key) * 10) + "٪ آهنگ");
    }
  } else if (key === "?") {
    openShortcutsHelp();
  }
});

/* ---------- shortcuts help ---------- */
function openShortcutsHelp() {
  const rows = [
    ["Space", "پخش / مکث"], ["← / →", "۱۰ ثانیه جلو / عقب"],
    ["Shift + ← / →", "۳۰ ثانیه جلو / عقب"],
    ["N / P", "آهنگ بعدی / قبلی"], ["F / L", "علاقه‌مندی آهنگ جاری"],
    ["C", "اشتراک‌گذاری آهنگ جاری"], ["O", "صفحه پخش آهنگ جاری"], ["H", "پروفایل من"],
    ["M", "قطع / وصل صدا"], ["↑ / ↓", "کم و زیاد کردن صدا"], ["S", "پخش تصادفی"], ["R", "تکرار"],
    ["Q", "صف پخش"], ["T", "تایمر خواب"], ["[ / ]", "کم و زیاد کردن سرعت پخش"], ["B", "بعداً گوش بده"], ["X", "مخفی‌کردن آهنگ جاری"], ["E", "یادداشت آهنگ جاری"], ["0 تا 9", "پرش به درصد آهنگ"], ["/", "جست‌وجو"], ["?", "همین راهنما"], ["Esc", "بستن"]
  ].map((r) => '<div class="shortcut-row"><span>' + r[1] + '</span><kbd dir="ltr">' + r[0] + "</kbd></div>").join("");
  openModal('<h3 class="modal-title">میان‌برهای کیبورد</h3>' + rows +
    '<div class="modal-actions"><button class="pill-btn" id="modalCancel" type="button">بستن</button></div>');
  document.getElementById("modalCancel").addEventListener("click", closeModal);
}
const shortcutsBtn = document.getElementById("shortcutsBtn");
if (shortcutsBtn) shortcutsBtn.addEventListener("click", openShortcutsHelp);

/* ---------- settings (on-device) ---------- */
function openSettings() {
  const row = (key, label, desc) =>
    '<button class="modal-item setting-row" type="button" data-setting="' + key +
    '" aria-pressed="' + omSettings[key] + '"><span>' + label +
    '<span class="setting-desc">' + desc + '</span></span>' +
    '<span class="setting-state' + (omSettings[key] ? " is-on" : "") + '">' +
    (omSettings[key] ? "روشن" : "خاموش") + "</span></button>";
  let themeChoice = "dark";
  try { themeChoice = localStorage.getItem("om-theme") || "dark"; } catch (e) { /* ignore */ }
  const themeLabel = themeChoice === "auto" ? "خودکار" : themeChoice === "light" ? "روشن" : "تیره";
  openModal(
    '<h3 class="modal-title">تنظیمات</h3>' +
    '<button class="modal-item setting-row" type="button" id="themeSettingBtn"><span>تم برنامه' +
    '<span class="setting-desc">روشن، تیره یا هماهنگ با سیستم گوشی</span></span>' +
    '<span class="setting-state is-on">' + themeLabel + "</span></button>" +
    row("autoplayNext", "پخش خودکار آهنگ بعدی", "بعد از پایان هر آهنگ، بعدی شروع شود") +
    row("resume", "ادامه از جای قبلی", "هر آهنگ از جایی که رها شد ادامه پیدا کند") +
    row("dataSaver", "صرفه‌جویی در داده", "پیش‌بارگذاری آهنگ بعدی خاموش شود") +
    row("endlessSimilar", "ادامه با آهنگ‌های مشابه", "وقتی صف تمام شد، آهنگ مشابه پخش شود") +
    row("crossfade", "محو شدن بین آهنگ‌ها", "پایان هر آهنگ آرام کم و بعدی آرام زیاد شود") +
    row("reduceMotion", "کاهش حرکت", "انیمیشن‌ها و اسکرول نرم خاموش شوند") +
    row("showNew", "بخش تازه‌ها", "نمایش تازه‌ترین آهنگ‌ها در خانه") +
    row("showRecent", "بخش اخیراً گوش دادی", "نمایش سابقه گوش دادن در خانه") +
    row("showForYou", "بخش برای تو", "پیشنهادها و میکس‌های شخصی در خانه") +
    row("showArtists", "بخش خواننده‌ها", "ردیف خواننده‌ها در خانه") +
    row("showAlbums", "بخش آلبوم‌ها", "کارت آلبوم‌ها در خانه، وقتی آلبومی باشد") +
    '<button class="modal-item setting-row" type="button" id="textSizeBtn"><span>اندازه متن' +
    '<span class="setting-desc">برای خوانایی بهتر روی گوشی</span></span>' +
    '<span class="setting-state is-on">' + (textSize === "xlarge" ? "خیلی بزرگ" : textSize === "large" ? "بزرگ" : "معمولی") + "</span></button>" +
    '<button class="modal-item setting-danger" type="button" id="clearDataBtn"><span>پاک کردن داده‌های این دستگاه</span></button>' +
    '<p class="modal-text">علاقه‌مندی‌ها، پلی‌لیست‌ها، آمار و سابقه روی همین دستگاه پاک می‌شوند؛ تم می‌ماند.</p>' +
    '<div class="modal-actions"><button class="pill-btn secondary" id="modalCancel" type="button">بستن</button></div>'
  );
  document.getElementById("themeSettingBtn").addEventListener("click", () => {
    const order = ["dark", "light", "auto"];
    let current = "dark";
    try { current = localStorage.getItem("om-theme") || "dark"; } catch (e) { /* ignore */ }
    applyThemeChoice(order[(order.indexOf(current) + 1) % order.length]);
    openSettings();
  });
  document.getElementById("textSizeBtn").addEventListener("click", () => {
    const order = ["normal", "large", "xlarge"];
    textSize = order[(order.indexOf(textSize) + 1) % order.length];
    try { localStorage.setItem("om-text-size", textSize); } catch (e) { /* ignore */ }
    applyTextSize();
    openSettings();
  });
  const keys = { autoplayNext: "om-autoplay-next", resume: "om-resume", dataSaver: "om-data-saver", endlessSimilar: "om-endless-similar", crossfade: "om-crossfade", reduceMotion: "om-reduce-motion", showNew: "om-show-new", showRecent: "om-show-recent", showForYou: "om-show-foryou", showArtists: "om-show-artists", showAlbums: "om-show-albums" };
  modalCard.querySelectorAll("[data-setting]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-setting");
      omSettings[key] = !omSettings[key];
      try { localStorage.setItem(keys[key], omSettings[key] ? "1" : "0"); } catch (e) { /* ignore */ }
      if (key === "reduceMotion") {
        document.documentElement.classList.toggle("reduce-motion", omSettings.reduceMotion);
      }
      if (key.startsWith("show")) {
        renderNewest(); renderRecent(); renderForYou(); renderArtists(); renderAlbums();
      }
      openSettings();
    });
  });
  document.getElementById("clearDataBtn").addEventListener("click", () => {
    openModal(
      '<h3 class="modal-title">داده‌های این دستگاه پاک شود؟</h3>' +
      '<p class="modal-text">این کار برگشت ندارد. اگر پشتیبان می‌خواهی، اول از «خروجی پشتیبان» فایل بگیر.</p>' +
      '<div class="modal-actions"><button class="pill-btn secondary" id="modalCancel" type="button">نه، بمانند</button>' +
      '<button class="pill-btn" id="modalClear" type="button">پاک کن</button></div>'
    );
    document.getElementById("modalCancel").addEventListener("click", openSettings);
    document.getElementById("modalClear").addEventListener("click", () => {
      ["om-favorites","om-followed-artists","om-last","om-playlists","om-positions","om-later","om-ratings","om-hidden","om-notes",
       "om-rate","om-recent","om-volume","om-repeat","om-searches","om-shuffle","om-sort","om-stats"]
        .forEach((k) => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } });
      location.reload();
    });
  });
  document.getElementById("modalCancel").addEventListener("click", closeModal);
}
const settingsBtn = document.getElementById("settingsBtn");
if (settingsBtn) settingsBtn.addEventListener("click", openSettings);

/* ---------- PWA install prompt ---------- */
let installPromptEvent = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPromptEvent = e;
  const btn = document.getElementById("installBtn");
  if (btn) btn.classList.remove("hidden");
});
const installBtn = document.getElementById("installBtn");
/* iOS Safari has no install prompt: show the button with manual steps */
const isIosDevice = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandaloneApp = window.matchMedia("(display-mode: standalone)").matches ||
  navigator.standalone === true;
if (installBtn && isIosDevice && !isStandaloneApp) {
  installBtn.classList.remove("hidden");
}
if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!installPromptEvent) {
      if (isIosDevice && !isStandaloneApp) {
        openModal(
          '<h3 class="modal-title">نصب OPEN MEDIA روی آیفون</h3>' +
          '<p class="modal-text">۱. دکمه اشتراک‌گذاری سافاری (مربع با فلش رو به بالا) را بزن.</p>' +
          '<p class="modal-text">۲. گزینه «Add to Home Screen» را انتخاب کن.</p>' +
          '<p class="modal-text">۳. «Add» را بزن؛ آیکون OPEN MEDIA روی صفحه اصلی می‌آید و تمام‌صفحه باز می‌شود.</p>' +
          '<div class="modal-actions"><button class="pill-btn" id="modalCancel" type="button">فهمیدم</button></div>'
        );
        document.getElementById("modalCancel").addEventListener("click", closeModal);
      }
      return;
    }
    installPromptEvent.prompt();
    try { await installPromptEvent.userChoice; } catch (e) { /* ignore */ }
    installPromptEvent = null;
    installBtn.classList.add("hidden");
  });
}
window.addEventListener("appinstalled", () => {
  const btn = document.getElementById("installBtn");
  if (btn) btn.classList.add("hidden");
  showToast("OPEN MEDIA نصب شد");
});

/* ---------- auto update ---------- */
if ("serviceWorker" in navigator) {
  let controlled = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (controlled) window.location.reload();
    controlled = true;
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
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

/* ---------- profile (on-device) ---------- */
function loadProfile() {
  try {
    const stored = JSON.parse(localStorage.getItem("om-profile"));
    return {
      name: typeof stored?.name === "string" ? stored.name : "",
      avatar: typeof stored?.avatar === "string" ? stored.avatar : "",
    };
  } catch (e) {
    return { name: "", avatar: "" };
  }
}
function saveProfile(p) {
  try { localStorage.setItem("om-profile", JSON.stringify(p)); } catch (e) { /* ignore */ }
  renderProfile();
}
function renderProfile() {
  const p = loadProfile();
  const img = document.getElementById("profileAvatar");
  const initial = document.getElementById("profileInitial");
  const nameInput = document.getElementById("profileName");
  if (!img) return;
  if (p.avatar) { img.src = p.avatar; img.style.display = "block"; initial.style.display = "none"; }
  else { img.removeAttribute("src"); img.style.display = "none"; initial.style.display = "grid";
    initial.textContent = (p.name || "؟").trim().charAt(0) || "؟"; }
  if (nameInput && document.activeElement !== nameInput) nameInput.value = p.name || "";
  const removeBtn = document.getElementById("profileRemovePhoto");
  if (removeBtn) removeBtn.classList.toggle("hidden", !p.avatar);
  const topImg = document.getElementById("topbarAvatar");
  if (topImg) {
    if (p.avatar) { topImg.src = p.avatar; topImg.style.display = "block"; }
    else { topImg.removeAttribute("src"); topImg.style.display = "none"; }
  }
  const greet = document.getElementById("featuredGreeting");
  if (greet && greet.dataset.base) {
    const first = String(p.name || "").trim().split(/\s+/)[0];
    greet.textContent = first ? greet.dataset.base + "، " + first : greet.dataset.base;
  }
}
let profileExit = null;
const profileBackground = document.querySelectorAll(".skip-link, .topbar, main.page, #toTopBtn");
function setProfileOpen(open) {
  if (els.profile.hidden === !open) return;
  els.profile.hidden = !open;
  els.profileBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("profile-open", open);
  profileBackground.forEach((element) => { element.inert = open; });
  if (open) {
    renderBackupStatus();
    els.profile.scrollTop = 0;
    els.profileBack.focus({ preventScroll: true });
  } else {
    els.profileBtn.focus({ preventScroll: true });
    const afterClose = profileExit?.afterClose;
    profileExit = null;
    if (afterClose) requestAnimationFrame(afterClose);
  }
}
function closeProfile(afterClose) {
  if (els.profile.hidden || profileExit) return;
  profileExit = { afterClose };
  if (history.state?.omProfile) history.back();
  else setProfileOpen(false);
}
function showProfileTracks(artist, genre) {
  closeProfile(() => {
    activeArtist = artist;
    activeGenre = genre;
    activeAlbum = "";
    els.search.value = "";
    els.searchClear.classList.add("hidden");
    renderGenreFilter();
    renderPlaylists();
    renderTracks();
    els.sectionTitle.scrollIntoView({ block: "start" });
  });
}
els.profileBtn.addEventListener("click", () => {
  if (!els.profile.hidden || !sheet.classList.contains("hidden") || !modal.classList.contains("hidden")) return;
  try { history.pushState({ ...history.state, omProfile: true }, ""); } catch (e) { /* ignore */ }
  setProfileOpen(true);
});
els.profileBack.addEventListener("click", () => closeProfile());
window.addEventListener("popstate", () => {
  const trackId = new URLSearchParams(location.search).get("track");
  const track = trackId && allTracks.find((item) => String(item.id) === trackId);
  if (!track) closeSheet({ fromHistory: true });
  setProfileOpen(Boolean(history.state?.omProfile));
  if (track && (!sheetTrack || String(sheetTrack.id) !== trackId)) openSheet(track, { fromHistory: true });
});
setProfileOpen(Boolean(history.state?.omProfile));

(function initProfile() {
  const nameInput = document.getElementById("profileName");
  const photo = document.getElementById("profilePhoto");
  const photoButton = document.getElementById("profilePhotoBtn");
  const removeBtn = document.getElementById("profileRemovePhoto");
  let pendingPhoto = null;
  nameInput.addEventListener("input", () => {
    const p = loadProfile(); p.name = nameInput.value; saveProfile(p);
  });
  photoButton.addEventListener("click", () => photo.click());
  photo.addEventListener("change", () => {
    const file = photo.files && photo.files[0];
    if (!file) return;
    photo.value = "";
    pendingPhoto = file;
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      URL.revokeObjectURL(url);
      if (pendingPhoto !== file) return;
      pendingPhoto = null;
      const c = document.createElement("canvas");
      c.width = 256; c.height = 256;
      const side = Math.min(im.naturalWidth, im.naturalHeight);
      c.getContext("2d").drawImage(im, (im.naturalWidth - side) / 2, (im.naturalHeight - side) / 2, side, side, 0, 0, 256, 256);
      const p = loadProfile();
      p.avatar = c.toDataURL("image/jpeg", 0.85);
      saveProfile(p);
    };
    im.onerror = () => {
      URL.revokeObjectURL(url);
      if (pendingPhoto !== file) return;
      pendingPhoto = null;
      showToast("عکس باز نشد. یک فایل تصویری دیگه انتخاب کن.");
    };
    im.src = url;
  });
  removeBtn.addEventListener("click", () => {
    pendingPhoto = null;
    const p = loadProfile(); delete p.avatar; saveProfile(p); showToast("عکس پروفایل حذف شد");
    photoButton.focus();
  });
  renderProfile();
})();

/* ---------- island topbar on scroll (OFFSOO style) ---------- */
(function islandTopbar() {
  const bar = document.querySelector(".topbar");
  if (!bar) return;
  const onScroll = () => bar.classList.toggle("is-island", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* fade behind islands only once scrolled */
(function scrolledFade() {
  const bar = document.querySelector(".topbar");
  if (!bar) return;
  const onScroll = () => bar.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* OFFSOO top fade toggle */
(function topFade() {
  const onScroll = () => document.body.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* v193 back to top */
(function backToTop(){
  const btn=document.getElementById("toTopBtn"); if(!btn) return;
  const onScroll=()=>{btn.classList.toggle("hidden",window.scrollY<900);document.body.classList.toggle("has-player",!els.playerWrap.classList.contains("hidden"));};
  window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
  btn.addEventListener("click",()=>window.scrollTo({top:0,behavior:omSettings.reduceMotion?"auto":"smooth"}));
})();

/* v194 mute button */
function renderMute(){
  const btn=document.getElementById("muteBtn"); if(!btn) return;
  btn.classList.toggle("is-muted",!!els.audio.muted);
  btn.setAttribute("aria-pressed",String(!!els.audio.muted));
  btn.setAttribute("aria-label",els.audio.muted?"وصل کردن صدا":"قطع صدا");
}
function toggleMute(){
  els.audio.muted=!els.audio.muted; renderMute();
  showToast(els.audio.muted?"صدا قطع شد":"صدا وصل شد");
}
(function muteInit(){
  const btn=document.getElementById("muteBtn");
  if(btn) btn.addEventListener("click",toggleMute);
  els.audio.addEventListener("volumechange",renderMute); renderMute();
})();

/* ---------- offline banner ---------- */
(function offlineBannerInit() {
  const bar = document.createElement("div");
  bar.id = "offlineBar";
  bar.className = "offline-bar hidden";
  bar.setAttribute("role", "status");
  bar.textContent = "اتصال اینترنت قطع است؛ پخش ممکن است متوقف شود";
  document.body.appendChild(bar);
  function sync() { bar.classList.toggle("hidden", navigator.onLine); }
  window.addEventListener("offline", sync);
  window.addEventListener("online", () => { sync(); showToast("اتصال اینترنت برگشت"); });
  sync();
})();

/* ---------- swipe on bottom player: next / previous ---------- */
(function playerSwipeInit() {
  const player = document.getElementById("player");
  if (!player) return;
  let start = null;
  let swipedAt = 0;
  player.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, input, .player-progress")) { start = null; return; }
    start = { x: e.clientX, y: e.clientY };
  });
  player.addEventListener("pointerup", (e) => {
    if (!start || !currentTrack) { start = null; return; }
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    swipedAt = Date.now();
    /* RTL: swipe left = next track, swipe right = previous */
    stepTrack(dx < 0 ? 1 : -1);
    if (navigator.vibrate) { try { navigator.vibrate(10); } catch (err) { /* ignore */ } }
  });
  player.addEventListener("click", (e) => {
    if (Date.now() - swipedAt < 400) { e.stopPropagation(); e.preventDefault(); }
  }, true);
})();

/* ---------- double-tap sheet cover toggles favorite ---------- */
(function sheetCoverFavInit() {
  if (!sheetBody) return;
  sheetBody.addEventListener("dblclick", (e) => {
    if (!e.target.closest(".sheet-cover") || !sheetTrack) return;
    toggleFavorite(sheetTrack.id);
    const isFav = favorites.has(String(sheetTrack.id));
    const btn = document.getElementById("sheetFav");
    if (btn) {
      btn.classList.toggle("is-fav", isFav);
      btn.setAttribute("aria-pressed", String(isFav));
      btn.innerHTML = isFav ? ICONS.heartFilled : ICONS.heart;
    }
    showToast(isFav ? "به علاقه‌مندی‌ها اضافه شد" : "از علاقه‌مندی‌ها حذف شد");
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (err) { /* ignore */ } }
  });
})();
