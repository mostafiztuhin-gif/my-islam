 // ঘড়ি ও তারিখ
setInterval(() => {
  const now = new Date();
  document.getElementById("clock").innerText = now.toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });

  // ইংরেজি তারিখ
  const enDate = now.toLocaleDateString("en-US", {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  document.getElementById("date-en").innerText = enDate;

// বাংলা সংখ্যা রূপান্তর ফাংশন
  const toBn = n => n.toString().replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);

const banglaMonths = [
  "বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন",
  "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"
];

const isLeap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

let banglaAdjust = parseInt(localStorage.getItem("banglaAdjust") || "0");

function updateBanglaDate() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  today.setDate(today.getDate() + banglaAdjust);

  // বছর শুরু: প্রতি ১৪ এপ্রিল
  const gYear = today.getFullYear();
  let startYear = gYear;
  if (today < new Date(gYear, 3, 14)) startYear = gYear - 1;
  const banglaYear = startYear - 593;

  // ফাল্গুন পড়ে পরের গ্রেগরিয়ান বছরের ফেব্রুয়ারিতে
  const falgun = isLeap(startYear + 1) ? 30 : 29;
  const daysInMonth = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, falgun, 30];

  let days = Math.round((today - new Date(startYear, 3, 14)) / 86400000);

  let monthIndex = 0;
  while (monthIndex < 11 && days >= daysInMonth[monthIndex]) {
    days -= daysInMonth[monthIndex];
    monthIndex++;
  }

  const target = document.getElementById("date-bn");
  if (target) {
    target.innerText = `${toBn(days + 1)} ${banglaMonths[monthIndex]} ${toBn(banglaYear)} বঙ্গাব্দ`;
  }
}

function adjustBangla(n) {
  banglaAdjust += n;
  localStorage.setItem("banglaAdjust", banglaAdjust);
  updateBanglaDate();
}

function resetBangla() {
  banglaAdjust = 0;
  localStorage.setItem("banglaAdjust", "0");
  updateBanglaDate();
}

function toggleBanglaAdjust() {
  const panel = document.getElementById("bangla-adjust");
  if (panel) panel.style.display = panel.style.display === "none" ? "block" : "none";
}

window.adjustBangla = adjustBangla;
window.resetBangla = resetBangla;
window.toggleBanglaAdjust = toggleBanglaAdjust;

document.addEventListener("DOMContentLoaded", updateBanglaDate);
setInterval(updateBanglaDate, 60000);
});

const toBn = n => n.toString().replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);


// হিজরী অংশ (পুরনো হিজরী কোড মুছে এটা বসান)
let hijriAdjust = parseInt(localStorage.getItem("hijriAdjust") || "0") || 0;

const hijriMonthNamesBn = [
  "মুহাররম", "সফর", "রবিউল আউয়াল", "রবিউস সানি",
  "জমাদিউল আউয়াল", "জমাদিউস সানি", "রজব", "শা'বান",
  "রমজান", "শাওয়াল", "জিলক্বদ", "জিলহজ্জ"
];

const hijriDigits = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);

// আজ থেকে extra দিন আগে/পরের তারিখ
// মাসভেদে সূর্যাস্তের আনুমানিক সময় [ঘণ্টা, মিনিট], জানুয়ারি থেকে ডিসেম্বর
const sunsetTimes = [
  [17, 25], [17, 45], [17, 55], [18, 3],  [18, 13], [18, 28],
  [18, 33], [18, 18], [17, 55], [17, 30], [17, 7],  [17, 3]
];

function shiftedDate(extra) {
  const d = new Date();
  const [h, m] = sunsetTimes[d.getMonth()];
  const afterSunset = d.getHours() > h || (d.getHours() === h && d.getMinutes() >= m);
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + extra + (afterSunset ? 1 : 0)); // সূর্যাস্তের পর +১ দিন
  return d;
}

function showHijri(h) {
  const el = document.getElementById("date-ar");
  if (el) el.innerText = `${hijriDigits(h.day)} ${hijriMonthNamesBn[h.month - 1]} ${hijriDigits(h.year)} হিজরী`;
}

// ব্যাকআপ: ইন্টারনেট না থাকলে হিসাব করে বের করবে
function gregorianToHijriTabular(date) {
  const jdn = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000) + 2440588;
  let l = jdn - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
            Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
      Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { day, month, year };
}

// মূল ফাংশন: Aladhan API (বাংলাদেশের জন্য -১ দিন, সাথে অ্যাডজাস্টমেন্ট)
function applyHijri(h, refDate, shift) {
  setHijriAnchor(h, refDate, shift); // ক্যালেন্ডারের জন্য মনে রাখবে
  showHijri(h);
  renderAyyamBar();
}

async function updateHijriDate() {
  const d = shiftedDate(hijriAdjust - 1);
  const key = `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${d.getFullYear()}`;

  try {
    const cached = JSON.parse(localStorage.getItem("hijriCache") || "null");
    if (cached && cached.key === key) { applyHijri(cached.h, d, hijriAdjust - 1); return; }
  } catch (e) {}

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch(`https://api.aladhan.com/v1/gToH?date=${key}`, { signal: ctrl.signal });
    clearTimeout(timer);
    const json = await res.json();
    const h = {
      day: parseInt(json.data.hijri.day),
      month: parseInt(json.data.hijri.month.number),
      year: parseInt(json.data.hijri.year)
    };
    if (!h.day || !h.month || !h.year) throw new Error("bad data");
    localStorage.setItem("hijriCache", JSON.stringify({ key, h }));
    applyHijri(h, d, hijriAdjust - 1);
  } catch (e) {
    const fd = shiftedDate(hijriAdjust);
    applyHijri(gregorianToHijriTabular(fd), fd, hijriAdjust);
  }
}

function adjustHijri(n) {
  hijriAdjust += n;
  localStorage.setItem("hijriAdjust", hijriAdjust);
  updateHijriDate();
}

function resetHijri() {
  hijriAdjust = 0;
  localStorage.setItem("hijriAdjust", "0");
  updateHijriDate();
}

function toggleHijriAdjust() {
  const panel = document.getElementById("hijri-adjust");
  if (panel) panel.style.display = panel.style.display === "none" ? "block" : "none";
}

window.adjustHijri = adjustHijri;
window.resetHijri = resetHijri;
window.toggleHijriAdjust = toggleHijriAdjust;

document.addEventListener("DOMContentLoaded", updateHijriDate);
setInterval(updateHijriDate, 60 * 1000); // সন্ধ্যা সাড়ে পাঁচটার পরে নিজে বদলাবে

// ===== আইয়ামে বীজ বার ও ক্যালেন্ডার =====
const ayyamGregMonths = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
const ayyamWeekdays = ["রবি","সোম","মঙ্গল","বুধ","বৃহঃ","শুক্র","শনি"];
const calDigits = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);

let hijriAnchor = null;
let calYear = 0, calMonth = 0;

function gregJdn(date) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000) + 2440588;
}

function hijriToAbs(y, m, d) {
  return d + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + 1948439;
}

function absToHijri(jdn) {
  let l = jdn - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
            Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
      Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { day, month, year };
}

function setHijriAnchor(h, refDate, shift) {
  hijriAnchor = { abs: hijriToAbs(h.year, h.month, h.day), ref: gregJdn(refDate), shift };
}

function fallbackAnchor() {
  const d = shiftedDate(hijriAdjust);
  const h = gregorianToHijriTabular(d);
  return { abs: hijriToAbs(h.year, h.month, h.day), ref: gregJdn(d), shift: hijriAdjust };
}

// যেকোনো ইংরেজি তারিখের হিজরী তারিখ (দিনের বেলার হিসাবে)
function hijriOfGregorian(date) {
  const a = hijriAnchor || fallbackAnchor();
  return absToHijri(a.abs + (gregJdn(date) + a.shift - a.ref));
}

// রমজান ও জিলহজ্জে আইয়ামে বীজের আলাদা রোজা নেই
function isAyyam(h) {
  return h.day >= 13 && h.day <= 15 && h.month !== 9 && h.month !== 12;
}

function isSunnahFast(g, h) {
  const wd = g.getDay();
  if (wd !== 1 && wd !== 4) return false;
  if (h.month === 9) return false;                              // রমজান
  if (h.month === 10 && h.day === 1) return false;              // ঈদুল ফিতর
  if (h.month === 12 && h.day >= 10 && h.day <= 13) return false; // ঈদুল আযহা ও তাশরীক
  return true;
}

function findNextAyyam() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  for (let i = -2; i <= 62; i++) {
    const start = new Date(today);
    start.setDate(start.getDate() + i);
    const h = hijriOfGregorian(start);
    if (h.day === 13 && isAyyam(h)) {
      const end = new Date(start);
      end.setDate(end.getDate() + 2);
      if (end >= today) return { start, end, month: h.month };
    }
  }
  return null;
}

function gregRangeText(s, e) {
  const sm = ayyamGregMonths[s.getMonth()], em = ayyamGregMonths[e.getMonth()];
  return s.getMonth() === e.getMonth()
    ? `${calDigits(s.getDate())}–${calDigits(e.getDate())} ${sm}`
    : `${calDigits(s.getDate())} ${sm} – ${calDigits(e.getDate())} ${em}`;
}

function renderAyyamBar() {
  injectAyyamStyle();
  const bar = document.getElementById("ayyam-bar");
  if (!bar) return;
  const r = findNextAyyam();
  bar.innerHTML = r
    ? `🗓️ আইয়ামে বীজ: ১৩–১৫ ${hijriMonthNamesBn[r.month - 1]}</span><span>${gregRangeText(r.start, r.end)}</span>`
    : " আইয়ামে বীজ ক্যালেন্ডার";
}

function injectAyyamStyle() {
  if (document.getElementById("ayyam-style")) return;
  const style = document.createElement("style");
  style.id = "ayyam-style";
  style.textContent = `
   .ayyam-bar{margin:10px 0 4px;padding:9px 10px;text-align:center;font-size:13px;font-weight:bold;background:#fff5e5;color:#3b2f0b;border-radius:10px;box-shadow:0 3px 8px rgba(0,0,0,.28);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.6;}
    #ayyam-modal{display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;background:rgba(0,0,0,.6);}
    #ayyam-box{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:92%;max-width:420px;max-height:92%;overflow-y:auto;background:#f7f9fc;color:#222;border-radius:18px;padding:14px 12px;box-sizing:border-box;}
    #ayyam-x{position:absolute;top:8px;right:10px;width:30px;height:30px;border:none;border-radius:50%;background:#e3e3e3;font-size:16px;}
    #ayyam-title{font-weight:bold;font-size:16px;padding-right:36px;margin-bottom:10px;}
    .cal-nav{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}
    .cal-nav button{width:36px;height:36px;border:none;border-radius:10px;background:#e3e6ea;font-size:18px;}
    .cal-nav div{text-align:center;}
    .cal-nav b{font-size:17px;display:block;}
    .cal-nav small{color:#666;font-size:12px;}
    .cal-grid{display:grid;grid-template-columns:repeat(7,1fr);row-gap:6px;text-align:center;}
    .cal-head{font-size:12px;color:#555;padding:4px 0;}
    .cal-day{width:38px;height:38px;margin:0 auto;border-radius:50%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;}
    .cal-day b{font-size:14px;}
    .cal-day small{font-size:10px;color:#666;}
    .cal-day.sunnah{border:2px solid #6b6b9a;}
    .cal-day.ayyam{background:#24505f;color:#fff;}
    .cal-day.ayyam small{color:#cfe3ea;}
    .cal-day.today{border:2px solid #d9534f;}
    .cal-day.today:not(.ayyam){background:#fde2e2;}
    .cal-legend{margin-top:12px;font-size:13px;line-height:1.9;}
    .cal-legend i{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:middle;margin-right:6px;box-sizing:border-box;}
    .cal-close{display:block;margin:10px 0 0 auto;border:none;background:none;color:#24505f;font-weight:bold;font-size:15px;}
  `;
  document.head.appendChild(style);
}

function ensureAyyamModal() {
  injectAyyamStyle();
  if (document.getElementById("ayyam-modal")) return;
  const modal = document.createElement("div");
  modal.id = "ayyam-modal";
  modal.onclick = e => { if (e.target === modal) closeAyyamCalendar(); };
  modal.innerHTML = `
    <div id="ayyam-box">
      <button id="ayyam-x" onclick="closeAyyamCalendar()">✖</button>
      <div id="ayyam-title">📅 আইয়ামে বীজের রোজা ক্যালেন্ডার</div>
      <div id="ayyam-body"></div>
      <div class="cal-legend">
        <div><i style="background:#ffe0b3"></i>আইয়ামে বীজ (১৩, ১৪, ১৫)</div>
        <div><i style="border:2px solid #6b6b9a"></i>সোম/বৃহস্পতি সাওম (রোজা)</div>
        <div><i style="border:2px solid #d9534f"></i>আজকের তারিখ</div>
      </div>
      <button class="cal-close" onclick="closeAyyamCalendar()">বন্ধ করুন</button>
    </div>`;
  document.body.appendChild(modal);
}

function drawAyyamCalendar() {
  const first = new Date(calYear, calMonth, 1, 12);
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const todayStr = new Date().toDateString();

  const hFirst = hijriOfGregorian(first);
  const hLast = hijriOfGregorian(new Date(calYear, calMonth, daysInMonth, 12));
  const sub = (hFirst.month === hLast.month
    ? hijriMonthNamesBn[hFirst.month - 1]
    : `${hijriMonthNamesBn[hFirst.month - 1]} – ${hijriMonthNamesBn[hLast.month - 1]}`) + " " + calDigits(hLast.year);

  let cells = ayyamWeekdays.map(w => `<div class="cal-head">${w}</div>`).join("");
  for (let i = 0; i < first.getDay(); i++) cells += `<div></div>`;

  for (let d = 1; d <= daysInMonth; d++) {
    const g = new Date(calYear, calMonth, d, 12);
    const h = hijriOfGregorian(g);
    let cls = "cal-day";
    if (isAyyam(h)) cls += " ayyam";
    else if (isSunnahFast(g, h)) cls += " sunnah";
    if (g.toDateString() === todayStr) cls += " today";
    cells += `<div><div class="${cls}"><b>${calDigits(d)}</b><small>${calDigits(h.day)}</small></div></div>`;
  }

  document.getElementById("ayyam-body").innerHTML = `
    <div class="cal-nav">
      <button onclick="changeCalMonth(-1)">‹</button>
      <div><b>${ayyamGregMonths[calMonth]} ${calDigits(calYear)}</b><small>${sub}</small></div>
      <button onclick="changeCalMonth(1)">›</button>
    </div>
    <div class="cal-grid">${cells}</div>`;
}

function changeCalMonth(n) {
  calMonth += n;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  if (calMonth > 11) { calMonth = 0; calYear++; }
  drawAyyamCalendar();
}

function openAyyamCalendar() {
  ensureAyyamModal();
  const t = new Date();
  calYear = t.getFullYear();
  calMonth = t.getMonth();
  drawAyyamCalendar();
  document.getElementById("ayyam-modal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeAyyamCalendar() {
  const m = document.getElementById("ayyam-modal");
  if (m) m.style.display = "none";
  document.body.style.overflow = "";
}

window.openAyyamCalendar = openAyyamCalendar;
window.closeAyyamCalendar = closeAyyamCalendar;
window.changeCalMonth = changeCalMonth;

// সাইডবার toggle
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.body.classList.toggle("sidebar-open");

  if (document.body.classList.contains("sidebar-open")) {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "auto"
    });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
});

document.getElementById("overlay").addEventListener("click", () => {
  document.body.classList.remove("sidebar-open");
  window.scrollTo({ top: 0, behavior: "auto" });
});

function closeSidebar() {
  document.body.classList.remove("sidebar-open");
  window.scrollTo({ top: 0, behavior: "auto" });
}

function toggleInfo() {
  const info = document.getElementById("info-box");
  const backdrop = document.getElementById("info-backdrop");
  const infoRow = document.getElementById("info-btn-row");
  const toggleBtn = document.getElementById("info-toggle-btn");
  if (!info) return;

  const isOpen = info.style.display === "block";

  if (isOpen) {
    info.style.display = "none";
    if (backdrop) backdrop.style.display = "none";
    if (infoRow) infoRow.classList.remove("info-open");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
  } else {
    info.style.display = "block";
    info.scrollTop = 0;
    if (backdrop) backdrop.style.display = "flex";
    if (infoRow) infoRow.classList.add("info-open");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
  }
}

function showUpdateToast(message) {
  let toast = document.getElementById("app-update-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "app-update-toast";
    toast.className = "app-update-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  // Trigger fade-in
  requestAnimationFrame(() => {
    toast.classList.add("show");
  });
}

async function checkForAppUpdate(btn) {
  if (btn) {
    btn.disabled = true;
    btn.classList.add("is-updating");
  }

  showUpdateToast("অ্যাপ আপডেট হচ্ছে...");

  try {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.allSettled(registrations.map((reg) => reg.unregister()));
    }
  } catch (err) {
    console.warn("Service worker unregister warning:", err);
  }

  try {
    if ("caches" in window) {
      const cacheKeys = await caches.keys();
      await Promise.allSettled(cacheKeys.map((key) => caches.delete(key)));
    }
  } catch (err) {
    console.warn("Cache storage clear warning:", err);
  }

  // Note: localStorage and indexedDB are intentionally preserved.
  setTimeout(() => {
    const reloadUrl = new URL(window.location.href);
    reloadUrl.searchParams.set("_updated", Date.now().toString());
    window.location.replace(reloadUrl.toString());
  }, 600);
}

document.addEventListener("DOMContentLoaded", function () {
  const section = document.getElementById("content-section");
  const infoRow = document.getElementById("info-btn-row");
  if (!section || !infoRow) return;
  const syncInfoVisibility = () => {
    infoRow.style.display = section.innerHTML.trim() === "" ? "" : "none";
  };
  syncInfoVisibility();
  new MutationObserver(syncInfoVisibility).observe(section, { childList: true });
});

// Floating PWA Install Prompt Controller
(function () {
  const DISMISS_KEY = "myIslamInstallDismissed";
  let deferredInstallPrompt = null;

  function isStandaloneMode() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function isIOSDevice() {
    const ua = window.navigator.userAgent.toLowerCase();
    return (
      /iphone|ipad|ipod/.test(ua) ||
      (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1)
    );
  }

  function isDismissedThisSession() {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  }

  function initPWAInstallBanner() {
    const banner = document.getElementById("pwa-install-banner");
    const installBtn = document.getElementById("pwa-install-btn");
    const dismissBtn = document.getElementById("pwa-install-dismiss");
    const iosPopup = document.getElementById("ios-install-popup");
    const iosCloseBtn = document.getElementById("ios-install-close");
    if (!banner || !installBtn || !dismissBtn) return;

    const hideBanner = () => {
      banner.style.display = "none";
    };

    const showBanner = () => {
      if (isStandaloneMode() || isDismissedThisSession()) return;
      banner.style.display = "inline-flex";
    };

    const closeIOSPopup = () => {
      if (iosPopup) iosPopup.style.display = "none";
    };

    // Hide completely if already installed / opened in standalone mode
    if (isStandaloneMode()) {
      hideBanner();
      return;
    }

    // Show on iOS Safari (where beforeinstallprompt is not fired)
    if (isIOSDevice()) {
      showBanner();
    }

    // Android / Chrome installability event
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      showBanner();
    });

    // Immediately hide once installation succeeds
    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      hideBanner();
      closeIOSPopup();
    });

    // Click handler: native prompt on Android/Chrome, Bangla guide on iOS Safari
    installBtn.addEventListener("click", async () => {
      if (deferredInstallPrompt) {
        try {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === "accepted") {
            hideBanner();
          }
        } catch (err) {
          console.warn("Install prompt warning:", err);
        } finally {
          deferredInstallPrompt = null;
        }
        return;
      }

      if (isIOSDevice() && iosPopup) {
        iosPopup.style.display = "flex";
      }
    });

    // Dismiss for current session only
    dismissBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      try {
        sessionStorage.setItem(DISMISS_KEY, "1");
      } catch {
        // Ignore storage errors in restricted contexts
      }
      hideBanner();
      closeIOSPopup();
    });

    if (iosCloseBtn) {
      iosCloseBtn.addEventListener("click", closeIOSPopup);
    }
    if (iosPopup) {
      iosPopup.addEventListener("click", (e) => {
        if (e.target === iosPopup) closeIOSPopup();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPWAInstallBanner);
  } else {
    initPWAInstallBanner();
  }
})();

// Populate dynamic app URL inside Info Modal installation guide
document.addEventListener("DOMContentLoaded", function () {
  const origin = window.location.origin || "";
  document.querySelectorAll(".info-app-url").forEach((el) => {
    el.textContent = origin;
  });
});

// Service Worker Registration & Automatic Content-Change Update Controller
(function () {
  const UPDATE_DISMISS_KEY = "myIslamUpdateDismissed";
  const UPDATE_ACCEPTED_KEY = "myIslamUpdateAccepted";
  const SAVED_CONTENT_HASH_KEY = "myIslamSavedContentHash";
  let isUpdatePromptShown = false;
  let pendingWaitingWorker = null;
  let pendingUpdateFingerprint = "";
  let userInitiatedUpdate = false;
  let isReloadingForUpdate = false;

  function hasHandledUpdateThisSession() {
    try {
      return (
        sessionStorage.getItem(UPDATE_DISMISS_KEY) === "1" ||
        sessionStorage.getItem(UPDATE_ACCEPTED_KEY) === "1"
      );
    } catch {
      return false;
    }
  }

  // Fast deterministic dual-32-bit hash for HTML content & asset metadata
  function computeFastHash(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  function extractLocalAssetPaths(htmlText) {
    const paths = new Set(["/style.css", "/script.js"]);
    const regex = /(?:src|href)=["']([^"'#?]+?\.(?:js|css))(?:\?[^"']*)?["']/gi;
    let match;
    while ((match = regex.exec(htmlText)) !== null) {
      const raw = match[1].trim();
      if (!raw || /^https?:\/\//i.test(raw) || raw.startsWith("//")) continue;
      paths.add(raw.startsWith("/") ? raw : "/" + raw);
    }
    return Array.from(paths).sort();
  }

  async function buildRemoteContentFingerprint() {
    const htmlRes = await fetch("/index.html?t=" + Date.now(), {
      method: "GET",
      cache: "no-store",
    });
    if (!htmlRes.ok) return "";
    const htmlText = await htmlRes.text();
    if (!htmlText) return "";

    const htmlHash = computeFastHash(htmlText);
    const localAssets = extractLocalAssetPaths(htmlText);

    const assetTokens = await Promise.all(
      localAssets.map(async (assetPath) => {
        try {
          const headRes = await fetch(assetPath + "?t=" + Date.now(), {
            method: "HEAD",
            cache: "no-store",
          });
          if (!headRes.ok) return "";
          const etag = headRes.headers.get("etag") || "";
          const len = headRes.headers.get("content-length") || "";
          const lm = headRes.headers.get("last-modified") || "";
          const sig = etag || `${len}|${lm}`;
          return sig ? `${assetPath}:${sig}` : "";
        } catch {
          return "";
        }
      })
    );

    const combined = `${htmlHash}::${assetTokens.filter(Boolean).join(";")}`;
    return computeFastHash(combined);
  }

  function showAppUpdateModal(waitingWorker, newFingerprint = "") {
    if (waitingWorker) {
      if (!navigator.serviceWorker || !navigator.serviceWorker.controller) {
        return;
      }
      pendingWaitingWorker = waitingWorker;
    }
    if (newFingerprint) {
      pendingUpdateFingerprint = newFingerprint;
    }
    if (isUpdatePromptShown || hasHandledUpdateThisSession()) return;
    const modal = document.getElementById("app-update-modal");
    if (!modal) return;
    isUpdatePromptShown = true;
    modal.style.display = "flex";
  }

  async function checkServerContentForUpdate() {
    if (!navigator.onLine) return;
    try {
      const latestFingerprint = await buildRemoteContentFingerprint();
      if (!latestFingerprint) return;

      let savedFingerprint = "";
      try {
        savedFingerprint = localStorage.getItem(SAVED_CONTENT_HASH_KEY) || "";
      } catch {
        return;
      }

      // First visit: silently store current baseline version without showing a popup
      if (!savedFingerprint) {
        try {
          localStorage.setItem(SAVED_CONTENT_HASH_KEY, latestFingerprint);
        } catch {
          // Ignore storage errors
        }
        return;
      }

      // Subsequent visit: show popup if ANY HTML/CSS/JS/data content changed
      if (savedFingerprint !== latestFingerprint) {
        showAppUpdateModal(null, latestFingerprint);
      }
    } catch {
      // Offline or unreachable — skip silently
    }
  }

  async function clearAllCachesAndReload() {
    if (isReloadingForUpdate) return;
    isReloadingForUpdate = true;
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
    } catch {
      // Ignore cache delete errors
    }
    window.location.reload();
  }

  function initAppUpdateModalActions() {
    const modal = document.getElementById("app-update-modal");
    const updateNowBtn = document.getElementById("app-update-now-btn");
    const updateLaterBtn = document.getElementById("app-update-later-btn");
    if (!modal) return;

    if (updateNowBtn) {
      updateNowBtn.addEventListener("click", async () => {
        updateNowBtn.disabled = true;
        if (updateLaterBtn) updateLaterBtn.disabled = true;
        modal.style.display = "none";
        showUpdateToast("অ্যাপ আপডেট হচ্ছে...");

        try {
          sessionStorage.setItem(UPDATE_ACCEPTED_KEY, "1");
          sessionStorage.removeItem(UPDATE_DISMISS_KEY);
          if (pendingUpdateFingerprint) {
            localStorage.setItem(SAVED_CONTENT_HASH_KEY, pendingUpdateFingerprint);
          }
        } catch {
          // Ignore storage errors
        }

        if (pendingWaitingWorker) {
          userInitiatedUpdate = true;
          try {
            pendingWaitingWorker.postMessage({ type: "SKIP_WAITING" });
          } catch {
            // Fall through to cache clear & reload
          }
        }

        await clearAllCachesAndReload();
      });
    }

    if (updateLaterBtn) {
      updateLaterBtn.addEventListener("click", () => {
        try {
          sessionStorage.setItem(UPDATE_DISMISS_KEY, "1");
        } catch {
          // Ignore storage errors in restricted contexts
        }
        modal.style.display = "none";
      });
    }
  }

  function monitorServiceWorkerRegistration(registration) {
    if (!registration) return;

    if (registration.waiting && navigator.serviceWorker.controller) {
      showAppUpdateModal(registration.waiting);
    }

    registration.addEventListener("updatefound", () => {
      const newWorker = registration.installing;
      if (!newWorker) return;

      newWorker.addEventListener("statechange", () => {
        if (
          newWorker.state === "installed" &&
          navigator.serviceWorker.controller &&
          registration.waiting
        ) {
          showAppUpdateModal(registration.waiting);
        }
      });
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && !hasHandledUpdateThisSession()) {
        registration.update().catch(() => {});
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAppUpdateModalActions);
  } else {
    initAppUpdateModalActions();
  }

  window.addEventListener("load", () => {
    // Wait 2 seconds after load, then silently compare server content against localStorage baseline
    setTimeout(checkServerContentForUpdate, 2000);

    if ("serviceWorker" in navigator) {
      // Only reload once when the user explicitly clicked "আপডেট করুন"
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!userInitiatedUpdate || isReloadingForUpdate) return;
        isReloadingForUpdate = true;
        window.location.reload();
      });

      // On the OneSignal production origin, let OneSignalSDKWorker.js own the root scope
      // without being overwritten by sw.js (prevents subscription loss and update-popup loops).
      if (window.isOneSignalSupportedOrigin) {
        return;
      }
      navigator.serviceWorker
        .register("sw.js", { scope: "/" })
        .then(monitorServiceWorkerRegistration)
        .catch((err) => {
          console.warn("Service worker registration failed:", err);
        });
    }
  });
})();


// র‍্যান্ডম কনটেন্ট
const zikirs = [
  "১০ বার দরুদ পড়ুন, <br> <b>' সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম '</b><br> অথবা <br><b>' আল্লা-হুম্মা সাল্লি ওয়াসাল্লিম আলা নাবিয়্যিনা মুহাম্মাদ '</b><br> অথবা যে কোনো সহিহ দরুদ <br><span class='text2'>(' একবার দরুদ পাঠ করলে এর বিনিময়ে মহান আল্লাহ তার উপর ১০ বার রহমত বর্ষণ করেন। ')</span><br><span class='reference'> সহীহ মুসলিম - ৭৩৫ ( ই ফা )</span>",  
  "১০ বার বলুন, <br><span class='arabic'>  لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ </span><br> <b> ' লা ইলা-হা ইল্লাল্লা-হু ওয়াহদাহু লা শারীকা লাহু লাহুল মুলকু ওয়া লাহুল হামদু ওয়া হুয়া ‘আলা কুল্লি শাই’ইন ক্বাদীর। '</b><br> ' একমাত্র আল্লাহ্‌ ছাড়া কোনো হক্ব ইলাহ নেই, তাঁর কোনো শরীক নেই; রাজত্ব তাঁরই, সমস্ত প্রশংসাও তাঁর; আর তিনি সকল কিছুর উপর ক্ষমতাবান। ' <br><span class='text2'>🔹 এই দোয়া ১০ বার পড়লে বণী ইসমাঈল (আঃ) এর চারজনকে দাসমুক্তি করার সওয়াব পাবে </span><br><span class='reference'> সহীহ মুসলিম - ৬৬০০ ( ই ফা )</span>", 
  "১০ বার সূরা ইখলাস পড়ুন, <br><span class='arabic'>  قُلْ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ</span><br> <b> কুল হুয়াল্লাহু আহাদ,আল্লাহুস্ সামাদ,লাম ইয়ালিদ ওয়ালাম ইউলাদ,ওয়ালাম ইয়াকুল্লাহূ কুফুওয়ান আহাদ। </b><br> বলুন, তিনি আল্লাহ — এক, আল্লাহ সবকিছুর মুখাপেক্ষী নন,তিনি অভাবমুক্ত, তিনি কাউকে জন্ম দেননি এবং তাঁকেও কেউ জন্ম দেয়নি।আর তাঁর সমকক্ষ কেউই নেই।' <br><span class='text2'>🔹 যে ব্যক্তি দশ বার পাঠ করবে মহান আল্লাহ সেই ব্যক্তির জন্য জান্নাতে এক মহল নির্মাণ করবেন।</span><br><span class='reference'> আহমাদ: ১৫৬৪৮; সিলসিলা সহীহা: ৫৮৯</span>", 
  "১০০ বার বলুন, <br><span class='arabic'>  لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ </span><br> <b> ' লা ইলা-হা ইল্লাল্লা-হু ওয়াহদাহু লা শারীকা লাহু লাহুল মুলকু ওয়া লাহুল হামদু ওয়া হুয়া ‘আলা কুল্লি শাই’ইন ক্বাদীর। '</b><br> ' একমাত্র আল্লাহ্‌ ছাড়া কোনো হক্ব ইলাহ নেই, তাঁর কোনো শরীক নেই; রাজত্ব তাঁরই, সমস্ত প্রশংসাও তাঁর; আর তিনি সকল কিছুর উপর ক্ষমতাবান। ' <br><span class='text2'>🔹 এই দোয়া প্রতিদিন ১০০ বার পড়লে সে একশ গোলাম মুক্ত করার সাওয়াব পাবে এবং একশ’টি নেকী লেখা হবে, আর একশ’টি গুনাহ মিটিয়ে দেয়া হবে। আর সে দিন সন্ধ্যা অবধি এটা তার জন্য রক্ষাকবচ হবে। </span><br><span class='reference'> সহীহ বুখারী - ৬৪০৩ ( ই ফা )</span>", 
  "১০০ বার বলুন, <br><span class='arabic'>  سُبْحَانَ اللَّهِ </span><br><b>'  সুবহা-নাল্লা-হ '</b><br> ' আল্লাহ্‌ পবিত্র-মহান।' <br><span class='text2'>( এই জিকির ১০০ বার পড়লে তার জন্য এক হাজার সওয়াব লেখা হবে অথবা তার এক হাজার পাপ মুছে ফেলা হবে। )</span><br><span class='reference'> সহীহ মুসলিম - ৬৬০৭ ( ই ফা ), ৬৭৪৫ ( হা এ )</span>", 
  "১০০ বার বলুন, <br><span class='arabic'>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ  </span><br><b>'  সুব্‌হা-নাল্লাহি ওয়া বিহামদিহী '</b><br> ' আমি আল্লাহ্‌র প্রশংসা ও পবিত্রতা ঘোষণা করছি। ' <br><span class='text2'>🔹 এই জিকির দৈনিক ১০০ বার পড়লে তার সমুদ্রের ফেনা সমপরিমাণ গুনাহ সমূহ মুছে ফেলা হবে। <br>🔹 যে ব্যক্তি সকাল ও সন্ধ্যায় ১০০ বার পাঠ করে, কেয়ামতের দিন তার চেয়ে উত্তম আমল কেউ নিয়ে আসবে না তবে সে ছাড়া যে একই রূপ আমল করে অথবা তার চেয়ে বেশি করে।</span><br><span class='reference'> বুখারী - ৬৪০৫ , মুসলিম - ৬৫৯৮,৬৫৯৯ (ই ফা)</span>", 
  "বলুন, <br><span class='arabic'> سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ  </span><br><b>'  সুব্‌হা-নাল্লাহি ওয়া বিহামদিহী, সুব্‌হা-নাল্লাহিল ‘আযীম '</b><br> ' আল্লাহ্‌র প্রশংসাসহকারে তাঁর পবিত্রতা ও মহিমা বর্ণনা করছি। মহান আল্লাহ্‌র পবিত্রতা ঘোষণা করছি যিনি মহান। ' <br><span class='text2'>🔹এ জিকিরে এমন দুটি বাক্য এমন রয়েছে, যা জবানে সহজ, মীযানের পাল্লায় ভারী এবং করুণাময় আল্লাহ্‌র নিকট অতি প্রিয়।</span><br><span class='reference'> বুখারী - ৬৪০৬ , মুসলিম - ৬৬০১ (ই ফা)</span>", 
  "বলুন, <br><span class='arabic'>  سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ  </span><br><b>'  সুবহা-নাল্লাহিল ‘আযীম ওয়া বিহামদিহী '</b><br> ' মহান আল্লাহ্‌র প্রশংসার সাথে তাঁর পবিত্রতা ও মহিমা ঘোষণা করছি। ' <br><span class='text2'>(যে এই দোয়াটি পাঠ করবে তার জন্য জান্নাতে একটি খেজুর গাছ রোপণ করা হবে।)</span><br><span class='reference'> তিরমিজি - ৩৪৬৪ , সহিহাহ - ৬৪ </span>", 
  "বলুন, <br><span class='arabic'>   لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ  </span><br><b>'  লা হাউলা ওয়ালা ক্বুওয়্যাতা ইল্লা বিল্লাহ '</b><br> ' আল্লাহ্‌র সাহায্য ছাড়া (পাপ কাজ থেকে দূরে থাকার) কোনো উপায় এবং (সৎকাজ করার) কোনো শক্তি কারো নেই। ' <br><span class='text2'>(এই দোয়াটি হল জান্নাতের রত্ন ভান্ডার।)</span><br><span class='reference'> বুখারী - ৬৩৮৪ , মুসলিম - ৬৬১৬(ই ফা) </span>", 
  "বলুন, <br><span class='arabic'>  اَلْحَمْدُ لِلَّهِ  </span><br><b>'  আল-হামদু লিল্লা-হ '</b><br> ' সকল প্রশংসা আল্লাহ্‌র জন্য। ' <br><span class='text2'>(এটি হলো সর্বশ্রেষ্ঠ দোয়া।)</span><br><span class='arabic'>  لَا إِلَهَ إِلَّا اللَّهُ  </span><br><b>'  লা ইলা-হা ইল্লাল্লা-হ '</b><br> ' আল্লাহ্‌ ব্যতীত কোনো হক্ব ইলাহ নেই। ' <br><span class='text2'>(এটি হলো সর্বোত্তম যিক্‌র।)</span><br><span class='reference'> তিরমিজি - ৩৩৮৩, ইবনে মাজাহ - ৩৮০০ </span>",  
  "বলুন,<br><span class='arabic'>  سُبْحَانَ اللَّهِ  </span><br><b>'  সুবহানাল্লাহ '</b><br> ' আল্লাহ্‌ পবিত্র-মহান। ' <br> <br><span class='arabic'>  اَلْحَمْدُ لِلَّهِ  </span><br><b>'  আল-হামদু লিল্লা-হ '</b><br> ' সকল প্রশংসা আল্লাহ্‌র জন্য। ' <br><br><span class='arabic'>  لَا إِلَهَ إِلَّا اللَّهُ  </span><br><b>'  লা ইলা-হা ইল্লাল্লা-হ '</b><br> ' আল্লাহ্‌ ব্যতীত কোনো হক্ব ইলাহ নেই। ' <br><br><span class='arabic'>  اَللَّهُ اَكْبَرُ  </span><br><b>'  আল্লাহু আকবার '</b><br> ' আল্লাহ্‌ সর্বশ্রেষ্ঠ। ' <br><span class='text2'>(🔹এই তাসবীহ গুলো পাঠ করা আমার অধিক পছন্দনীয় সে সব জিনিসের চাইতে, যার উপর সূর্য উদিত হয়। (১); <br>🔹আল্লাহর কাছে অধিকতর প্রিয় কালাম এই চারটি। এগুলোর যে কোনোটি দিয়ে তুমি শুরু কর, তাতে তোমার কোন ক্ষতি নেই। (২))</span><br><span class='reference'> (১) মুসলিম - ৬৬০২, (২) ৫৪১৬ (ই ফা)</span> </span>",
  "বলুন, <br><span class='arabic'>اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا     </span><br> <b>' আল্লহু আকবার কাবীরা, ওয়াল হামদুলিল্লা-হি কাসীরা, ওয়া সুবহা-নাল্ল-হি বুকরাতান ওয়া আসীলা '</b><br>আল্লাহ সর্বশ্রেষ্ঠ, বড়। সব প্রশংসা আল্লাহর। আর সকাল ও সন্ধ্যায় তারই পবিত্রতা বর্ণনা করতে হবে। <br><span class='text2'>🔹এক ব্যক্তি সলাতে এই দোয়া বলার পর সলাত শেষে রাসুলুল্লাহ ﷺ বললেন: আমি এতে বিস্মিত হয়েছি! এই কথাগুলোর কারণে আসমানের দরজাসমূহ খুলে গেছে। </span><br><span class='reference'> (১) মুসলিম - ১২৪৫ (৬০১), তিরমিযী - ৩৫৯২</span>", 
  "বলুন, <br><span class='arabic'>الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ مُبَارَكًا عَلَيْهِ كَمَا يُحِبُّ رَبُّنَا وَيَرْضَى  </span><br> <b>' আলহামদু লিল্লাহি হামদান কাছীরান ত্বাইয়্যিবান মুবারাকান ফীহি, মুবারাকান আলাইহি, কামা ইউহিব্বু রাব্বুনা ওয়া ইয়ারদা। '</b><br>সমস্ত প্রশংসা আল্লাহর জন্য। এমন প্রশংসা, যা অনেক, পবিত্র, বরকতময় এবং ক্রমবর্ধমান বরকতপূর্ণ; যেমন প্রশংসা আমাদের রব ভালোবাসেন এবং যাতে তিনি সন্তুষ্ট হন। <br><span class='text2'>🔹এক ব্যক্তি সলাতে রুকু থেকে উঠার সময় (অন্য হাদিসে হাঁচি দেওয়ার পর) এই দোয়া বলায় সলাত শেষে রাসুলুল্লাহ ﷺ বললেন: যার হাতে আমার প্রাণ তাঁর শপথ! ত্রিশ জনের বেশী ফেরেশতা তা নিয়ে তাড়াহুড়ো করছে, কে তা নিয়ে উপরে উঠবে। </span><br><span class='reference'>বুখারী: ৭৯৯, মুসলিম: ৬০০ (১২৪৪),  তিরমিজি: ৪০৪, নাসাঈ: ৯৩২, আবু দাউদ - ৭৬৩</span>", 
];
const duas = [
  {
    heading: "হেদায়াত প্রার্থনার দোয়া",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى",
    transliteration: "আল্লাহুম্মা ইন্নি আসআলুকাল হুদা",
    translation: "হে আল্লাহ! আমি আপনার নিকট হেদায়াত চাই।",
    benefit: "",
    reference: "তিরমিযী"
  },
  {
    heading: "রাগ দমন করার দোয়া",
    arabic: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي، وَأَذْهِبْ غَيْظَ قَلْبِي، وَأَجِرْنِي مِنَ الشَّيْطَانِ",
    transliteration: "আল্লাহুম্মাগফির লি-যানবি, ওয়া আজহিব গাইযা ক্বালবি, ওয়া আজিরনি মিনাশ শাইত্বান",
    translation: "হে আল্লাহ! আমার গোনাহ মাফ করুন, আমার অন্তরের ক্রোধ দূর করুন, এবং আমাকে শয়তান থেকে রক্ষা করুন।",
    benefit: "এই দোয়া রাগ ও ক্রোধ দমন এবং অন্তরের প্রশান্তি লাভে সহায়ক।",
    reference: "ইবনুস সুনী, হাদীস ৩৫০"
  }
];
const randomAyahs = [
  " 'আপনি বলুন, আমি আমার প্রতিপালকের অবাধ্য হতে ভয় পাই কেননা, আমি একটি মহাদিবসের শাস্তিকে ভয় করি।' <br><span class='reference'>(সূরা আল আন'আম ৬:১৫)</span>",
  " 'তাঁর কাছে রয়েছে চাবি যা গায়েবের; তিনি ব্যতীত কেউ তা জানে না।' <br><span class='reference'>(সূরা আল আন'আম ৬:৫৯)</span>",
  " 'আর তোমরা প্রকাশ্য ও গোপন পাপ ত্যাগ কর। নিশ্চয় যারা পাপ অর্জন করে, তাদেরকে অচিরেই প্রতিদান দেয়া হবে, তারা যা অর্জন করে তার বিনিময়ে।' <br><span class='reference'>(সূরা আল আন'আম ৬:১২০)</span>",
  " 'এবং যে আমার স্মরণ থেকে মুখ ফিরিয়ে নেবে, তার জীবিকা সংকীর্ণ হবে এবং আমি তাকে কেয়ামতের দিন অন্ধ অবস্থায় উত্থিত করব।' <br><span class='reference'>(সূরাহ ত্বহা:২০:১২৪)</span>",
  " 'পৃথিবীতে দম্ভভরে পদচারণা করো না। নিশ্চয় তুমি তো ভূ পৃষ্ঠকে কখনই বিদীর্ণ করতে পারবে না এবং উচ্চতায় তুমি কখনই পর্বত প্রমাণ হতে পারবে না।' <br><span class='reference'>(সূরাহ আল-ইসরা ১৭:৩৭)</span>",
  " 'আর যখন তাদেরকে কেউ বলে যে, সে হুকুমেরই আনুগত্য কর যা আল্লাহ তা’আলা নাযিল করেছেন, তখন তারা বলে কখনো না, আমরা তো সে বিষয়েরই অনুসরণ করব। যাতে আমরা আমাদের বাপ-দাদাদেরকে দেখেছি। যদি ও তাদের বাপ দাদারা কিছুই জানতো না, জানতো না সরল পথও।' <br><span class='reference'>(সূরাহ আল বাক্বারাহ ২:১৭০)</span>",
  " 'যে ব্যক্তি দয়াময় আল্লাহর স্মরণ থেকে চোখ ফিরিয়ে নেয়, আমি তার জন্যে এক শয়তান নিয়োজিত করে দেই, অতঃপর সে-ই হয় তার সঙ্গী।' <br><span class='reference'>(সূরাহ আয যূখরুফ ৪৩:৩৬)</span>",
  " 'আর যখন তোমরা নামাযের জন্যে আহবান কর, তখন তারা একে উপহাস ও খেলা বলে মনে করে। কারণ, তারা নিবোর্ধ।' <br><span class='reference'>(সূরাহ আল মায়েদা ৫:৫৮)</span>",
  " 'তিনিই আপনার প্রতি কিতাব নাযিল করেছেন। তাতে কিছু আয়াত রয়েছে সুস্পষ্ট, সেগুলোই কিতাবের আসল অংশ। আর অন্যগুলো রূপক। সুতরাং যাদের অন্তরে কুটিলতা রয়েছে, তারা অনুসরণ করে ফিৎনা বিস্তার এবং অপব্যাখ্যার উদ্দেশে তন্মধ্যেকার রূপকগুলোর। আর সেগুলোর ব্যাখ্যা আল্লাহ ব্যতীত কেউ জানে না। আর যারা জ্ঞানে সুগভীর, তারা বলেনঃ আমরা এর প্রতি ঈমান এনেছি। এই সবই আমাদের পালনকর্তার পক্ষ থেকে অবতীর্ণ হয়েছে। আর বোধশক্তি সম্পন্নেরা ছাড়া অপর কেউ শিক্ষা গ্রহণ করে না।' <br><span class='reference'>(সূরাহ আল এ ইমরান ৩:৭)</span>",
  " 'যদি তোমরা প্রকাশ্যে দান-খয়রাত কর, তবে তা কতইনা উত্তম। আর যদি খয়রাত গোপনে কর এবং অভাবগ্রস্তদের দিয়ে দাও, তবে তা তোমাদের জন্যে আরও উত্তম। আল্লাহ তা’আলা তোমাদের কিছু গোনাহ দূর করে দিবেন। আল্লাহ তোমাদের কাজ কর্মের খুব খবর রাখেন।' <br><span class='reference'>(সূরাহ আল বাক্বারাহ ২:২৭১)</span>",
  " 'যে আল্লাহর দিকে দাওয়াত দেয়, সৎকর্ম করে এবং বলে, আমি একজন আজ্ঞাবহ, তার কথা অপেক্ষা উত্তম কথা আর কার?'<br><span class='reference'>(সূরাহ ফুসিলাত  - ৪১:৩৩)</span>",
  " 'যে সৎকাজ নিয়ে এসেছে, তার জন্য হবে তার দশ গুণ। আর যে অসৎকাজ নিয়ে এসেছে, তাকে অনুরূপই প্রতিদান দেয়া হবে এবং তাদেরকে যুলম করা হবে না। ' <br><span class='reference'>(সূরা আল আন'আম ৬:১৬০)</span>",
  " 'তুমি যখন দেখ, তারা আমার আয়াতসমূহ সম্বন্ধে উপহাসমূলক আলোচনায় মগ্ন তখন তুমি তাদের হতে সরে পড়, যে পর্যন্ত না তারা অন্য প্রসঙ্গে প্রবৃত্ত হয় এবং শয়তান যদি তোমাকে (এ নির্দেশ) ভুলিয়ে দেয় তবে স্মরণ হবার পরে যালিম সম্প্রদায়ের সাথে বসবে না। ' <br><span class='reference'>(সূরা আল আন'আম ৬:৬৮)</span>",
  " 'আর তার চেয়ে কার কথা উত্তম, যে আল্লাহর দিকে দাওয়াত দেয়, সৎকর্ম করে এবং বলে, অবশ্যই আমি মুসলিমদের অন্তর্ভুক্ত’?' <br><span class='reference'>(সূরাহ ফুসিলাত ৪১:৩৩)</span>",
];
const randomHadiths = [
  "রাসূলুল্লাহ  (ﷺ) বলেছেন, 'তোমাদের মধ্যে উত্তম সে, যে কুরআন শিখে ও শেখায়।' <br><span class='reference'>(বুখারী - ৫০২৭)</span>",  
  "রাসূলুল্লাহ  (ﷺ) বলেছেন, 'আমার নিকট থেকে একটি আয়াত হলেও তা প্রচার করবে। যে ব্যক্তি আমার উপর স্বেচ্ছায় মিথ্যারোপ করবে সে যেন তার আবাস-ঠিকানা জাহান্নামকে বানিয়ে নেয়।' <br><span class='reference'>(বুখারী - ৩২০৭ (ই ফা); তিরমিযী - ২৬৬৯)</span>",
  "রাসূলুল্লাহ  (ﷺ) বলেছেন, 'ক্বিয়ামাতের দিন বান্দার কাজসমূহের মধ্যে সর্বপ্রথম সালাতের হিসাব নেয়া হবে। যদি ঠিকমত সালাত আদায় করা হয়ে থাকে তবে সে নাজাত পাবে এবং সফলকাম হবে। যদি সালাত নষ্ট হয়ে থাকে তবে সে ব্যর্থ ও বিপর্যস্ত হবে। যদি ফরয সালাতের মধ্যে কিছু ঘাটতি থাকে তবে বান্দার নফল সালাত দিয়ে ফরযের এ ঘাটতি পূরণ করা হবে।' <br><span class='reference'>( তিরমিজি - ৪১৩, আবু দাউদ - ৮৬৪, ইবনু মাজাহ -  ১৪২৬ )</span>", 
  "রাসূলুল্লাহ  (ﷺ) বলেছেন, 'যে তার প্রতিপালকের যিক্‌র করে, আর যে যিক্‌র করে না, তাদের উপমা হলো জীবিত ও মৃত ব্যক্তি।' <br><span class='reference'>(বুখারী - ৬৪০৭, মুসলিম - ৫৮৫২)</span>", 
  "রাসূলুল্লাহ  (ﷺ) বলেছেন, 'বান্দা এবং শিরক ও কুফরের মধ্যে পার্থক্য হচ্ছে স্বলাত ছেড়ে দেয়া।' <br><span class='reference'>(মুসলিম - ১৪৮, নাসায়ী - ৪৬৬, ইবনে মাজাহ - ১০৭৯)</span>",
  "রাসূলুল্লাহ  (ﷺ) বলেছেন, 'যে ব্যক্তি আল্লাহ তা‘আলা ও শেষ দিবসের ওপর বিশ্বাস রাখে, সে যেন এমন দাওয়াতে শরীক না হয় যেখানে মদ পরিবেশন করা হয়।' <br><span class='reference'>(তিরমিযী - ২৮০১, মুসনাদ আহমাদ - ৩৩৯)</span>",
  "রাসূলুল্লাহ  (ﷺ) বলেছেন, 'তুমি এমনভাবে আল্লাহ তা‘আলার ইবাদত করবে যেন তুমি আল্লাহ তা‘আলাকে দেখতে পাচ্ছ, আর তা না পারলে এমন বিশ্বাস নিয়ে ইবাদত করবে যে, তিনি তোমাকে দেখছেন।'<br><span class='reference'>(বুখারী - ৫০, মুসলিম - ১০২)(হাদিসে জিবরীল)</span>",
  "রাসূলুল্লাহ  (ﷺ) বলেছেন, ' সাত শ্রেণীর মানুষকে আল্লাহ তা'আলা কিয়ামতের দিন তাঁর আরশের ছায়ায় স্থান দেবেন, যেদিন তাঁর ছায়া ব্যতীত অন্য কোনো ছায়া থাকবে না:<br>১. ন্যায়পরায়ণ শাসক (ইমামুন আদিল)<br>২. যে যুবক আল্লাহর ইবাদতে বেড়ে উঠেছে<br>৩. যার অন্তর মসজিদের সাথে সম্পৃক্ত থাকে<br>৪. দুই ব্যক্তি যারা একে অপরকে আল্লাহর জন্য ভালোবাসে, এই ভালোবাসার ভিত্তিতেই একত্র হয় ও বিচ্ছিন্ন হয়<br>৫. যে ব্যক্তিকে কোনো সম্ভ্রান্ত ও সুন্দরী নারী (অবৈধ কাজের জন্য) আহ্বান করে, আর সে বলে *আমি আল্লাহকে ভয় করি*<br>৬. যে ব্যক্তি এমনভাবে গোপনে দান করে যে তার ডান হাত কী দিল তা বাম হাতও জানে না<br>৭. যে ব্যক্তি নির্জনে আল্লাহকে স্মরণ করে এবং তার চোখ থেকে অশ্রু ঝরে।' <br><span class='reference'>(বুখারী - ৬৬০; মুসলিম - ১০৩১)</span>",
  "রাসূলুল্লাহ (ﷺ) বলেছেন, আল্লাহ তা'আলা বলেন, 'আমি আমার বান্দার ধারণা অনুযায়ী তার সাথে আচরণ করি এবং যখন সে আমাকে স্মরণ করে তখন আমি তার সাথে থাকি। সে যদি আমাকে তার মনে মনে স্মরণ করে, আমিও তাকে আমার মনে স্মরণ করি। আর সে যদি আমাকে কোনো মজলিসে স্মরণ করে, আমি তাকে তার চেয়ে উত্তম মজলিসে স্মরণ করি। সে যদি আমার দিকে এক বিঘত অগ্রসর হয়, আমি তার দিকে এক হাত অগ্রসর হই। সে যদি আমার দিকে এক হাত অগ্রসর হয়, আমি তার দিকে দুই হাত অগ্রসর হই। আর সে যদি আমার দিকে হেঁটে আসে, আমি তার দিকে দৌড়ে যাই।' <br><span class='reference'>(বুখারী - ৭৪০৫, মুসলিম - ২৬৭৫)</span>",
];

// সাবমেনু ভিত্তিক কনটেন্ট ফোল্ডারে আছে

// ভিডিও সেকশান
const videoData = {
 "তাওহীদ": [
    {
      title: "তাওহীদ - ১",
      url: "https://www.dropbox.com/scl/fi/a0nv2vjj7v8gsvtqsu05p/Towhid-1.mp4?rlkey=ihcuf6jv0w3f23maznyhq94is&st=k25utnj0&dl=0",
      youtubeUrl: "https://youtube.com/shorts/4yP1UuuzabU"
    },
    {
      title: "তাওহীদ - ২",
      url: "https://www.dropbox.com/scl/fi/6pv5m21v8rcmbyw6ui631/Towhid-2.mp4?rlkey=nzrfby9n7engmhqfg6wfyfcxk&st=3pwpfoqf&dl=0",
      youtubeUrl:"https://youtube.com/shorts/VaHhBwUIbuo"

    },
  ],
   "শির্ক": [
    {
      title: "শির্ক - ১",
      url: "https://www.dropbox.com/scl/fi/32xo67uisab6yfr07234j/Shirk-1.mp4?rlkey=0cp9fq63yshsui6ovfin8pj0r&st=61loz6vf&dl=0",
      youtubeUrl: "https://youtube.com/shorts/Bw7IskdGZyM?si=kZ5WEk-y_y6JX9DX"
    },
    {
      title: "শির্ক - ২",      
      url:"https://www.dropbox.com/scl/fi/w2pjk2gwotg4ot4ljgwc3/Shirk-2.mp4?rlkey=k5lknm595wo7fkzh1dfqprtjd&st=jyf5yrzl&dl=0",
      youtubeUrl: "https://youtube.com/shorts/Uid75xwgHiA?si=nsyH71WW-0bLy57K"
    },
    {
      title: "শির্ক থেকে বাঁচার দোয়া",
      youtubeUrl: "https://youtube.com/shorts/cVbqJig3p1k?si=MbcfArPJ0Hk1tI8_",
      url:"https://www.dropbox.com/scl/fi/219vh3kgbqhnok9zkug7s/Shirk-er-dua.mp4?rlkey=54t1qn0azmbcidabeu4jyn6e8&st=y0hfmr32&dl=0"
    },   
  ],
   "শবে ক্বদর": [
    {
      title: "শবে ক্বদর কি ?",
      youtubeUrl: "https://youtube.com/shorts/UzbCROWIKE4?si=Dt5HdTC7ZB0UUWQQ",
      url:"https://www.dropbox.com/scl/fi/s4jruphv572za12s61060/Qodor.mp4?rlkey=jqistt50imi7s1gtqzbatndb0&st=z4hz5f0y&dl=0"
   },
    {
      title: "শবে ক্বদরের সন্ধান ",
      youtubeUrl: "https://youtube.com/shorts/zyjZUN-LafM?si=1-uEJzZhvmxlyIGq",
      url:"https://www.dropbox.com/scl/fi/a1wt9w73ppbduk7gwt4g9/Qodor-search.mp4?rlkey=ibzb4c78qggqmuj3fysu9i7ib&st=cfmy5clc&dl=0"
   },
    {
      title: "শবে ক্বদরের ফজিলত",
      youtubeUrl: "https://youtube.com/shorts/TFUUo3QM3ts?si=iGVZgGYi5cqzhZzX",
      url:"https://www.dropbox.com/scl/fi/s9qjd6axb6hp7co8z54iy/Qodor-math.mp4?rlkey=yjzqvfncggw7k51q3pzwrbtz5&st=ljbga7qs&dl=0"
    },
    {
      title: "শবে ক্বদরের আমল",
      youtubeUrl: "https://youtube.com/shorts/-rcpmbrYSc8?si=4M2ShJx17TNUC7o3",
      url:"https://www.dropbox.com/scl/fi/4h189661a3dcatjg3jkxj/Qodor-amol.mp4?rlkey=q5ysrk3wl35nj6m21zv50i024&st=sml243h0&dl=0"
    },
    {
      title: "শবে ক্বদরের দোয়া",
      youtubeUrl: "https://youtube.com/shorts/QKMnUET1ZlU?si=jIgtqwVHRUOzNANU",
      url:"https://www.dropbox.com/scl/fi/ri1vrs15kqsa42cwz3icl/Qodor-Dua.mp4?rlkey=y8lm77sl2kf8b9fjzi6xe1mo4&st=u87gwm89&dl=0"
    },
  ],
   "দোয়া": [
    {
      title: "অন্তর দৃঢ় থাকার দোয়া",
      youtubeUrl: "https://youtube.com/shorts/ohoO3tRealk?si=X4N23WTawm4GTq29",
      url:"https://www.dropbox.com/scl/fi/lz8b8gglqx6nua0awj0uq/Mukallibal.mp4?rlkey=lffqv3rzpj46qpacurqcrqrmd&st=rdbubfrh&dl=0"
    },
    {
      title: "ব্যথা উপশমের দোয়া",
      youtubeUrl: "https://youtube.com/shorts/GjMuVsrBYmM?si=ImGHHIXz6UgA5k4c",
      url:"https://www.dropbox.com/scl/fi/duch8pwmjz2bsspm0081c/Pain-dua.mp4?rlkey=2gc4v8s2a7qgpb3etv0sqyvtm&st=4ppb2qaf&dl=0"
    },
    { 
      title: "শির্ক থেকে বাঁচার দোয়া ",
      youtubeUrl: "https://youtube.com/shorts/cVbqJig3p1k?si=691C2VP1W11yHMrH",
      url:"https://www.dropbox.com/scl/fi/219vh3kgbqhnok9zkug7s/Shirk-er-dua.mp4?rlkey=54t1qn0azmbcidabeu4jyn6e8&st=k4fpvv45&dl=0"
    },    
  ],
 "তায়াম্মুম, ওযু ও গোসল ": [
    {
      title: "তায়াম্মুম",
      url: "https://www.dropbox.com/scl/fi/27rp9uwkoz2hmbzmu5z9h/Tayyamum-dry-ablution-_.mp4?rlkey=j12gipshnyi921wd8ay3nnx5i&st=138w6xfs&dl=0"
    },
    {
      title: "ওযু",
      url: "https://www.dropbox.com/scl/fi/e2j89yuaoi808s849wx7j/Quick-Wudu.mp4?rlkey=dbhu3h10z0cbikzoqpjgrmp1q&st=fkk8x653&dl=0"
    },
    {
      title: "গোসল",
      url: "https://www.dropbox.com/scl/fi/n2dfpa5ftpk2bbrwxh79u/gosol.mp4?rlkey=q1zu5yaxaorna0mhz1ron7wip&st=70msbowv&dl=0"
    },
    ],
  "সলাত":[
    {
      title: "সলাত",
      url: "https://www.dropbox.com/scl/fi/la0v6tlyzk68ark1s0x9q/Salah.mp4?rlkey=dja8jfrmdxhg3zlk5g2oktcll&st=pdf1885q&dl=0"
    },
    {
      title: "সলাতে নিষিদ্ধ কাজ সমূহ",
      url: "https://www.dropbox.com/scl/fi/bjljmajmbsfrix2pc9oby/Salater-nishedh.mp4?rlkey=8mqxyyp84c1kxlipvxt0zu65r&st=ntbxq9ug&dl=0",
      youtubeUrl:"https://youtu.be/XbL7MIBda_A?si=dxky2IMuFcI9aZnM"
    },
    ],
   " গীবত": [
    {
      title: " গীবত",
      url: "https://youtu.be/-EzPZ94Ts_U?si=3pUXIA8KzYL5Vqlm"
    },
    ],

    "ইসলামের সত্যতা (Truth of Islam)": [
    {
      title: "কোরআনের সংরক্ষণ",
      url: "https://youtube.com/shorts/mIcQCvZTOck?si=E9YAEtuQL0TFAXtG"
    },
    {
      title: "আল্লাহর অস্তিত্ব - ১",
      url: "https://youtube.com/shorts/A5Hhs4mNkBY?si=iNpedFqU4tGjh8RJ"
    },
    {
      title: "আল্লাহর অস্তিত্ব - ২",
      url: "https://youtube.com/shorts/mVv0h2JDMQc?si=JmOuUy-qrilVnRrg"
    },
    {
      title: "  মহান আল্লাহর স্রষ্টা কে?",
      url: "https://youtu.be/fRmHfDrNPhA?si=puRPCQXlbQ3BCFXw"
    },
    {
      title: "জীবনের উদ্দেশ্য",
      url: "https://youtube.com/shorts/RYTwzAeBErw?si=ePEyEonX-eFYmWmc"
    },
   {
      title: " বাইবেল আর ইঞ্জিল এক  নয়",
      url: "https://youtu.be/vsThKuqsqv0?si=t_cPbkKblVY5n0Pg"
    },
  ],
 "কোরআন": [
    {
      title: "দুই মিনিটে কোরআনের সারাংশ",
      url: "https://m.youtube.com/shorts/xLCDetZU6iQ"
    },
    {
      title: "কুরআনের চ্যালেঞ্জ",
      url: "https://youtube.com/shorts/O6mDq6Sbp4Y?si=Bvlc1TutU-9Tlf7t"
    },
 ],

   "ইসলামের ঐতিহাসিক স্থান সমূহ (Historic places of Islam)": [
    {
      title: "হজ্জ - ১৯৫৪",
      url: "https://youtu.be/Y8gudyUHMgw?si=vodI0Pnq7OnMVBbu"
    },
  ],
  "ইসলামে প্রত্যাবর্তন (Reverted)": [
    {
      title: "হিন্দু থেকে মুসলিম - ১",
      url: "https://youtu.be/ddrPPtRVTKU?si=J7kz_HpB0lfLPt59"
    },
 ],
 "ইসলাম মেনে চলা": [
    {
      title: "আল্লাহর পক্ষ থেকে পরীক্ষা",
      url: "https://youtube.com/shorts/NkvQwwdPKrI?si=tVIhds7TRUcMgTDD"
    },
 ],
};

// রিফ্রেশ ফাংশন (random-only)
let tasbihCount = 0;
let tasbihLimit = 33;
let showTasbih = false;

function showRandomZikir() {
  const zikir = zikirs[Math.floor(Math.random() * zikirs.length)];
  document.getElementById("random-display").innerHTML = `
    <div class="content-box">
      <div class="close-btn" onclick="clearContent()"> ❎ </div>
      <div class="center-header">📿 যিকর (ক্লিক & চেঞ্জ)</div>
      <p>${zikir}</p>

      <button onclick="toggleTasbih()" class="toggle-tasbih-btn">🧮 তসবিহ কাউন্টার</button>

      <div id="tasbih-container" style="display:none;">
        <div class="tasbih-box">
          <div class="tasbih-count" id="tasbih-count">0</div>

          <div class="tasbih-buttons">
            <button class="reset-btn" onclick="resetTasbih()">↺<div class="btn-label">রিসেট</div></button>
            <button class="count-btn" onclick="countTasbih()">+<div class="btn-label">গণনা</div></button>
          </div>

          <div style="margin-top: 10px;">
            <button onclick="toggleTasbihLimit()" class="limit-toggle-btn">🎯 সীমা: ${tasbihLimit}</button>
          </div>
        </div>
      </div>
    </div>`;
  
  document.getElementById("random-display").scrollIntoView({ behavior: "smooth" });
setAutoCloseBoxWithButton();
}

function toggleTasbih() {
  showTasbih = !showTasbih;
  const container = document.getElementById("tasbih-container");
  container.style.display = showTasbih ? "block" : "none";

  // নতুন অংশ: তসবি চালু হলে স্ক্রল করে তসবি কাউন্টারে নিয়ে যাওয়া
  if (showTasbih) {
    setTimeout(() => {
      container.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100); // 100ms ডিলে যেন display:block হওয়ার পর স্ক্রল হয়
  }
}

function toggleTasbihLimit() {
  tasbihLimit = tasbihLimit === 33 ? 100 : 33;
  document.querySelector(".limit-toggle-btn").innerText = `🎯 সীমা: ${tasbihLimit}`;
}

function countTasbih() {
  if (tasbihCount < tasbihLimit) {
    tasbihCount++;
    document.getElementById("tasbih-count").innerText = tasbihCount;
  }
}

function resetTasbih() {
  tasbihCount = 0;
  document.getElementById("tasbih-count").innerText = tasbihCount;
}
function showRandomDua() {
  const dua = randomDuas[Math.floor(Math.random() * randomDuas.length)];

  let html = `
    <div class="content-box">
      <div class="close-btn" onclick="clearContent()"></div>
      <div class="center-header">🤲 দোয়া (ক্লিক & চেঞ্জ)</div>
      ${dua.heading ? `<div class="dua-heading-box"> ${dua.heading}</div>` : ""}
      ${dua.note ? `<p class="note">${dua.note}</p>` : ""}
     <p class="arabic">${dua.arabic}</p>
      <p><b>${dua.transliteration}</b></p>
      <p>${dua.translation}</p>
      ${dua.benefit ? `<p class="text2">${dua.benefit}</p>` : ""}
      ${dua.reference ? `<p class="reference">${dua.reference}</p>` : ""}
    </div>`;
  document.getElementById("random-display").innerHTML = html;
  document.getElementById("random-display").scrollIntoView({ behavior: "smooth" });
  setAutoCloseBoxSimple(); // যদি আপনি অটো ক্লোজ ফাংশন ব্যবহার করেন
}
function showRandomHadith() {
  const h = randomHadiths[Math.floor(Math.random() * randomHadiths.length)];
  document.getElementById("random-display").innerHTML = `
    <div class="content-box">
      <div class="center-header">📘 হাদীস (ক্লিক & চেঞ্জ)</div>
      <p>${h}</p>
    </div>`;
  document.getElementById("random-display").scrollIntoView({ behavior: "smooth" });
  setAutoCloseBoxSimple();
}
function showRandomAyah() {
  const a = randomAyahs[Math.floor(Math.random() * randomAyahs.length)];
  document.getElementById("random-display").innerHTML = `
    <div class="content-box">
      <div class="center-header">📖 আয়াত (ক্লিক & চেঞ্জ)</div>
      <p>${a}</p>
    </div>`;
  document.getElementById("random-display").scrollIntoView({ behavior: "smooth" });
  setAutoCloseBoxSimple();
}

// সাধারণ টাচ করলে ক্লোজ (আয়াত, হাদীস, দোয়া)
function setAutoCloseBoxSimple() {
  const box = document.getElementById("random-display");
  if (box) {
    box.onclick = () => {
      box.innerHTML = "";
      scrollToTop(); // ← যোগ করুন
    };
  }
}

// ❌ বাটনে ক্লোজ (যিকিরের জন্য)
function setAutoCloseBoxWithButton() {
  const box = document.getElementById("random-display");
  if (box) {
    box.onclick = (e) => {
      if (e.target.classList.contains('close-btn')) {
        box.innerHTML = "";
      }
    };
  }
}

// ক্লিয়ার
function clearContent() {
  document.getElementById("content-section").innerHTML = "";
  scrollToTop();
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// মূল সেকশন লোড
function loadSection(section) {
  const content = document.getElementById("content-section");
  let html = "";

   if (section === "amol") {
    document.body.classList.remove("sidebar-open");
    loadAmolTopics();
    return;

 } else if (section === "category") {
    document.body.classList.remove("sidebar-open");   // ⬅️ নতুন লাইন
    loadDuaTopics();
    return;

  } else if (section === "video") {
    html = `<h3>🎥 অনলাইন ভিডিও</h3>`;
    videoLinks.forEach(video => {
      html += `<div class="sub-box"><a href="${video.url}" target="_blank">📺 ${video.title}</a></div>`;
    });
  }

  content.innerHTML = `<div class="content-box">${html}</div><br><button onclick="clearContent()"> বন্ধ করুন</button>`;
  content.scrollIntoView({ behavior: "smooth" });
  document.body.classList.remove("sidebar-open");
}

// আগের পেজে ফেরত যাওয়া
function goBackTo(type) {
  if (type === "ayah") loadAyahTopics();
  else if (type === "hadith") loadHadithTopics();
  else if (type === "aqeedah") loadAqeedahTopics();
  else if (type === "amol") loadAmolTopics();
  else if (type === "category") loadDuaTopics();
  else if (type === "video") loadVideoTopics();
  else if (type === "book") loadBookTopics();
}

// সাবমেনু: কিছু ফজিলতপূর্ণ আমল
function loadAmolTopics() {
  const content = document.getElementById("content-section");

  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 🤲 ফজিলতপূর্ণ ইসলাম</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-right" onclick="clearContent()">🔙 বন্ধ করুন</button>
      </div>
    </div>
  `;

  html += renderContinueCard_Amol();   // ⬅️ নতুন লাইন

  for (const topic in amolData) {
    html += `<div class="sub-box" onclick="showAmolCategory('${topic}')">🔹 ${topic}</div>`;
  }

  content.innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
  document.body.classList.remove("sidebar-open");
}

function showAmolCategory(name) {
  saveLastAmolState({ level: 'category', name });   // ⬅️ নতুন লাইন
  const items = amolData[name];
  // ... বাকি অপরিবর্তিত

  // যদি সাবমেনু থাকে
  if (typeof items === 'object' && !Array.isArray(items)) {
    loadSubSubAmolTopics(name);
    return;
  }

  // নিচের অংশ একই থাকবে যদি সরাসরি কনটেন্ট দেখাতে হয়
  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 🤲 ফজিলতপূর্ণ ইসলাম</div>
      <div class="submenu-title"> 🔸 ${name}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="goBackTo('amol')">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  items.forEach(i => {
    html += `
      <div class="item-box">
        <div class="copy-text">
          ${i.note ? `<p class="note">${i.note}</p>` : ""}
          <h4 class="item-heading">🔶 ${i.heading}</h4>
           <p class="arabic">${i.arabic}</p>
          <p class="transliteration">${i.transliteration}</p>
          <p class="translation">${i.translation}</p>
          ${i.benefit ? `<p class="text2">${i.benefit}</p>` : ""}
          ${i.reference ? `<p class="reference">${i.reference}</p>` : ""}
        </div>
        <div class="button-row">      
      <button onclick="copyText(this)">📋</button>
      <button onclick="shareOnWhatsApp(this)">
        <img src="whatsapp.jpg" alt="Share" class="share-icon"></button>
      <button onclick="shareOnFacebook(this)">
        <img src="facebook.png" alt="Share" class="share-icon"> </button>
          <button onclick='addBookmark(${safeInlineJSON(i)})'>📌 </button>
        </div>
      </div>
    `;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function loadSubSubAmolTopics(mainTopic) {
  saveLastAmolState({ level: 'subsub', mainTopic });   // ⬅️ নতুন লাইন
  const subTopics = amolData[mainTopic];
  // ... বাকি অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 🤲 ফজিলতপূর্ণ ইসলাম</div>
      <div class="submenu-title"> 🔸 ${mainTopic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadAmolTopics()">↩️ আগে </button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  `;

  for (const sub in subTopics) {
    html += `<div class="sub-box" onclick="showDeepAmol('${mainTopic}', '${sub}')"> 🔹 ${sub}</div>`;
  }

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function showDeepAmol(mainTopic, subTopic) {
  saveLastAmolState({ level: 'deep', mainTopic, subTopic });   // ⬅️ নতুন লাইন
  const items = amolData[mainTopic][subTopic];
  // ... বাকি অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 🤲 ফজিলতপূর্ণ ইসলাম</div>
      <div class="submenu-title"> 🔸 ${mainTopic}</div>
      <div class="subsubmenu-title"> 🔹 ${subTopic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadSubSubAmolTopics('${mainTopic}')">↩️ আগে </button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  const duaList = items.filter(i => i.audio);
window.currentDuaList = duaList;
window.duaNavEnabled = true;

items.forEach(i => {
    html += `
      <div class="item-box" id="dua-item-${duaList.indexOf(i)}">
        <div class="copy-text">
          ${i.note ? `<p class="note">${i.note}</p>` : ""}
          <h4 class="item-heading">🔶 ${i.heading}</h4>
          <p class="arabic">${i.arabic}</p>
          <p class="transliteration">${i.transliteration}</p>
          <p class="translation">${i.translation}</p>
          ${i.benefit ? `<p class="text2">${i.benefit}</p>` : ""}
          ${i.reference ? `<p class="reference">${i.reference}</p>` : ""}
        </div>

        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
            <img src="whatsapp.jpg" class="share-icon">
          </button>
          <button onclick="shareOnFacebook(this)">
            <img src="facebook.png" class="share-icon">
          </button>
          <button onclick='addBookmark(${safeInlineJSON(i)})'>📌</button>
          <button onclick='addToRandomDuas(${safeInlineJSON(i)})'>🎯</button>
          ${
            i.audio
              ? `<button onclick="playDuaAudio(${duaList.indexOf(i)})">▶️</button>`
              : `<button onclick="alert('এই দোয়ার জন্য অডিও নেই।')">▶️</button>`
          }
        </div>
      </div>`;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function saveLastAmolState(state) {
  localStorage.setItem('lastOpenedAmol', JSON.stringify(state));
}

function restoreLastAmol() {
  const saved = localStorage.getItem('lastOpenedAmol');
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    switch (state.level) {
      case 'category':
        showAmolCategory(state.name);
        break;
      case 'subsub':
        loadSubSubAmolTopics(state.mainTopic);
        break;
      case 'deep':
        showDeepAmol(state.mainTopic, state.subTopic);
        break;
    }
  } catch (e) {
    console.error('আমল রিস্টোর করতে সমস্যা:', e);
  }
}

function getLastAmolLabel(state) {
  if (state.level === 'category') return state.name;
  if (state.level === 'subsub') return state.mainTopic;
  if (state.level === 'deep') return `${state.mainTopic} → ${state.subTopic}`;
  return '';
}

function renderContinueCard_Amol() {
  const saved = localStorage.getItem('lastOpenedAmol');
  if (!saved) return '';

  const state = JSON.parse(saved);
  const label = getLastAmolLabel(state);

  return `
    <div id="continue-last-amol" class="continue-card">
       <b>${label}</b>
      <button onclick="restoreLastAmol()">▶️ সর্বশেষ দেখেছিলেন</button>
    </div>
  `;
}

// ✅ Step 0: Bookmark system functions
let bookmarks = [];

const saved = localStorage.getItem("myBookmarks");
if (saved) {
  bookmarks = JSON.parse(saved);
}

function safeInlineJSON(obj) {
  return JSON.stringify(obj)
    .replace(/&/g, "&amp;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function addBookmark(data) {
  if (!bookmarks.some(b => b.heading === data.heading)) {
    bookmarks.push(data);
    localStorage.setItem("myBookmarks", JSON.stringify(bookmarks)); // ✅ সেভ করুন
    alert("📌 বুকমার্কে যোগ হয়েছে!");
  } else {
    alert("❗এই দোয়াটি ইতোমধ্যে বুকমার্কে আছে।");
  }
}

function showBookmarks() {
  if (bookmarks.length === 0) {
    alert("⚠️ এখনও কোনো দোয়া বুকমার্ক করা হয়নি।");
    return;
  }

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📑 বুকমার্ককৃত দোয়া</div>
      <div class="submenu-title"></div>
    </div>`;

  bookmarks.forEach((item, index) => {
    html += `<div class="sub-box" onclick="showBookmarkDetail(${index})">🔹${item.heading}</div>`;
  });

  html += `<button class="button-right" button onclick="clearContent()">❎ বন্ধ</button>`;

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function showBookmarkDetail(index) {
  const item = bookmarks[index];
  const duaList = bookmarks.filter(i => i.audio);
  window.currentDuaList = duaList;
  window.duaNavEnabled = false;
  const audioIndex = duaList.indexOf(item);
  
  let html = `
    <div class="sticky-header">
      <div class="menu-title">📑 বুকমার্ককৃত দোয়া</div>
      <div class="submenu-title"> ${item.heading}</div>
      <div class="button-row">
      <button class="button-left" onclick="hideFloatingDuaPlayer();showBookmarks()">↩️ আগে</button>
      <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
    </div>
    </div>

    <div class="item-box" id="dua-item-${audioIndex}">
      <div class="copy-text">
        ${item.note ? `<p class="note">${item.note}</p>` : ""}
        <p class="arabic">${item.arabic}</p>
        <p class="transliteration">${item.transliteration}</p>
        <p class="translation">${item.translation}</p>       
        ${item.benefit ? `<p class="text2">${item.benefit}</p>` : ""}
        ${item.reference ? `<p class="reference">${item.reference}</p>` : ""}
      </div>
      <div class="button-row">       
         <button onclick="copyText(this)">📋</button>
         <button onclick="shareOnWhatsApp(this)">
          <img src="whatsapp.jpg" alt="Share" class="share-icon"> </button>
         <button onclick="shareOnFacebook(this)">
           <img src="facebook.png" alt="Share" class="share-icon"> </button>
         ${
            item.audio
              ? `<button onclick="playDuaAudio(${audioIndex})">▶️</button>`
              : `<button onclick="alert('এই দোয়ার জন্য অডিও নেই।')">▶️</button>`
}
         <button onclick="removeBookmark(${index})"> 🗑 </button>
      </div>
    </div>`;

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}
function removeBookmark(index) {
  if (confirm("আপনি কি নিশ্চিতভাবে এই দোয়া রিমুভ করতে চান?")) {
    bookmarks.splice(index, 1);
    localStorage.setItem("myBookmarks", JSON.stringify(bookmarks)); // ✅ localStorage আপডেট
    showBookmarks(); // রিফ্রেশ দেখাবে
  }
}

let randomDuas = [];

// ✅ Step 1: অ্যাপ প্রথম চালু হলে পুরনো "duas" যুক্ত করা
if (!localStorage.getItem("randomDuas")) {
  // যদি লোকাল স্টোরেজে কিছু না থাকে, তাহলে মূল duas array থেকে ডাটা বসান
  if (typeof duas !== "undefined" && Array.isArray(duas)) {
    randomDuas = [...duas];
    localStorage.setItem("randomDuas", JSON.stringify(randomDuas));
  }
}

// ✅ Step 2: লোড করার ফাংশন
function loadRandomDuas() {
  const saved = localStorage.getItem("randomDuas");
  if (saved) {
    randomDuas = JSON.parse(saved);
  }
}

// ✅ Step 3: সেভ ফাংশন
function saveRandomDuas() {
  localStorage.setItem("randomDuas", JSON.stringify(randomDuas));
}

// ✅ Step 4: DOM Loaded হলে চালাও
document.addEventListener("DOMContentLoaded", () => {
  loadRandomDuas();
});

function addToRandomDuas(item) {
  if (!randomDuas.some(d => d.heading === item.heading && d.arabic === item.arabic)) {
    randomDuas.push(item);
    saveRandomDuas();
    alert("✅ রেনডম তালিকায় যোগ হয়েছে!");
  } else {
    alert("❗এই দোয়া আগেই আছে।");
  }
}

function showRandomDuaList() {
  if (randomDuas.length === 0) {
    alert("⚠️ কোনো রেনডম দোয়া নেই।");
    return;
  }

  let html = `
    <div class="sticky-header">
      <div class="menu-title">🎯 রেনডম দোয়া</div>
    </div>`;

  randomDuas.forEach((d, index) => {
    html += `<div class="sub-box" onclick="showRandomDuaDetail(${index})"> ${d.heading || "অনির্ধারিত শিরোনাম"}</div>`;
  });

  html += `
  <div class="button-row">
    <button class="button-left" onclick="clearContent()">🔙 বন্ধ করুন</button>    
 </div>`;
  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function showRandomDuaDetail(index) {
  const d = randomDuas[index];
  const duaList = randomDuas.filter(i => i.audio);
  window.currentDuaList = duaList;
  window.duaNavEnabled = false;
  const audioIndex = duaList.indexOf(d);
  
  let html = `
    <div class="sticky-header">
      <div class="menu-title">🎯 রেনডম দোয়া</div>
      <div class="submenu-title">  ${d.heading || "অনির্ধারিত শিরোনাম"}</div>
    </div>

    <div class="item-box" id="dua-item-${audioIndex}">
      <div class="copy-text">
        ${d.note ? `<p class="note">${d.note}</p>` : ""}
        <p class="arabic">${d.arabic}</p>
        <p class="transliteration">${d.transliteration}</p>
        <p class="translation">${d.translation}</p>
        ${d.benefit ? `<p class="text2">${d.benefit}</p>` : ""}
        ${d.reference ? `<p class="reference">${d.reference}</p>` : ""}
      </div>
      <div class="button-row">        
  <button onclick="copyText(this)">📋</button>
  <button onclick="shareOnWhatsApp(this)">
    <img src="whatsapp.jpg" alt="Share" class="share-icon"> </button>
  <button onclick="shareOnFacebook(this)">
    <img src="facebook.png" alt="Share" class="share-icon"> </button>
  ${
            d.audio
              ? `<button onclick="playDuaAudio(${audioIndex})">▶️</button>`
              : `<button onclick="alert('এই দোয়ার জন্য অডিও নেই।')">▶️</button>`
}
        <button onclick="removeFromRandomDuas(${index})"> 🗑 </button>
      </div>
    </div>

    <div class="button-row">
      <button class="button-left" onclick="showRandomDuaList()">↩️ আগে </button>
      <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
    </div>
  `;

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function removeFromRandomDuas(index) {
  if (confirm("আপনি কি এই দোয়া রেনডম তালিকা থেকে মুছে ফেলতে চান?")) {
    randomDuas.splice(index, 1);
    randomDuas = [...duas];
    alert("✅ মূল রেনডম কনটেন্টের দোয়া হলে কনটেন্ট থেকে মুছতে হবে নতুবা অন্য দোয়া মুছবে। ");
    saveRandomDuas();
    showRandomDuaList();
  }
}

// 🔹 Step 1: "বিষয়ভিত্তিক দোয়া" → সাবমেনু
function loadDuaTopics() {
  let html = `
    <div class="sticky-header">
      <div class="menu-title">📚 বিষয়ভিত্তিক দোয়া</div>
    </div>
    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-right" onclick="clearContent()">❎ বন্ধ করুন</button>
      </div>
    </div>
  `;

  html += renderContinueCard();

  for (const topic in categoryDuas) {
    html += `<div class="sub-box" onclick="showDuaCategory('${topic}')"> 🔹 ${topic}</div>`;
  }

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}


// 🔹 Step 2: সাবমেনু → কনটেন্ট বা সাবসাবমেনু
function showDuaCategory(subCategory) {
  saveLastDuaState({ level: 'category', subCategory });   // ⬅️ নতুন লাইন
  let items = categoryDuas[subCategory];
  // ... বাকি কোড অপরিবর্তিত

  // ✅ Redirect support (top-level)
  if (items && typeof items === "object" && !Array.isArray(items) && items.redirectTo) {
    // 👉 Cross-menu redirect (mainTopic → subTopic)
    if (typeof items.redirectTo === "object" && items.redirectTo.mainTopic && items.redirectTo.subTopic) {
      showDeepDua(items.redirectTo.mainTopic, items.redirectTo.subTopic);
      return;
    }

    // 👉 Same menu redirect
    if (typeof items.redirectTo === "string" && categoryDuas[items.redirectTo]) {
      showDuaCategory(items.redirectTo);
      return;
    }
  }

  // ✅ যদি এটি সাবমেনু (object কিন্তু array নয়)
  if (typeof items === 'object' && !Array.isArray(items)) {
    loadSubSubDuaTopics(subCategory);
    return;
  }

  // ❗ যদি array না হয়
  if (!Array.isArray(items)) {
    alert("⚠️ কোন দোয়া পাওয়া যায়নি");
    return;
  }

  // ✅ Array হলে কনটেন্ট দেখানো
  let html = `
    <div class="sticky-header">
      <div class="menu-title">📚 বিষয়ভিত্তিক দোয়া</div>
      <div class="submenu-title"> 🔸 ${subCategory}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="hideFloatingDuaPlayer();loadDuaTopics()">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  `;

  const duaList = items.filter(i => i.audio);
window.currentDuaList = duaList;
window.duaNavEnabled = true;

items.forEach(i => {
    html += `
      <div class="item-box" id="dua-item-${duaList.indexOf(i)}">
        <div class="copy-text">
          ${i.note ? `<p class="note">${i.note}</p>` : ""}
          <h4 class="item-heading">🔶 ${i.heading}</h4>
          <p class="arabic">${i.arabic}</p>
          <p class="transliteration">${i.transliteration}</p>
          <p class="translation">${i.translation}</p>
          ${i.benefit ? `<p class="text2">${i.benefit}</p>` : ""}
          ${i.reference ? `<p class="reference">${i.reference}</p>` : ""}
        </div>

        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
            <img src="whatsapp.jpg" class="share-icon">
          </button>
          <button onclick="shareOnFacebook(this)">
            <img src="facebook.png" class="share-icon">
          </button>
          <button onclick='addBookmark(${safeInlineJSON(i)})'>📌</button>
          <button onclick='addToRandomDuas(${safeInlineJSON(i)})'>🎯</button>
          ${
            i.audio
              ? `<button onclick="playDuaAudio(${duaList.indexOf(i)})">▶️</button>`
              : `<button onclick="alert('এই দোয়ার জন্য অডিও নেই।')">▶️</button>`
          }
        </div>
      </div>`;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

// 🔹 Step 3: সাবসাবমেনু লোড (যেমন: তওবা, অসুস্থতা)
function loadSubSubDuaTopics(mainTopic) {
  saveLastDuaState({ level: 'subsub', mainTopic });   // ⬅️ নতুন লাইন
  const subTopics = categoryDuas[mainTopic];
  // ... বাকি কোড অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📚 বিষয়ভিত্তিক দোয়া</div>
      <div class="submenu-title"> 🔸 ${mainTopic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadDuaTopics()">↩️ আগে </button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  `;

  for (const sub in subTopics) {
    html += `<div class="sub-box" onclick="showDeepDua('${mainTopic}', '${sub}')"> 🔹 ${sub}</div>`;
  }

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

// 🔹 Step 4: সাবসাবমেনুর কনটেন্ট

function showDeepDua(mainTopic, subTopic) {
  saveLastDuaState({ level: 'deep', mainTopic, subTopic });   // ⬅️ নতুন লাইন
  let items = categoryDuas[mainTopic]?.[subTopic];
  // ... বাকি কোড অপরিবর্তিত

  // ✅ Redirect support (MAIN)
  if (items && typeof items === "object" && !Array.isArray(items) && items.redirectTo) {
    // 👉 Cross-menu redirect
    if (typeof items.redirectTo === "object" && items.redirectTo.mainTopic && items.redirectTo.subTopic) {
      showDeepDua(items.redirectTo.mainTopic, items.redirectTo.subTopic);
      return;
    }

    // 👉 Same-menu redirect
    if (typeof items.redirectTo === "string" && categoryDuas[mainTopic]?.[items.redirectTo]) {
      showDeepDua(mainTopic, items.redirectTo);
      return;
    }

    alert("⚠️ Redirect target পাওয়া যায়নি!");
    return;
  }

  // ❗ যদি array না হয়
  if (!Array.isArray(items)) {
    alert("⚠️ কোন দোয়া পাওয়া যায়নি");
    return;
  }

  // ✅ Array হলে কনটেন্ট দেখানো
  let html = `
    <div class="sticky-header">
      <div class="menu-title">📚 বিষয়ভিত্তিক দোয়া</div>
      <div class="submenu-title"> 🔸 ${mainTopic}</div>
      <div class="subsubmenu-title"> 🔹 ${subTopic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="hideFloatingDuaPlayer(); loadSubSubDuaTopics('${mainTopic}')">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  const duaList = items.filter(i => i.audio);
window.currentDuaList = duaList;
window.duaNavEnabled = true;

items.forEach(i => {
    html += `
      <div class="item-box" id="dua-item-${duaList.indexOf(i)}">
        <div class="copy-text">
          ${i.note ? `<p class="note">${i.note}</p>` : ""}
          <h4 class="item-heading">🔶 ${i.heading}</h4>
          <p class="arabic">${i.arabic}</p>
          <p class="transliteration">${i.transliteration}</p>
          <p class="translation">${i.translation}</p>
          ${i.benefit ? `<p class="text2">${i.benefit}</p>` : ""}
          ${i.reference ? `<p class="reference">${i.reference}</p>` : ""}
        </div>

        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
            <img src="whatsapp.jpg" class="share-icon">
          </button>
          <button onclick="shareOnFacebook(this)">
            <img src="facebook.png" class="share-icon">
          </button>
          <button onclick='addBookmark(${safeInlineJSON(i)})'>📌</button>
          <button onclick='addToRandomDuas(${safeInlineJSON(i)})'>🎯</button>
          ${
            i.audio
              ? `<button onclick="playDuaAudio(${duaList.indexOf(i)})">▶️</button>`
              : `<button onclick="alert('এই দোয়ার জন্য অডিও নেই।')">▶️</button>`
          }
        </div>
      </div>`;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function saveLastDuaState(state) {
  localStorage.setItem('lastOpenedDua', JSON.stringify(state));
}

function restoreLastDua() {
  const saved = localStorage.getItem('lastOpenedDua');
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    switch (state.level) {
      case 'category':
        showDuaCategory(state.subCategory);
        break;
      case 'subsub':
        loadSubSubDuaTopics(state.mainTopic);
        break;
      case 'deep':
        showDeepDua(state.mainTopic, state.subTopic);
        break;
    }
  } catch (e) {
    console.error('দোয়া রিস্টোর করতে সমস্যা:', e);
  }
}

function getLastDuaLabel(state) {
  if (state.level === 'category') return state.subCategory;
  if (state.level === 'subsub') return state.mainTopic;
  if (state.level === 'deep') return `${state.mainTopic} → ${state.subTopic}`;
  return '';
}

function renderContinueCard() {
  const saved = localStorage.getItem('lastOpenedDua');
  if (!saved) return '';

  const state = JSON.parse(saved);
  const label = getLastDuaLabel(state);

  return `
    <div id="continue-last-dua" class="continue-card">
      <b>${label}</b>
      <button onclick="restoreLastDua()">▶️ সর্বশেষ দেখেছিলেন</button>
    </div>
  `;
}

function loadRuqyahMenu() {
  const content = document.getElementById("content-section");

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📖 রুকিয়াহ</div>
    </div>
    
    <div style="display: flex; justify-content: center; gap: 15px; margin: 20px 0;">
      <button onclick="loadRuqyahDua()" class="media-btn">📚 দোয়া</button>
      <button onclick="loadAudioTopics()" class="media-btn">🎵 অডিও</button>
    </div>
    
    <div class="button-row">
      <button class="button-right" onclick="clearContent()">❎ বন্ধ করুন</button>
    </div>
  `;

  content.innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
  document.body.classList.remove("sidebar-open");
}

function loadRuqyahDua() {
  let html = `
    <div class="sticky-header">
      <div class="menu-title">📖 রুকিয়াহ দোয়া</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadRuqyahMenu()">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()"> ❎ বন্ধ</button>
      </div>
    </div>
  `;

  html += renderContinueCard_Ruqyah();   // ⬅️ নতুন লাইন

  for (const topic in ruqyahDuas) {
    html += `<div class="sub-box" onclick="showRuqyahCategory('${topic}')"> 🔹 ${topic}</div>`;
  }

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function showRuqyahCategory(subCategory) {
  saveLastRuqyahState({ subCategory });   // ⬅️ নতুন লাইন
  const items = ruqyahDuas[subCategory];
  // ... বাকি অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📖 রুকিয়াহ দোয়া</div>
      <div class="submenu-title">🔸 ${subCategory}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="hideFloatingDuaPlayer();loadRuqyahDua()">↩️ আগে </button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  const duaList = items.filter(i => i.audio);
window.currentDuaList = duaList;
window.duaNavEnabled = true;

items.forEach(i => {
    html += `
      <div class="item-box" id="dua-item-${duaList.indexOf(i)}">
        <div class="copy-text">
          ${i.note ? `<p class="note">${i.note}</p>` : ""}
          <h4 class="item-heading">🔶 ${i.heading}</h4>
          <p class="arabic">${i.arabic}</p>
          <p class="transliteration">${i.transliteration}</p>
          <p class="translation">${i.translation}</p>
          ${i.benefit ? `<p class="text2">${i.benefit}</p>` : ""}
          ${i.reference ? `<p class="reference">${i.reference}</p>` : ""}
        </div>

        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
            <img src="whatsapp.jpg" class="share-icon">
          </button>
          <button onclick="shareOnFacebook(this)">
            <img src="facebook.png" class="share-icon">
          </button>
          <button onclick='addBookmark(${safeInlineJSON(i)})'>📌</button>
          <button onclick='addToRandomDuas(${safeInlineJSON(i)})'>🎯</button>
          ${
            i.audio
              ? `<button onclick="playDuaAudio(${duaList.indexOf(i)})">▶️</button>`
              : `<button onclick="alert('এই দোয়ার জন্য অডিও নেই।')">▶️</button>`
          }
        </div>
      </div>`;
  });

lastDuaContent = `<div class="content-box">${html}</div>`; // সেভ করে রাখলাম

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function saveLastRuqyahState(state) {
  localStorage.setItem('lastOpenedRuqyah', JSON.stringify(state));
}

function restoreLastRuqyah() {
  const saved = localStorage.getItem('lastOpenedRuqyah');
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    showRuqyahCategory(state.subCategory);
  } catch (e) {
    console.error('রুকিয়াহ রিস্টোর করতে সমস্যা:', e);
  }
}

function renderContinueCard_Ruqyah() {
  const saved = localStorage.getItem('lastOpenedRuqyah');
  if (!saved) return '';

  const state = JSON.parse(saved);

  return `
    <div id="continue-last-ruqyah" class="continue-card">
      <b>${state.subCategory}</b>
      <button onclick="restoreLastRuqyah()">▶️ সর্বশেষ দেখেছিলেন</button>
    </div>
  `;
}

// সাবমেনু: আয়াত
function loadAyahTopics() {
  const content = document.getElementById("content-section");

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📖 বিষয় ভিত্তিক আয়াত</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-right" onclick="clearContent()">❎ বন্ধ করুন</button>
      </div>
    </div>
  `;

  html += renderContinueCard_Ayah();   // ⬅️ নতুন লাইন

  for (const topic in ayahCategories) {
    html += `<div class="sub-box" onclick="showAyahCategory('${topic}')">🔸 ${topic}</div>`;
  }

  content.innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
  document.body.classList.remove("sidebar-open");
}

function showAyahCategory(name) {
  saveLastAyahState({ name });   // ⬅️ নতুন লাইন
  const ayahs = ayahCategories[name];
  // ... বাকি অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 📖 বিষয় ভিত্তিক আয়াত</div>
      <div class="submenu-title"> 🔹 ${name}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="goBackTo('ayah')">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  `;

  ayahs.forEach(item => {
    html += `
      <div class="item-box">
        <div class="copy-text">
          ${item.note ? `<p class="note">${item.note}</p>` : ""}
          ${item.heading ? `<h4 class="item-heading">📖 ${item.heading}</h4>` : ""}
          <p class="arabic">${item.arabic}</p>
          <p class="transliteration">${item.transliteration}</p>
          <p class="translation">${item.translation}</p>
          ${item.benefit ? `<p class="text2">${item.benefit}</p>` : ""}
          ${item.reference ? `<p class="reference">${item.reference}</p>` : ""}
         </div>
        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
           <img src="whatsapp.jpg" alt="Share" class="share-icon"> </button>
          <button onclick="shareOnFacebook(this)">
           <img src="facebook.png" alt="Share" class="share-icon"> </button>
          <button onclick='addBookmark(${safeInlineJSON(item)})'>📌</button>
        </div>
      </div>`;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function saveLastAyahState(state) {
  localStorage.setItem('lastOpenedAyah', JSON.stringify(state));
}

function restoreLastAyah() {
  const saved = localStorage.getItem('lastOpenedAyah');
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    showAyahCategory(state.name);
  } catch (e) {
    console.error('আয়াত রিস্টোর করতে সমস্যা:', e);
  }
}

function renderContinueCard_Ayah() {
  const saved = localStorage.getItem('lastOpenedAyah');
  if (!saved) return '';

  const state = JSON.parse(saved);

  return `
    <div id="continue-last-ayah" class="continue-card">
      <b>${state.name}</b>
      <button onclick="restoreLastAyah()">▶️ সর্বশেষ দেখেছিলেন</button>
    </div>
  `;
}

// সাবমেনু: হাদীস
function loadHadithTopics() {
  const content = document.getElementById("content-section");

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📘 হাদীসের বিষয়সমূহ</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-right" onclick="clearContent()">❎ বন্ধ করুন</button>
      </div>
    </div>
  `;

  html += renderContinueCard_Hadith();   // ⬅️ নতুন লাইন

  for (const topic in hadithCategories) {
    html += `<div class="sub-box" onclick="showHadithCategory('${topic}')">🔸 ${topic}</div>`;
  }

  content.innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
  document.body.classList.remove("sidebar-open");
}

function showHadithCategory(name) {
  saveLastHadithState({ level: 'category', name });   // ⬅️ নতুন লাইন
  const items = hadithCategories[name];
  // ... বাকি অপরিবর্তিত

  // 👉 যদি সাবমেনু থাকে (অবজেক্ট কিন্তু অ্যারে না)
  if (typeof items === 'object' && !Array.isArray(items)) {
    loadSubSubHadithTopics(name);
    return;
  }

  // 👉 সরাসরি হাদিস লিস্ট
  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 📙 বিষয় ভিত্তিক হাদিস</div>
      <div class="submenu-title"> 🔹 ${name}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadHadithTopics()">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  `;

  items.forEach(item => {
    html += `
      <div class="item-box">
        <div class="copy-text">
          ${item.note ? `<p class="note">${item.note}</p>` : ""}
          <h4 class="item-heading"> 🔶 ${item.heading}</h4>
          <p class="arabic">${item.arabic}</p>
          <p class="transliteration">${item.transliteration}</p>
          <p class="translation">${item.translation}</p>
          ${item.benefit ? `<p class="text2">${item.benefit}</p>` : ""}
          ${item.reference ? `<p class="reference">${item.reference}</p>` : ""}
         </div>
        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
            <img src="whatsapp.jpg" alt="Share" class="share-icon">
          </button>
          <button onclick="shareOnFacebook(this)">
            <img src="facebook.png" alt="Share" class="share-icon">
          </button>
          <button onclick='addBookmark(${safeInlineJSON(item)})'>📌</button>
       </div>
      </div>`;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

// 🟢 সাবমেনু লোড
function loadSubSubHadithTopics(mainTopic) {
  saveLastHadithState({ level: 'subsub', mainTopic });   // ⬅️ নতুন লাইন
  const subTopics = hadithCategories[mainTopic];
  // ... বাকি অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📙 বিষয় ভিত্তিক হাদিস</div>
      <div class="submenu-title"> 🔹 ${mainTopic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadHadithTopics()">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  <div style="display: flex; justify-content: center; gap: 15px; margin: 20px 0;">
     <button onclick="loadVideoTopics()" class="media-btn">🎵 ভিডিও</button>
    </div>
  `;

  for (const sub in subTopics) {
    html += `<div class="sub-box" onclick="showDeepHadith('${mainTopic}', '${sub}')"> 🔹 ${sub}</div>`;
  }

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

// 🟢 সাব-সাবমেনুর ভেতরের হাদিস দেখানো
function showDeepHadith(mainTopic, subTopic) {
  saveLastHadithState({ level: 'deep', mainTopic, subTopic });   // ⬅️ নতুন লাইন
  const items = hadithCategories[mainTopic][subTopic];
  // ... বাকি অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📙 বিষয় ভিত্তিক হাদিস</div>
      <div class="submenu-title"> 🔹 ${mainTopic}</div>
      <div class="subsubmenu-title"> 🔸 ${subTopic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadSubSubHadithTopics('${mainTopic}')">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  `;

  items.forEach(item => {
    html += `
      <div class="item-box">
        <div class="copy-text">
          ${item.note ? `<p class="note">${item.note}</p>` : ""}
          <h4 class="item-heading">🔷 ${item.heading}</h4>
          <p class="arabic">${item.arabic}</p>
          <p class="transliteration">${item.transliteration}</p>
          <p class="translation">${item.translation}</p>
          ${item.benefit ? `<p class="text2">${item.benefit}</p>` : ""}
          ${item.reference ? `<p class="reference">${item.reference}</p>` : ""}
        </div>
        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
            <img src="whatsapp.jpg" alt="Share" class="share-icon">
          </button>
          <button onclick="shareOnFacebook(this)">
            <img src="facebook.png" alt="Share" class="share-icon">
          </button>
          <button onclick='addBookmark(${safeInlineJSON(item)})'>📌</button>
        </div>
      </div>
    `;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function saveLastHadithState(state) {
  localStorage.setItem('lastOpenedHadith', JSON.stringify(state));
}

function restoreLastHadith() {
  const saved = localStorage.getItem('lastOpenedHadith');
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    switch (state.level) {
      case 'category':
        showHadithCategory(state.name);
        break;
      case 'subsub':
        loadSubSubHadithTopics(state.mainTopic);
        break;
      case 'deep':
        showDeepHadith(state.mainTopic, state.subTopic);
        break;
    }
  } catch (e) {
    console.error('হাদিস রিস্টোর করতে সমস্যা:', e);
  }
}

function getLastHadithLabel(state) {
  if (state.level === 'category') return state.name;
  if (state.level === 'subsub') return state.mainTopic;
  if (state.level === 'deep') return `${state.mainTopic} → ${state.subTopic}`;
  return '';
}

function renderContinueCard_Hadith() {
  const saved = localStorage.getItem('lastOpenedHadith');
  if (!saved) return '';

  const state = JSON.parse(saved);
  const label = getLastHadithLabel(state);

  return `
    <div id="continue-last-hadith" class="continue-card">
      <b>${label}</b>
      <button onclick="restoreLastHadith()">▶️ সর্বশেষ দেখেছিলেন</button>
    </div>
  `;
}

// সাবমেনু: আকীদা
function loadAqeedahTopics() {
  const content = document.getElementById("content-section");

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📖 আকীদা</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-right" onclick="clearContent()">❎ বন্ধ করুন</button>
      </div>
    </div>
  `;

  html += renderContinueCard_Aqeedah();   // ⬅️ নতুন লাইন

  for (const topic in aqeedahTopics) {
    html += `<div class="sub-box" onclick="showAqeedahCategory('${topic}')">🔸 ${topic}</div>`;
  }

  content.innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
  document.body.classList.remove("sidebar-open");
}

function showAqeedahCategory(name) {
  saveLastAqeedahState({ level: 'category', name });   // ⬅️ নতুন লাইন
  const items = aqeedahTopics[name];
  // ... বাকি অপরিবর্তিত

  // যদি সাবমেনু থাকে (অবজেক্ট কিন্তু অ্যারে না)
  if (typeof items === 'object' && !Array.isArray(items)) {
    loadSubSubAqeedahTopics(name);
    return;
  }

  // সরাসরি কনটেন্ট দেখাতে হলে
  let html = `
    <div class="sticky-header">
      <div class="menu-title">📖 আকীদা</div>
      <div class="submenu-title">  ${name}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="goBackTo('aqeedah')">↩️ আগে </button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  items.forEach(item => {
    html += `
      <div class="item-box">
        <div class="copy-text">
          ${item.note ? `<p class="note">${item.note}</p>` : ""}
          <h4 class="item-heading"> 🔷 ${item.heading}</h4>
          <p class="arabic">${item.arabic}</p>
          <p class="transliteration">${item.transliteration}</p>
          <p class="translation">${item.translation}</p>
          ${item.benefit ? `<p class="text2">${item.benefit}</p>` : ""}
          ${item.reference ? `<p class="reference">${item.reference}</p>` : ""}
         </div>
        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
           <img src="whatsapp.jpg" alt="Share" class="share-icon"> </button>
          <button onclick="shareOnFacebook(this)">
           <img src="facebook.png" alt="Share" class="share-icon"> </button>
          <button onclick='addBookmark(${safeInlineJSON(item)})'>📌</button>
    </div>
      </div>`;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function loadSubSubAqeedahTopics(mainTopic) {
  saveLastAqeedahState({ level: 'subsub', mainTopic });   // ⬅️ নতুন লাইন
  const subTopics = aqeedahTopics[mainTopic];
  // ... বাকি অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📖 আকীদা</div>
      <div class="submenu-title"> 🔹 ${mainTopic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadAqeedahTopics()">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  for (const sub in subTopics) {
    html += `<div class="sub-box" onclick="showDeepAqeedah('${mainTopic}', '${sub}')"> 🔹 ${sub}</div>`;
  }

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function showDeepAqeedah(mainTopic, subTopic) {
  saveLastAqeedahState({ level: 'deep', mainTopic, subTopic });   // ⬅️ নতুন লাইন
  const items = aqeedahTopics[mainTopic][subTopic];
  // ... বাকি অপরিবর্তিত

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📖 আকীদা</div>
      <div class="submenu-title"> 🔹 ${mainTopic}</div>
      <div class="subsubmenu-title"> 🔹 ${subTopic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadSubSubAqeedahTopics('${mainTopic}')">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  `;

  items.forEach(item => {
    html += `
      <div class="item-box">
        <div class="copy-text">
          ${item.note ? `<p class="note">${item.note}</p>` : ""}
          <h4 class="item-heading"> 🔷 ${item.heading}</h4>
          <p class="arabic">${item.arabic}</p>
          <p class="transliteration">${item.transliteration}</p>
          <p class="translation">${item.translation}</p>
          ${item.benefit ? `<p class="text2">${item.benefit}</p>` : ""}
          ${item.reference ? `<p class="reference">${item.reference}</p>` : ""}
        </div>
        <div class="button-row">
          <button onclick="copyText(this)">📋</button>
          <button onclick="shareOnWhatsApp(this)">
            <img src="whatsapp.jpg" alt="Share" class="share-icon"> </button>
          <button onclick="shareOnFacebook(this)">
            <img src="facebook.png" alt="Share" class="share-icon">  </button>
          <button onclick='addBookmark(${safeInlineJSON(item)})'>📌</button>
        </div>
      </div>
    `;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function saveLastAqeedahState(state) {
  localStorage.setItem('lastOpenedAqeedah', JSON.stringify(state));
}

function restoreLastAqeedah() {
  const saved = localStorage.getItem('lastOpenedAqeedah');
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    switch (state.level) {
      case 'category':
        showAqeedahCategory(state.name);
        break;
      case 'subsub':
        loadSubSubAqeedahTopics(state.mainTopic);
        break;
      case 'deep':
        showDeepAqeedah(state.mainTopic, state.subTopic);
        break;
    }
  } catch (e) {
    console.error('আকীদা রিস্টোর করতে সমস্যা:', e);
  }
}

function getLastAqeedahLabel(state) {
  if (state.level === 'category') return state.name;
  if (state.level === 'subsub') return state.mainTopic;
  if (state.level === 'deep') return `${state.mainTopic} → ${state.subTopic}`;
  return '';
}

function renderContinueCard_Aqeedah() {
  const saved = localStorage.getItem('lastOpenedAqeedah');
  if (!saved) return '';

  const state = JSON.parse(saved);
  const label = getLastAqeedahLabel(state);

  return `
    <div id="continue-last-aqeedah" class="continue-card">
      <b>${label}</b>
      <button onclick="restoreLastAqeedah()">▶️ সর্বশেষ দেখেছিলেন</button>
    </div>
  `;
}

// ================= ভিডিও + অডিও প্রধান মেনু =================
function loadMediaMenu() {
  const content = document.getElementById("content-section");

  let html = `
    <div class="sticky-header">
      <div class="menu-title">🎬 🎵 মিডিয়া সেকশন</div>
    </div>
    
    <div style="display: flex; justify-content: center; gap: 15px; margin: 20px 0;">
      <button onclick="loadVideoTopics()" class="media-btn">🎬 ভিডিও </button>
      <button onclick="loadAudioTopics()" class="media-btn">🎵 অডিও </button>
    </div>
   <div class="button-row">
        <button class="button-right" onclick="clearContent()">❎ বন্ধ করুন</button>
      </div>
  `;

  content.innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
  document.body.classList.remove("sidebar-open");
}

// ================= ভিডিও টপিক লিস্ট =================
function loadVideoTopics() {
  const content = document.getElementById("content-section");
customAlert("✅  ইন্টারনেট সংযোগ প্রয়োজন। ");

  let html = `
    <div class="sticky-header">
      <div class="menu-title">🎬 অনলাইন ভিডিও</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadMediaMenu()">↩️ মেনু</button>
        <button class="button-left" onclick="loadHadithTopics()">হাদিস মেনু</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  for (const topic in videoData) {
    html += `<div class="sub-box" onclick="showVideoList('${topic}')">▶️ ${topic}</div>`;
  }

  content.innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
}

// ================= সাবমেনু: ভিডিও টাইটেল লিস্ট =================
function showVideoList(topic) {
  const videos = videoData[topic];
  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 🎬 অনলাইন ভিডিও</div>
      <div class="submenu-title"> 🔹 ${topic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadVideoTopics()">↩️ আগে </button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  videos.forEach((video, index) => {
    html += `<div class="sub-box" onclick="showVideo('${topic}', ${index})">▶️ ${video.title}</div>`;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

// ================= ভিডিও প্লে =================
function showVideo(topic, index) {
  const video = videoData[topic][index];
  const url = video.url;
  const isLocalApp = location.protocol === "file:";

  const contentSection = document.getElementById("content-section");

  let html = `
    <div class="sticky-header">
      <div class="menu-title">🎬 ভিডিও প্লেয়ার</div>
      <div class="submenu-title">🔹 ${video.title}</div>
    </div>
  `;

  // ================= Dropbox / MP4 ভিডিও =================
  if (url.includes("dropbox.com") || url.endsWith(".mp4")) {
    const embedUrl = url
      .replace("www.dropbox.com", "dl.dropboxusercontent.com")
      .replace("?dl=0", "")
      .replace("?dl=1", "");

    // Placeholder div
    const containerId = "video-" + Math.random().toString(36).substr(2, 9);
    customAlert("✅  ইন্টারনেট সংযোগ প্রয়োজন। ");
    html += `<div id="${containerId}" class="video-box">
               <video controls autoplay>
                 <source src="${embedUrl}" type="video/mp4">
                 আপনার ব্রাউজার ভিডিও চালাতে পারছে না।
               </video>
             </div>`;

   // Back button – সব ভিডিওর নিচে
     html += `
  <div style="text-align:center; margin:20px;">
    <button class="video-action-btn btn-msg">▶️  উপরে প্লে বাটন চাপুন</button>
    <button class="video-action-btn btn-back" onclick="showVideoList('${topic}')">↩️ আগের পেজে ফিরুন</button>
    <button class="video-action-btn btn-youtube" onclick="${video.youtubeUrl ? `window.open('${video.youtubeUrl}', '_blank')` : `alert('এই ভিডিওটি ইউটিউবে আপলোড হয় নাই। ভিডিও বক্সের প্লে বাটন চাপুন।')`}">▶️ শেয়ার করতে চাইলে ইউটিউবে দেখুন</button>
  </div>
`;

    // Load content
    contentSection.innerHTML = `<div class="content-box">${html}</div>`;

    // Temporary hidden video for aspect ratio check
    const tempVideo = document.createElement("video");
    tempVideo.src = embedUrl;
    tempVideo.style.display = "none";
    document.body.appendChild(tempVideo);

    tempVideo.addEventListener("loadedmetadata", function () {
      const frameClass = tempVideo.videoHeight > tempVideo.videoWidth ? "shorts-box" : "video-box";
      const container = document.getElementById(containerId);
      if (container) container.className = frameClass;
      tempVideo.remove();
    });

    contentSection.scrollIntoView({ behavior: "smooth" });
    return; // Dropbox/mp4 handled
  }

 // YouTube সেকশন
else if (url.includes("youtu")) {
    if (isLocalApp) {
      customAlert("✅ ইন্টারনেট সংযোগ প্রয়োজন। এই ভিডিওটি youtube এ দেখতে হবে।");
  
  html += `
    <div style="text-align:center; margin:40px 20px;">
      <button class="video-action-btn btn-youtube" onclick="window.open('${url}', '_blank')">▶️ ভিডিওটি ইউটিউবে দেখুন</button>
      <button class="video-action-btn btn-back" onclick="showVideoList('${topic}')">↩️ আগের পেজে ফিরুন</button>
    </div>
  `;      
      contentSection.innerHTML = `<div class="content-box">${html}</div>`;
      contentSection.scrollIntoView({ behavior: "smooth" });
      return;

    } else {
      let videoId = "";
      let frameClass = "video-box";

      if (url.includes("youtube.com/shorts/")) {
        videoId = url.split("/shorts/")[1].split("?")[0];
        frameClass = "shorts-box";
      } else if (url.includes("youtu.be/")) {
        videoId = url.split("youtu.be/")[1].split("?")[0];
      } else if (url.includes("watch?v=")) {
        videoId = url.split("watch?v=")[1].split("&")[0];
      } else if (url.includes("embed/")) {
        videoId = url.split("embed/")[1].split("?")[0];
      }

      const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`;

      html += `
        <div class="${frameClass}">
          <iframe src="${embedUrl}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
        </div>
      `;

      html += `
  <div style="text-align:center; margin:20px;">   
    <button class="video-action-btn btn-youtube" onclick="window.open('${url}', '_blank')">▶️ ভিডিওটি ইউটিউবে দেখুন</button>
    <button class="video-action-btn btn-back" onclick="showVideoList('${topic}')">↩️ আগের পেজে ফিরুন</button>    
  </div>
`;
    }
  }

  // ================= Load content =================
  contentSection.innerHTML = `<div class="content-box">${html}</div>`;
  contentSection.scrollIntoView({ behavior: "smooth" });
}

// থাম্বনেইলে ক্লিক করলে ভিডিও প্লে হবে
function playVideo(videoId) {
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;
  const html = `
    <div class="video-box">
      <iframe src="${embedUrl}" frameborder="0" allowfullscreen></iframe>
    </div>
  `;
  document.getElementById("content-section").innerHTML = html;
}

// ==================== অডিও টপিক লিস্ট ====================
function loadAudioTopics() {
  const content = document.getElementById("content-section");

  let html = `
    <div class="sticky-header">
      <div class="menu-title">🎵 অডিও</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadMediaMenu()">↩️ মেনু</button>
        <button class="button-left" onclick="loadRuqyahMenu()">🗣️ রুকিয়াহ</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>
  `;

  for (const topic in audioData) {
    html += `<div class="sub-box" onclick="showAudio('${topic}')">▶️ ${topic}</div>`;
  }

  content.innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
}

// গ্লোবাল ভেরিয়েবল
let currentTopic = null;
let currentIndex = 0;
let autoPlayEnabled = false; 
let userInteracted = false;

function showAudio(topic) {
  const audios = audioData[topic];
  currentTopic = topic;
  currentIndex = 0;
  userInteracted = false;

  if (!audios || audios.length === 0) {
    customAlert("এই টপিকের জন্য কোনো অডিও নেই।");
    return;
  }

  let firstFile = audios[0].file;
  if (!firstFile || typeof firstFile !== "string" || firstFile.trim() === "") {
    customAlert("এই টপিকের জন্য অডিও ফাইল নেই।");
    return;
  }

  if (firstFile.startsWith("http") && !navigator.onLine) {
    customAlert("এই অডিও শোনার জন্য ইন্টারনেট সংযোগ প্রয়োজন।");
    return;
  }

  let firstSrc = firstFile.startsWith("http") ? firstFile : "assets/audio/" + firstFile;
  let html = `
    <div class="sticky-header">
      <div class="menu-title">🎵 অডিও প্লেয়ার</div>
      <div class="submenu-title">🔹 ${topic}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="loadAudioTopics()">↩️ আগে </button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ </button>
      </div>
    </div>

    <div id="audio-player-container" style="margin: 10px 0;">
      ${createCustomPlayerHTML(firstSrc, audios[0].title)}
    </div>
  `;

  audios.forEach((audio, index) => {
    html += `
      <div class="sub-box" onclick="playSelectedAudio(${index}, '${topic}')">
        ▶️ ${audio.title}
      </div>
    `;
  });

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  initCustomPlayerEvents();
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

// ====== দোয়া অডিও প্লে ======
function playDuaAudio(index) {
  const list = window.currentDuaList || [];
  const item = list[index];

  if (!item || !item.audio) {
    customAlert("এই দোয়ার জন্য কোনো অডিও নেই।");
    return;
  }

  window.currentDuaIndex = index;

  let audioSrc = item.audio.startsWith("http") ? item.audio : "assets/audio/" + item.audio;
  let isOnline = item.audio.startsWith("http");

  const mainAudio = document.getElementById("main-audio");
  if (mainAudio && !mainAudio.paused) mainAudio.pause();

  loadDuaAudioPlayer(audioSrc, item.heading, isOnline);

  setTimeout(() => {
    const el = document.getElementById(`dua-item-${index}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 100);
}

function getDuaAudioElement() {
  let audioEl = document.getElementById("dua-audio");
  if (!audioEl) {
    audioEl = document.createElement("audio");
    audioEl.id = "dua-audio";
    document.body.appendChild(audioEl);
  }
  return audioEl;
}

function loadDuaAudioPlayer(src, title, isOnline = false) {
  const oldPlayer = document.getElementById("floating-dua-player");
  if (oldPlayer) oldPlayer.remove();

  const html = `
    <div id="floating-dua-player" class="dua-audio-player">
      <div class="player-top">
        <div class="player-icon">🎧</div>
        <div class="audio-title">${title}</div>
      </div>

      <div class="progress-wrap">
        <input type="range" id="duaProgress" value="0" min="0" max="100">
        <div class="time-row">
          <span id="duaCurrentTime">0:00</span>
          <span id="duaDuration">0:00</span>
        </div>
      </div>

      <div class="player-controls">
        <button id="duaRepeatBtn" class="ctrl-btn" title="রিপিট">
          <svg viewBox="0 0 24 24"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
        </button>
        <button id="duaRestartBtn" class="ctrl-btn" title="শুরু থেকে">
          <svg viewBox="0 0 24 24"><polygon points="19,20 9,12 19,4"/><line x1="5" y1="19" x2="5" y2="5"/></svg>
        </button>
        <button id="duaPlayPauseBtn" class="ctrl-btn play-btn" title="প্লে">
          <svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg>
        </button>
        <button id="duaNextBtn" class="ctrl-btn" title="পরের দোয়া">
          <svg viewBox="0 0 24 24"><polygon points="5,4 15,12 5,20"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
        </button>
        <button id="duaCloseBtn" class="ctrl-btn" title="বন্ধ">
          <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", html);

  const audioEl = getDuaAudioElement();
  audioEl.src = src;
  audioEl.load();

  const playPauseBtn = document.getElementById("duaPlayPauseBtn");
  const restartBtn = document.getElementById("duaRestartBtn");
  const repeatBtn = document.getElementById("duaRepeatBtn");
  const closeBtn = document.getElementById("duaCloseBtn");
  const progress = document.getElementById("duaProgress");
  const nextBtn = document.getElementById("duaNextBtn");
  const duaCurrentTime = document.getElementById("duaCurrentTime");
  const duaDuration = document.getElementById("duaDuration");

  const playIcon = '<svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg>';
  const pauseIcon = '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';

  let autoCloseTimer = null;

  function clearAutoClose() {
    if (autoCloseTimer) {
      clearTimeout(autoCloseTimer);
      autoCloseTimer = null;
    }
  }

  audioEl.onerror = function() {
    if (isOnline) customAlert("এই অডিও শোনার জন্য ইন্টারনেট প্রয়োজন।");
    else customAlert("এই দোয়ার জন্য কোনো অডিও নেই।");
    hideFloatingDuaPlayer();   // ⬅️ নতুন লাইন
  };

  setTimeout(() => {
    audioEl.play().then(() => {
      playPauseBtn.innerHTML = pauseIcon;
    }).catch(err => console.log("AutoPlay ব্লকড:", err));
  }, 100);

  playPauseBtn.onclick = () => {
    if (audioEl.paused) {
      clearAutoClose();
      audioEl.play();
      playPauseBtn.innerHTML = pauseIcon;
    } else {
      audioEl.pause();
      playPauseBtn.innerHTML = playIcon;
    }
  };

  closeBtn.onclick = () => hideFloatingDuaPlayer();

  const navEnabled = window.duaNavEnabled !== false;

  restartBtn.onclick = () => {
    clearAutoClose();
    if (audioEl.currentTime > 1 || !navEnabled) {
      audioEl.currentTime = 0;
      audioEl.play();
      playPauseBtn.innerHTML = pauseIcon;
    } else {
      const list = window.currentDuaList || [];
      if (!list.length) return;
      const prevIndex = (window.currentDuaIndex - 1 + list.length) % list.length;
      playDuaAudio(prevIndex);
    }
  };

  if (typeof window.duaRepeatMode === "undefined") window.duaRepeatMode = "off";

  function applyRepeatModeUI() {
    repeatBtn.classList.remove("active", "autoplay");
    if (window.duaRepeatMode === "repeat") {
      repeatBtn.classList.add("active");
      audioEl.loop = true;
    } else if (window.duaRepeatMode === "autoplay") {
      repeatBtn.classList.add("autoplay");
      audioEl.loop = false;
    } else {
      audioEl.loop = false;
    }
  }
  applyRepeatModeUI();

  repeatBtn.onclick = () => {
    if (window.duaRepeatMode === "off") {
      window.duaRepeatMode = "repeat";
    } else if (window.duaRepeatMode === "repeat" && navEnabled) {
      window.duaRepeatMode = "autoplay";
    } else {
      window.duaRepeatMode = "off";
    }
    applyRepeatModeUI();
  };

  if (!navEnabled) {
    nextBtn.classList.add("disabled");
  } else {
    nextBtn.onclick = () => {
      const list = window.currentDuaList || [];
      if (!list.length) return;
      const nextIndex = (window.currentDuaIndex + 1) % list.length;
      playDuaAudio(nextIndex);
    };
  }

  function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  audioEl.onloadedmetadata = () => {
    duaDuration.textContent = formatTime(audioEl.duration);
  };

  audioEl.ontimeupdate = () => {
    const value = (audioEl.currentTime / audioEl.duration) * 100;
    progress.value = value || 0;
    duaCurrentTime.textContent = formatTime(audioEl.currentTime);
    updateRangeFill(progress, "#1e5631");
  };

  audioEl.onended = () => {
    if (window.duaRepeatMode === "autoplay") {
      const list = window.currentDuaList || [];
      if (list.length) {
        const nextIndex = (window.currentDuaIndex + 1) % list.length;
        playDuaAudio(nextIndex);
        return;
      }
    }
    if (!audioEl.loop) {
      playPauseBtn.innerHTML = playIcon;
      clearAutoClose();
      autoCloseTimer = setTimeout(() => {
        hideFloatingDuaPlayer();
      }, 4000);
    }
  };

  progress.oninput = () => {
    clearAutoClose();
    audioEl.currentTime = (progress.value / 100) * audioEl.duration;
    updateRangeFill(progress, "#1e5631");
  };

  updateRangeFill(progress, "#1e5631");
}

// ====== ফ্লোটিং প্লেয়ার হাইড ======
function hideFloatingDuaPlayer() {
  const audioEl = document.getElementById("dua-audio");
  if (audioEl) {
    audioEl.pause();
    audioEl.currentTime = 0;
  }
  const player = document.getElementById("floating-dua-player");
  if (player) player.remove();
}

function backToLastDua() {
  hideFloatingDuaPlayer(); // 🔹 নতুন লাইন

  if (lastDuaContent) {
    document.getElementById("content-section").innerHTML = lastDuaContent;
    lastDuaContent = null;
  } else {
    loadAudioTopics();
  }
}

// নতুন ফাংশন: আগের দোয়া কনটেন্টে ফেরা
function backToLastDua() {
  if (lastDuaContent) {
    document.getElementById("content-section").innerHTML = lastDuaContent;
    document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
  } else {
    loadRuqyahDua(); // fallback
  }
}

function createCustomPlayerHTML(file, title) {
  return `
    <div class="custom-audio-player" style="border:1px solid #ddd; padding:10px; border-radius:10px;">
      <div class="audio-title" style="font-weight:bold; margin-bottom:6px;">${title}</div>

      <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
        <input type="range" id="seekBar" value="0" min="0" step="1" style="flex:1;">
        <span><span id="currentTime">0:00</span> / <span id="totalTime">0:00</span></span>
      </div>

      <div style="display:flex; justify-content:center; gap:10px; margin-bottom:6px;">
        <button id="prevBtn">⏮️</button>
        <button id="playPauseBtn">▶️</button>
        <button id="nextBtn">⏭️</button>
        <button id="autoPlayBtn" style="background:#ccc; border:none; padding:4px 8px; border-radius:5px;">🔁 AutoPlay</button>
      </div>

      <div style="display:flex; align-items:center; gap:6px;">
        <span>🔊</span>
        <input type="range" id="volumeBar" value="1" min="0" max="1" step="0.01" style="flex:1;">
      </div>

      <audio id="main-audio" src="${file}"></audio>
    </div>
  `;
}

function playSelectedAudio(index, topic) {
  const audios = audioData[topic];
  currentTopic = topic;
  currentIndex = index;
  userInteracted = true;

  let selectedFile = audios[index].file;
  let isOnline = selectedFile.startsWith("http");
  let src = isOnline ? selectedFile : "assets/audio/" + selectedFile;

  document.getElementById("audio-player-container").innerHTML = createCustomPlayerHTML(src, audios[index].title);

  initCustomPlayerEvents();

  if (autoPlayEnabled) {
    document.getElementById("main-audio").play().catch(err => console.log(err));
  }

  document.querySelectorAll(".custom-audio-player input[type=range]").forEach(slider => {
    let color = slider.id === "volumeBar" ? "#2a852d" : "#007bff";
    updateRangeFill(slider, color);

    slider.addEventListener("input", function () {
      let color = this.id === "volumeBar" ? "#2a852d" : "#007bff";
      updateRangeFill(this, color);
    });
  });
}

// ইভেন্ট হ্যান্ডলার
function initCustomPlayerEvents() {
  const audio = document.getElementById("main-audio");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const seekBar = document.getElementById("seekBar");
  const volumeBar = document.getElementById("volumeBar");
  const currentTimeEl = document.getElementById("currentTime");
  const totalTimeEl = document.getElementById("totalTime");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const autoPlayBtn = document.getElementById("autoPlayBtn");

  const audios = audioData[currentTopic];

  // Play / Pause
  playPauseBtn.addEventListener("click", () => {
    userInteracted = true;
    if (audio.paused) {
      audio.play().catch(err => console.log(err));
      playPauseBtn.textContent = "⏸️";
    } else {
      audio.pause();
      playPauseBtn.textContent = "▶️";
    }
  });

  // Prev
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + audios.length) % audios.length;
    userInteracted = true;
    playSelectedAudio(currentIndex, currentTopic);
  });

  // Next
  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % audios.length;
    userInteracted = true;
    playSelectedAudio(currentIndex, currentTopic);
  });

  // AutoPlay toggle
  autoPlayBtn.addEventListener("click", () => {
    autoPlayEnabled = !autoPlayEnabled;
    autoPlayBtn.style.background = autoPlayEnabled ? "lightgreen" : "#ccc";
  });

  // AutoPlay কাজ করবে
  audio.addEventListener("ended", () => {
    if (autoPlayEnabled && userInteracted) {
      currentIndex = (currentIndex + 1) % audios.length;
      const nextAudio = audios[currentIndex];

      let nextSrc = nextAudio.file.startsWith("http")
        ? nextAudio.file
        : "assets/audio/" + nextAudio.file;

      audio.src = nextSrc;
      audio.load();
      audio.play().catch(err => console.log(err));

      updatePlayerTitle(nextAudio.title);
    }
  });

  // Metadata লোড
  audio.addEventListener("loadedmetadata", () => {
    seekBar.max = Math.floor(audio.duration);
    totalTimeEl.textContent = formatTime(audio.duration);
  });

  // Progress update
  audio.addEventListener("timeupdate", () => {
    seekBar.value = Math.floor(audio.currentTime);
    currentTimeEl.textContent = formatTime(audio.currentTime);
    updateRangeFill(seekBar, "#007bff"); // প্রগ্রেস নীল
  });

  seekBar.addEventListener("input", () => {
    audio.currentTime = seekBar.value;
    updateRangeFill(seekBar, "#007bff");
  });

  volumeBar.addEventListener("input", () => {
    audio.volume = volumeBar.value;
    updateRangeFill(volumeBar, "#2a852d"); // ভলিউম সবুজ
  });

  // প্রথমবারও রঙ সেট করা
  updateRangeFill(seekBar, "#007bff");
  updateRangeFill(volumeBar, "#2a852d");

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  }

  function updatePlayerTitle(title) {
    const titleEl = document.querySelector(".audio-title");
    if (titleEl) titleEl.textContent = title;
  }
}

function updateRangeFill(rangeEl, color) {
  const value = (rangeEl.value - rangeEl.min) / (rangeEl.max - rangeEl.min) * 100;
  rangeEl.style.background = `linear-gradient(to right, ${color} ${value}%, #ddd ${value}%)`;
}

// initialize all sliders
document.querySelectorAll(".custom-audio-player input[type=range]").forEach(slider => {
  let color = slider.classList.contains("volume") ? "#8a2be2" : "#007bff";
  updateRangeFill(slider, color);

  slider.addEventListener("input", function () {
    let color = this.classList.contains("volume") ? "#8a2be2" : "#007bff";
    updateRangeFill(this, color);
  });
});


// সাবমেনু: বই ডাউনলোড
function loadBookTopics() {
  const content = document.getElementById("content-section");

  if (!bookTopics || Object.keys(bookTopics).length === 0) {
    content.innerHTML = `<div class="content-box"><p>📭 কোনো বইয়ের বিভাগ পাওয়া যায়নি।</p></div>`;
    return;
  }

  let html = `
    <div class="sticky-header">
      <div class="menu-title">📚 বইয়ের তালিকা</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-right" onclick="clearContent()">🔙 বন্ধ করুন</button>
      </div>
    </div>
  `;

  for (const topic in bookTopics) {
    html += `<div class="sub-box" onclick="showBookCategory('${topic}')">🔸 ${topic}</div>`;
  }

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  content.scrollIntoView({ behavior: "smooth" });
  document.body.classList.remove("sidebar-open");
}

function showBookCategory(name) {

  const books = bookTopics[name];

  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 📙 বই</div>
      <div class="submenu-title">📚 ${name}</div>
    </div>

    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="goBackTo('book')">↩️ আগে</button>
        <button class="button-right" onclick="clearContent()">❎ বন্ধ</button>
      </div>
    </div>
  `;

  books.forEach(book => {

  html += `
    <div class="item-box book-card">

      <img src="${book.image || 'books/default.jpg'}"
           class="book-image"
           onerror="this.src='books/default.jpg'">

      <h4 class="item-heading book-title">📖 ${book.title}</h4>

            <div class="button-row">
        <a href="#" 
          onclick="downloadBook(event,'${book.url}')" 
          class="download-btn">📥 ডাউনলোড
        </a>

        <button class="note-toggle-btn preview-btn"
          onclick="previewBook(event,'${book.preview || book.url}')">
          👀 একটু দেখুন
        </button>

        <button class="note-toggle-btn" 
          onclick="scrollToDownloadNote(this)">
          ℹ️ নোট
        </button>
      </div>

      <div class="download-note">
        <small>
        🔷 যারা এই বইগুলি প্রকাশ করেছেন আল্লাহ তাদের উত্তম প্রতিদান দান করুন। 
        এই বই যদি কোনো প্রকাশনীর হয়ে থাকে তাহলে এই বই কিনে প্রকাশনীকে সহায়তা করার অনুরোধ থাকলো।
        </small>
      </div>

    </div>
  `;
});

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}

function downloadBook(event, url) {

  event.preventDefault(); // page jump বন্ধ করবে

  if (navigator.onLine) {
    customAlert("📥 বই ডাউনলোড হচ্ছে...। নোটিফিকেশন/ডাউনলোড ফোল্ডার চেক করুন।");
    window.open(url, "_blank");
  } else {
    customAlert("⚠️ ইন্টারনেট সংযোগ দিন");
  }
}

// ✅ নতুন toggle ফাংশন
function scrollToDownloadNote(btn) {
  const parent = btn.closest(".item-box");
  const note = parent.querySelector(".download-note");
  
  if (note) {
    // Toggle display
    if (note.style.display === "block") {
      note.style.display = "none"; // hide if already visible
    } else {
      note.style.display = "block"; // show and scroll
      note.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

// ===== বই প্রিভিউ (প্রথম কয়েক পাতা) =====
const FIRST_PAGES = 4;   // শুরুর কয়টি পাতা
const MIDDLE_PAGES = 3;  // মাঝের কয়টি পাতা

function getPreviewPages(total) {
  // বই ছোট হলে সব পাতাই দেখাবে
  if (total <= FIRST_PAGES + MIDDLE_PAGES) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const first = Array.from({ length: FIRST_PAGES }, (_, i) => i + 1);
  let start = Math.floor((total - MIDDLE_PAGES) / 2) + 1;
  if (start <= FIRST_PAGES) start = FIRST_PAGES + 1;
  const middle = Array.from({ length: MIDDLE_PAGES }, (_, i) => start + i);
  return [...first, ...middle];
}
const PDFJS_VER = "3.11.174";

const previewDigits = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);

function loadPdfJs() {
  return new Promise((resolve, reject) => {
    if (window.pdfjsLib) return resolve(window.pdfjsLib);
    const s = document.createElement("script");
    s.src = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VER}/pdf.min.js`;
    s.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VER}/pdf.worker.min.js`;
      resolve(window.pdfjsLib);
    };
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function ensurePreviewModal() {
  if (document.getElementById("book-preview-modal")) return;

  const style = document.createElement("style");
  style.textContent = `
    #book-preview-modal{display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;background:rgba(0,0,0,.65);}
    #book-preview-box{position:absolute;top:3%;left:3%;right:3%;bottom:3%;background:#fff;color:#222;border-radius:12px;display:flex;flex-direction:column;overflow:hidden;}
    #book-preview-head{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#f1f1f1;font-weight:bold;}
    #book-preview-head button{border:none;background:#d9534f;color:#fff;border-radius:8px;padding:4px 12px;font-size:16px;}
    #book-preview-body{flex:1;overflow-y:auto;padding:8px;background:#e9e9e9;}
    #book-preview-body canvas{display:block;width:100%;height:auto;margin:0 auto 8px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3);}
    #book-preview-body iframe{width:100%;height:100%;border:none;}
    .bp-msg{text-align:center;padding:20px 10px;}
  `;
  document.head.appendChild(style);

  const modal = document.createElement("div");
  modal.id = "book-preview-modal";
  modal.innerHTML = `
    <div id="book-preview-box">
      <div id="book-preview-head">
        <span>👀 একটু দেখে নিন</span>
        <button onclick="closeBookPreview()">✖ বন্ধ</button>
      </div>
      <div id="book-preview-body"></div>
    </div>`;
  document.body.appendChild(modal);
}

async function previewBook(event, url) {
  event.preventDefault();

  if (!navigator.onLine) {
    customAlert("⚠️ ইন্টারনেট সংযোগ দিন");
    return;
  }

  ensurePreviewModal();
  const modal = document.getElementById("book-preview-modal");
  const body = document.getElementById("book-preview-body");
  body.innerHTML = `<p class="bp-msg">⏳ লোড হচ্ছে...একটু অপেক্ষা করুন..</p>`;
  modal.style.display = "block";
  document.body.style.overflow = "hidden";

  try {
    const pdfjsLib = await loadPdfJs();
    const pdf = await pdfjsLib.getDocument({
      url,
      disableAutoFetch: true
    }).promise;

    const pages = getPreviewPages(pdf.numPages);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    body.innerHTML = "";
    let prev = 0;

    for (const pageNum of pages) {
      // শুরু আর মাঝের অংশের মাঝে বিভাজক
      if (prev && pageNum !== prev + 1) {
        const sep = document.createElement("p");
        sep.className = "bp-msg";
        sep.innerText = `⋯ মাঝের অংশ (পাতা ${previewDigits(pageNum)} থেকে) ⋯`;
        body.appendChild(sep);
      }

      const page = await pdf.getPage(pageNum);
      const base = page.getViewport({ scale: 1 });
      const cssScale = (body.clientWidth - 16) / base.width;
      const viewport = page.getViewport({ scale: cssScale * dpr });

      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      body.appendChild(canvas);

      await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      prev = pageNum;
    }

    const msg = document.createElement("p");
    msg.className = "bp-msg";
    msg.innerText = `📖 শুরু ও মাঝের কয়েকটি পাতা দেখানো হলো (মোট ${previewDigits(pdf.numPages)} পাতা)। পুরো বই পড়তে ডাউনলোড করুন।`;
    body.appendChild(msg);

  } catch (err) {
    body.innerHTML = `<iframe src="https://docs.google.com/viewer?embedded=true&url=${encodeURIComponent(url)}"></iframe>`;
  }
}

function closeBookPreview() {
  const modal = document.getElementById("book-preview-modal");
  if (modal) modal.style.display = "none";
  const body = document.getElementById("book-preview-body");
  if (body) body.innerHTML = "";
  document.body.style.overflow = "";
}

window.previewBook = previewBook;
window.closeBookPreview = closeBookPreview;

// 🔹 ব্রাউজারে লিংক ওপেন করার ফাংশন
function openInBrowser(url) {
  window.open(url, '_blank');
}

//prayer time-auto method//

function loadPrayerTimes() {
  const content = document.getElementById("content-section");

  const cities = {
    bangladesh: [
      { name: "চট্টগ্রাম", en: "Chattogram", lat: 22.3569, lon: 91.7832, method: 3, school: 0 },
      { name: "ঢাকা", en: "Dhaka", lat: 23.8103, lon: 90.4125, method: 3, school: 0 },
      { name: "কক্সবাজার", en: "Cox's Bazar", lat: 21.4272, lon: 92.0058, method: 3, school: 0 },
      { name: "সিলেট", en: "Sylhet", lat: 24.8949, lon: 91.8687, method: 3, school: 0 },
      { name: "রাজশাহী", en: "Rajshahi", lat: 24.3745, lon: 88.6042, method: 3, school: 0 },
      { name: "খুলনা", en: "Khulna", lat: 22.8456, lon: 89.5403, method: 3, school: 0 },
      { name: "বরিশাল", en: "Barishal", lat: 22.7010, lon: 90.3535, method: 3, school: 0 },
      { name: "ময়মনসিংহ", en: "Mymensingh", lat: 24.7471, lon: 90.4203, method: 3, school: 0 },
      { name: "রংপুর", en: "Rangpur", lat: 25.7439, lon: 89.2752, method: 3, school: 0 },
      { name: "কুমিল্লা", en: "Cumilla", lat: 23.4607, lon: 91.1809, method: 3, school: 0 },
      { name: "নোয়াখালী", en: "Noakhali", lat: 22.8696, lon: 91.0996, method: 3, school: 0 },
      { name: "লক্ষ্মীপুর", en: "Lakshmipur", lat: 22.9425, lon: 90.8412, method: 3, school: 0 },
    ],
    international: [
      { name: "মক্কা (সৌদি আরব)", lat: 21.3891, lon: 39.8579, method: 3, school: 0 },
      { name: "মদিনা (সৌদি আরব)", lat: 24.5247, lon: 39.5692, method: 3, school: 0 },
      { name: "রিয়াদ (সৌদি আরব)", lat: 24.7136, lon: 46.6753, method: 3, school: 0 },
      { name: "দুবাই (UAE)", lat: 25.2048, lon: 55.2708, method: 3, school: 0 },
      { name: "আবুধাবি (UAE)", lat: 24.4539, lon: 54.3773, method: 3, school: 0 },
      { name: "সিঙ্গাপুর", lat: 1.3521, lon: 103.8198, method: 3, school: 0 },
      { name: "লন্ডন (যুক্তরাজ্য)", lat: 51.5074, lon: -0.1278, method: 3, school: 0 },
      { name: "সারে (যুক্তরাজ্য)", lat: 51.3148, lon: -0.5600, method: 3, school: 0 },
      { name: "এডিনবার্গ (যুক্তরাজ্য)", lat: 55.9533, lon: -3.1883, method: 3, school: 0 },
      { name: "নিউ ইয়র্ক (যুক্তরাষ্ট্র)", lat: 40.7128, lon: -74.0060, method: 3, school: 0 },
      { name: "লস এঞ্জেলস (যুক্তরাষ্ট্র)", lat: 34.0522, lon: -118.2437, method: 3, school: 0 },
      { name: "ফ্লোরিডা (যুক্তরাষ্ট্র)", lat: 27.9944, lon: -81.7603, method: 3, school: 0 },
      { name: "ওয়াশিংটন (যুক্তরাষ্ট্র)", lat: 38.9072, lon: -77.0369, method: 3, school: 0 },
      { name: "টরন্টো (কানাডা)", lat: 43.6532, lon: -79.3832, method: 3, school: 0 },
      { name: "মন্ট্রিল (কানাডা)", lat: 45.5017, lon: -73.5673, method: 3, school: 0 },
    ]
  };

  content.innerHTML = `
    <div class="content-box prayer-times-box">
      <div class="prayer-times-header">
        <h3>🕌 নামাজের সময়সূচী</h3>
        <button type="button" class="prayer-times-close-btn" onclick="clearContent()" aria-label="বন্ধ করুন">✕</button>
      </div>

     <p style="margin-bottom:4px;">🌍 দেশ বেছে নিন:</p>
      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <button onclick="switchRegion('bangladesh')" id="btn-bangladesh" style="flex:1; padding:10px; background:#2e7d32; color:white; border:none; border-radius:8px; font-size:17px; cursor:pointer;">🇧🇩 বাংলাদেশ</button>
        <button onclick="switchRegion('international')" id="btn-international" style="flex:1; padding:10px; background:#aaa; color:white; border:none; border-radius:8px; font-size:17px; cursor:pointer;">🌍 বিদেশ</button>
      </div>
      <p style="margin-bottom:4px;">📍 শহর বেছে নিন:</p>
      <div style="display:flex; align-items:stretch; gap:8px; margin-bottom:12px; width:100%;">
        <select id="city-select" style="flex:1; min-width:0; padding:10px; font-size:17px; border-radius:8px; border:1px solid #ccc; overflow:hidden; text-overflow:ellipsis;"></select>
        <button onclick="loadSelectedCity()" style="flex-shrink:0; width:110px; padding:10px 0; background:#2e7d32; color:white; border:none; border-radius:8px; font-size:17px; cursor:pointer;">✅ দেখুন</button>
      </div>

      <button onclick="clearContent()" style="width:100%; padding:10px; background:#c62828; color:white; border:none; border-radius:8px; font-size:17px; cursor:pointer;">🔙 বন্ধ করুন</button>
    </div>
  `;
  content.scrollIntoView({ behavior: "smooth" });

// ✅ দেশ সুইচ ফাংশন
  window.switchRegion = function(region) {
    const select = document.getElementById("city-select");
    select.innerHTML = cities[region].map(c =>
      `<option value="${c.lat},${c.lon},${c.method}">${c.name}</option>`
    ).join("");

    // বাটন কালার আপডেট
    document.getElementById("btn-bangladesh").style.background = region === "bangladesh" ? "#2e7d32" : "#aaa";
    document.getElementById("btn-international").style.background = region === "international" ? "#2e7d32" : "#aaa";
  };

  // ✅ ডিফল্ট বাংলাদেশ লোড
  window.switchRegion("bangladesh");

  const PRAYER_DAYS_BN = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  const PRAYER_MONTHS_BN = [
    "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
    "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর",
  ];
  const prayerDateCache = {};
  let activePrayerState = {
    lat: 22.3569,
    lon: 91.7832,
    cityName: "চট্টগ্রাম",
    method: 3,
    dayOffset: 0,
    todayTimings: null,
  };

  function getShiftedPrayerDate(dayOffset = 0) {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset, 12, 0, 0, 0);
  }

  function formatAladhanDateParam(dateObj) {
    const dd = String(dateObj.getDate()).padStart(2, "0");
    const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
    const yyyy = dateObj.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  }

  function formatBengaliPrayerDate(dateObj) {
    const dayName = PRAYER_DAYS_BN[dateObj.getDay()];
    const dayNum = hijriDigits(dateObj.getDate());
    const monthName = PRAYER_MONTHS_BN[dateObj.getMonth()];
    const yearNum = hijriDigits(dateObj.getFullYear());
    return `${dayName}, ${dayNum} ${monthName} ${yearNum}`;
  }

  function formatHijriPrayerDate(dateObj) {
    try {
      const h = typeof hijriOfGregorian === "function"
        ? hijriOfGregorian(dateObj)
        : gregorianToHijriTabular(dateObj);
      if (!h || !h.month) return "";
      return `${hijriDigits(h.day)} ${hijriMonthNamesBn[h.month - 1]} ${hijriDigits(h.year)}`;
    } catch {
      return "";
    }
  }

  function cleanTimeHHMM(raw) {
    const match = String(raw || "").match(/(\d{1,2}:\d{2})/);
    return match ? match[1] : String(raw || "");
  }

  window.loadSelectedCity = function() {
    const select = document.getElementById("city-select");
    const [lat, lon, method] = select.value.split(",").map(Number);
    const cityName = select.options[select.selectedIndex].text;
    activePrayerState = {
      lat,
      lon,
      cityName,
      method,
      dayOffset: 0,
      todayTimings: null,
    };
    if (typeof window.syncOneSignalCityTag === "function") {
      window.syncOneSignalCityTag(cityName);
    }
    fetchPrayerTimes(lat, lon, cityName, method, 0, true);
  };

  window.changePrayerDate = function(delta) {
    const nextOffset = activePrayerState.dayOffset + Number(delta || 0);
    activePrayerState.dayOffset = nextOffset;
    fetchPrayerTimes(
      activePrayerState.lat,
      activePrayerState.lon,
      activePrayerState.cityName,
      activePrayerState.method,
      nextOffset,
      false
    );
  };

  window.resetPrayerDateToToday = function() {
    activePrayerState.dayOffset = 0;
    fetchPrayerTimes(
      activePrayerState.lat,
      activePrayerState.lon,
      activePrayerState.cityName,
      activePrayerState.method,
      0,
      false
    );
  };

  function fetchPrayerTimes(lat, lon, cityName, method = 3, dayOffset = 0, shouldScroll = true) {
    const targetDate = getShiftedPrayerDate(dayOffset);
    const dateParam = formatAladhanDateParam(targetDate);
    const cacheKey = `${cityName}|${dateParam}|${method}`;
    const isToday = dayOffset === 0;

    if (prayerDateCache[cacheKey]) {
      if (isToday) {
        activePrayerState.todayTimings = prayerDateCache[cacheKey];
      }
      showPrayerTimes(prayerDateCache[cacheKey], false, cityName, dayOffset, shouldScroll);
      return;
    }

    if (isToday) {
      content.innerHTML = `<div class="content-box prayer-times-box"><p>⏳ সময় লোড হচ্ছে...</p></div>`;
    } else {
      const loadingLabel = document.getElementById("prayer-date-nav-loading");
      if (loadingLabel) loadingLabel.textContent = "⏳ সময় লোড হচ্ছে...";
    }

    const school = 0; // Standard / Shafi'i, Maliki, Hanbali
    const bdCity = cities.bangladesh.find((c) => c.name === cityName);
    const API_URL = bdCity
      ? `https://api.aladhan.com/v1/timingsByCity/${dateParam}?city=${encodeURIComponent(bdCity.en)}&country=Bangladesh&method=${method}&school=${school}`
      : `https://api.aladhan.com/v1/timings/${dateParam}?latitude=${lat}&longitude=${lon}&method=${method}&school=${school}`;

    fetch(API_URL)
      .then(response => response.json())
      .then(data => {
        const timings = data && data.data && data.data.timings;
        if (!timings) {
          throw new Error("Missing timings");
        }

        prayerDateCache[cacheKey] = timings;

        // Only update today's saved schedule and OneSignal tags when viewing today
        if (isToday) {
          activePrayerState.todayTimings = timings;
          const resolvedTimes =
            typeof window.computeResolvedPrayerTimes === "function"
              ? window.computeResolvedPrayerTimes(timings)
              : null;

          localStorage.setItem("prayerTimes", JSON.stringify({
            timings: timings,
            resolvedTimes: resolvedTimes,
            city: cityName,
            lat: lat,
            lon: lon,
            method: method,
            school: school,
            fetchedAt: new Date().toISOString()
          }));

          if (typeof window.syncOneSignalDistrictIfEnabled === "function") {
            window.syncOneSignalDistrictIfEnabled(cityName);
          }
        }

        // Ignore stale response if user already tapped another date
        if (activePrayerState.dayOffset !== dayOffset || activePrayerState.cityName !== cityName) {
          return;
        }

        showPrayerTimes(timings, false, cityName, dayOffset, shouldScroll);
      })
      .catch(error => {
        console.error("API ত্রুটি:", error);

        if (isToday) {
          const saved = localStorage.getItem("prayerTimes");
          if (saved) {
            const savedData = JSON.parse(saved);
            activePrayerState.todayTimings = savedData.timings;
            showPrayerTimes(savedData.timings, true, savedData.city || "চট্টগ্রাম", 0, shouldScroll);
          } else {
            content.innerHTML = `<div class="content-box"><p>ডেটা লোড হয়নি।</p><br><button onclick="clearContent()">বন্ধ করুন</button></div>`;
          }
        } else {
          const loadingLabel = document.getElementById("prayer-date-nav-loading");
          if (loadingLabel) {
            loadingLabel.textContent = "⚠️ এই তারিখের ডেটা লোড হয়নি, ইন্টারনেট সংযোগ পরীক্ষা করুন।";
          }
        }
      });
  }

  function showPrayerTimes(timings, isOffline = false, city = "চট্টগ্রাম", dayOffset = 0, shouldScroll = true) {
    const notice = isOffline ? `<div class="note">📴 অফলাইন (সর্বশেষ সংরক্ষিত)</div>` : "";
    const isToday = dayOffset === 0;
    const targetDate = getShiftedPrayerDate(dayOffset);
    const gregLabel = formatBengaliPrayerDate(targetDate);
    const hijriLabel = formatHijriPrayerDate(targetDate);

    // ✅ সময় থেকে মিনিট বের করার ফাংশন
    function timeToMinutes(t) {
      const cleaned = cleanTimeHHMM(t);
      const [h, m] = cleaned.split(":").map(Number);
      return h * 60 + m;
    }

    // ✅ মিনিট থেকে সময় বানানোর ফাংশন
    function minutesToTime(m) {
      const wrapped = ((m % 1440) + 1440) % 1440;
      const h = Math.floor(wrapped / 60);
      const min = wrapped % 60;
      return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
    }

    const fajr = cleanTimeHHMM(timings.Fajr);
    const sunrise = cleanTimeHHMM(timings.Sunrise);
    const dhuhr = cleanTimeHHMM(timings.Dhuhr);
    const asr = cleanTimeHHMM(timings.Asr);
    const maghrib = cleanTimeHHMM(timings.Maghrib);
    const isha = cleanTimeHHMM(timings.Isha);
    const sunset = cleanTimeHHMM(timings.Sunset);
    const imsak = cleanTimeHHMM(timings.Imsak);

    // ✅ ইশরাক = সূর্যোদয়ের ২০ মিনিট পর
    const ishrak = minutesToTime(timeToMinutes(sunrise) + 20);

    // ✅ চাশত = সূর্যোদয় ও যোহরের মাঝামাঝি
    const chasht = minutesToTime(
      Math.floor((timeToMinutes(sunrise) + timeToMinutes(dhuhr)) / 2)
    );

    // ✅ তাহাজ্জুদ = মধ্যরাত থেকে ফজরের শেষ তৃতীয়াংশ
    const ishaMin = timeToMinutes(isha);
    const fajrMin = timeToMinutes(fajr) + 24 * 60; // পরদিন ফজর
    const nightDuration = fajrMin - ishaMin;
    const tahajjud = minutesToTime((ishaMin + Math.floor(nightDuration * 2 / 3)) % (24 * 60));

    const resetBtnHtml = isToday
      ? ""
      : `<div class="prayer-date-reset-wrap">
          <button type="button" class="prayer-date-reset-btn" onclick="resetPrayerDateToToday()">🔄 আজকের সময়সূচীতে ফিরে যান</button>
        </div>`;

    const forbiddenTitle = isToday ? "⛔ আজকের নিষিদ্ধ সময়" : "⛔ নির্বাচিত দিনের নিষিদ্ধ সময়";

    const html = `
      <div class="prayer-times-header">
        <h3>🕌 নামাজের সময়সূচী</h3>
        <button type="button" class="prayer-times-close-btn" onclick="clearContent()" aria-label="বন্ধ করুন">✕</button>
      </div>
      <p>📍 ${city}</p>
      <div class="prayer-date-nav" role="group" aria-label="তারিখ পরিবর্তন">
        <button type="button" class="prayer-date-nav-btn" onclick="changePrayerDate(-1)" aria-label="আগের দিন">‹</button>
        <div class="prayer-date-nav-center">
          <b class="prayer-date-nav-greg">${gregLabel}</b>
          <small class="prayer-date-nav-hijri">${hijriLabel}</small>
        </div>
        <button type="button" class="prayer-date-nav-btn" onclick="changePrayerDate(1)" aria-label="পরের দিন">›</button>
      </div>
      <div id="prayer-date-nav-loading" class="prayer-date-nav-hijri" style="text-align:center; margin-bottom:6px;"></div>
      ${resetBtnHtml}
      ${notice}
      <ul>
        <li>🕓 ফজর: ${fajr}</li>
        <li>🌅 সূর্যোদয়: ${sunrise}</li>
        <li>☀️ ইশরাক: ${ishrak}</li>
        <li>🕛 যোহর: ${dhuhr}</li>
        <li>🕓 আসর: ${asr}</li>
        <li>🕡 মাগরিব: ${maghrib}</li>
        <li>🕗 ইশা: ${isha}</li>
        <li>🌌 তাহাজ্জুদ: ${tahajjud}</li>
      </ul>
      <div style="background:#E1FAE8; border:1px solid #ffe082; border-radius:10px; padding:12px; margin-top:16px;">
        <ul style="margin:0; padding-left:18px; color:#5d4037;">
          <li>🌤️ চাশত: ${chasht}</li>
          <li>🌅 সূর্যাস্ত: ${sunset}</li>
          <li>🌑 সেহেরী শেষ: ${imsak}</li>
          <li>🌇 ইফতার : ${maghrib}</li>
        </ul>
      </div>

      <!-- ✅ সালাতের নিষিদ্ধ সময় -->
      <div style="background:#FAE1E5; border:1px solid #ffe082; border-radius:10px; padding:12px; margin-top:16px;">
        <h4 style="margin:0 0 8px 0; color:#e65100;">${forbiddenTitle}</h4>
        <ul style="margin:0; padding-left:18px; color:#5d4037;">
          <li>🌄 সূর্যোদয়কালীন: ${minutesToTime(timeToMinutes(sunrise))} — ${ishrak}</li>
          <li>🕛 মধ্যাহ্ন: ${minutesToTime(timeToMinutes(dhuhr) - 5)} — ${dhuhr}</li>
          <li>🌆 সূর্যাস্তকালীন: ${minutesToTime(timeToMinutes(sunset) - 15)} — ${sunset}</li>
        </ul>
      </div>

      <!-- 🔔 Collapsible Notification & 8-Time Sound Settings (Directly Above Close Button) -->
      <div id="prayer-notif-mount"></div>
     
     <div style="display:flex; gap:8px; margin-top:16px;">
        <button onclick="loadPrayerTimes()" style="flex:1; padding:10px; background:#1565c0; color:white; border:none; border-radius:8px; font-size:17px; cursor:pointer;">🔄 শহর পরিবর্তন</button>
        <button onclick="clearContent()" style="flex:1; padding:10px; background:#c62828; color:white; border:none; border-radius:8px; font-size:17px; cursor:pointer;">🔙 বন্ধ করুন</button>
      </div>
    `;
    content.innerHTML = `<div class="content-box prayer-times-box">${html}</div>`;
    if (typeof window.mountPrayerNotificationPanel === "function") {
      // Keep notification panel anchored to today's timings so browsing other dates never disrupts alerts
      const notifTimings = activePrayerState.todayTimings || timings;
      window.mountPrayerNotificationPanel(document.getElementById("prayer-notif-mount"), notifTimings, city);
    }
    if (isToday) {
      if (typeof window.updateNextPrayerBanner === "function") {
        window.updateNextPrayerBanner();
      }
      if (typeof window.syncKeepAliveMediaSession === "function") {
        window.syncKeepAliveMediaSession();
      }
    }
    if (shouldScroll) {
      content.scrollIntoView({ behavior: "smooth" });
    }
  }
}

// 🔔 Live Next Prayer Countdown + 8-Time Custom Notification/Sound + Android Silent Audio/MediaSession Keep-Alive Controller
(function () {
  const DEFAULT_CITY = { name: "চট্টগ্রাম", en: "Chattogram", lat: 22.3569, lon: 91.7832, method: 3, school: 0, tz: "Asia/Dhaka" };
  const KNOWN_CITY_COORDS = {
    "চট্টগ্রাম": { en: "Chattogram", lat: 22.3569, lon: 91.7832, method: 3, school: 0, tz: "Asia/Dhaka" },
    "ঢাকা": { en: "Dhaka", lat: 23.8103, lon: 90.4125, method: 3, school: 0, tz: "Asia/Dhaka" },
    "কক্সবাজার": { en: "Cox's Bazar", lat: 21.4272, lon: 92.0058, method: 3, school: 0, tz: "Asia/Dhaka" },
    "সিলেট": { en: "Sylhet", lat: 24.8949, lon: 91.8687, method: 3, school: 0, tz: "Asia/Dhaka" },
    "রাজশাহী": { en: "Rajshahi", lat: 24.3745, lon: 88.6042, method: 3, school: 0, tz: "Asia/Dhaka" },
    "খুলনা": { en: "Khulna", lat: 22.8456, lon: 89.5403, method: 3, school: 0, tz: "Asia/Dhaka" },
    "বরিশাল": { en: "Barishal", lat: 22.7010, lon: 90.3535, method: 3, school: 0, tz: "Asia/Dhaka" },
    "ময়মনসিংহ": { en: "Mymensingh", lat: 24.7471, lon: 90.4203, method: 3, school: 0, tz: "Asia/Dhaka" },
    "রংপুর": { en: "Rangpur", lat: 25.7439, lon: 89.2752, method: 3, school: 0, tz: "Asia/Dhaka" },
    "কুমিল্লা": { en: "Cumilla", lat: 23.4607, lon: 91.1809, method: 3, school: 0, tz: "Asia/Dhaka" },
    "নোয়াখালী": { en: "Noakhali", lat: 22.8696, lon: 91.0996, method: 3, school: 0, tz: "Asia/Dhaka" },
    "লক্ষ্মীপুর": { en: "Lakshmipur", lat: 22.9425, lon: 90.8412, method: 3, school: 0, tz: "Asia/Dhaka" },
    "মক্কা (সৌদি আরব)": { lat: 21.3891, lon: 39.8579, method: 3, school: 0, tz: "Asia/Riyadh" },
    "মদিনা (সৌদি আরব)": { lat: 24.5247, lon: 39.5692, method: 3, school: 0, tz: "Asia/Riyadh" },
    "রিয়াদ (সৌদি আরব)": { lat: 24.7136, lon: 46.6753, method: 3, school: 0, tz: "Asia/Riyadh" },
    "দুবাই (UAE)": { lat: 25.2048, lon: 55.2708, method: 3, school: 0, tz: "Asia/Dubai" },
    "আবুধাবি (UAE)": { lat: 24.4539, lon: 54.3773, method: 3, school: 0, tz: "Asia/Dubai" },
    "সিঙ্গাপুর": { lat: 1.3521, lon: 103.8198, method: 3, school: 0, tz: "Asia/Singapore" },
    "লন্ডন (যুক্তরাজ্য)": { lat: 51.5074, lon: -0.1278, method: 3, school: 0, tz: "Europe/London" },
    "সারে (যুক্তরাজ্য)": { lat: 51.3148, lon: -0.5600, method: 3, school: 0, tz: "Europe/London" },
    "এডিনবার্গ (যুক্তরাজ্য)": { lat: 55.9533, lon: -3.1883, method: 3, school: 0, tz: "Europe/London" },
    "নিউ ইয়র্ক (যুক্তরাষ্ট্র)": { lat: 40.7128, lon: -74.0060, method: 3, school: 0, tz: "America/New_York" },
    "লস এঞ্জেলস (যুক্তরাষ্ট্র)": { lat: 34.0522, lon: -118.2437, method: 3, school: 0, tz: "America/Los_Angeles" },
    "ফ্লোরিডা (যুক্তরাষ্ট্র)": { lat: 27.9944, lon: -81.7603, method: 3, school: 0, tz: "America/New_York" },
    "ওয়াশিংটন (যুক্তরাষ্ট্র)": { lat: 38.9072, lon: -77.0369, method: 3, school: 0, tz: "America/New_York" },
    "টরন্টো (কানাডা)": { lat: 43.6532, lon: -79.3832, method: 3, school: 0, tz: "America/Toronto" },
    "মন্ট্রিল (কানাডা)": { lat: 45.5017, lon: -73.5673, method: 3, school: 0, tz: "America/Toronto" },
  };

  const FARZ_PRAYERS = [
    { key: "Fajr", label: "ফজর" },
    { key: "Dhuhr", label: "যোহর" },
    { key: "Asr", label: "আসর" },
    { key: "Maghrib", label: "মাগরিব" },
    { key: "Isha", label: "ইশা" },
  ];

  // Chronological 8 scheduled times starting with Fajr for per-prayer alerts
  const SCHEDULED_EIGHT_ITEMS = [
    { key: "Fajr", label: "ফজর", icon: "🕓" },
    { key: "Sunrise", label: "সূর্যোদয়", icon: "🌅" },
    { key: "Ishraq", label: "ইশরাক", icon: "☀️" },
    { key: "Dhuhr", label: "যোহর", icon: "🕛" },
    { key: "Asr", label: "আসর", icon: "🕓" },
    { key: "Maghrib", label: "মাগরিব", icon: "🕡" },
    { key: "Isha", label: "ইশা", icon: "🕗" },
    { key: "Tahajjud", label: "তাহাজ্জুদ", icon: "🌌" },
  ];

  const SOUND_OPTIONS = [
    { value: "fajr_wakeup", label: "ফজর ওয়েক-আপ সুর" },
    { value: "digital_alarm", label: "ডিজিটাল অ্যালার্ম" },
    { value: "mosque_bell", label: "মসজিদ ঘণ্টা" },
    { value: "tasbih_ping", label: "তাসবীহ ক্রিস্টাল পিং" },
    { value: "custom", label: "ফোন থেকে অডিও (Custom MP3)" },
    { value: "silent", label: "সাইলেন্ট" },
  ];

  const DEFAULT_SOUNDS_BY_KEY = {
    Tahajjud: "fajr_wakeup",
    Fajr: "fajr_wakeup",
    Sunrise: "tasbih_ping",
    Ishraq: "mosque_bell",
    Dhuhr: "mosque_bell",
    Asr: "mosque_bell",
    Maghrib: "tasbih_ping",
    Isha: "digital_alarm",
  };

  const NOTIF_ENABLED_KEY = "myIslamPrayerNotifEnabled";
  const NOTIF_ENABLED_AT_KEY = "myIslamPrayerNotifEnabledAt";
  const SOUND_PREFS_KEY = "myIslamPrayerSoundPrefs";
  const LAST_NOTIFIED_KEY = "lastNotified";
  const TRIGGER_PREFIX = "myIslamPrayerTriggered_";
  const IDB_NAME = "MyIslamPrayerAudioDB";
  const IDB_STORE = "customAudio";

  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  let toastHideTimer = null;
  let sharedAudioCtx = null;
  let activeCustomAudioEl = null;
  let activeCustomAudioUrl = null;
  let keepAliveAudioEl = null;
  let keepAliveBlobUrl = null;
  let keepAliveOsc = null;
  let keepAliveGain = null;
  let alarmAudioEl = null;
  const renderedWavBlobCache = new Map();
  const renderedWavPromiseCache = new Map();
  let timerWorker = null;
  let timerWorkerBlobUrl = null;
  let fallbackCountdownInterval = null;
  let fallbackCheckInterval = null;
  let pendingUserGestureListenerAttached = false;
  let lastMediaSessionTitle = "";
  let lastSelectedTestPrayerKey = "Fajr";
  let pendingLockTestTimer = null;
  const PENDING_LOCK_TEST_KEY = "myIslamPendingLockTest";

  // Battery-saving flag: legacy silent keep-alive audio loop & Web Worker timer are paused (not deleted)
  // in favor of OneSignal Web Push (SDK v16) + Vercel Serverless API.
  const LEGACY_KEEPALIVE_ENABLED = false;

  function normalizeCityLookupKey(name) {
    return String(name || "")
      .trim()
      .normalize("NFC")
      .replace(/\u09AF\u09BC/g, "\u09DF");
  }

  const CITY_TO_ONESIGNAL_DISTRICT = {
    "চট্টগ্রাম": "Chattogram",
    "ঢাকা": "Dhaka",
    "কক্সবাজার": "Coxs_Bazar",
    "সিলেট": "Sylhet",
    "রাজশাহী": "Rajshahi",
    "খুলনা": "Khulna",
    "বরিশাল": "Barishal",
    "ময়মনসিংহ": "Mymensingh",
    "রংপুর": "Rangpur",
    "কুমিল্লা": "Cumilla",
    "নোয়াখালী": "Noakhali",
    "লক্ষ্মীপুর": "Lakshmipur",
    "মক্কা (সৌদি আরব)": "Makkah",
    "মক্কা": "Makkah",
    "মদিনা (সৌদি আরব)": "Madinah",
    "মদিনা": "Madinah",
    "রিয়াদ (সৌদি আরব)": "Riyadh",
    "রিয়াদ": "Riyadh",
    "দুবাই (UAE)": "Dubai",
    "দুবাই": "Dubai",
    "আবুধাবি (UAE)": "Abu_Dhabi",
    "আবুধাবি": "Abu_Dhabi",
    "সিঙ্গাপুর": "Singapore",
    "লন্ডন (যুক্তরাজ্য)": "London",
    "লন্ডন": "London",
    "সারে (যুক্তরাজ্য)": "Surrey",
    "সারে": "Surrey",
    "এডিনবার্গ (যুক্তরাজ্য)": "Edinburgh",
    "এডিনবার্গ": "Edinburgh",
    "নিউ ইয়র্ক (যুক্তরাষ্ট্র)": "New_York",
    "নিউ ইয়র্ক": "New_York",
    "লস এঞ্জেলস (যুক্তরাষ্ট্র)": "Los_Angeles",
    "লস এঞ্জেলস": "Los_Angeles",
    "ফ্লোরিডা (যুক্তরাষ্ট্র)": "Florida",
    "ফ্লোরিডা": "Florida",
    "ওয়াশিংটন (যুক্তরাষ্ট্র)": "Washington",
    "ওয়াশিংটন": "Washington",
    "টরন্টো (কানাডা)": "Toronto",
    "টরন্টো": "Toronto",
    "মন্ট্রিল (কানাডা)": "Montreal",
    "মন্ট্রিল": "Montreal",
  };

  const NORMALIZED_CITY_TO_KEY = {};
  Object.keys(CITY_TO_ONESIGNAL_DISTRICT).forEach((k) => {
    NORMALIZED_CITY_TO_KEY[normalizeCityLookupKey(k)] = CITY_TO_ONESIGNAL_DISTRICT[k];
  });

  function resolveOneSignalDistrictTag(cityName) {
    const normalized = normalizeCityLookupKey(cityName);
    if (!normalized) return "Chattogram";
    return NORMALIZED_CITY_TO_KEY[normalized] || "Chattogram";
  }

  const PRAYER_PUSH_PREFS_KEY = "myIslamPrayerPushPrefsV2";
  const DEFAULT_PUSH_PREFS_BY_KEY = {
    Fajr: true,
    Sunrise: false,
    Ishraq: false,
    Dhuhr: true,
    Asr: true,
    Maghrib: true,
    Isha: true,
    Tahajjud: true,
  };

  function getPrayerPushPrefs() {
    try {
      const raw = localStorage.getItem(PRAYER_PUSH_PREFS_KEY);
      if (!raw) return { ...DEFAULT_PUSH_PREFS_BY_KEY };
      const parsed = JSON.parse(raw);
      const merged = { ...DEFAULT_PUSH_PREFS_BY_KEY };
      if (parsed && typeof parsed === "object") {
        Object.keys(DEFAULT_PUSH_PREFS_BY_KEY).forEach((k) => {
          if (typeof parsed[k] === "boolean") {
            merged[k] = parsed[k];
          }
        });
      }
      return merged;
    } catch {
      return { ...DEFAULT_PUSH_PREFS_BY_KEY };
    }
  }

  function savePrayerPushPref(prayerKey, isEnabled) {
    const prefs = getPrayerPushPrefs();
    prefs[prayerKey] = Boolean(isEnabled);
    try {
      localStorage.setItem(PRAYER_PUSH_PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
    return prefs;
  }

  function buildOneSignalPrayerTags(enabled, cityName, pushPrefs) {
    const districtTag = resolveOneSignalDistrictTag(cityName);
    const activePrefs = pushPrefs || getPrayerPushPrefs();
    const soundTags = {};
    SCHEDULED_EIGHT_ITEMS.forEach((item) => {
      const tagKey = item.key.toLowerCase();
      const soundOn = enabled && activePrefs[item.key] !== false;
      soundTags[`${tagKey}_sound`] = soundOn ? "true" : "false";
    });
    return {
      district: districtTag,
      city: districtTag,
      ...soundTags,
    };
  }

  function runWithOneSignal(callback) {
    if (!window.isOneSignalSupportedOrigin) return;
    try {
      window.OneSignalDeferred = window.OneSignalDeferred || [];
      window.OneSignalDeferred.push(async function (OneSignal) {
        try {
          await callback(OneSignal);
        } catch {
          // Ignore OneSignal errors (e.g., offline or blocked CDN)
        }
      });
    } catch {
      // Ignore deferred queue errors
    }
  }

  function syncOneSignalTags(enabled, cityName, prefs) {
    const tags = buildOneSignalPrayerTags(enabled, cityName, prefs);
    runWithOneSignal(async (OneSignal) => {
      if (OneSignal && OneSignal.User && typeof OneSignal.User.addTags === "function") {
        await OneSignal.User.addTags(tags);
      }
    });
  }

  let lastKnownOneSignalSubId = "";

  function updatePushStatusUI(statusState, customText, subId = "") {
    const el = document.getElementById("prayer-push-status");
    const testBtn = document.getElementById("prayer-server-test-btn");
    if (subId) {
      lastKnownOneSignalSubId = String(subId);
    }
    if (el) {
      el.classList.remove("is-visible", "is-connected", "is-error", "is-pending", "is-paused");
      if (statusState === "connected") {
        el.textContent = customText || "✅ নোটিফিকেশন চালু হয়েছে";
        el.classList.add("is-visible", "is-connected");
      } else if (statusState === "paused") {
        el.textContent = customText || "🔕 নোটিফিকেশন সাময়িকভাবে বন্ধ আছে";
        el.classList.add("is-visible", "is-paused");
      } else if (statusState === "error") {
        el.textContent = customText || "🔄 নোটিফিকেশন চালু করতে পেজ নিচের দিকে টেনে রিফ্রেশ করুন";
        el.classList.add("is-visible", "is-error");
      } else if (statusState === "pending") {
        el.textContent = customText || "⏳ সার্ভার পুশ সংযুক্ত হচ্ছে...";
        el.classList.add("is-visible", "is-pending");
      } else {
        el.textContent = "";
      }
    }
    if (testBtn) {
      if (statusState === "connected" && lastKnownOneSignalSubId) {
        testBtn.classList.add("is-visible");
      } else {
        testBtn.classList.remove("is-visible");
      }
    }
  }

  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((resolve) => setTimeout(resolve, ms)),
    ]);
  }

  function getOneSignalSubscriptionState(OneSignal) {
    try {
      const pushSub = OneSignal && OneSignal.User && OneSignal.User.PushSubscription;
      const subId = pushSub && pushSub.id ? String(pushSub.id) : "";
      const optedIn = Boolean(pushSub && pushSub.optedIn === true);
      return { subId, optedIn };
    } catch {
      return { subId: "", optedIn: false };
    }
  }

  function renderOneSignalStatusFromState(OneSignal) {
    const { subId, optedIn } = getOneSignalSubscriptionState(OneSignal);
    if (subId && optedIn === true) {
      updatePushStatusUI(
        "connected",
        "✅ নোটিফিকেশন চালু হয়েছে",
        subId
      );
      return true;
    }
    updatePushStatusUI("error", "🔄 নোটিফিকেশন চালু করতে পেজ নিচের দিকে টেনে রিফ্রেশ করুন");
    return false;
  }

  async function waitForOneSignalSubId(OneSignal, maxWaitMs = 4000) {
    const started = Date.now();
    while (Date.now() - started < maxWaitMs) {
      const state = getOneSignalSubscriptionState(OneSignal);
      if (state.subId && state.optedIn === true) {
        return state;
      }
      await new Promise((resolve) => setTimeout(resolve, 400));
    }
    return getOneSignalSubscriptionState(OneSignal);
  }

  function refreshOneSignalPushStatus() {
    if (!isNotifEnabled()) {
      updatePushStatusUI("paused", "🔕 নোটিফিকেশন সাময়িকভাবে বন্ধ আছে");
      return;
    }
    if (!window.isOneSignalSupportedOrigin) {
      updatePushStatusUI("error");
      return;
    }
    runWithOneSignal(async (OneSignal) => {
      renderOneSignalStatusFromState(OneSignal);
    });
  }

  function enableOneSignalNotifications(cityName, prefs) {
    const tags = buildOneSignalPrayerTags(true, cityName, prefs);
    if (!window.isOneSignalSupportedOrigin) {
      updatePushStatusUI("error");
      return;
    }
    updatePushStatusUI("pending");
    runWithOneSignal(async (OneSignal) => {
      try {
        const current = getOneSignalSubscriptionState(OneSignal);
        const alreadyGranted =
          Boolean(OneSignal && OneSignal.Notifications && OneSignal.Notifications.permission) ||
          (typeof Notification !== "undefined" && Notification.permission === "granted");

        // Never call optIn() again when optedIn === true so existing subscription is never disrupted
        if (current.optedIn === true) {
          if (OneSignal && OneSignal.User && typeof OneSignal.User.addTags === "function") {
            OneSignal.User.addTags(tags).catch(() => {});
          }
          if (current.subId) {
            renderOneSignalStatusFromState(OneSignal);
            return;
          }
          await waitForOneSignalSubId(OneSignal, 4000);
          renderOneSignalStatusFromState(OneSignal);
          return;
        }

        if (
          !alreadyGranted &&
          OneSignal &&
          OneSignal.Notifications &&
          typeof OneSignal.Notifications.requestPermission === "function"
        ) {
          await withTimeout(OneSignal.Notifications.requestPermission(), 8000);
        }

        const pushSub = OneSignal && OneSignal.User && OneSignal.User.PushSubscription;
        if (
          pushSub &&
          pushSub.optedIn !== true &&
          typeof pushSub.optIn === "function"
        ) {
          await withTimeout(pushSub.optIn(), 6000);
        }

        if (OneSignal && OneSignal.User && typeof OneSignal.User.addTags === "function") {
          withTimeout(OneSignal.User.addTags(tags), 5000).catch(() => {});
        }

        // Wait briefly for OneSignal v16 to receive the real Subscription ID from its server
        await waitForOneSignalSubId(OneSignal, 4000);
        renderOneSignalStatusFromState(OneSignal);
      } catch {
        updatePushStatusUI("error");
      }
    });
  }

  function syncOneSignalCityTag(cityName) {
    const cityKey = resolveOneSignalDistrictTag(cityName);
    runWithOneSignal(async (OneSignal) => {
      if (OneSignal && OneSignal.User) {
        if (typeof OneSignal.User.addTag === "function") {
          await OneSignal.User.addTag("city", cityKey);
        } else if (typeof OneSignal.User.addTags === "function") {
          await OneSignal.User.addTags({ city: cityKey });
        }
      }
    });
  }

  window.syncOneSignalCityTag = syncOneSignalCityTag;

  window.syncOneSignalDistrictIfEnabled = function (cityName) {
    // Always save the selected city tag to OneSignal so city-targeted pushes match the user's location
    syncOneSignalCityTag(cityName);
    if (!isNotifEnabled()) return;
    syncOneSignalTags(true, cityName, getPrayerPushPrefs());
  };

  function toAsciiDigits(str) {
    return String(str).replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
  }

  function toBanglaDigits(str) {
    return String(str).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
  }

  function normalizeTimeHHMM(raw) {
    if (raw === null || raw === undefined) return null;
    const cleaned = toAsciiDigits(String(raw)).trim();
    const match = cleaned.match(/(\d{1,2})\s*:\s*(\d{2})(?:\s*(AM|PM))?/i);
    if (!match) return null;

    let hh = Number(match[1]);
    const mm = Number(match[2]);
    const meridiem = match[3] ? match[3].toUpperCase() : null;

    if (meridiem === "AM") {
      if (hh === 12) hh = 0;
    } else if (meridiem === "PM") {
      if (hh < 12) hh += 12;
    }

    if (Number.isNaN(hh) || Number.isNaN(mm) || hh < 0 || hh > 23 || mm < 0 || mm > 59) {
      return null;
    }

    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  }

  function timeStrToMinutes(raw) {
    const norm = normalizeTimeHHMM(raw);
    if (!norm) return null;
    const [h, m] = norm.split(":").map(Number);
    return h * 60 + m;
  }

  function minutesToHHMM(totalMin) {
    const wrapped = ((totalMin % 1440) + 1440) % 1440;
    const h = Math.floor(wrapped / 60);
    const m = wrapped % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function getResolvedPrayerTimesMap(timings) {
    const map = {
      Fajr: normalizeTimeHHMM(timings.Fajr),
      Sunrise: normalizeTimeHHMM(timings.Sunrise),
      Dhuhr: normalizeTimeHHMM(timings.Dhuhr),
      Asr: normalizeTimeHHMM(timings.Asr),
      Maghrib: normalizeTimeHHMM(timings.Maghrib),
      Isha: normalizeTimeHHMM(timings.Isha),
      Ishraq: null,
      Tahajjud: null,
    };

    const sunriseMin = timeStrToMinutes(timings.Sunrise);
    if (sunriseMin !== null) {
      map.Ishraq = minutesToHHMM(sunriseMin + 20);
    }

    const ishaMin = timeStrToMinutes(timings.Isha);
    const fajrMin = timeStrToMinutes(timings.Fajr);
    if (ishaMin !== null && fajrMin !== null) {
      const nightDuration = fajrMin + 1440 - ishaMin;
      map.Tahajjud = minutesToHHMM(ishaMin + Math.floor((nightDuration * 2) / 3));
    }

    return map;
  }

  window.computeResolvedPrayerTimes = getResolvedPrayerTimesMap;

  function getTodayKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getCurrentHHMM(date) {
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }

  function showPrayerToast(message) {
    const toast = document.getElementById("prayer-alert-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = "block";
    if (toastHideTimer) clearTimeout(toastHideTimer);
    toastHideTimer = setTimeout(() => {
      toast.style.display = "none";
    }, 5500);
  }

  function getSavedPrayerData() {
    try {
      const raw = localStorage.getItem("prayerTimes");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.timings ? parsed : null;
    } catch {
      return null;
    }
  }

  function isNotifEnabled() {
    try {
      return localStorage.getItem(NOTIF_ENABLED_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setNotifEnabled(enabled) {
    try {
      localStorage.setItem(NOTIF_ENABLED_KEY, enabled ? "1" : "0");
    } catch {
      // Ignore storage errors
    }
  }

  function getSoundPrefs() {
    const allowed = new Set(SOUND_OPTIONS.map((opt) => opt.value));
    try {
      const raw = localStorage.getItem(SOUND_PREFS_KEY);
      if (!raw) return { ...DEFAULT_SOUNDS_BY_KEY };
      const parsed = JSON.parse(raw);
      const merged = { ...DEFAULT_SOUNDS_BY_KEY, ...(parsed && typeof parsed === "object" ? parsed : {}) };
      // Safely migrate removed Adhan options to valid built-in sounds
      Object.keys(merged).forEach((k) => {
        if (!allowed.has(merged[k])) {
          merged[k] = DEFAULT_SOUNDS_BY_KEY[k] || "fajr_wakeup";
        }
      });
      return merged;
    } catch {
      return { ...DEFAULT_SOUNDS_BY_KEY };
    }
  }

  function saveSoundPref(prayerKey, soundValue) {
    const prefs = getSoundPrefs();
    prefs[prayerKey] = soundValue;
    try {
      localStorage.setItem(SOUND_PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }

  function recordNotifEnabledTimestamp() {
    try {
      localStorage.setItem(NOTIF_ENABLED_AT_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  }

  function getNotifEnabledTimestamp() {
    try {
      const val = Number(localStorage.getItem(NOTIF_ENABLED_AT_KEY));
      return Number.isFinite(val) && val > 0 ? val : 0;
    } catch {
      return 0;
    }
  }

  function getLastNotifiedMap() {
    try {
      const raw = localStorage.getItem(LAST_NOTIFIED_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveLastNotifiedMap(map) {
    try {
      localStorage.setItem(LAST_NOTIFIED_KEY, JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
  }

  function clearStaleTriggerFlags() {
    try {
      localStorage.removeItem(LAST_NOTIFIED_KEY);
      const keysToDelete = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(TRIGGER_PREFIX)) {
          keysToDelete.push(k);
        }
      }
      keysToDelete.forEach((k) => localStorage.removeItem(k));
    } catch {
      // Ignore storage errors
    }
  }

  function cleanupOldDayTriggerFlags(todayKey) {
    try {
      const lastMap = getLastNotifiedMap();
      let changed = false;
      Object.keys(lastMap).forEach((prayerKey) => {
        const val = String(lastMap[prayerKey] || "");
        if (!val.startsWith(`${todayKey}_`)) {
          delete lastMap[prayerKey];
          changed = true;
        }
      });
      if (changed) {
        saveLastNotifiedMap(lastMap);
      }

      const keysToDelete = [];
      const todayPrefix = `${TRIGGER_PREFIX}${todayKey}_`;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(TRIGGER_PREFIX) && !k.startsWith(todayPrefix)) {
          keysToDelete.push(k);
        }
      }
      keysToDelete.forEach((k) => localStorage.removeItem(k));
    } catch {
      // Ignore storage errors
    }
  }

  // ===== IndexedDB Custom MP3 Storage (Per Prayer Key) =====
  function openAudioDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveCustomAudio(prayerKey, file) {
    const db = await openAudioDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      const store = tx.objectStore(IDB_STORE);
      store.put({ name: file.name, type: file.type || "audio/mpeg", blob: file }, prayerKey);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function loadCustomAudio(prayerKey) {
    try {
      const db = await openAudioDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const store = tx.objectStore(IDB_STORE);
        const req = store.get(prayerKey);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  // ===== Web Audio API Rich Synthesized Sounds (100% Offline) =====
  function getAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    return sharedAudioCtx;
  }

  async function ensureAudioContextResumed() {
    const ctx = getAudioContext();
    if (!ctx) return null;
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        // Ignore resume failure if blocked before user gesture
      }
    }
    return ctx;
  }

  function unlockAudioContextWithSilentBuffer() {
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignore silent buffer errors
    }
  }

  function scheduleTone(ctx, freq, startOffset, duration, volume, type = "sine", overtoneGain = 0) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.04, duration * 0.15));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);

    if (overtoneGain > 0) {
      const osc2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, now);
      g2.gain.setValueAtTime(0.0001, now);
      g2.gain.linearRampToValueAtTime(overtoneGain, now + 0.03);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.75);
      osc2.connect(g2);
      g2.connect(ctx.destination);
      osc2.start(now);
      osc2.stop(now + duration + 0.05);
    }
  }

  const BUILT_IN_MELODY_DURATIONS = {
    mosque_bell: 2.9,
    fajr_wakeup: 2.9,
    tasbih_ping: 2.4,
    digital_alarm: 2.0,
  };

  function scheduleToneAt(ctx, baseTime, freq, startOffset, duration, volume, type = "sine", overtoneGain = 0) {
    const now = baseTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.04, duration * 0.15));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);

    if (overtoneGain > 0) {
      const osc2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, now);
      g2.gain.setValueAtTime(0.0001, now);
      g2.gain.linearRampToValueAtTime(overtoneGain, now + 0.03);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.75);
      osc2.connect(g2);
      g2.connect(ctx.destination);
      osc2.start(now);
      osc2.stop(now + duration + 0.05);
    }
  }

  function scheduleBuiltInMelody(ctx, soundType, baseTime) {
    if (soundType === "mosque_bell") {
      [0.0, 1.1].forEach((offset) => {
        scheduleToneAt(ctx, baseTime, 261.63, offset, 1.35, 0.38, "sine", 0.14);
        scheduleToneAt(ctx, baseTime, 392.00, offset + 0.02, 1.1, 0.28, "sine", 0.08);
        scheduleToneAt(ctx, baseTime, 523.25, offset + 0.04, 0.9, 0.22, "triangle", 0);
      });
    } else if (soundType === "fajr_wakeup") {
      const notes = [392.00, 493.88, 587.33, 783.99, 587.33, 783.99];
      notes.forEach((f, idx) => {
        const t = idx * 0.26;
        scheduleToneAt(ctx, baseTime, f, t, idx === notes.length - 1 ? 0.95 : 0.38, 0.38, "triangle", 0.12);
      });
    } else if (soundType === "tasbih_ping") {
      [0.0, 0.55, 1.1].forEach((offset, idx) => {
        const freq = idx === 2 ? 1174.66 : 987.77;
        scheduleToneAt(ctx, baseTime, freq, offset, 0.85, 0.32, "sine", 0.1);
      });
    } else if (soundType === "digital_alarm") {
      [0.0, 0.22, 0.65, 0.87, 1.3, 1.52].forEach((offset, idx) => {
        scheduleToneAt(ctx, baseTime, idx % 2 === 0 ? 1046.5 : 880, offset, 0.16, 0.35, "square", 0);
      });
    }
  }

  function audioBufferToWavBlobUrl(audioBuffer) {
    const numChannels = 1;
    const sampleRate = audioBuffer.sampleRate;
    const length = audioBuffer.length;
    const bitsPerSample = 16;
    const blockAlign = numChannels * (bitsPerSample / 8);
    const byteRate = sampleRate * blockAlign;
    const dataSize = length * blockAlign;

    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    const writeString = (offset, str) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeString(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);

    const channelData = audioBuffer.getChannelData(0);
    let offset = 44;
    for (let i = 0; i < length; i++) {
      let sample = channelData[i];
      if (sample > 1) sample = 1;
      else if (sample < -1) sample = -1;
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }

    const blob = new Blob([buffer], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  }

  function getOrRenderBuiltInWavUrl(soundType) {
    if (renderedWavBlobCache.has(soundType)) {
      return Promise.resolve(renderedWavBlobCache.get(soundType));
    }
    if (renderedWavPromiseCache.has(soundType)) {
      return renderedWavPromiseCache.get(soundType);
    }

    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineCtx) {
      return Promise.resolve(null);
    }

    const durationSec = BUILT_IN_MELODY_DURATIONS[soundType] || 4.0;
    const sampleRate = 22050;
    const totalFrames = Math.ceil(durationSec * sampleRate);

    const renderPromise = (async () => {
      try {
        const offlineCtx = new OfflineCtx(1, totalFrames, sampleRate);
        scheduleBuiltInMelody(offlineCtx, soundType, 0.03);
        const renderedBuffer = await offlineCtx.startRendering();
        const url = audioBufferToWavBlobUrl(renderedBuffer);
        renderedWavBlobCache.set(soundType, url);
        return url;
      } catch {
        return null;
      } finally {
        renderedWavPromiseCache.delete(soundType);
      }
    })();

    renderedWavPromiseCache.set(soundType, renderPromise);
    return renderPromise;
  }

  function prewarmSoundBlob(soundType) {
    if (!soundType || soundType === "silent" || soundType === "custom") return;
    getOrRenderBuiltInWavUrl(soundType).catch(() => {});
  }

  function prewarmAllSelectedPrayerSounds() {
    const prefs = getSoundPrefs();
    const toWarm = new Set(["tasbih_ping"]);
    SCHEDULED_EIGHT_ITEMS.forEach((item) => {
      const choice = prefs[item.key] || DEFAULT_SOUNDS_BY_KEY[item.key] || "fajr_wakeup";
      if (choice && choice !== "silent" && choice !== "custom") {
        toWarm.add(choice);
      }
    });
    toWarm.forEach((type) => prewarmSoundBlob(type));
  }

  function getAlarmAudioElement() {
    if (!alarmAudioEl) {
      alarmAudioEl = document.createElement("audio");
      alarmAudioEl.preload = "auto";
      alarmAudioEl.setAttribute("playsinline", "");
      alarmAudioEl.setAttribute("aria-hidden", "true");
      alarmAudioEl.style.display = "none";
      alarmAudioEl.onended = () => {
        if (activeCustomAudioUrl) {
          URL.revokeObjectURL(activeCustomAudioUrl);
          activeCustomAudioUrl = null;
        }
        // Keep the keep-alive loop active after alarm finishes
        if (isNotifEnabled()) {
          startKeepAliveSession();
        }
      };
      if (document.body) {
        document.body.appendChild(alarmAudioEl);
      }
    }
    return alarmAudioEl;
  }

  function unlockAlarmAudioElement() {
    try {
      const el = getAlarmAudioElement();
      if (!keepAliveBlobUrl) {
        keepAliveBlobUrl = createSilentWavBlobUrl();
      }
      if (!el.src || el.paused) {
        el.src = keepAliveBlobUrl;
        el.loop = false;
        el.volume = 0.01;
        const p = el.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            el.pause();
            el.currentTime = 0;
          }).catch(() => {});
        }
      }
    } catch {
      // Ignore unlock errors
    }
  }

  function stopCustomAudio() {
    if (alarmAudioEl) {
      try {
        alarmAudioEl.pause();
        alarmAudioEl.currentTime = 0;
      } catch {
        // Ignore errors
      }
    }
    if (activeCustomAudioEl) {
      try {
        activeCustomAudioEl.pause();
        activeCustomAudioEl.currentTime = 0;
      } catch {
        // Ignore errors
      }
      activeCustomAudioEl = null;
    }
    if (activeCustomAudioUrl) {
      URL.revokeObjectURL(activeCustomAudioUrl);
      activeCustomAudioUrl = null;
    }
  }

  async function playPrayerAlertSound(prayerKey, overrideSoundType) {
    const prefs = getSoundPrefs();
    const soundType = overrideSoundType || prefs[prayerKey] || DEFAULT_SOUNDS_BY_KEY[prayerKey] || "fajr_wakeup";

    if (soundType === "silent") return;

    stopCustomAudio();
    const el = getAlarmAudioElement();

    if (soundType === "custom") {
      const savedAudio = await loadCustomAudio(prayerKey);
      if (savedAudio && savedAudio.blob) {
        try {
          activeCustomAudioUrl = URL.createObjectURL(savedAudio.blob);
          el.src = activeCustomAudioUrl;
          el.loop = false;
          el.volume = 1.0;
          el.currentTime = 0;
          await el.play();
          return;
        } catch {
          stopCustomAudio();
        }
      }
      // Fallback to Fajr wake-up WAV if custom MP3 missing or blocked
      const fallbackUrl = await getOrRenderBuiltInWavUrl("fajr_wakeup");
      if (fallbackUrl) {
        try {
          el.src = fallbackUrl;
          el.loop = false;
          el.volume = 1.0;
          el.currentTime = 0;
          await el.play();
          return;
        } catch {
          // Fall through to live Web Audio fallback
        }
      }
      await ensureAudioContextResumed();
      const ctx = getAudioContext();
      if (ctx) scheduleBuiltInMelody(ctx, "fajr_wakeup", ctx.currentTime + 0.03);
      return;
    }

    // Primary lock-screen-reliable path: play offline-rendered WAV Blob via unlocked HTML5 <audio> at volume=1.0
    const wavUrl = await getOrRenderBuiltInWavUrl(soundType);
    if (wavUrl) {
      try {
        el.src = wavUrl;
        el.loop = false;
        el.volume = 1.0;
        el.currentTime = 0;
        await el.play();
        return;
      } catch {
        // Fallback to live Web Audio if HTML5 <audio> playback failed
      }
    }

    await ensureAudioContextResumed();
    const ctx = getAudioContext();
    if (ctx) {
      scheduleBuiltInMelody(ctx, soundType, ctx.currentTime + 0.03);
    }
  }

  // ===== Android Background Keep-Alive: Real Low-Energy Looping WAV (volume=0.01) + MediaSession =====
  function createSilentWavBlobUrl() {
    const sampleRate = 8000;
    const durationSec = 2;
    const numChannels = 1;
    const bitsPerSample = 16;
    const numSamples = sampleRate * durationSec;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = numSamples * blockAlign;

    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    const writeString = (offset, str) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeString(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true); // PCM chunk size
    view.setUint16(20, 1, true); // AudioFormat = PCM
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);

    // Real low-frequency continuous tone (45 Hz, gentle amplitude) so Android AudioFlinger keeps the media session alive;
    // played at element volume = 0.01 so it is virtually inaudible to the ear.
    const freq = 45;
    const amplitude = 0.18;
    let offset = 44;
    for (let i = 0; i < numSamples; i++) {
      const sample = Math.sin((2 * Math.PI * freq * i) / sampleRate) * amplitude;
      view.setInt16(offset, Math.round(sample * 0x7fff), true);
      offset += 2;
    }

    const blob = new Blob([buffer], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  }

  function computeNextPrayerInfo(nowDate) {
    const savedData = getSavedPrayerData();
    if (!savedData || !savedData.timings) return null;

    const timings = savedData.timings;
    const resolved = getResolvedPrayerTimesMap(timings);
    const city = savedData.city || DEFAULT_CITY.name;

    const now = nowDate || new Date();
    const nowSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

    let nextPrayer = null;
    for (const p of FARZ_PRAYERS) {
      const hhmm = resolved[p.key];
      if (!hhmm) continue;
      const [hh, mm] = hhmm.split(":").map(Number);
      const prayerSeconds = hh * 3600 + mm * 60;
      if (prayerSeconds > nowSeconds) {
        nextPrayer = {
          key: p.key,
          label: p.label,
          hhmm: hhmm,
          diffSeconds: prayerSeconds - nowSeconds,
          city: city,
        };
        break;
      }
    }

    if (!nextPrayer && resolved.Fajr) {
      const [hh, mm] = resolved.Fajr.split(":").map(Number);
      const fajrSeconds = hh * 3600 + mm * 60;
      nextPrayer = {
        key: "Fajr",
        label: "ফজর",
        hhmm: resolved.Fajr,
        diffSeconds: 86400 - nowSeconds + fajrSeconds,
        city: city,
      };
    }

    return nextPrayer;
  }

  async function startSilentOscillatorKeepAlive() {
    if (!LEGACY_KEEPALIVE_ENABLED) return; // Paused to save battery (OneSignal Web Push active)
    const ctx = await ensureAudioContextResumed();
    if (!ctx || keepAliveOsc) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(20, ctx.currentTime); // Below audible threshold
      gain.gain.setValueAtTime(0.00001, ctx.currentTime); // Virtually zero (-100dB)
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      keepAliveOsc = osc;
      keepAliveGain = gain;
    } catch {
      // Ignore oscillator setup errors
    }
  }

  function stopSilentOscillatorKeepAlive() {
    if (keepAliveOsc) {
      try {
        keepAliveOsc.stop();
        keepAliveOsc.disconnect();
      } catch {
        // Ignore stop errors
      }
      keepAliveOsc = null;
    }
    if (keepAliveGain) {
      try {
        keepAliveGain.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      keepAliveGain = null;
    }
  }

  function syncKeepAliveMediaSession() {
    if (!LEGACY_KEEPALIVE_ENABLED) return; // Paused to save battery (OneSignal Web Push active)
    if (!("mediaSession" in navigator)) return;
    if (!isNotifEnabled()) return;

    const nextInfo = computeNextPrayerInfo(new Date());
    const titleText = "নামাজের অ্যালার্ম সক্রিয় আছে";
    const artistText = "My Islam (বন্ধ করবেন না)";
    const albumText = nextInfo
      ? `🕌 পরবর্তী: ${nextInfo.label} (${toBanglaDigits(nextInfo.hhmm)})`
      : DEFAULT_CITY.name;
    const cacheKey = `${titleText}|${artistText}|${albumText}`;

    if (cacheKey === lastMediaSessionTitle && navigator.mediaSession.metadata) {
      return;
    }
    lastMediaSessionTitle = cacheKey;

    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: titleText,
        artist: artistText,
        album: albumText,
        artwork: [
          { src: "favicon.jpeg", sizes: "192x192", type: "image/jpeg" },
          { src: "favicon.jpeg", sizes: "512x512", type: "image/jpeg" },
        ],
      });
      navigator.mediaSession.playbackState = "playing";
    } catch {
      // Ignore MediaMetadata errors on older browsers
    }
  }

  window.syncKeepAliveMediaSession = syncKeepAliveMediaSession;

  function attachOneTimeGestureRetry() {
    if (pendingUserGestureListenerAttached) return;
    pendingUserGestureListenerAttached = true;

    const retryStart = () => {
      pendingUserGestureListenerAttached = false;
      document.removeEventListener("pointerdown", retryStart, true);
      document.removeEventListener("touchstart", retryStart, true);
      if (isNotifEnabled()) {
        startKeepAliveSession();
      }
    };

    document.addEventListener("pointerdown", retryStart, { once: true, capture: true });
    document.addEventListener("touchstart", retryStart, { once: true, capture: true });
  }

  function startKeepAliveSession() {
    if (!LEGACY_KEEPALIVE_ENABLED) return; // Paused to save battery (OneSignal Web Push active)
    if (!isNotifEnabled()) return;

    try {
      if (!keepAliveBlobUrl) {
        keepAliveBlobUrl = createSilentWavBlobUrl();
      }
      if (!keepAliveAudioEl) {
        keepAliveAudioEl = document.createElement("audio");
        keepAliveAudioEl.src = keepAliveBlobUrl;
        keepAliveAudioEl.loop = true;
        keepAliveAudioEl.preload = "auto";
        keepAliveAudioEl.setAttribute("playsinline", "");
        keepAliveAudioEl.setAttribute("aria-hidden", "true");
        keepAliveAudioEl.style.display = "none";
        if (document.body) {
          document.body.appendChild(keepAliveAudioEl);
        }
      }
      // Real non-zero looping WAV played at volume = 0.01 keeps Android MediaSession actively awake
      keepAliveAudioEl.volume = 0.01;

      const playPromise = keepAliveAudioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            syncKeepAliveMediaSession();
          })
          .catch(() => {
            attachOneTimeGestureRetry();
          });
      } else {
        syncKeepAliveMediaSession();
      }

      if ("mediaSession" in navigator) {
        try {
          navigator.mediaSession.setActionHandler("play", () => {
            if (isNotifEnabled() && keepAliveAudioEl) {
              keepAliveAudioEl.volume = 0.01;
              keepAliveAudioEl.play().catch(() => {});
              navigator.mediaSession.playbackState = "playing";
            }
          });
          navigator.mediaSession.setActionHandler("pause", () => {
            if (keepAliveAudioEl) {
              keepAliveAudioEl.pause();
            }
            if ("mediaSession" in navigator) {
              navigator.mediaSession.playbackState = "paused";
            }
          });
        } catch {
          // Ignore unsupported action handlers
        }
      }
    } catch {
      // Ignore audio initialization errors
    }
  }

  function stopKeepAliveSession() {
    lastMediaSessionTitle = "";
    stopSilentOscillatorKeepAlive();
    if (keepAliveAudioEl) {
      try {
        keepAliveAudioEl.pause();
        keepAliveAudioEl.currentTime = 0;
      } catch {
        // Ignore errors
      }
    }
    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.metadata = null;
        navigator.mediaSession.playbackState = "none";
      } catch {
        // Ignore errors
      }
    }
  }

  // ===== System Notification Delivery (Service Worker showNotification + Vibration) =====
  function deliverSystemNotification(prayerKey, label, hhmm, city, isSilent, todayKey) {
    const bnTime = toBanglaDigits(hhmm);
    const title = `🕌 ${label} এর সময় হয়েছে (${bnTime})`;
    const body = `${city} — এখন ${label} এর সময় শুরু হয়েছে।`;
    const tag = "prayer-alarm";

    if (!("Notification" in window) || Notification.permission !== "granted") {
      return;
    }

    const notifOptions = {
      body: body,
      icon: "favicon.jpeg",
      badge: "favicon.jpeg",
      tag: tag,
      renotify: true,
      requireInteraction: true,
      silent: isSilent,
    };
    if (!isSilent) {
      notifOptions.vibrate = [800, 300, 800, 300, 1000];
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.ready
        .then((registration) => {
          if (registration && typeof registration.showNotification === "function") {
            return registration.showNotification(title, notifOptions);
          }
          if (registration && registration.active) {
            registration.active.postMessage({
              type: "SHOW_PRAYER_NOTIFICATION",
              title: title,
              body: body,
              tag: tag,
              silent: isSilent,
              vibrate: [800, 300, 800, 300, 1000],
            });
          }
        })
        .catch(() => {
          try {
            new Notification(title, {
              body: body,
              icon: "favicon.jpeg",
              silent: isSilent,
              requireInteraction: true,
            });
          } catch {
            // Ignore fallback error
          }
        });
    } else {
      try {
        new Notification(title, {
          body: body,
          icon: "favicon.jpeg",
          silent: isSilent,
          requireInteraction: true,
        });
      } catch {
        // Ignore fallback error
      }
    }
  }

  function getPendingLockTest() {
    try {
      const raw = localStorage.getItem(PENDING_LOCK_TEST_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed.fireAtMs === "number" ? parsed : null;
    } catch {
      return null;
    }
  }

  function updateLockTestButtonCountdown() {
    const btn = document.getElementById("prayer-lock-test-btn");
    if (!btn) return;
    const pending = getPendingLockTest();
    if (!pending) {
      btn.classList.remove("is-armed");
      btn.textContent = "⏱️ ১ মিনিট পর লক-স্ক্রিন টেস্ট";
      return;
    }
    const remainingSec = Math.max(0, Math.ceil((pending.fireAtMs - Date.now()) / 1000));
    if (remainingSec <= 0) {
      btn.classList.remove("is-armed");
      btn.textContent = "⏱️ ১ মিনিট পর লক-স্ক্রিন টেস্ট";
      return;
    }
    btn.classList.add("is-armed");
    btn.textContent = `⏳ অপেক্ষা করুন (${toBanglaDigits(remainingSec)} সেকেন্ড)...`;
  }

  function clearPendingLockTest() {
    if (pendingLockTestTimer) {
      clearTimeout(pendingLockTestTimer);
      pendingLockTestTimer = null;
    }
    try {
      localStorage.removeItem(PENDING_LOCK_TEST_KEY);
    } catch {
      // Ignore storage errors
    }
    updateLockTestButtonCountdown();
  }

  async function firePendingLockTestIfDue(forceNow = false) {
    const pending = getPendingLockTest();
    if (!pending) return;
    if (!forceNow && Date.now() < pending.fireAtMs) {
      updateLockTestButtonCountdown();
      return;
    }

    // Clear and reset button immediately so it fires strictly once and can be reused
    clearPendingLockTest();

    const prayerKey = pending.prayerKey || "Fajr";
    const item = SCHEDULED_EIGHT_ITEMS.find((i) => i.key === prayerKey) || SCHEDULED_EIGHT_ITEMS[1];
    const prefs = getSoundPrefs();
    const soundChoice = pending.soundChoice || prefs[prayerKey] || DEFAULT_SOUNDS_BY_KEY[prayerKey] || "fajr_wakeup";
    const isSilent = soundChoice === "silent";
    const now = new Date();
    const todayKey = getTodayKey(now);
    const nowHHMM = getCurrentHHMM(now);
    const city = pending.city || (getSavedPrayerData() && getSavedPrayerData().city) || DEFAULT_CITY.name;

    deliverSystemNotification(`lock-test-${prayerKey}`, `${item.label} (লক-স্ক্রিন টেস্ট)`, nowHHMM, city, isSilent, `${todayKey}-${Date.now()}`);
    showPrayerToast(`🔔 লক-স্ক্রিন টেস্ট অ্যালার্ম বেজেছে (${item.label})!`);
    if (!isSilent) {
      await ensureAudioContextResumed();
      await playPrayerAlertSound(prayerKey, soundChoice);
    }
  }

  function scheduleLockScreenTest(prayerKey, soundChoice, city) {
    clearPendingLockTest();
    const fireAtMs = Date.now() + 60000;
    try {
      localStorage.setItem(
        PENDING_LOCK_TEST_KEY,
        JSON.stringify({
          prayerKey: prayerKey || "Fajr",
          soundChoice: soundChoice,
          city: city || DEFAULT_CITY.name,
          fireAtMs: fireAtMs,
        })
      );
    } catch {
      // Ignore storage errors
    }

    updateLockTestButtonCountdown();

    pendingLockTestTimer = setTimeout(() => {
      firePendingLockTestIfDue(true);
    }, 60000);
  }

  // ===== Drift-Proof Background Prayer Time Checker (All 8 Times + lastNotified) =====
  async function checkPrayerTimesNow() {
    // Always check any armed 60-second lock-screen test first (even if master toggle was off)
    await firePendingLockTestIfDue(false);

    if (!LEGACY_KEEPALIVE_ENABLED) return; // Paused in favor of OneSignal Web Push
    if (!isNotifEnabled()) return;

    const savedData = getSavedPrayerData();
    if (!savedData || !savedData.timings) return;

    const now = new Date();
    const todayKey = getTodayKey(now);
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const city = savedData.city || DEFAULT_CITY.name;
    const resolved = getResolvedPrayerTimesMap(savedData.timings);
    const prefs = getSoundPrefs();
    const enabledAtMs = getNotifEnabledTimestamp();

    cleanupOldDayTriggerFlags(todayKey);
    syncKeepAliveMediaSession();

    const lastNotifiedMap = getLastNotifiedMap();

    for (const item of SCHEDULED_EIGHT_ITEMS) {
      const targetHHMM = resolved[item.key];
      if (!targetHHMM) continue;

      const targetMinutes = timeStrToMinutes(targetHHMM);
      if (targetMinutes === null) continue;

      const exactMatch = currentMinutes === targetMinutes;
      let driftMatch = false;
      if (!exactMatch && currentMinutes > targetMinutes && currentMinutes - targetMinutes <= 2) {
        const targetDate = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          Math.floor(targetMinutes / 60),
          targetMinutes % 60,
          0,
          0
        );
        // Only catch up on drifted prayers that fell after notifications were turned ON
        if (enabledAtMs === 0 || targetDate.getTime() >= enabledAtMs - 1000) {
          driftMatch = true;
        }
      }

      if (!exactMatch && !driftMatch) continue;

      const notifiedStamp = `${todayKey}_${targetHHMM}`;
      if (lastNotifiedMap[item.key] === notifiedStamp) continue;

      // Persist immediately in localStorage to prevent duplicate alerts
      lastNotifiedMap[item.key] = notifiedStamp;
      saveLastNotifiedMap(lastNotifiedMap);

      const soundChoice = prefs[item.key] || DEFAULT_SOUNDS_BY_KEY[item.key] || "fajr_wakeup";
      const isSilent = soundChoice === "silent";

      deliverSystemNotification(item.key, item.label, targetHHMM, city, isSilent, todayKey);
      showPrayerToast(`${item.icon} ${item.label} (${toBanglaDigits(targetHHMM)}) এর সময় হয়েছে!`);
      if (!isSilent) {
        // Guarantee AudioContext is awake before playing the exact prayer melody
        await ensureAudioContextResumed();
        await playPrayerAlertSound(item.key, soundChoice);
      }
    }
  }

  // ===== Render Collapsible 8-Time OneSignal Push Notification Settings Panel =====
  window.mountPrayerNotificationPanel = function (mountEl, timings, city) {
    if (!mountEl) return;
    const resolved = getResolvedPrayerTimesMap(timings);
    const enabled = isNotifEnabled();
    const pushPrefs = getPrayerPushPrefs();

    const rowsHtml = SCHEDULED_EIGHT_ITEMS.map((item) => {
      const isItemOn = pushPrefs[item.key] !== false;
      const timeStr = resolved[item.key] ? toBanglaDigits(resolved[item.key]) : "--:--";
      const toggleId = `prayer-push-toggle-${item.key.toLowerCase()}`;

      return `
        <div class="prayer-sound-row prayer-push-row" data-prayer-key="${item.key}">
          <div class="prayer-sound-row-main prayer-push-row-main">
            <label class="prayer-sound-label prayer-push-label" for="${toggleId}">
              <span class="prayer-push-name">${item.icon} ${item.label}</span>
              <span class="prayer-sound-time">${timeStr}</span>
            </label>
            <label class="prayer-switch prayer-switch-sm" aria-label="${item.label} রিংটোন চালু বা সাইলেন্ট করুন">
              <input type="checkbox" id="${toggleId}" class="prayer-item-push-toggle" data-push-toggle-for="${item.key}"${isItemOn ? " checked" : ""} />
              <span class="prayer-switch-slider"></span>
            </label>
          </div>
        </div>
      `;
    }).join("");

    mountEl.innerHTML = `
      <div class="prayer-notif-panel">
        <div class="prayer-notif-header">
          <label class="prayer-notif-title" for="prayer-notif-master-toggle">🔔 নোটিফিকেশন চালু করুন</label>
          <label class="prayer-switch" aria-label="নোটিফিকেশন চালু বা বন্ধ করুন">
            <input type="checkbox" id="prayer-notif-master-toggle"${enabled ? " checked" : ""} />
            <span class="prayer-switch-slider"></span>
          </label>
        </div>
        <div id="prayer-push-status" class="prayer-push-status" role="status" aria-live="polite"></div>
        <button type="button" id="prayer-server-test-btn" class="prayer-server-test-btn">🔔 সার্ভার টেস্ট পুশ পাঠান</button>
        <div class="prayer-notif-body${enabled ? "" : " is-hidden"}" id="prayer-notif-body">
          <div class="prayer-sound-list">
            ${rowsHtml}
          </div>
          <div class="prayer-notif-tip">
            💡 <strong>স্মার্ট রিংটোন কন্ট্রোল:</strong> প্রতিটি ওয়াক্তে নোটিফিকেশন মেসেজ সবসময় আসবে। সুইচ <strong>অন (সবুজ)</strong> থাকলে রিংটোন বাজবে, আর <strong>অফ (সাদা)</strong> থাকলে শুধু সাইলেন্ট মেসেজ আসবে।
          </div>
        </div>
      </div>
    `;

    const masterToggle = mountEl.querySelector("#prayer-notif-master-toggle");
    const panelBody = mountEl.querySelector("#prayer-notif-body");
    const serverTestBtn = mountEl.querySelector("#prayer-server-test-btn");

    if (enabled) {
      refreshOneSignalPushStatus();
    } else {
      updatePushStatusUI("paused", "🔕 নোটিফিকেশন সাময়িকভাবে বন্ধ আছে");
    }

    if (serverTestBtn) {
      serverTestBtn.addEventListener("click", async () => {
        const defaultLabel = "🔔 সার্ভার টেস্ট পুশ পাঠান";
        serverTestBtn.disabled = true;
        serverTestBtn.textContent = "⏳ টেস্ট পুশ পাঠানো হচ্ছে...";

        const sendTestForSubId = async (subId) => {
          if (!subId) {
            showPrayerToast("❌ Subscription ID পাওয়া যায়নি, পেজ রিফ্রেশ করে আবার চেষ্টা করুন");
            return;
          }
          try {
            const url = `/api/send-prayer-push?test=true&subId=${encodeURIComponent(subId)}`;
            const res = await fetch(url, { method: "GET", cache: "no-store" });
            const data = await res.json().catch(() => ({}));
            if (res.ok && data && data.ok) {
              showPrayerToast("✅ টেস্ট পুশ পাঠানো হয়েছে!");
            } else {
              showPrayerToast("❌ টেস্ট পুশ পাঠানো যায়নি, আবার চেষ্টা করুন");
            }
          } catch {
            showPrayerToast("❌ সার্ভারের সাথে সংযোগ হয়নি");
          }
        };

        try {
          if (lastKnownOneSignalSubId) {
            await sendTestForSubId(lastKnownOneSignalSubId);
          } else if (window.isOneSignalSupportedOrigin) {
            await new Promise((resolve) => {
              runWithOneSignal(async (OneSignal) => {
                const { subId } = getOneSignalSubscriptionState(OneSignal);
                if (subId) lastKnownOneSignalSubId = subId;
                await sendTestForSubId(subId);
                resolve();
              });
            });
          } else {
            await sendTestForSubId("");
          }
        } finally {
          serverTestBtn.disabled = false;
          serverTestBtn.textContent = defaultLabel;
        }
      });
    }

    if (masterToggle && panelBody) {
      masterToggle.addEventListener("change", () => {
        const turnOn = masterToggle.checked;
        const savedData = getSavedPrayerData();
        const activeCity = city || (savedData && savedData.city) || DEFAULT_CITY.name;

        if (turnOn) {
          clearStaleTriggerFlags();
          recordNotifEnabledTimestamp();
          setNotifEnabled(true);
          panelBody.classList.remove("is-hidden");

          // Request OneSignal permission (if needed) and sync district + all 8 prayer tags
          enableOneSignalNotifications(activeCity, getPrayerPushPrefs());
          showPrayerToast("🔔 নামাজের পুশ নোটিফিকেশন চালু করা হচ্ছে...");
        } else {
          setNotifEnabled(false);
          panelBody.classList.add("is-hidden");
          stopCustomAudio();
          stopKeepAliveSession();
          // Never call OneSignal.User.PushSubscription.optOut() so Subscription ID stays linked.
          // Only set all 8 prayer tags to "false" and show paused status.
          updatePushStatusUI("paused", "🔕 নোটিফিকেশন সাময়িকভাবে বন্ধ আছে");
          syncOneSignalTags(false, activeCity, getPrayerPushPrefs());
          showPrayerToast("🔕 নোটিফিকেশন সাময়িকভাবে বন্ধ আছে");
        }
      });
    }

    // Bind per-prayer OneSignal ringtone/sound ON/OFF toggle switches (messages always arrive)
    mountEl.querySelectorAll(".prayer-item-push-toggle").forEach((toggle) => {
      toggle.addEventListener("change", () => {
        const prayerKey = toggle.getAttribute("data-push-toggle-for");
        if (!prayerKey) return;
        const isSoundOn = toggle.checked;
        const soundTagKey = `${prayerKey.toLowerCase()}_sound`;

        savePrayerPushPref(prayerKey, isSoundOn);

        if (isNotifEnabled()) {
          runWithOneSignal(async (OneSignal) => {
            if (OneSignal && OneSignal.User) {
              if (typeof OneSignal.User.addTag === "function") {
                await OneSignal.User.addTag(soundTagKey, isSoundOn ? "true" : "false");
              } else if (typeof OneSignal.User.addTags === "function") {
                await OneSignal.User.addTags({ [soundTagKey]: isSoundOn ? "true" : "false" });
              }
            }
          });
        }

        const item = SCHEDULED_EIGHT_ITEMS.find((i) => i.key === prayerKey);
        const label = item ? item.label : prayerKey;
        showPrayerToast(
          isSoundOn
            ? `🔊 ${label} ওয়াক্তে রিংটোনসহ মেসেজ আসবে`
            : `🔕 ${label} ওয়াক্তে শুধু সাইলেন্ট মেসেজ আসবে`
        );
      });
    });
  };

  // ===== Live Front-Page Next Prayer Countdown Banner (Intact) =====
  function updateNextPrayerBanner() {
    const bar = document.getElementById("next-prayer-bar");
    if (!bar) return;

    const nextPrayer = computeNextPrayerInfo(new Date());
    if (!nextPrayer) {
      bar.textContent = "🕌 পরবর্তী ওয়াক্তের সময় দেখতে ট্যাপ করুন";
      return;
    }

    const hrs = Math.floor(nextPrayer.diffSeconds / 3600);
    const mins = Math.floor((nextPrayer.diffSeconds % 3600) / 60);
    const secs = nextPrayer.diffSeconds % 60;

    let remainingText = "";
    if (hrs > 0) {
      remainingText = `${toBanglaDigits(String(hrs).padStart(2, "0"))} ঘণ্টা ${toBanglaDigits(String(mins).padStart(2, "0"))} মিনিট ${toBanglaDigits(String(secs).padStart(2, "0"))} সেকেন্ড`;
    } else if (mins > 0) {
      remainingText = `${toBanglaDigits(String(mins).padStart(2, "0"))} মিনিট ${toBanglaDigits(String(secs).padStart(2, "0"))} সেকেন্ড`;
    } else {
      remainingText = `${toBanglaDigits(String(secs).padStart(2, "0"))} সেকেন্ড`;
    }

    const bnTime = toBanglaDigits(nextPrayer.hhmm);
    bar.innerHTML =
      `🕌 পরবর্তী ওয়াক্ত: ${nextPrayer.label} (${bnTime}) — বাকি ${remainingText}` +
      `<span class="next-prayer-city">📍 ${nextPrayer.city}</span>`;
  }

  window.updateNextPrayerBanner = updateNextPrayerBanner;

  function ensurePrayerTimesReadyOnStartup() {
    const savedData = getSavedPrayerData();
    const todayKey = getTodayKey(new Date());
    let needsRefresh = true;

    if (savedData && savedData.timings) {
      const resolvedTimes = getResolvedPrayerTimesMap(savedData.timings);
      try {
        savedData.resolvedTimes = resolvedTimes;
        localStorage.setItem("prayerTimes", JSON.stringify(savedData));
      } catch {
        // Ignore storage errors
      }
      if (savedData.fetchedAt) {
        const fetchedDate = new Date(savedData.fetchedAt);
        if (!Number.isNaN(fetchedDate.getTime()) && getTodayKey(fetchedDate) === todayKey) {
          needsRefresh = false;
        }
      }
    }

    updateNextPrayerBanner();

    if (LEGACY_KEEPALIVE_ENABLED && isNotifEnabled()) {
      startKeepAliveSession();
    }

    const savedCityName = (savedData && savedData.city) || DEFAULT_CITY.name;
    syncOneSignalCityTag(savedCityName);
    const knownCoords = KNOWN_CITY_COORDS[savedCityName] || null;
    const targetCoords = knownCoords || DEFAULT_CITY;
    const lat = savedData && typeof savedData.lat === "number" ? savedData.lat : targetCoords.lat;
    const lon = savedData && typeof savedData.lon === "number" ? savedData.lon : targetCoords.lon;
    const method = knownCoords
      ? knownCoords.method
      : savedData && typeof savedData.method === "number"
        ? savedData.method
        : DEFAULT_CITY.method;
    const school = 0; // Standard / Shafi'i, Maliki, Hanbali

    if (
      savedData &&
      savedData.timings &&
      (savedData.method !== method || savedData.school !== school)
    ) {
      needsRefresh = true;
    }

    if (!needsRefresh) {
      if (LEGACY_KEEPALIVE_ENABLED) checkPrayerTimesNow();
      return;
    }

    const apiUrl = knownCoords && knownCoords.en
      ? `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(knownCoords.en)}&country=Bangladesh&method=${method}&school=${school}`
      : `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=${method}&school=${school}`;
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        const timings = data && data.data && data.data.timings;
        if (!timings) return;
        const resolvedTimes = getResolvedPrayerTimesMap(timings);
        try {
          localStorage.setItem(
            "prayerTimes",
            JSON.stringify({
              timings: timings,
              resolvedTimes: resolvedTimes,
              city: savedCityName,
              lat: lat,
              lon: lon,
              method: method,
              school: school,
              fetchedAt: new Date().toISOString(),
            })
          );
        } catch {
          // Ignore storage errors
        }
        updateNextPrayerBanner();
        if (LEGACY_KEEPALIVE_ENABLED) {
          syncKeepAliveMediaSession();
          checkPrayerTimesNow();
        }
      })
      .catch(() => {
        // Offline or unreachable — keep any existing saved timings
        updateNextPrayerBanner();
        syncKeepAliveMediaSession();
      });
  }

  function startFallbackIntervals() {
    if (!fallbackCountdownInterval) {
      fallbackCountdownInterval = setInterval(updateNextPrayerBanner, 1000);
    }
    if (!fallbackCheckInterval) {
      fallbackCheckInterval = setInterval(checkPrayerTimesNow, 1000);
    }
  }

  function startBackgroundTickerWorker() {
    if (timerWorker) return;
    try {
      const workerCode = `
        let intervalId = null;
        self.onmessage = function (e) {
          if (e.data === 'start') {
            if (intervalId) clearInterval(intervalId);
            intervalId = setInterval(function () {
              self.postMessage('tick');
            }, 1000);
          } else if (e.data === 'stop') {
            if (intervalId) {
              clearInterval(intervalId);
              intervalId = null;
            }
          }
        };
      `;
      const workerBlob = new Blob([workerCode], { type: "application/javascript" });
      timerWorkerBlobUrl = URL.createObjectURL(workerBlob);
      timerWorker = new Worker(timerWorkerBlobUrl);
      timerWorker.onmessage = function (e) {
        if (e.data === "tick") {
          updateNextPrayerBanner();
          checkPrayerTimesNow();
        }
      };
      timerWorker.onerror = function () {
        startFallbackIntervals();
      };
      timerWorker.postMessage("start");
    } catch {
      startFallbackIntervals();
    }
  }

  // Legacy inline Web Worker 1-second background ticker (paused to save battery; code kept intact)
  // startBackgroundTickerWorker();

  // Lightweight foreground-only countdown ticker (stops when tab/app is hidden to save battery)
  let foregroundBannerTimer = null;
  function startForegroundCountdown() {
    if (foregroundBannerTimer) return;
    updateNextPrayerBanner();
    foregroundBannerTimer = setInterval(() => {
      updateNextPrayerBanner();
      // Legacy local 1-minute lock-screen test paused (OneSignal push active)
      if (LEGACY_KEEPALIVE_ENABLED && getPendingLockTest()) {
        firePendingLockTestIfDue(false);
      }
    }, 1000);
  }
  function stopForegroundCountdown() {
    if (foregroundBannerTimer) {
      clearInterval(foregroundBannerTimer);
      foregroundBannerTimer = null;
    }
  }

  if (LEGACY_KEEPALIVE_ENABLED) {
    startBackgroundTickerWorker();
  } else if (document.visibilityState !== "hidden") {
    startForegroundCountdown();
  }

  // Pre-render currently selected prayer melodies into cached offline WAV Blobs on startup
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      if (LEGACY_KEEPALIVE_ENABLED) prewarmAllSelectedPrayerSounds();
      ensurePrayerTimesReadyOnStartup();
    });
  } else {
    if (LEGACY_KEEPALIVE_ENABLED) prewarmAllSelectedPrayerSounds();
    ensurePrayerTimesReadyOnStartup();
  }

  // Sync foreground countdown banner cleanly on visibility changes
  const handleWakeCheck = () => {
    updateNextPrayerBanner();
    // Legacy local alarm / lock-screen test paused (OneSignal push active)
    if (LEGACY_KEEPALIVE_ENABLED && getPendingLockTest()) {
      firePendingLockTestIfDue(false);
    }
    if (LEGACY_KEEPALIVE_ENABLED && isNotifEnabled()) {
      startKeepAliveSession();
      syncKeepAliveMediaSession();
      checkPrayerTimesNow();
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      if (!LEGACY_KEEPALIVE_ENABLED) startForegroundCountdown();
      handleWakeCheck();
    } else if (!LEGACY_KEEPALIVE_ENABLED) {
      stopForegroundCountdown();
    }
  });
  window.addEventListener("focus", handleWakeCheck);
  window.addEventListener("pageshow", handleWakeCheck);
})();

function openNearbyMosque() {
  window.location.href = "geo:0,0?q=mosque";
}

// ✅ কিবলা কম্পাস
function loadQiblaCompass() {
  const html = `
    <div class="content-box">
      <h3>🧭 কিবলা কম্পাস</h3>
      <canvas id="compass" width="300" height="300" style="display: block; margin: auto;"></canvas>
      <p id="status">কম্পাস লোড হচ্ছে...</p>
    </div>
    <br><button onclick="clearContent()"> বন্ধ করুন</button>
  `;
  document.getElementById("content-section").innerHTML = html;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });

  const canvas = document.getElementById("compass");
  const ctx = canvas.getContext("2d");
  const status = document.getElementById("status");

  let qiblaAngle = 280; // ডিফল্ট কোণ (চট্টগ্রামের জন্য উদাহরণ)
  let currentHeading = 0; // ফোনের বর্তমান হেডিং (উত্তর থেকে ঘড়ির কাঁটার দিকে)
  let hasSensor = false;

  // heading = ফোন যেদিকে মুখ করে আছে (ডিগ্রি)
  function drawCompass(heading) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);

    // ===== স্থির নির্দেশক (ফোনের সামনের দিক) =====
    ctx.beginPath();
    ctx.moveTo(0, -112);
    ctx.lineTo(10, -132);
    ctx.lineTo(-10, -132);
    ctx.closePath();
    ctx.fillStyle = "#e74c3c";
    ctx.fill();

    // ===== ঘূর্ণায়মান ডায়াল =====
    ctx.save();
    ctx.rotate((-heading * Math.PI) / 180);

    // বাইরের বর্ডার
    ctx.beginPath();
    ctx.arc(0, 0, 110, 0, 2 * Math.PI);
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 5;
    ctx.stroke();

    // গ্রেডিয়েন্ট ব্যাকগ্রাউন্ড
    const gradient = ctx.createRadialGradient(0, 0, 50, 0, 0, 100);
    gradient.addColorStop(0, "#4a90e2");
    gradient.addColorStop(1, "#003087");
    ctx.beginPath();
    ctx.arc(0, 0, 100, 0, 2 * Math.PI);
    ctx.fillStyle = gradient;
    ctx.fill();

    // ডিগ্রি মার্কার
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    for (let i = 0; i < 360; i += 10) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 180);
      ctx.beginPath();
      ctx.moveTo(0, -100);
      ctx.lineTo(0, i % 90 === 0 ? -90 : -95);
      ctx.stroke();
      ctx.restore();
    }

    // দিক লেবেল (N, E, S, W) — ডায়ালের সাথে ঘোরে
    const dirs = [
      { t: "N", a: 0, c: "#ff5252" },
      { t: "E", a: 90, c: "#fff" },
      { t: "S", a: 180, c: "#fff" },
      { t: "W", a: 270, c: "#fff" },
    ];
    ctx.font = "bold 18px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
    ctx.shadowBlur = 5;
    dirs.forEach((d) => {
      ctx.save();
      ctx.rotate((d.a * Math.PI) / 180);
      ctx.fillStyle = d.c;
      ctx.fillText(d.t, 0, -75);
      ctx.restore();
    });
    ctx.shadowBlur = 0;

    // ===== কিবলা মার্কার (ডায়ালের গায়ে, কিবলার বেয়ারিংয়ে) =====
    ctx.save();
    ctx.rotate((qiblaAngle * Math.PI) / 180);

    // কেন্দ্র থেকে কিবলার দিকে রেখা
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -55);
    ctx.strokeStyle = "#2ecc71";
    ctx.lineWidth = 3;
    ctx.stroke();

    // সবুজ তীর
    ctx.beginPath();
    ctx.moveTo(0, -100);
    ctx.lineTo(13, -78);
    ctx.lineTo(-13, -78);
    ctx.closePath();
    ctx.fillStyle = "#27ae60";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // কাবা আইকন
    ctx.font = "16px Arial";
    ctx.fillStyle = "#fff";
    ctx.fillText("🕋", 0, -62);
    ctx.restore();

    ctx.restore(); // ডায়াল রোটেশন শেষ

    // কেন্দ্রবিন্দু
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();

    ctx.restore();
  }

  function updateStatus(heading) {
    const diff = (qiblaAngle - heading + 360) % 360;
    const off = diff > 180 ? diff - 360 : diff; // -180 ~ +180
    if (Math.abs(off) <= 3) {
      status.textContent = "✅ আপনি কিবলার দিকে মুখ করে আছেন";
    } else if (off > 0) {
      status.textContent = `ডানে ${Math.round(off)}° ঘুরুন (কিবলা: ${Math.round(qiblaAngle)}°)`;
    } else {
      status.textContent = `বামে ${Math.round(-off)}° ঘুরুন (কিবলা: ${Math.round(qiblaAngle)}°)`;
    }
  }

  // শুরুতেই একবার আঁকি
  drawCompass(0);

  // লোকেশন-ভিত্তিক কিবলার কোণ গণনা
  function calculateQiblaAngle(lat, lon) {
    const meccaLat = 21.4225;
    const meccaLon = 39.8262;
    const phi1 = (lat * Math.PI) / 180;
    const phi2 = (meccaLat * Math.PI) / 180;
    const deltaLambda = ((meccaLon - lon) * Math.PI) / 180;
    const qibla =
      (Math.atan2(
        Math.sin(deltaLambda),
        Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLambda)
      ) *
        180) /
      Math.PI;
    return (qibla + 360) % 360;
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        qiblaAngle = calculateQiblaAngle(position.coords.latitude, position.coords.longitude);
        if (hasSensor) {
          updateStatus(currentHeading);
        } else {
          status.textContent = `লোকেশন-ভিত্তিক কিবলার কোণ: ${Math.round(qiblaAngle)}°`;
        }
        drawCompass(currentHeading);
      },
      (error) => {
        const reason =
          error && error.message
            ? error.message
            : error && error.code === 1
            ? "Permission denied"
            : error && error.code === 2
            ? "Position unavailable"
            : error && error.code === 3
            ? "Request timed out"
            : "Location unavailable";
        console.warn("Geolocation unavailable:", reason);
        if (!hasSensor) {
          const msg =
            error && error.code === 1
              ? "লোকেশন পারমিশন পাওয়া যায়নি।"
              : error && error.code === 3
              ? "লোকেশন পেতে সময় বেশি লাগছে।"
              : "লোকেশন ডেটা পাওয়া যায়নি।";
          status.textContent = `${msg} ডিফল্ট কোণ: ${Math.round(qiblaAngle)}°`;
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  } else {
    console.warn("Geolocation API সমর্থিত নয়");
    status.textContent = `লোকেশন API সমর্থিত নয়। ডিফল্ট কোণ: ${Math.round(qiblaAngle)}°`;
  }

  function startCompass() {
    // আগের লিসেনার থাকলে সরিয়ে ফেলি (বারবার খুললে জমে না যায়)
    if (window.__qiblaHandler) {
      window.removeEventListener("deviceorientationabsolute", window.__qiblaHandler, true);
    }

    window.__qiblaHandler = (event) => {
      let alpha = event.alpha;
      if (alpha !== null && alpha !== undefined) {
        hasSensor = true;
        // Android-এ alpha মান ক্যালিব্রেশন
        currentHeading = (360 - alpha) % 360;
        drawCompass(currentHeading);
        updateStatus(currentHeading);
      } else {
        status.textContent = "হেডিং ডেটা পাওয়া যায়নি।";
      }
    };

    window.addEventListener("deviceorientationabsolute", window.__qiblaHandler, true);
  }

  // সেন্সর সমর্থন চেক
  if (window.DeviceOrientationEvent) {
    status.textContent = "কম্পাস সেন্সর সমর্থিত। ডিভাইস ঘোরান।";

    if (typeof DeviceOrientationEvent.requestPermission === "function") {
      DeviceOrientationEvent.requestPermission()
        .then((permissionState) => {
          if (permissionState === "granted") {
            startCompass();
          } else {
            status.textContent = "সেন্সর পারমিশন দেওয়া হয়নি।";
            alert("কম্পাস কাজ করার জন্য সেন্সর পারমিশন প্রয়োজন।");
          }
        })
        .catch((error) => {
          console.error("পারমিশন রিকোয়েস্টে ত্রুটি:", error);
          status.textContent = "পারমিশন ত্রুটি: " + error.message;
        });
    } else {
      startCompass();
    }
  } else {
    status.textContent = "আপনার ডিভাইসে কম্পাস সমর্থিত নয়।";
    alert("আপনার ডিভাইসে কম্পাস সমর্থিত নয়।");
  }
}


// script.js ফাইলে অন্যান্য ফাংশনের নিচে বসান

function copyText(button) {
  const box = button.closest(".item-box");
  const copyBlock = box.querySelector(".copy-text");

  if (!copyBlock) {
    customAlert("⚠️ কনটেন্ট খুঁজে পাওয়া যায়নি!");
    return;
  }

  const text = copyBlock.innerText + "\n\n📱 My Islam App";

  navigator.clipboard.writeText(text).then(() => {
    customAlert("✅ কপি হয়েছে ");
  });
}

function shareOnWhatsApp(button) {
  const box = button.closest(".item-box");
  const copyBlock = box.querySelector(".copy-text") || box.querySelector(".copy-block");

  if (!copyBlock) {
    alert("⚠️ কনটেন্ট খুঁজে পাওয়া যায়নি!");
    return;
  }

  const text = copyBlock.innerText + "\n\n📱 My Islam App";
  navigator.clipboard.writeText(text).then(() => {
    customAlert("✅  ইন্টারনেট সংযোগ প্রয়োজন। টেক্সট কপি হয়েছে। WhatsApp-এ পেস্ট করুন।");
    const whatsappURL = "https://wa.me/";
// 4 সেকেন্ড পরে Whatsapp ওপেন হবে
    setTimeout(function () {
    window.open(whatsappURL, "_blank");
}, 3800);

  }).catch(() => {

    customAlert("❌ টেক্সট কপি করা যায়নি!");

  });
}

function shareOnFacebook(button) {

  const box = button.closest(".item-box");
  const copyBlock = box.querySelector(".copy-text") || box.querySelector(".copy-block");

  if (!copyBlock) {
    customAlert("⚠️ কনটেন্ট খুঁজে পাওয়া যায়নি!");
    return;
  }

  const text = copyBlock.innerText + "\n\n📱 My Islam App";

  // ক্লিপবোর্ডে কপি
  navigator.clipboard.writeText(text).then(() => {

    customAlert("✅ টেক্সট কপি হয়েছে। Facebook apps ওপেন করে পেস্ট করুন। অথবা Facebook ওয়েবসাইট প্রথমবার ওপেন হলে  লগইন করুন এবং পেস্ট করুন।");

    // 4 সেকেন্ড পরে Facebook ওপেন হবে
    setTimeout(function () {
      window.open("https://www.facebook.com", "_blank");
    }, 3800);

  }).catch(() => {

    customAlert("❌ টেক্সট কপি করা যায়নি!");

  });

}

let searchResults = [];  // গ্লোবাল অ্যারে

// পেজ লোড হলে আগের সার্চ history ইনপুট ও ড্রপডাউন আপডেট
window.addEventListener('load', () => {
  const searchInput = document.getElementById("searchInput");
  const historyList = JSON.parse(localStorage.getItem('searchHistory') || "[]");

  if (historyList.length > 0) {
    searchInput.value = historyList[0]; // সর্বশেষ সার্চ দেখাবে
  }

  updateSearchHistoryDropdown(historyList);
});

// সার্চ হিস্ট্রি ড্রপডাউন আপডেট ফাংশন
function updateSearchHistoryDropdown(historyList) {
  let dropdown = document.getElementById("searchHistoryDropdown");
  const searchInput = document.getElementById("searchInput");
  let autoCloseTimer;

  if (!dropdown) {
    dropdown = document.createElement("div");
    dropdown.id = "searchHistoryDropdown";
    dropdown.style.border = "1px solid #ccc";
    dropdown.style.position = "absolute";
    dropdown.style.background = "#fff";
    dropdown.style.width = searchInput.offsetWidth + "px";
    dropdown.style.zIndex = "1000";
    dropdown.style.display = "none";
    dropdown.style.maxHeight = "150px";
    dropdown.style.overflowY = "auto";
    dropdown.style.top = (searchInput.offsetHeight + 2) + "px"; // সার্চ বক্সের নিচে
    dropdown.style.left = "0";
    searchInput.parentNode.style.position = "relative";
    searchInput.parentNode.appendChild(dropdown);
  }

  dropdown.innerHTML = "";
  historyList.forEach(query => {
    const item = document.createElement("div");
    item.textContent = query;
    item.style.padding = "5px";
    item.style.cursor = "pointer";
    item.addEventListener("click", () => {
      searchInput.value = query;
      dropdown.style.display = "none";
      handleSearchClick();
    });
    item.addEventListener("mouseover", () => item.style.background = "#f0f0f0");
    item.addEventListener("mouseout", () => item.style.background = "#fff");
    dropdown.appendChild(item);
  });

  // ড্রপডাউন দেখানো + টাইমার সেট
  function showDropdown() {
    if (historyList.length > 0) {
      dropdown.style.display = "block";
      clearTimeout(autoCloseTimer);
      autoCloseTimer = setTimeout(() => {
        dropdown.style.display = "none";
      }, 5000); // ৫ সেকেন্ড পর বন্ধ হবে
    }
  }

  // সার্চ বক্সে ফোকাস পেলেই আবার হিস্ট্রি দেখাবে
  searchInput.addEventListener("focus", showDropdown);

  // মোবাইল টাচ সাপোর্ট (টাচ করলে ফোকাস ইভেন্ট না হলে ও কাজ করবে)
  searchInput.addEventListener("touchstart", showDropdown);

  // ফোকাস হারালে সামান্য দেরিতে হাইড, যাতে ক্লিক ইভেন্ট কাজ করে
  searchInput.addEventListener("blur", () => {
    setTimeout(() => dropdown.style.display = "none", 200);
  });
}

function handleSearchClick() {
  const searchInput = document.getElementById("searchInput");
  const query = searchInput.value.toLowerCase().trim();
  const contentBox = document.getElementById("content-section");

  if (!query) return;

  // সার্চ হিস্ট্রি সেভ করা
  let historyList = JSON.parse(localStorage.getItem('searchHistory') || "[]");
  historyList = historyList.filter(item => item !== query); // ডুপ্লিকেট রিমুভ
  historyList.unshift(query); // নতুন সার্চ সামনে বসানো
  if (historyList.length > 3) historyList = historyList.slice(0, 3); // শেষ ৫টি রাখা
  localStorage.setItem('searchHistory', JSON.stringify(historyList));
  updateSearchHistoryDropdown(historyList);

  let allData = [];

  // সব ক্যাটাগরি একত্রিত করা
  [categoryDuas, amolData, ruqyahDuas, ayahCategories, hadithCategories, aqeedahTopics].forEach(data => {
    if (typeof data === "object") {
      for (const section in data) {
        const items = Array.isArray(data[section]) ? data[section] : Object.values(data[section]).flat();
        allData = allData.concat(items.map(i => ({ ...i, section })));
      }
    }
  });

  // heading অনুযায়ী ফিল্টার
  const results = allData.filter(item =>
    item.heading && item.heading.toLowerCase().includes(query)
  );

  searchResults = results;  // গ্লোবাল ভ্যারিয়েবল এ রাখলাম

  let html = `
    <div class="sticky-header">
      <div class="menu-title"> 🔍 ${englishToBanglaNumber(results.length)}টি মিলেছে
      </div>
    </div>
    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-right" onclick="clearContent()">🔙 বন্ধ করুন</button>
      </div>
    </div>
  `;

  if (results.length === 0) {
    html += `<div class="item-box"><p>❎ কিছুই পাওয়া যায়নি। <br>🔹 বানান পরিবর্তন করে লিখে আবার সার্চ করুন। যেমন - ওযু , সালাত</p></div>`;
  } else {
    results.forEach((item, index) => {
      html += `
        <div class="sub-box" onclick='showSearchItem(${index})'>
          🔸 ${item.heading}
        </div>
      `;
    });
  }

  contentBox.innerHTML = `<div class="content-box">${html}</div>`;
  contentBox.scrollIntoView({ behavior: "smooth" });
}

function showSearchItem(index) {
  const item = searchResults[index];
  if (!item) return;

  const duaList = searchResults.filter(i => i.audio);
  window.currentDuaList = duaList;
  window.duaNavEnabled = false;
  const audioIndex = duaList.indexOf(item);

  let html = `
    <div class="sticky-header">
      <div class="menu-title">🔍 খুঁজে পাওয়া কনটেন্ট</div>
      <div class="submenu-title"> ${item.heading}</div>
    </div>
    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-left" onclick="handleSearchClick()">↩️ পেছনে যান</button>
        <button class="button-right" onclick="clearContent()">🔙 বন্ধ করুন</button>
      </div>
    </div>

    <div class="item-box" id="dua-item-${audioIndex}">
      <div class="copy-text">
        ${item.note ? `<p class="note">${item.note}</p>` : ""}
        <h4 class="item-heading">${item.heading}</h4>
        <p class="arabic">${item.arabic}</p>
        <p class="transliteration">${item.transliteration}</p>
        <p class="translation">${item.translation}</p> 
        ${item.benefit ? `<p class="text2">${item.benefit}</p>` : ""}
        ${item.reference ? `<p class="reference">${item.reference}</p>` : ""}
      </div>
      <div class="button-row">
        <button onclick="copyText(this)">📋</button>
        <button onclick="shareOnFacebook(this)">
          <img src="facebook.png" alt="Share" class="share-icon">
        </button>
        <button onclick="shareOnWhatsApp(this)">
          <img src="whatsapp.jpg" alt="Share" class="share-icon">
        </button>
        <button onclick='addBookmarkFromSearch(${index})'>📌</button>
      ${
            item.audio
              ? `<button onclick="playDuaAudio(${audioIndex})">▶️</button>`
              : `<button onclick="alert('এই দোয়ার জন্য অডিও নেই।')">▶️</button>`
        }
      </div>
    </div>
  `;

  document.getElementById("content-section").innerHTML = `<div class="content-box">${html}</div>`;
  document.getElementById("content-section").scrollIntoView({ behavior: "smooth" });
}
function addBookmarkFromSearch(index) {
   const item = searchResults[index];
   if (!item) return;

   addBookmark(item);
}

function customAlert(message, duration = 5000) {
  let popup = document.createElement("div");
  popup.className = "toast-popup";
  popup.textContent = message;
  document.body.appendChild(popup);

  setTimeout(() => popup.classList.add("show"), 10);

  setTimeout(() => {
    popup.classList.remove("show");
    setTimeout(() => document.body.removeChild(popup), 500);
  }, duration);
}

function englishToBanglaNumber(input) {
    const banglaDigits = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    return input.toString().split('').map(d => banglaDigits[d] || d).join('');
  }

function showReferenceBox() {
  const contentBox = document.getElementById("content-section");

  const html = `
    <div class="sticky-header">
      <div class="menu-title">📚 রেফারেন্স তথ্য</div>
    </div>
    <div class="sticky-subheader">
      <div class="button-row">
        <button class="button-right" onclick="clearContent()">🔙 বন্ধ করুন</button>
      </div>
    </div>
    <div class="item-box">
      <p>
        তথ্যসূত্র:- যে সকল কোরআনের অনুবাদ, বিভিন্ন প্রকাশনীর হাদিস গ্রন্থ, বই এবং যে সকল উৎস থেকে সাহায্য নেওয়া হয়েছে।
      </p>
      <ul>
         <li>📖 কুরআন অনুবাদ ও তাফসির <br> 🔹মহিউদ্দিন খান, মুজিবুর রহমান, জহুরুল হক, বায়ান ফাউন্ডেশন, ইবনে কাসির, ফাতহুল মাজীদ </li>
        
<li>📜 হাদিস <br> 
          🔹তাওহীদ প্রকাশনী, ইসলামিক ফাউন্ডেশন, হাদিস একাডেমি, ইসলামিক সেন্টার, হোসাইন আল মাদানী, আলবানী একাডেমি           
        </li>
        
        <li>📚 বই <br>
          🔹 শব্দার্থে বিষয়ভিত্তিক দোয়া <br> 
          🔹 তথ্য ও দলিলে রাসূলুল্লাহর সালাত <br> 
          🔹 ধাপে ধাপে হজ্জ ও ওমরার দোয়া ও আমল <br> 
          (ডাঃ মোঃ মোস্তাফিজুর রহমান)<br>
          🔹 কোরআনের শব্দাবলি ( জোবায়ের আল মাহমুদ )
        </li>

<li>🧠 AI <br>
🔹ChatGPT <br>
🔹Claude<br>
🔹Grok<br>
🔹AI Google 
</li>

<li>📱Apps<br>
🔹Hisnul Muslim - Greentech Foundation<br>
🔹Al Quran - Greentech Foundation<br>
🔹Al Hadith - IRD Foundation <br>
🔹Dua & Ruqyah - IRD Foundation <br>
🔹Bangla Hadith - hadithbd.com<br>
🔹 Quran translations
 </li>
        
        <li>🌐 ওয়েব <br>
         🔹 <a href="https://ihadis.com" target="_blank">ihadis.com</a><br>         
         🔹 <a href="http://sunnah.com" target="_blank">sunnah.com</a><br>
          🔹 <a href="http://islamhouse.com" target="_blank">islamhouse.com</a><br>
          🔹 <a href="http://sirdap.wordpress.com" target="_blank">sirdap.wordpress.com</a><br>
          🔹 <a href="http://islamqa.info" target="_blank">islamqa.info</a>
        </li>
      </ul>
    </div>
  `;

  contentBox.innerHTML = `<div class="content-box">${html}</div>`;
  contentBox.scrollIntoView({ behavior: "smooth" });
}

//-----------
//টুলস//
//-----------

function loadToolsPage() {
  closeSidebar();
  const contentBox = document.getElementById('content-section');
  const html = `
    <div class="tools-page">
     <div class="close-btn" onclick="clearContent()"> ❎ </div>
      <h2 class="tools-title">🛠️ টুলস</h2>
      <div class="tools-grid">
        <button class="tool-card" onclick="loadInheritanceCalc()">
          <span class="tool-icon">⚖️</span>
          <span class="tool-name">উত্তরাধিকার ক্যালকুলেটর</span>
        </button>
        <button class="tool-card" onclick="loadZakatCalc()">
          <span class="tool-icon">💰</span>
          <span class="tool-name">যাকাত ক্যালকুলেটর</span>
        </button>
        <button class="tool-card" onclick="loadAgeConverter()">
          <span class="tool-icon">🎂</span>
          <span class="tool-name">Age Converter</span>
        </button>
        <button class="tool-card" onclick="loadDateConverter()">
          <span class="tool-icon">📅</span>
          <span class="tool-name">Date Converter</span>
        </button>
      </div>
    </div>
  `;
  contentBox.innerHTML = `<div class="content-box">${html}</div>`;
  contentBox.scrollIntoView({ behavior: "smooth" });
}

// =============================================
// উত্তরাধিকার ক্যালকুলেটর - ইসলামী ফারায়েজ
// হানাফি মাযহাব + Muslim Family Laws Ordinance 1961
// =============================================

// সহায়ক ফাংশন (গ্লোবাল)
function inh_gcd(a, b) { return b === 0 ? a : inh_gcd(b, a % b); }
function inh_lcm(a, b) { return (a * b) / inh_gcd(a, b); }

function formatTaka(amount) {
  if (isNaN(amount) || amount === undefined) return '০ টাকা';
  return String(Math.round(amount)).replace(/\d/g, function(d) {
    return ['০','১','২','৩','৪','৫','৬','৭','৮','৯'][d];
  }) + ' টাকা';
}

function toBengaliNum(n) {
  return String(n).replace(/[0-9]/g, function(d) {
    return ['০','১','২','৩','৪','৫','৬','৭','৮','৯'][d];
  });
}


// =============================================
// উত্তরাধিকার ক্যালকুলেটর v2
// =============================================

function loadInheritanceCalc() {
  closeSidebar();
  var contentBox = document.getElementById('content-section');
  var html =
    '<div class="tools-page">' +
    '<div class="close-btn" onclick="clearContent()"> ❎ </div>' +
    '<h2 class="tools-title">⚖️ উত্তরাধিকার ক্যালকুলেটর</h2>' +
    '<div class="tools-grid" style="grid-template-columns:1fr 1fr; gap:12px; margin-bottom:15px;">' +
      '<button class="tool-card" onclick="loadInheritanceForm()">' +
        '<span class="tool-icon">🧮</span><span class="tool-name">হিসাব করুন</span>' +
      '</button>' +
      '<button class="tool-card" onclick="loadInheritanceRules()">' +
        '<span class="tool-icon">📜</span><span class="tool-name">বণ্টনের বিধি</span>' +
      '</button>' +
    '</div>' +
    '<div style="text-align:center; margin-top:10px;">' +
      '<button class="random-button" onclick="loadToolsPage()" style="font-size:0.85rem;">🔙 টুলস মেনুতে ফিরুন</button>' +
    '</div></div>';
  contentBox.innerHTML = '<div class="content-box">' + html + '</div>';
  contentBox.scrollIntoView({ behavior: "smooth" });
}

function toggleSpouseFields() {
  var gender = document.querySelector('input[name="deceased_gender"]:checked').value;
  document.getElementById('wife_row').style.display = (gender === 'male') ? 'flex' : 'none';
  document.getElementById('husband_row').style.display = (gender === 'female') ? 'flex' : 'none';
}

function loadInheritanceForm() {
  var contentBox = document.getElementById('content-section');
  var html =
    '<div class="tools-page">' +
    '<div class="close-btn" onclick="clearContent()"> ❎ </div>' +
    '<div style="text-align:center; margin-top:15px;">' +
      '<button class="random-button" onclick="loadInheritanceCalc()" style="font-size:0.85rem;">🔙 পিছনে যান</button>' +
    '<h2 class="tools-title">🧮 উত্তরাধিকার হিসাব</h2>' +

    '<div class="calc-section">' +
      '<h3 class="calc-heading">📋 মৃত ব্যক্তির তথ্য</h3>' +
      '<div class="calc-row"><label>লিঙ্গ:</label>' +
        '<div class="radio-group">' +
          '<label><input type="radio" name="deceased_gender" value="male" checked onchange="toggleSpouseFields()"> পুরুষ</label>' +
          '<label><input type="radio" name="deceased_gender" value="female" onchange="toggleSpouseFields()"> মহিলা</label>' +
        '</div></div>' +
      '<div class="calc-row"><label>মৃত ব্যক্তির নাম (ঐচ্ছিক):</label>' +
        '<input type="text" id="deceased_name" placeholder="নাম লিখুন" class="calc-input" /></div>' +
    '</div>' +

    '<div class="calc-section">' +
      '<h3 class="calc-heading">💼 সম্পদের বিবরণ</h3>' +
      '<p class="calc-note">📌 যে সম্পদ আছে তা লিখুন, বাকিগুলো শূন্য রাখুন।</p>' +
      '<div class="calc-row"><label>নগদ অর্থ (টাকা):</label><input type="number" id="asset_cash" value="0" min="0" class="calc-input" /></div>' +
      '<div class="calc-row"><label>জমি (শতাংশ):</label><input type="number" id="asset_land_s" value="0" min="0" step="0.0001" class="calc-input" /></div>' +
      '<div class="calc-row"><label>জমি (একর):</label><input type="number" id="asset_land_a" value="0" min="0" step="0.000001" class="calc-input" /></div>' +
      '<div class="calc-row"><label>ফ্লাট / বাড়ি (বর্গফুট):</label><input type="number" id="asset_flat" value="0" min="0" class="calc-input" /></div>' +
      '<div class="calc-row"><label>স্বর্ণ (ভরি):</label><input type="number" id="asset_gold" value="0" min="0" step="0.0001" class="calc-input" /></div>' +
      '<div class="calc-row"><label>রুপা (ভরি):</label><input type="number" id="asset_silver" value="0" min="0" step="0.0001" class="calc-input" /></div>' +
      '<div class="calc-row"><label>অন্যান্য সম্পদ (টাকা):</label><input type="number" id="asset_other" value="0" min="0" class="calc-input" /></div>' +
      '<div class="calc-row"><label>অন্যান্যের বিবরণ:</label><input type="text" id="asset_other_label" placeholder="যেমন: দোকান, গাড়ি..." class="calc-input" /></div>' +
    '</div>' +

    '<div class="calc-section">' +
      '<h3 class="calc-heading">💑 স্বামী / স্ত্রী</h3>' +
      '<div class="calc-row" id="wife_row"><label>স্ত্রী সংখ্যা:</label>' +
        '<select id="num_wives" class="calc-select"><option value="0">নেই</option><option value="1">১ জন</option><option value="2">২ জন</option><option value="3">৩ জন</option><option value="4">৪ জন</option></select></div>' +
      '<div class="calc-row" id="husband_row" style="display:none;"><label>স্বামী:</label>' +
        '<select id="num_husbands" class="calc-select"><option value="0">নেই</option><option value="1">আছে</option></select></div>' +
    '</div>' +

    '<div class="calc-section">' +
      '<h3 class="calc-heading">👶 সন্তান</h3>' +
      '<div class="calc-row"><label>জীবিত পুত্র:</label><input type="number" id="num_sons" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>জীবিত কন্যা:</label><input type="number" id="num_daughters" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>মৃত পুত্রের পুত্র (নাতি):</label><input type="number" id="num_son_sons" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>মৃত পুত্রের কন্যা (নাতনি):</label><input type="number" id="num_son_daughters" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<p class="calc-note">📌 মৃত পুত্রের সন্তান MFLO 1961 অনুযায়ী অংশ পাবে।</p>' +
    '</div>' +

    '<div class="calc-section">' +
      '<h3 class="calc-heading">👨‍👩‍ পিতা-মাতা ও দাদা-দাদি</h3>' +
      '<div class="calc-row"><label>পিতা:</label><select id="has_father" class="calc-select"><option value="0">নেই</option><option value="1">আছে</option></select></div>' +
      '<div class="calc-row"><label>মাতা:</label><select id="has_mother" class="calc-select"><option value="0">নেই</option><option value="1">আছে</option></select></div>' +
      '<div class="calc-row"><label>দাদা (পিতার পিতা):</label><select id="has_grandfather" class="calc-select"><option value="0">নেই</option><option value="1">আছে</option></select></div>' +
      '<div class="calc-row"><label>দাদি / নানি:</label><select id="has_grandmother" class="calc-select"><option value="0">নেই</option><option value="1">আছে</option></select></div>' +
    '</div>' +

    '<div class="calc-section">' +
      '<h3 class="calc-heading">👫 ভাই-বোন</h3>' +
      '<div class="calc-row"><label>আপন ভাই:</label><input type="number" id="num_full_brothers" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>আপন বোন:</label><input type="number" id="num_full_sisters" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>বৈমাত্রেয় ভাই:</label><input type="number" id="num_paternal_brothers" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>বৈমাত্রেয় বোন:</label><input type="number" id="num_paternal_sisters" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>বৈপিত্রেয় ভাই:</label><input type="number" id="num_maternal_brothers" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>বৈপিত্রেয় বোন:</label><input type="number" id="num_maternal_sisters" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
    '</div>' +

    '<div class="calc-section">' +
      '<h3 class="calc-heading">🧔 চাচা / ভাতিজা (আসাবা)</h3>' +
      '<p class="calc-note">📌 উপরের কেউ না থাকলে এরা সম্পদ পাবে।</p>' +
      '<div class="calc-row"><label>আপন চাচা:</label><input type="number" id="num_paternal_uncles" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>বৈমাত্রেয় চাচা:</label><input type="number" id="num_half_uncles" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
      '<div class="calc-row"><label>ভাইয়ের পুত্র (ভাতিজা):</label><input type="number" id="num_nephews" value="0" min="0" max="20" class="calc-input-sm" /></div>' +
    '</div>' +

    '<div style="text-align:center; margin:20px 0;">' +
      '<button class="bookmark-button" onclick="calculateInheritance()" style="font-size:1rem; padding:12px 30px;">⚖️ হিসাব করুন</button>' +
    '</div>' +
    '<div id="inheritance_result"></div>' +
    '<div style="text-align:center; margin-top:15px;">' +
      '<button class="random-button" onclick="loadInheritanceCalc()" style="font-size:0.85rem;">🔙 পিছনে যান</button>' +
    '</div></div>';

  contentBox.innerHTML = '<div class="content-box">' + html + '</div>';
  contentBox.scrollIntoView({ behavior: "smooth" });
}

// =============================================
// সহায়ক ফাংশন
// =============================================
function inhGcd(a, b) { return b === 0 ? a : inhGcd(b, a % b); }

function inhToBn(n) {
  return String(n).replace(/[0-9]/g, function(d) {
    return ['০','১','২','৩','৪','৫','৬','৭','৮','৯'][parseInt(d)];
  });
}

function inhFmtMoney(v) {
  if (isNaN(v) || v === null) return '০';
  return inhToBn(Math.round(v));
}

function inhFmtNum(v, digits) {
  if (isNaN(v) || v === null) return '০';
  var rounded = parseFloat(v.toFixed(digits || 4));
  return inhToBn(rounded);
}

// ভগ্নাংশ সরলীকরণ
function inhSimplify(n, d) {
  if (n === 0) return [0, 1];
  var g = inhGcd(Math.abs(Math.round(n)), Math.abs(Math.round(d)));
  return [Math.round(n) / g, Math.round(d) / g];
}

// ভগ্নাংশ স্ট্রিং
function inhFracStr(n, d) {
  if (n === 0 || d === 0) return '০';
  var s = inhSimplify(n, d);
  if (s[1] === 1) return inhToBn(s[0]);
  return inhToBn(s[0]) + '/' + inhToBn(s[1]);
}

// =============================================
// মূল রো তৈরির helper
// =============================================
function inhMakeRow(name, fracVal, count, label) {
  return {
    name: name,
    fracVal: fracVal,      // 0 থেকে 1 এর মধ্যে decimal
    count: count || 1,
    label: label || ''
  };
}

// =============================================
// মূল ক্যালকুলেটর
// =============================================
function calculateInheritance() {
  var assets = {
    cash:        parseFloat(document.getElementById('asset_cash').value) || 0,
    land_s:      parseFloat(document.getElementById('asset_land_s').value) || 0,
    land_a:      parseFloat(document.getElementById('asset_land_a').value) || 0,
    flat:        parseFloat(document.getElementById('asset_flat').value) || 0,
    gold:        parseFloat(document.getElementById('asset_gold').value) || 0,
    silver:      parseFloat(document.getElementById('asset_silver').value) || 0,
    other:       parseFloat(document.getElementById('asset_other').value) || 0,
    other_label: document.getElementById('asset_other_label').value || 'অন্যান্য'
  };

  var deceasedName = document.getElementById('deceased_name').value || 'মৃত ব্যক্তি';

  var hasAnyAsset = assets.cash > 0 || assets.land_s > 0 || assets.land_a > 0 ||
                   assets.flat > 0 || assets.gold > 0 || assets.silver > 0 || assets.other > 0;
  if (!hasAnyAsset) { alert('অনুগ্রহ করে অন্তত একটি সম্পদের পরিমাণ লিখুন।'); return; }

  var gender = document.querySelector('input[name="deceased_gender"]:checked').value;

  var w = {
    wives:         gender === 'male'   ? (parseInt(document.getElementById('num_wives').value) || 0) : 0,
    husbands:      gender === 'female' ? (parseInt(document.getElementById('num_husbands').value) || 0) : 0,
    sons:          parseInt(document.getElementById('num_sons').value) || 0,
    daughters:     parseInt(document.getElementById('num_daughters').value) || 0,
    son_sons:      parseInt(document.getElementById('num_son_sons').value) || 0,
    son_daughters: parseInt(document.getElementById('num_son_daughters').value) || 0,
    father:        parseInt(document.getElementById('has_father').value) || 0,
    mother:        parseInt(document.getElementById('has_mother').value) || 0,
    grandfather:   parseInt(document.getElementById('has_grandfather').value) || 0,
    grandmother:   parseInt(document.getElementById('has_grandmother').value) || 0,
    full_brothers: parseInt(document.getElementById('num_full_brothers').value) || 0,
    full_sisters:  parseInt(document.getElementById('num_full_sisters').value) || 0,
    pat_brothers:  parseInt(document.getElementById('num_paternal_brothers').value) || 0,
    pat_sisters:   parseInt(document.getElementById('num_paternal_sisters').value) || 0,
    mat_brothers:  parseInt(document.getElementById('num_maternal_brothers').value) || 0,
    mat_sisters:   parseInt(document.getElementById('num_maternal_sisters').value) || 0,
    uncles:        parseInt(document.getElementById('num_paternal_uncles').value) || 0,
    half_uncles:   parseInt(document.getElementById('num_half_uncles').value) || 0,
    nephews:       parseInt(document.getElementById('num_nephews').value) || 0
  };

  var hasMaleDesc = w.sons > 0 || w.son_sons > 0;
  var hasDesc = hasMaleDesc || w.daughters > 0 || w.son_daughters > 0;
  var notes = [];

  // =============================================
  // প্রতিটি ওয়ারিশের অংশ নির্ধারণ (decimal fraction)
  // =============================================

  // নির্দিষ্ট অংশ (fixed shares) — decimal আকারে
  var fixed = {}; // name → fracVal

  // স্বামী
  if (w.husbands > 0) fixed['স্বামী'] = hasDesc ? 0.25 : 0.5;

  // স্ত্রী
  if (w.wives > 0) fixed['স্ত্রী'] = hasDesc ? 0.125 : 0.25;

  // পিতা (নির্দিষ্ট অংশ — আসাবা আলাদা)
  if (w.father && hasMaleDesc) fixed['পিতা'] = 1/6;

  // দাদা (পিতা না থাকলে, নির্দিষ্ট অংশ)
  if (w.grandfather && !w.father && hasMaleDesc) fixed['দাদা'] = 1/6;

  // মাতা
  var sibCount = w.full_brothers + w.full_sisters + w.pat_brothers + w.pat_sisters + w.mat_brothers + w.mat_sisters;
  var motherResidualThird = false;
  if (w.mother) {
    if (hasDesc || sibCount >= 2) {
      fixed['মাতা'] = 1/6;
    } else if (w.husbands > 0 || w.wives > 0) {
      motherResidualThird = true; // পরে আলাদা হিসাব
    } else {
      fixed['মাতা'] = 1/3;
    }
  }

  // দাদি/নানি
  if (w.grandmother && !w.mother && !w.father) fixed['দাদি/নানি'] = 1/6;

  // কন্যা (পুত্র না থাকলে নির্দিষ্ট)
  var dauFixedShare = 0;
  if (w.daughters > 0 && !hasMaleDesc) {
    dauFixedShare = (w.daughters === 1) ? 0.5 : (2/3);
    fixed['কন্যা'] = dauFixedShare;
  }

  // পুত্রের কন্যা
  var sonDauFixed = 0;
  var sonDauBlocked = false;
  if (w.son_daughters > 0 && w.sons === 0 && w.son_sons === 0) {
    if (w.daughters === 0) {
      sonDauFixed = (w.son_daughters === 1) ? 0.5 : (2/3);
      fixed['পুত্রের কন্যা'] = sonDauFixed;
    } else if (w.daughters === 1) {
      sonDauFixed = 1/6;
      fixed['পুত্রের কন্যা'] = sonDauFixed;
    } else {
      sonDauBlocked = true;
      notes.push('⚠️ একাধিক কন্যা থাকায় পুত্রের কন্যা (নাতনি) বঞ্চিত।');
    }
  }

  // বৈপিত্রেয় ভাই/বোন
  var matBlocked = hasDesc || w.father || w.grandfather;
  if (!matBlocked && (w.mat_brothers + w.mat_sisters > 0)) {
    var matCount = w.mat_brothers + w.mat_sisters;
    var matShare = matCount === 1 ? 1/6 : 1/3;
    fixed['বৈপিত্রেয় ভাই/বোন'] = matShare;
  } else if (matBlocked && (w.mat_brothers + w.mat_sisters > 0)) {
    notes.push('⚠️ সন্তান বা পিতা/দাদা থাকায় বৈপিত্রেয় ভাই-বোন বঞ্চিত।');
  }

  // =============================================
  // আউল চেক
  // =============================================
  var fixedSum = 0;
  for (var key in fixed) fixedSum += fixed[key];
  var isAwl = fixedSum > 1.0001;
  if (isAwl) {
    // সকলের অংশ আনুপাতিক হারে কমাই
    for (var k in fixed) fixed[k] = fixed[k] / fixedSum;
    notes.push('ℹ️ আউল নীতি প্রযোজ্য: সকলের অংশ আনুপাতিক হারে হ্রাস পেয়েছে।');
  }

  // মাতার অবশিষ্টের ১/৩ (আউলের পরে)
  if (motherResidualThird) {
    var spouseShare = (fixed['স্বামী'] || 0) + (fixed['স্ত্রী'] || 0);
    fixed['মাতা'] = (1 - spouseShare) / 3;
  }

  // =============================================
  // রেজাল্ট রো তৈরি (fixed sharers)
  // =============================================
  var resultRows = [];

  // স্বামী
  if (fixed['স্বামী'] !== undefined) {
    resultRows.push(inhMakeRow('স্বামী', fixed['স্বামী'], 1,
      hasDesc ? '১/৪' : '১/২'));
  }

  // স্ত্রী
  if (fixed['স্ত্রী'] !== undefined) {
    var wfv = fixed['স্ত্রী'];
    var wlbl = hasDesc ? '১/৮' : '১/৪';
    if (w.wives > 1) wlbl += ' (একত্রে)';
    resultRows.push(inhMakeRow('স্ত্রী (' + inhToBn(w.wives) + ' জন)', wfv, w.wives, wlbl));
  }

  // পিতা (শুধু নির্দিষ্ট অংশ — আসাবা পরে যোগ হবে)
  if (fixed['পিতা'] !== undefined) {
    resultRows.push(inhMakeRow('পিতা', fixed['পিতা'], 1, '১/৬'));
  }

  // দাদা
  if (fixed['দাদা'] !== undefined) {
    resultRows.push(inhMakeRow('দাদা', fixed['দাদা'], 1, '১/৬'));
  }

  // মাতা
  if (fixed['মাতা'] !== undefined) {
    var mlbl = motherResidualThird ? 'অবশিষ্টের ১/৩' : (fixed['মাতা'] === 1/6 ? '১/৬' : '১/৩');
    resultRows.push(inhMakeRow('মাতা', fixed['মাতা'], 1, mlbl));
  }

  // দাদি/নানি
  if (fixed['দাদি/নানি'] !== undefined) {
    resultRows.push(inhMakeRow('দাদি/নানি', fixed['দাদি/নানি'], 1, '১/৬'));
  }

  // কন্যা (নির্দিষ্ট, পুত্র নেই)
  if (fixed['কন্যা'] !== undefined && !hasMaleDesc) {
    var dlbl = w.daughters === 1 ? '১/২' : '২/৩ (একত্রে)';
    resultRows.push(inhMakeRow('কন্যা (' + inhToBn(w.daughters) + ' জন)', fixed['কন্যা'], w.daughters, dlbl));
  }

  // পুত্রের কন্যা
  if (fixed['পুত্রের কন্যা'] !== undefined) {
    var sdlbl = w.daughters === 1 ? '১/৬ (একত্রে)' : (w.son_daughters === 1 ? '১/২' : '২/৩ (একত্রে)');
    resultRows.push(inhMakeRow('পুত্রের কন্যা/নাতনি (' + inhToBn(w.son_daughters) + ' জন)', fixed['পুত্রের কন্যা'], w.son_daughters, sdlbl));
  }

  // বৈপিত্রেয় ভাই/বোন
  if (fixed['বৈপিত্রেয় ভাই/বোন'] !== undefined) {
    var matTotal2 = w.mat_brothers + w.mat_sisters;
    var matFv = fixed['বৈপিত্রেয় ভাই/বোন'];
    var matLbl = matTotal2 === 1 ? '১/৬' : '১/৩ (একত্রে সমান)';
    if (w.mat_brothers > 0 && w.mat_sisters > 0) {
      // ভাই-বোন উভয় থাকলে সমান ভাগ
      var bFv = matFv * w.mat_brothers / matTotal2;
      var sFv = matFv * w.mat_sisters / matTotal2;
      resultRows.push(inhMakeRow('বৈপিত্রেয় ভাই (' + inhToBn(w.mat_brothers) + ' জন)', bFv, w.mat_brothers, matLbl));
      resultRows.push(inhMakeRow('বৈপিত্রেয় বোন (' + inhToBn(w.mat_sisters) + ' জন)', sFv, w.mat_sisters, matLbl));
    } else if (w.mat_brothers > 0) {
      resultRows.push(inhMakeRow('বৈপিত্রেয় ভাই (' + inhToBn(w.mat_brothers) + ' জন)', matFv, w.mat_brothers, matLbl));
    } else {
      resultRows.push(inhMakeRow('বৈপিত্রেয় বোন (' + inhToBn(w.mat_sisters) + ' জন)', matFv, w.mat_sisters, matLbl));
    }
  }

  // =============================================
  // অবশিষ্ট (আসাবা) হিসাব
  // =============================================
  var distributed = 0;
  for (var ri = 0; ri < resultRows.length; ri++) distributed += resultRows[ri].fracVal;
  var remaining = 1 - distributed;
  if (remaining < 0) remaining = 0;

  // পুত্র ও কন্যা আসাবা (ভাই:বোন = ২:১)
  if (remaining > 0.0001 && (w.sons > 0 || w.daughters > 0 || w.son_sons > 0 || w.son_daughters > 0)) {
    var parts = w.sons * 2 + w.daughters * 1 + w.son_sons * 2 + w.son_daughters * 1;
    if (parts > 0) {
      var pp = remaining / parts;
      if (w.sons > 0) {
        resultRows.push(inhMakeRow(
          'পুত্র (' + inhToBn(w.sons) + ' জন)',
          pp * 2 * w.sons, w.sons, 'অবশিষ্ট (পুত্র = কন্যার দ্বিগুণ)'));
      }
      if (w.daughters > 0 && hasMaleDesc) {
        resultRows.push(inhMakeRow(
          'কন্যা (' + inhToBn(w.daughters) + ' জন)',
          pp * 1 * w.daughters, w.daughters, 'অবশিষ্ট (কন্যা = পুত্রের অর্ধেক)'));
      }
      if (w.son_sons > 0) {
        resultRows.push(inhMakeRow(
          'মৃত পুত্রের পুত্র/নাতি (' + inhToBn(w.son_sons) + ' জন)',
          pp * 2 * w.son_sons, w.son_sons, 'অবশিষ্ট — MFLO 1961'));
      }
      if (w.son_daughters > 0 && !sonDauFixed && !sonDauBlocked) {
        resultRows.push(inhMakeRow(
          'মৃত পুত্রের কন্যা/নাতনি (' + inhToBn(w.son_daughters) + ' জন)',
          pp * 1 * w.son_daughters, w.son_daughters, 'অবশিষ্ট — MFLO 1961'));
      }
      remaining = 0;
    }
  }

  // পিতা আসাবা (পুত্র নেই কিন্তু কন্যা আছে বা সবাই নেই)
  if (remaining > 0.0001 && w.father && !hasMaleDesc) {
    var fRow = null;
    for (var fi = 0; fi < resultRows.length; fi++) {
      if (resultRows[fi].name === 'পিতা') { fRow = resultRows[fi]; break; }
    }
    if (fRow) {
      fRow.fracVal += remaining;
      fRow.label = hasDesc ? '১/৬ + অবশিষ্ট' : 'অবশিষ্ট সব';
    } else {
      resultRows.push(inhMakeRow('পিতা', remaining, 1, 'অবশিষ্ট সব'));
    }
    remaining = 0;
  }

  // দাদা আসাবা
  if (remaining > 0.0001 && w.grandfather && !w.father && !hasMaleDesc) {
    var gfRow = null;
    for (var gfi = 0; gfi < resultRows.length; gfi++) {
      if (resultRows[gfi].name === 'দাদা') { gfRow = resultRows[gfi]; break; }
    }
    if (gfRow) {
      gfRow.fracVal += remaining;
      gfRow.label = hasDesc ? '১/৬ + অবশিষ্ট' : 'অবশিষ্ট সব';
    } else {
      resultRows.push(inhMakeRow('দাদা', remaining, 1, 'অবশিষ্ট সব'));
    }
    remaining = 0;
  }

  // ভাই-বোন আসাবা
  var sibBlocker = hasDesc || w.father || w.grandfather;
  if (!sibBlocker && remaining > 0.0001) {
    var useFull = (w.full_brothers + w.full_sisters) > 0;
    var bCnt = useFull ? w.full_brothers : w.pat_brothers;
    var sCnt = useFull ? w.full_sisters : w.pat_sisters;
    var bLbl = useFull ? 'আপন ভাই' : 'বৈমাত্রেয় ভাই';
    var sLbl = useFull ? 'আপন বোন' : 'বৈমাত্রেয় বোন';

    if (!useFull && (w.full_brothers + w.full_sisters) > 0)
      notes.push('⚠️ আপন ভাই-বোন থাকায় বৈমাত্রেয় ভাই-বোন বঞ্চিত।');

    if (bCnt > 0 || sCnt > 0) {
      var bsTotal = bCnt * 2 + sCnt * 1;
      if (bsTotal > 0) {
        var bsPP = remaining / bsTotal;
        if (bCnt > 0) resultRows.push(inhMakeRow(bLbl + ' (' + inhToBn(bCnt) + ' জন)', bsPP * 2 * bCnt, bCnt, 'অবশিষ্ট (ভাই = বোনের দ্বিগুণ)'));
        if (sCnt > 0) resultRows.push(inhMakeRow(sLbl + ' (' + inhToBn(sCnt) + ' জন)', bsPP * 1 * sCnt, sCnt, 'অবশিষ্ট (বোন = ভাইয়ের অর্ধেক)'));
        remaining = 0;
      }
    }
  } else if (sibBlocker && (w.full_brothers + w.full_sisters + w.pat_brothers + w.pat_sisters > 0)) {
    notes.push('⚠️ সন্তান বা পিতা/দাদা থাকায় ভাই-বোন বঞ্চিত।');
  }

  // চাচা/ভাতিজা আসাবা
  var uncleBlocker = hasDesc || w.father || w.grandfather ||
    w.full_brothers > 0 || w.full_sisters > 0 || w.pat_brothers > 0 || w.pat_sisters > 0;
  if (!uncleBlocker && remaining > 0.0001) {
    var uName = '', uCnt = 0;
    if (w.uncles > 0)      { uName = 'আপন চাচা'; uCnt = w.uncles; }
    else if (w.half_uncles > 0) { uName = 'বৈমাত্রেয় চাচা'; uCnt = w.half_uncles; }
    else if (w.nephews > 0) { uName = 'ভাতিজা'; uCnt = w.nephews; }
    if (uCnt > 0) {
      resultRows.push(inhMakeRow(uName + ' (' + inhToBn(uCnt) + ' জন)', remaining, uCnt, 'অবশিষ্ট (সমান ভাগ)'));
      remaining = 0;
    }
  } else if (uncleBlocker && (w.uncles + w.half_uncles + w.nephews > 0)) {
    notes.push('⚠️ নিকটতর ওয়ারিশ থাকায় চাচা/ভাতিজা বঞ্চিত।');
  }

  // =============================================
  // রদ নীতি
  // =============================================
  var totalDist = 0;
  for (var tdi = 0; tdi < resultRows.length; tdi++) totalDist += resultRows[tdi].fracVal;
  var finalRem = 1 - totalDist;
  var hasAsabaPresent = remaining < 0.0001; // আসাবা নিয়েছে

  if (finalRem > 0.01 && !hasAsabaPresent && resultRows.length > 0) {
    var raddBase = 0;
    for (var rdi = 0; rdi < resultRows.length; rdi++) {
      if (resultRows[rdi].name.indexOf('স্বামী') < 0 && resultRows[rdi].name.indexOf('স্ত্রী') < 0) {
        raddBase += resultRows[rdi].fracVal;
      }
    }
    if (raddBase > 0.001) {
      var raddF = (raddBase + finalRem) / raddBase;
      for (var rri = 0; rri < resultRows.length; rri++) {
        if (resultRows[rri].name.indexOf('স্বামী') < 0 && resultRows[rri].name.indexOf('স্ত্রী') < 0) {
          resultRows[rri].fracVal *= raddF;
          resultRows[rri].label += ' (রদ)';
        }
      }
      notes.push('ℹ️ রদ নীতি প্রযোজ্য: আসাবা না থাকায় অবশিষ্ট আনুপাতিক হারে বৃদ্ধি পেয়েছে।');
    }
  }

  // ফলাফল সংরক্ষণ
  window._inhRows = resultRows;
  window._inhAssets = assets;
  window._inhName = deceasedName;
  window._inhNotes = notes;

  inhShowResult();
}

// =============================================
// রেজাল্ট দেখানো
// =============================================
function inhShowResult() {
  var rows = window._inhRows;
  var assets = window._inhAssets;
  var dName = window._inhName;
  var notes = window._inhNotes;

  var cols = [];
  if (assets.cash > 0)   cols.push({ key:'cash',   label:'নগদ (টাকা)',      fmt:function(v){ return inhFmtMoney(v) + ' ৳'; } });
  if (assets.land_s > 0) cols.push({ key:'land_s', label:'জমি (শতাংশ)',     fmt:function(v){ return inhFmtNum(v, 4); } });
  if (assets.land_a > 0) cols.push({ key:'land_a', label:'জমি (একর)',        fmt:function(v){ return inhFmtNum(v, 6); } });
  if (assets.flat > 0)   cols.push({ key:'flat',   label:'ফ্লাট (বর্গফুট)', fmt:function(v){ return inhFmtNum(v, 2); } });
  if (assets.gold > 0)   cols.push({ key:'gold',   label:'স্বর্ণ (ভরি)',    fmt:function(v){ return inhFmtNum(v, 4); } });
  if (assets.silver > 0) cols.push({ key:'silver', label:'রুপা (ভরি)',      fmt:function(v){ return inhFmtNum(v, 4); } });
  if (assets.other > 0)  cols.push({ key:'other',  label:assets.other_label, fmt:function(v){ return inhFmtMoney(v) + ' ৳'; } });

  // হেডার
  var thead = '<tr><th>ওয়ারিশ</th><th>অংশ</th>';
  for (var ci = 0; ci < cols.length; ci++) thead += '<th>' + cols[ci].label + '</th>';
  thead += '</tr>';

  // রো
  var tbody = '';
  for (var ri = 0; ri < rows.length; ri++) {
    var r = rows[ri];
    if (!r || r.fracVal === undefined) continue;

    // ভগ্নাংশ নির্ধারণ — ১২০ দিয়ে গুণ করে সরলীকরণ
    var baseN = Math.round(r.fracVal * 120);
    var baseD = 120;
    var fs = inhSimplify(baseN, baseD);
    var fracDisplay = inhFracStr(fs[0], fs[1]);

    tbody += '<tr>';
    tbody += '<td>' + r.name + '</td>';
    tbody += '<td class="fraction-cell"><strong>' + fracDisplay + '</strong>';
    if (r.label) tbody += '<br><small style="color:#888; font-size:0.72rem;">' + r.label + '</small>';
    tbody += '</td>';

    for (var ci2 = 0; ci2 < cols.length; ci2++) {
      var assetVal = assets[cols[ci2].key] * r.fracVal;
      tbody += '<td class="amount-cell">' + cols[ci2].fmt(assetVal) + '</td>';
    }
    tbody += '</tr>';
  }

  // মোট রো
  var tfoot = '<tr class="total-row"><td colspan="2"><strong>মোট সম্পদ</strong></td>';
  for (var ci3 = 0; ci3 < cols.length; ci3++) {
    tfoot += '<td class="amount-cell"><strong>' + cols[ci3].fmt(assets[cols[ci3].key]) + '</strong></td>';
  }
  tfoot += '</tr>';

  // নোট
  var notesHtml = '';
  if (notes.length > 0) {
    notesHtml = '<div class="result-notes">';
    for (var ni = 0; ni < notes.length; ni++) notesHtml += '<p class="result-note">' + notes[ni] + '</p>';
    notesHtml += '</div>';
  }

  var html =
    '<div class="result-box">' +
    '<h3 class="result-title">📊 হিসাবের ফলাফল</h3>' +
    '<div class="result-summary"><strong>মৃত ব্যক্তি:</strong> ' + dName + '</div>' +
    '<div class="result-table-wrapper">' +
    '<table class="result-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody><tfoot>' + tfoot + '</tfoot></table>' +
    '</div>' +
    notesHtml +
    '<p class="result-disclaimer">⚠️ জমির ক্ষেত্রে দশমিকের পর ৪-৬ ঘর দেখুন। চূড়ান্ত সিদ্ধান্তে আলেম বা আইনজীবীর পরামর্শ নিন।</p>' +
     '<div style="text-align:center; margin-top:14px;">' +
      '<button class="bookmark-button" onclick="inhShareResult()" style="margin:5px; font-size:0.88rem; padding:9px 18px;">📋 কপি করুন</button>' +
'<button class="bookmark-button" onclick="inhPrintResult()" style="margin:5px; font-size:0.88rem; padding:9px 18px;">📋 সনদ দেখুন</button>' +
'</div></div>'

  document.getElementById('inheritance_result').innerHTML = html;
  document.getElementById('inheritance_result').scrollIntoView({ behavior: "smooth" });
}

// =============================================
// শেয়ার ফাংশন (Android native share)
// =============================================
function inhShareResult() {
  var rows = window._inhRows;
  var assets = window._inhAssets;
  var dName = window._inhName;
  var notes = window._inhNotes;

  var now = new Date();
  var dateStr = now.getDate() + '/' + (now.getMonth()+1) + '/' + now.getFullYear();

  // টেক্সট ফরম্যাটে সনদ তৈরি
  var txt = '';
  txt += '⚖️ উত্তরাধিকার সনদ\n';
  txt += 'মুসলিম ফারায়েজ আইন অনুযায়ী\n';
  txt += '─────────────────────\n';
  txt += '👤 মৃত ব্যক্তি: ' + dName + '\n';
  txt += '📅 তারিখ: ' + dateStr + '\n';
  txt += '─────────────────────\n\n';

  // সম্পদের তালিকা
  txt += '💼 মোট সম্পদ:\n';
  if (assets.cash > 0)   txt += '  • নগদ: ' + inhFmtMoney(assets.cash) + ' টাকা\n';
  if (assets.land_s > 0) txt += '  • জমি: ' + inhFmtNum(assets.land_s, 4) + ' শতাংশ\n';
  if (assets.land_a > 0) txt += '  • জমি: ' + inhFmtNum(assets.land_a, 6) + ' একর\n';
  if (assets.flat > 0)   txt += '  • ফ্লাট: ' + inhFmtNum(assets.flat, 2) + ' বর্গফুট\n';
  if (assets.gold > 0)   txt += '  • স্বর্ণ: ' + inhFmtNum(assets.gold, 4) + ' ভরি\n';
  if (assets.silver > 0) txt += '  • রুপা: ' + inhFmtNum(assets.silver, 4) + ' ভরি\n';
  if (assets.other > 0)  txt += '  • ' + assets.other_label + ': ' + inhFmtMoney(assets.other) + ' টাকা\n';
  txt += '\n📊 বণ্টনের বিবরণ:\n';
  txt += '─────────────────────\n';

  for (var ri = 0; ri < rows.length; ri++) {
    var r = rows[ri];
    if (!r || r.fracVal === undefined) continue;
    var bN = Math.round(r.fracVal * 120);
    var fs = inhSimplify(bN, 120);
    txt += '🔹 ' + r.name + '\n';
    txt += '   অংশ: ' + inhFracStr(fs[0], fs[1]) + '\n';
    if (assets.cash > 0)   txt += '   নগদ: ' + inhFmtMoney(assets.cash * r.fracVal) + ' ৳\n';
    if (assets.land_s > 0) txt += '   জমি: ' + inhFmtNum(assets.land_s * r.fracVal, 4) + ' শতাংশ\n';
    if (assets.land_a > 0) txt += '   জমি: ' + inhFmtNum(assets.land_a * r.fracVal, 6) + ' একর\n';
    if (assets.flat > 0)   txt += '   ফ্লাট: ' + inhFmtNum(assets.flat * r.fracVal, 2) + ' বর্গফুট\n';
    if (assets.gold > 0)   txt += '   স্বর্ণ: ' + inhFmtNum(assets.gold * r.fracVal, 4) + ' ভরি\n';
    if (assets.silver > 0) txt += '   রুপা: ' + inhFmtNum(assets.silver * r.fracVal, 4) + ' ভরি\n';
    if (assets.other > 0)  txt += '   ' + assets.other_label + ': ' + inhFmtMoney(assets.other * r.fracVal) + ' ৳\n';
    txt += '\n';
  }

  if (notes && notes.length > 0) {
    txt += '📌 বিশেষ নোট:\n';
    for (var ni = 0; ni < notes.length; ni++) {
      txt += notes[ni] + '\n';
    }
    txt += '\n';
  }

  txt += '─────────────────────\n';
  txt += '⚠️ এই সনদ শিক্ষামূলক উদ্দেশ্যে।\n';
  txt += 'চূড়ান্ত সিদ্ধান্তে আলেম বা আইনজীবীর পরামর্শ নিন।\n';
  txt += '📱 My Islam App';

  // navigator.share চেষ্টা করি
  if (navigator.share) {
    navigator.share({
      title: '⚖️ উত্তরাধিকার সনদ — ' + dName,
      text: txt
    }).catch(function(err) {
      // share বাতিল হলে কিছু করার নেই
    });
  } else {
    // share API না থাকলে — টেক্সট কপি করার অপশন
    inhShowSanadText(txt);
  }
}

// navigator.share না থাকলে — সনদ টেক্সট দেখাই
function inhShowSanadText(txt) {
  var box = document.getElementById('inheritance_result');
  var existing = box.innerHTML;

  var sanadDiv = document.getElementById('inh_sanad_text');
  if (sanadDiv) {
    sanadDiv.style.display = sanadDiv.style.display === 'none' ? 'block' : 'none';
    return;
  }

  var extraHtml =
    '<div id="inh_sanad_text" style="margin-top:14px; background:#f9fdf9; border:1px solid #a5d6a7; border-radius:10px; padding:14px;">' +
      '<h4 style="color:#2c7a4b; margin:0 0 8px 0; font-size:0.9rem;">📋 সনদ টেক্সট — কপি করুন</h4>' +
      '<textarea id="inh_sanad_textarea" rows="15" readonly ' +
        'style="width:100%; font-size:0.75rem; font-family:monospace; border:1px solid #ccc; border-radius:6px; padding:8px; resize:none; background:white;">' +
        txt.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') +
      '</textarea>' +
      '<div style="text-align:center; margin-top:8px;">' +
        '<button class="bookmark-button" onclick="inhCopyText()" style="font-size:0.85rem; padding:8px 16px;">📋 কপি করুন</button>' +
      '</div>' +
    '</div>';

  box.innerHTML += extraHtml;
  document.getElementById('inh_sanad_text').scrollIntoView({ behavior:'smooth' });
}

function inhCopyText() {
  var ta = document.getElementById('inh_sanad_textarea');
  if (!ta) return;
  ta.select();
  try {
    document.execCommand('copy');
    alert('✅ কপি হয়েছে! এখন যেকোনো জায়গায় পেস্ট করুন।');
  } catch(e) {
    alert('কপি করতে পারেনি। হাত দিয়ে সিলেক্ট করে কপি করুন।');
  }
}

function inhPrintResult() {
  var rows = window._inhRows;
  var assets = window._inhAssets;
  var dName = window._inhName;
  var notes = window._inhNotes;

  var cols = [];
  if (assets.cash > 0)   cols.push({ key:'cash',   label:'নগদ (টাকা)',      fmt:function(v){ return inhFmtMoney(v) + ' ৳'; } });
  if (assets.land_s > 0) cols.push({ key:'land_s', label:'জমি (শতাংশ)',     fmt:function(v){ return inhFmtNum(v, 4); } });
  if (assets.land_a > 0) cols.push({ key:'land_a', label:'জমি (একর)',        fmt:function(v){ return inhFmtNum(v, 6); } });
  if (assets.flat > 0)   cols.push({ key:'flat',   label:'ফ্লাট (বর্গফুট)', fmt:function(v){ return inhFmtNum(v, 2); } });
  if (assets.gold > 0)   cols.push({ key:'gold',   label:'স্বর্ণ (ভরি)',    fmt:function(v){ return inhFmtNum(v, 4); } });
  if (assets.silver > 0) cols.push({ key:'silver', label:'রুপা (ভরি)',      fmt:function(v){ return inhFmtNum(v, 4); } });
  if (assets.other > 0)  cols.push({ key:'other',  label:assets.other_label, fmt:function(v){ return inhFmtMoney(v) + ' ৳'; } });

  var now = new Date();
  var dateStr = now.getDate() + '/' + (now.getMonth()+1) + '/' + now.getFullYear();

  var th = '<th>ওয়ারিশ</th><th>অংশ</th>';
  for (var ci = 0; ci < cols.length; ci++) th += '<th>' + cols[ci].label + '</th>';

  var tr = '';
  for (var ri = 0; ri < rows.length; ri++) {
    var r = rows[ri];
    if (!r || r.fracVal === undefined) continue;
    var bN = Math.round(r.fracVal * 120), bD = 120;
    var fs = inhSimplify(bN, bD);
    tr += '<tr><td>' + r.name + '</td><td style="text-align:center;font-weight:bold;">' + inhFracStr(fs[0], fs[1]) + '</td>';
    for (var ci2 = 0; ci2 < cols.length; ci2++) tr += '<td style="text-align:right;">' + cols[ci2].fmt(assets[cols[ci2].key] * r.fracVal) + '</td>';
    tr += '</tr>';
  }

  var tfr = '<tr style="font-weight:bold;background:#e8f5e9;"><td>মোট সম্পদ</td><td>—</td>';
  for (var ci3 = 0; ci3 < cols.length; ci3++) tfr += '<td style="text-align:right;">' + cols[ci3].fmt(assets[cols[ci3].key]) + '</td>';
  tfr += '</tr>';

  var notesP = '';
  for (var ni = 0; ni < notes.length; ni++) notesP += '<p style="font-size:11px;color:#555;margin:3px 0;">' + notes[ni] + '</p>';

  // পুরো পেজ ওভারলে হিসেবে দেখানো
  var overlay = document.getElementById('inh-sanad-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'inh-sanad-overlay';
    document.body.appendChild(overlay);
  }

  overlay.style.cssText =
    'position:fixed;top:0;left:0;width:100%;height:100%;' +
    'background:white;z-index:99999;overflow-y:auto;' +
    'font-family:Arial,sans-serif;font-size:13px;color:#222;padding:20px;box-sizing:border-box;';

  overlay.innerHTML =
    '<h2 style="text-align:center;color:#2c7a4b;margin-bottom:2px;">⚖️ উত্তরাধিকার সনদ</h2>' +
    '<p style="text-align:center;color:#666;font-size:11px;margin-bottom:14px;">মুসলিম ফারায়েজ আইন অনুযায়ী সম্পদ বণ্টন</p>' +

    '<div style="display:flex;justify-content:space-between;font-size:11px;color:#555;margin-bottom:10px;border-bottom:1px solid #ddd;padding-bottom:6px;">' +
      '<span><strong>মৃত ব্যক্তি:</strong> ' + dName + '</span>' +
      '<span><strong>তারিখ:</strong> ' + dateStr + '</span>' +
    '</div>' +

    '<div style="overflow-x:auto;">' +
      '<table style="width:100%;border-collapse:collapse;margin-top:8px;">' +
        '<thead><tr style="background:#2c7a4b;color:#fff;">' + th + '</tr></thead>' +
        '<tbody>' + tr + '</tbody>' +
        '<tfoot>' + tfr + '</tfoot>' +
      '</table>' +
    '</div>' +

    (notesP ?
      '<div style="margin-top:10px;padding:8px 10px;background:#fff8e1;border-radius:6px;border:1px solid #ffe082;">' +
        notesP +
      '</div>'
    : '') +

    '<p style="font-size:10px;color:#999;text-align:center;margin-top:12px;border-top:1px solid #eee;padding-top:8px;">' +
      '⚠️ এই সনদ শিক্ষামূলক উদ্দেশ্যে। চূড়ান্ত সিদ্ধান্তে বিশেষজ্ঞ আলেম বা আইনজীবীর পরামর্শ নিন।  প্রয়োজনে স্ক্রিনশট নিন। <br>📱 My Islam App' +
    '</p>' +

    '<div style="text-align:center;margin-top:14px;">' +
      '<button onclick="document.getElementById(\'inh-sanad-overlay\').style.display=\'none\'" ' +
        'style="padding:9px 24px;background:#2c7a4b;color:#fff;border:none;border-radius:8px;font-size:13px;cursor:pointer;">↩️ পেছনে যান </button>' +
    '</div>';

  overlay.style.display = 'block';
  overlay.scrollTop = 0;
}


//=====================
// ফারায়েজ বিধি — loadInheritanceRules()
// ====================

function loadInheritanceRules() {
  var contentBox = document.getElementById('content-section');

  var html =
    '<div class="tools-page">' +
    '<div class="close-btn" onclick="clearContent()"> ❎ </div>' +
    '<div style="text-align:center; margin-top:15px;">' +
    '<button class="random-button" onclick="loadInheritanceCalc()" style="font-size:0.85rem;">🔙 পিছনে যান</button>' +
    '<h2 class="tools-title">📜 মুসলিম উত্তরাধিকার বিধি (ফারায়েজ)</h2>' +
    '<p class="rules-subtitle">কুরআন ও সুন্নাহর আলোকে ইসলামি উত্তরাধিকার আইন</p>' +
    // ===== ১. ফারায়েজ কী =====
    '<div class="rules-card rules-card-green">' +
      '<div class="rules-card-header">📖 ফারায়েজ কী?</div>' +
      '<div class="rules-card-body">' +
        '<p><strong>ফারায়েজ</strong> আরবি শব্দ <em>ফারিজাতুন</em>-এর বহুবচন। অর্থ: নির্ধারিত অংশ বা নির্দিষ্ট ভাগ।</p>' +
        '<p>পরিভাষায়: মৃত ব্যক্তির সম্পদ তার ওয়ারিশদের মধ্যে ইসলামী বিধান অনুযায়ী বণ্টনের নিয়মকে <strong>ইলমুল ফারায়েজ</strong> বলে।</p>' +
        '<div class="rules-ref">📚 রেফারেন্স: সূরা আন-নিসা (৪): ১১, ১২, ১৭৬</div>' +
      '</div>' +
    '</div>' +

    // ===== ২. গুরুত্ব =====
    '<div class="rules-card rules-card-blue">' +
      '<div class="rules-card-header">⭐ ফারায়েজ শেখার গুরুত্ব</div>' +
      '<div class="rules-card-body">' +
        '<div class="rules-hadith">' +
          '<span class="rules-arabic">تَعَلَّمُوا الْفَرَائِضَ وَعَلِّمُوهَا، فَإِنَّهَا نِصْفُ الْعِلْمِ</span>' +
          '<span class="rules-translation">«তোমরা ফারায়েজ শিক্ষা করো এবং তা অপরকে শেখাও। কারণ এটি ইলমের অর্ধেক।»</span>' +
          '<span class="rules-ref-small">— সুনানে ইবনে মাজাহ: ২৭১৯; সুনানে দারাকুতনি</span>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // ===== ৩. বণ্টনের আগে =====
    '<div class="rules-card rules-card-orange">' +
      '<div class="rules-card-header">⚠️ সম্পদ বণ্টনের আগে যা করতে হবে</div>' +
      '<div class="rules-card-body">' +
        '<div class="rules-steps">' +
          '<div class="rules-step"><span class="rules-step-num">১</span><span>কাফন-দাফনের খরচ পরিশোধ</span></div>' +
          '<div class="rules-step"><span class="rules-step-num">২</span><span>মৃতের সকল ঋণ পরিশোধ</span></div>' +
          '<div class="rules-step"><span class="rules-step-num">৩</span><span>বৈধ ওসিয়ত পূরণ <em>(সম্পদের সর্বোচ্চ ১/৩)</em></span></div>' +
          '<div class="rules-step"><span class="rules-step-num">৪</span><span>অবশিষ্ট সম্পদ ওয়ারিশদের মধ্যে বণ্টন</span></div>' +
        '</div>' +
        '<div class="rules-ref">📚 সূরা আন-নিসা (৪): ১১-১২; সূরা বাকারা (২): ১৮০</div>' +
      '</div>' +
    '</div>' +

    // ===== ৪. ওয়ারিশের শ্রেণী =====
    '<div class="rules-card rules-card-purple">' +
      '<div class="rules-card-header">🧑‍🤝‍🧑 ওয়ারিশের তিনটি শ্রেণী</div>' +
      '<div class="rules-card-body">' +
        '<div class="rules-category">' +
          '<div class="rules-cat-title rules-cat-green">১. যাবিল ফুরুজ (নির্দিষ্ট অংশীদার)</div>' +
          '<p>যাদের অংশ কুরআনে নির্দিষ্ট করে দেওয়া আছে। মোট ১২ জন।<br>যেমন: স্বামী, স্ত্রী, পিতা, মাতা, কন্যা, পুত্রের কন্যা, আপন বোন, বৈমাত্রেয় বোন, বৈপিত্রেয় ভাই-বোন, দাদি/নানি।</p>' +
        '</div>' +
        '<div class="rules-category">' +
          '<div class="rules-cat-title rules-cat-blue">২. আসাবা (অবশিষ্টাংশ প্রাপক)</div>' +
          '<p>নির্দিষ্ট অংশ নির্ধারিত নেই — নির্দিষ্ট অংশধারীরা নেওয়ার পর যা থাকে তা পায়।<br>যেমন: পুত্র, পিতা (কখনো), ভাই, চাচা, ভাতিজা ইত্যাদি।</p>' +
        '</div>' +
        '<div class="rules-category">' +
          '<div class="rules-cat-title rules-cat-orange">৩. যাবিল আরহাম (দূর সম্পর্কীয়)</div>' +
          '<p>যাদের নির্দিষ্ট অংশ নেই এবং আসাবাও নয়। অন্য কোনো ওয়ারিশ না থাকলে পাবে।<br>যেমন: মামা, খালা, নানা (পিতার পিতা নয়), বোনের ছেলে ইত্যাদি।</p>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // ===== ৫. নির্দিষ্ট অংশ টেবিল =====
    '<div class="rules-card rules-card-green">' +
      '<div class="rules-card-header">📊 নির্দিষ্ট অংশের তালিকা (যাবিল ফুরুজ)</div>' +
      '<div class="rules-card-body">' +
        '<div class="rules-ref" style="margin-bottom:12px;">📚 সূরা আন-নিসা (৪): ১১, ১২, ১৭৬</div>' +
        '<div class="rules-table-wrap">' +
        '<table class="rules-table">' +
          '<thead><tr><th>ওয়ারিশ</th><th>সন্তান থাকলে</th><th>সন্তান না থাকলে</th></tr></thead>' +
          '<tbody>' +
            '<tr><td>স্বামী</td><td class="frac">১/৪</td><td class="frac">১/২</td></tr>' +
            '<tr><td>স্ত্রী (১-৪ জন একত্রে)</td><td class="frac">১/৮</td><td class="frac">১/৪</td></tr>' +
            '<tr><td>পিতা</td><td class="frac">১/৬</td><td class="frac">অবশিষ্ট (আসাবা)</td></tr>' +
            '<tr><td>মাতা</td><td class="frac">১/৬</td><td class="frac">১/৩</td></tr>' +
            '<tr><td>১ কন্যা (পুত্র নেই)</td><td class="frac">১/২</td><td class="frac">—</td></tr>' +
            '<tr><td>২+ কন্যা (পুত্র নেই)</td><td class="frac">২/৩</td><td class="frac">—</td></tr>' +
            '<tr><td>পুত্রের কন্যা (পুত্র নেই)</td><td class="frac">১/২ বা ১/৬</td><td class="frac">—</td></tr>' +
            '<tr><td>১ আপন বোন (ভাই নেই)</td><td class="frac">বঞ্চিত</td><td class="frac">১/২</td></tr>' +
            '<tr><td>২+ আপন বোন (ভাই নেই)</td><td class="frac">বঞ্চিত</td><td class="frac">২/৩</td></tr>' +
            '<tr><td>দাদি/নানি (মাতা নেই)</td><td class="frac">১/৬</td><td class="frac">১/৬</td></tr>' +
            '<tr><td>বৈপিত্রেয় ভাই বা বোন (১জন)</td><td class="frac">বঞ্চিত</td><td class="frac">১/৬</td></tr>' +
            '<tr><td>বৈপিত্রেয় ভাই-বোন (২+ জন)</td><td class="frac">বঞ্চিত</td><td class="frac">১/৩</td></tr>' +
          '</tbody>' +
        '</table>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // ===== ৬. হাজব =====
    '<div class="rules-card rules-card-red">' +
      '<div class="rules-card-header">🔔 হাজব — কে কাকে বঞ্চিত করে?</div>' +
      '<div class="rules-card-body">' +
        '<p><strong>হাজব</strong> অর্থ বাধা বা পর্দা। নিকটতর ওয়ারিশ থাকলে দূরের ওয়ারিশ বঞ্চিত হয়।</p>' +
        '<div class="rules-hajb-list">' +
          '<div class="rules-hajb-item"><span class="hajb-who">পিতা থাকলে</span><span class="hajb-arrow">→</span><span class="hajb-blocked">দাদা বঞ্চিত</span></div>' +
          '<div class="rules-hajb-item"><span class="hajb-who">মাতা থাকলে</span><span class="hajb-arrow">→</span><span class="hajb-blocked">দাদি/নানি বঞ্চিত</span></div>' +
          '<div class="rules-hajb-item"><span class="hajb-who">পুত্র থাকলে</span><span class="hajb-arrow">→</span><span class="hajb-blocked">আপন ভাই-বোন, চাচা বঞ্চিত</span></div>' +
          '<div class="rules-hajb-item"><span class="hajb-who">সন্তান বা পিতা থাকলে</span><span class="hajb-arrow">→</span><span class="hajb-blocked">ভাই-বোন বঞ্চিত</span></div>' +
          '<div class="rules-hajb-item"><span class="hajb-who">আপন ভাই থাকলে</span><span class="hajb-arrow">→</span><span class="hajb-blocked">বৈমাত্রেয় ভাই বঞ্চিত</span></div>' +
          '<div class="rules-hajb-item"><span class="hajb-who">ভাই-বোন থাকলে</span><span class="hajb-arrow">→</span><span class="hajb-blocked">চাচা/ভাতিজা বঞ্চিত</span></div>' +
          '<div class="rules-hajb-item"><span class="hajb-who">পুত্র বা পিতা থাকলে</span><span class="hajb-arrow">→</span><span class="hajb-blocked">স্বামী/স্ত্রী ছাড়া বৈপিত্রেয় ভাই-বোন বঞ্চিত</span></div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // ===== ৭. আসাবা বিধি =====
    '<div class="rules-card rules-card-blue">' +
      '<div class="rules-card-header">⚖ আসাবা বিধি — পুত্র ও কন্যার অনুপাত</div>' +
      '<div class="rules-card-body">' +
        '<div class="rules-hadith">' +
          '<span class="rules-arabic">لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ</span>' +
          '<span class="rules-translation">«পুরুষ দুই নারীর সমান অংশ পাবে।»</span>' +
          '<span class="rules-ref-small">— সূরা আন-নিসা (৪): ১১</span>' +
        '</div>' +
        '<div class="rules-formula">' +
          '<div class="rules-formula-item"><span class="formula-label">পুত্র : কন্যা</span><span class="formula-value">২ : ১</span></div>' +
          '<div class="rules-formula-item"><span class="formula-label">আপন ভাই : আপন বোন</span><span class="formula-value">২ : ১</span></div>' +
          '<div class="rules-formula-item"><span class="formula-label">বৈমাত্রেয় ভাই : বোন</span><span class="formula-value">২ : ১</span></div>' +
        '</div>' +
        '<p style="font-size:0.82rem; color:#555; margin-top:8px;">📌 পুত্র ও কন্যা একসাথে থাকলে — পুত্র ২ অংশ, কন্যা ১ অংশ — এভাবে অবশিষ্ট ভাগ হয়।</p>' +
      '</div>' +
    '</div>' +

    // ===== ৮. আউল নীতি =====
    '<div class="rules-card rules-card-orange">' +
      '<div class="rules-card-header">📐 আউল নীতি (অংশ বেশি হলে)</div>' +
      '<div class="rules-card-body">' +
        '<p><strong>আউল</strong> অর্থ বৃদ্ধি। যখন সকল নির্দিষ্ট অংশের যোগফল ১-এর বেশি হয়, তখন সকলের অংশ আনুপাতিক হারে হ্রাস করা হয়।</p>' +
        '<div class="rules-example">' +
          '<div class="rules-example-title">📌 উদাহরণ:</div>' +
          '<p>স্বামী (১/২) + ২ বোন (২/৩) = ৭/৬ — মোট সম্পদের বেশি!</p>' +
          '<p>সমাধান: মোট ৭ ভাগ ধরে — স্বামী ৩/৭, বোনরা একত্রে ৪/৭ পাবে।</p>' +
        '</div>' +
        '<div class="rules-ref">📚 সাহাবি উমর (রা.) এর যুগে প্রথম আউল বিধান প্রয়োগ হয়।</div>' +
      '</div>' +
    '</div>' +

    // ===== ৯. রদ নীতি =====
    '<div class="rules-card rules-card-purple">' +
      '<div class="rules-card-header">🔄 রদ নীতি (অংশ কম হলে)</div>' +
      '<div class="rules-card-body">' +
        '<p><strong>রদ</strong> অর্থ ফিরিয়ে দেওয়া। আসাবা না থাকলে এবং নির্দিষ্ট অংশধারীদের মোট অংশ ১-এর কম হলে, অবশিষ্ট তাদের মধ্যে আনুপাতিক হারে ফিরিয়ে দেওয়া হয়।</p>' +
        '<div class="rules-example">' +
          '<div class="rules-example-title">📌 নিয়ম:</div>' +
          '<p>স্বামী/স্ত্রী রদ পায় না (হানাফি মতে)। বাকি নির্দিষ্ট অংশধারীরা আনুপাতিক হারে অবশিষ্ট পায়।</p>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // ===== ১০. MFLO ১৯৬১ =====
    '<div class="rules-card rules-card-green">' +
      '<div class="rules-card-header">📝 Muslim Family Laws Ordinance 1961</div>' +
      '<div class="rules-card-body">' +
        '<p>বাংলাদেশে প্রচলিত বিশেষ বিধান:</p>' +
        '<div class="rules-steps">' +
          '<div class="rules-step"><span class="rules-step-num">📌</span><span><strong>মৃত পুত্রের সন্তান:</strong> যদি কোনো পুত্র পিতার মৃত্যুর আগে মারা যায়, তার সন্তানরা সেই পুত্রের অংশ পাবে।</span></div>' +
          '<div class="rules-step"><span class="rules-step-num">📌</span><span><strong>মৃত কন্যার সন্তান:</strong> একইভাবে মৃত কন্যার সন্তানরাও সেই কন্যার অংশ পাবে।</span></div>' +
          '<div class="rules-step"><span class="rules-step-num">⚠️</span><span>ক্লাসিক্যাল হানাফি ফিকহে মৃত পুত্রের সন্তান সাধারণত পাত না। MFLO এটি পরিবর্তন করেছে।</span></div>' +
        '</div>' +
        '<div class="rules-ref">📚 Muslim Family Laws Ordinance 1961, Section 4</div>' +
      '</div>' +
    '</div>' +

    // ===== ১১. ওয়ারিশ বিস্তারিত =====
    '<div class="rules-card rules-card-blue">' +
      '<div class="rules-card-header">👨‍👩‍👧‍👦 ওয়ারিশ — বিস্তারিত বিধান</div>' +
      '<div class="rules-card-body">' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">👨 পিতা</div>' +
          '<ul class="rules-ul">' +
            '<li>পুত্র থাকলে → ১/৬ (নির্দিষ্ট)</li>' +
            '<li>শুধু কন্যা থাকলে → ১/৬ + অবশিষ্ট</li>' +
            '<li>কোনো সন্তান নেই → সব অবশিষ্ট (আসাবা)</li>' +
            '<li>পিতা থাকলে দাদা বঞ্চিত হন।</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">👩 মাতা</div>' +
          '<ul class="rules-ul">' +
            '<li>সন্তান থাকলে → ১/৬</li>' +
            '<li>২+ ভাই-বোন থাকলে → ১/৬</li>' +
            '<li>স্বামী/স্ত্রী থাকলে → অবশিষ্টের ১/৩</li>' +
            '<li>আর কেউ না থাকলে → ১/৩</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">👶 পুত্র</div>' +
          '<ul class="rules-ul">' +
            '<li>সবসময় আসাবা — অবশিষ্ট পায়।</li>' +
            '<li>কন্যার সাথে থাকলে → পুত্র ২ অংশ, কন্যা ১ অংশ।</li>' +
            '<li>পুত্র থাকলে আপন ভাই, চাচা বঞ্চিত।</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">👧 কন্যা</div>' +
          '<ul class="rules-ul">' +
            '<li>পুত্র না থাকলে: ১ কন্যা → ১/২; ২+ কন্যা → ২/৩ (একত্রে)</li>' +
            '<li>পুত্র থাকলে: আসাবা — পুত্রের সাথে ২:১ অনুপাতে পায়।</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">💍 স্বামী</div>' +
          '<ul class="rules-ul">' +
            '<li>স্ত্রীর সন্তান থাকলে → ১/৪</li>' +
            '<li>সন্তান না থাকলে → ১/২</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">💍 স্ত্রী (১-৪ জন একত্রে)</div>' +
          '<ul class="rules-ul">' +
            '<li>স্বামীর সন্তান থাকলে → ১/৮</li>' +
            '<li>সন্তান না থাকলে → ১/৪</li>' +
            '<li>একাধিক স্ত্রী হলে সবাই মিলে উক্ত অংশ পাবে।</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">🧔 আপন ভাই</div>' +
          '<ul class="rules-ul">' +
            '<li>সন্তান, পিতা বা দাদা না থাকলে পাবে।</li>' +
            '<li>বোনের সাথে → ২:১ অনুপাতে অবশিষ্ট পাবে।</li>' +
            '<li>শুধু ভাই থাকলে → সব অবশিষ্ট সমান ভাগে পাবে।</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">👩‍👧 আপন বোন</div>' +
          '<ul class="rules-ul">' +
            '<li>সন্তান বা পিতা না থাকলে পাবে।</li>' +
            '<li>ভাই না থাকলে: ১ বোন → ১/২; ২+ → ২/৩ (একত্রে)</li>' +
            '<li>ভাই থাকলে → আসাবা: বোন ১ অংশ, ভাই ২ অংশ</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">👴 দাদা (পিতার পিতা)</div>' +
          '<ul class="rules-ul">' +
            '<li>পিতা না থাকলে পিতার স্থান পাবেন।</li>' +
            '<li>পুত্র থাকলে → ১/৬; কন্যা থাকলে → ১/৬ + অবশিষ্ট; কেউ না থাকলে → সব</li>' +
          '</ul>' +
        '</div>' +

        '<div class="rules-warish-item">' +
          '<div class="rules-warish-title">🧔 চাচা ও ভাতিজা (আসাবা)</div>' +
          '<ul class="rules-ul">' +
            '<li>সন্তান, পিতা, দাদা, ভাই কেউ না থাকলে পাবে।</li>' +
            '<li>অগ্রাধিকার: আপন চাচা → বৈমাত্রেয় চাচা → ভাতিজা</li>' +
            '<li>সবাই মিলে অবশিষ্ট সম্পদ সমান ভাগে পাবে।</li>' +
          '</ul>' +
        '</div>' +

      '</div>' +
    '</div>' +
   
    '<div class="rules-header">' +
      '<h2 class="tools-title">সংক্ষেপে উত্তরাধিকার বিধি (ফারায়েজ)</h2>' +
      '<p class="rules-subtitle">কুরআন ও সুন্নাহর আলোকে ইসলামি উত্তরাধিকার আইন</p>' +
    '</div>' +

    // মূল উৎস
    '<div class="rules-source-box">' +
      '📌 <strong>মূল উৎস:</strong> সূরা আন-নিসা (৪:১১, ৪:১২, ৪:১৭৬) | সহিহ বুখারি ও মুসলিম' +
    '</div>' +

    // অংশীদারদের শ্রেণী
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">👥 উত্তরাধিকারীদের শ্রেণী</h3>' +
      '<div class="rules-category-grid">' +
        '<div class="rules-category-card ashaab">' +
          '<div class="rules-category-icon">🔵</div>' +
          '<div class="rules-category-title">আসহাবুল ফুরুজ</div>' +
          '<div class="rules-category-desc">নির্ধারিত অংশপ্রাপ্ত<br>—<br>যাদের অংশ কুরআনে নির্দিষ্ট</div>' +
        '</div>' +
        '<div class="rules-category-card asaba">' +
          '<div class="rules-category-icon">🟢</div>' +
          '<div class="rules-category-title">আসাবা</div>' +
          '<div class="rules-category-desc">অবশিষ্টভোগী<br>—<br>বাকি সম্পদ পান</div>' +
        '</div>' +
        '<div class="rules-category-card dhawil">' +
          '<div class="rules-category-icon">🟡</div>' +
          '<div class="rules-category-title">যাওয়িল আরহাম</div>' +
          '<div class="rules-category-desc">দূরবর্তী আত্মীয়<br>—<br>আগের দুই শ্রেণী না থাকলে পান</div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // নির্ধারিত অংশ টেবিল
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">📊 নির্ধারিত অংশ (ফরজ)</h3>' +
      '<div class="rules-table-wrapper">' +
        '<table class="rules-table">' +
          '<thead><tr><th>উত্তরাধিকারী</th><th>অংশ</th><th>শর্ত</th></tr></thead>' +
          '<tbody>' +
            '<tr><td>👨 স্বামী</td><td><span class="fraction">১/২</span></td><td>সন্তান না থাকলে</td></tr>' +
            '<tr><td>👨 স্বামী</td><td><span class="fraction">১/৪</span></td><td>সন্তান থাকলে</td></tr>' +
            '<tr><td>👩 স্ত্রী</td><td><span class="fraction">১/৪</span></td><td>সন্তান না থাকলে</td></tr>' +
            '<tr><td>👩 স্ত্রী</td><td><span class="fraction">১/৮</span></td><td>সন্তান থাকলে</td></tr>' +
            '<tr><td>👧 কন্যা (একজন)</td><td><span class="fraction">১/২</span></td><td>পুত্র না থাকলে</td></tr>' +
            '<tr><td>👧👧 কন্যা (দুই+)</td><td><span class="fraction">২/৩</span></td><td>পুত্র না থাকলে</td></tr>' +
            '<tr><td>👩‍🦳 মা</td><td><span class="fraction">১/৬</span></td><td>সন্তান/একাধিক ভাই-বোন থাকলে</td></tr>' +
            '<tr><td>👩‍🦳 মা</td><td><span class="fraction">১/৩</span></td><td>সন্তান ও একাধিক ভাই-বোন না থাকলে</td></tr>' +
            '<tr><td>👴 বাবা</td><td><span class="fraction">১/৬</span></td><td>পুত্র থাকলে</td></tr>' +
            '<tr><td>👴 বাবা</td><td><span class="fraction">১/৬ + অবশিষ্ট</span></td><td>শুধু কন্যা থাকলে</td></tr>' +
            '<tr><td>👴 বাবা</td><td><span class="fraction">আসাবা</span></td><td>সন্তান না থাকলে</td></tr>' +
          '</tbody>' +
        '</table>' +
      '</div>' +
    '</div>' +

    // চাচা ও ভাতিজা
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">👨‍👦 চাচা ও ভাতিজা (আসাবা)</h3>' +
      '<div class="rules-cards-list">' +
        '<div class="rule-item rule-green">' +
          '<span class="rule-num">📌</span>' +
          '<div>' +
            '<strong>কখন পাবেন</strong><br>' +
            'সন্তান, পিতা, দাদা, ভাই — কেউ না থাকলে চাচা ও ভাতিজা পাবেন।' +
          '</div>' +
        '</div>' +
        '<div class="rule-item rule-blue">' +
          '<span class="rule-num">📋</span>' +
          '<div>' +
            '<strong>অগ্রাধিকার ক্রম</strong><br>' +
            'আপন চাচা → বৈমাত্রেয় চাচা → ভাতিজা' +
          '</div>' +
        '</div>' +
        '<div class="rule-item rule-teal">' +
          '<span class="rule-num">⚖️</span>' +
          '<div>' +
            '<strong>বণ্টন পদ্ধতি</strong><br>' +
            'একই স্তরের সবাই মিলে অবশিষ্ট সম্পদ সমান ভাগে পাবেন।' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // মূল নিয়মাবলী
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">⚖️ মূল নিয়মাবলী</h3>' +
      '<div class="rules-cards-list">' +
        '<div class="rule-item rule-blue">' +
          '<span class="rule-num">১</span>' +
          '<div><strong>পুত্র-কন্যার অনুপাত</strong><br>ছেলে মেয়ের দ্বিগুণ পায়। <em>(নিসা ৪:১১)</em></div>' +
        '</div>' +
        '<div class="rule-item rule-green">' +
          '<span class="rule-num">২</span>' +
          '<div><strong>হাজব (বঞ্চিত করা)</strong><br>নিকটতর উত্তরাধিকারী দূরবর্তীকে বঞ্চিত করেন। যেমন: পুত্র থাকলে পৌত্র পায় না।</div>' +
        '</div>' +
        '<div class="rule-item rule-orange">' +
          '<span class="rule-num">৩</span>' +
          '<div><strong>আউল (বৃদ্ধি)</strong><br>অংশের যোগফল ১ ছাড়িয়ে গেলে হর বাড়িয়ে সমানুপাতে কমানো হয়।</div>' +
        '</div>' +
        '<div class="rule-item rule-purple">' +
          '<span class="rule-num">৪</span>' +
          '<div><strong>রদ্দ (ফেরত)</strong><br>অংশের যোগফল ১-এর কম হলে অবশিষ্ট সমানুপাতে ফিরিয়ে দেওয়া হয়।</div>' +
        '</div>' +
        '<div class="rule-item rule-red">' +
          '<span class="rule-num">৫</span>' +
          '<div><strong>বঞ্চিত কারণ</strong><br>হত্যাকারী, ভিন্নধর্মী ও দাস ব্যক্তি উত্তরাধিকার পায় না। <em>(সহিহ বুখারি)</em></div>' +
        '</div>' +
        '<div class="rule-item rule-teal">' +
          '<span class="rule-num">৬</span>' +
          '<div><strong>ঋণ ও অসিয়ত আগে</strong><br>সম্পদ বণ্টনের আগে মৃতের ঋণ পরিশোধ ও বৈধ অসিয়ত কার্যকর করতে হবে। <em>(নিসা ৪:১২)</em></div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // ===== ১২. কুরআনের আয়াত =====
    '<div class="rules-card rules-card-gold">' +
      '<div class="rules-card-header">📖 কুরআনের মূল আয়াত</div>' +
      '<div class="rules-card-body">' +

        '<div class="rules-ayah">' +
          '<div class="rules-ayah-arabic">يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ</div>' +
          '<div class="rules-ayah-trans">«আল্লাহ তোমাদের সন্তানদের বিষয়ে নির্দেশ দিচ্ছেন — পুরুষ দুই নারীর সমান অংশ পাবে।»</div>' +
          '<div class="rules-ref-small">— সূরা আন-নিসা (৪): ১১</div>' +
        '</div>' +

        '<div class="rules-ayah" style="margin-top:12px;">' +
          '<div class="rules-ayah-arabic">وَلَكُمْ نِصْفُ مَا تَرَكَ أَزْوَاجُكُمْ إِن لَّمْ يَكُن لَّهُنَّ وَلَدٌ</div>' +
          '<div class="rules-ayah-trans">«তোমাদের স্ত্রীরা যা রেখে যাবে তার অর্ধেক তোমাদের — যদি তাদের কোনো সন্তান না থাকে।»</div>' +
          '<div class="rules-ref-small">— সূরা আন-নিসা (৪): ১২</div>' +
        '</div>' +

        '<div class="rules-ayah" style="margin-top:12px;">' +
          '<div class="rules-ayah-arabic">تِلْكَ حُدُودُ اللَّهِ ۚ وَمَن يُطِعِ اللَّهَ وَرَسُولَهُ يُدْخِلْهُ جَنَّاتٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ</div>' +
          '<div class="rules-ayah-trans">«এগুলো আল্লাহর সীমা। যে আল্লাহ ও তাঁর রাসূলের আনুগত্য করে, তাকে জান্নাতে প্রবেশ করাবেন।»</div>' +
          '<div class="rules-ref-small">— সূরা আন-নিসা (৪): ১৩</div>' +
        '</div>' +

      '</div>' +
    '</div>' +

    // ===== ১৩. ডিসক্লেইমার =====
    '<div class="rules-disclaimer">' +
      '⚠️ এই বিধি শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে। জটিল পরিস্থিতিতে অবশ্যই বিশেষজ্ঞ আলেম বা আইনজীবীর পরামর্শ নিন।' +
    '</div>' +

    '<div style="text-align:center; margin-top:15px;">' +
      '<button class="random-button" onclick="loadInheritanceCalc()" style="font-size:0.85rem;">🔙 পিছনে যান</button>' +
    '</div>' +
    '</div>';

  contentBox.innerHTML = '<div class="content-box">' + html + '</div>';
  contentBox.scrollIntoView({ behavior: "smooth" });
}


// ১. যাকাত মেইন পেজ
function loadZakatCalc() {
  closeSidebar();
  var contentBox = document.getElementById('content-section');
  var html = '<div class="tools-page">' +
    '<div class="close-btn" onclick="clearContent()"> ❎ </div>' +
    '<h2 class="tools-title">💰 যাকাত ক্যালকুলেটর</h2>' +
    '<div class="tools-grid" style="grid-template-columns:1fr 1fr; gap:12px; margin-bottom:15px;">' +
      '<button class="tool-card" onclick="loadZakatForm()">' +
        '<span class="tool-icon">🧮</span>' +
        '<span class="tool-name">হিসাব করুন</span>' +
      '</button>' +
      '<button class="tool-card" onclick="loadZakatRules()">' +
        '<span class="tool-icon">📜</span>' +
        '<span class="tool-name">যাকাত বিধি</span>' +
      '</button>' +
    '</div>' +
    '<div style="text-align:center; margin-top:10px;">' +
      '<button class="random-button" onclick="loadToolsPage()" style="font-size:0.85rem;">🔙 টুলস মেনুতে ফিরুন</button>' +
    '</div>' +
  '</div>';
  contentBox.innerHTML = '<div class="content-box">' + html + '</div>';
  contentBox.scrollIntoView({ behavior: "smooth" });
}

// ২. যাকাত ক্যালকুলেটর ফর্ম
function loadZakatForm() {
  var contentBox = document.getElementById('content-section');
  var html = '<div class="tools-page">' +
     '<div class="close-btn" onclick="clearContent()"> ❎ </div>' +
     '<div style="text-align:center; margin-top:15px;">' +
'<button class="random-button" onclick="loadZakatCalc()" style="font-size:0.85rem;">🔙 পিছনে যান</button>' +
    '<div class="rules-header">' +
      '<h2 class="tools-title">🧮 যাকাত হিসাব করুন</h2>' +
      '<p class="rules-subtitle">আপনার সম্পদের তথ্য দিন</p>' +
    '</div>' +

    // নিসাব নির্বাচন
    '<div class="zakat-section">' +
      '<h3 class="zakat-section-title">⚖️ নিসাবের ভিত্তি নির্বাচন করুন</h3>' +
      '<div class="zakat-nisab-toggle">' +
        '<button id="nisab-gold-btn" class="nisab-btn nisab-active" onclick="selectNisab(\'gold\')">🥇 স্বর্ণ (৮৫ গ্রাম)</button>' +
        '<button id="nisab-silver-btn" class="nisab-btn" onclick="selectNisab(\'silver\')">🥈 রূপা (৫৯৫ গ্রাম)</button>' +
      '</div>' +

      // স্বর্ণ ও রূপার মূল্য পাশাপাশি
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">' +
        '<div class="zakat-input-group">' +
          '<label>🥇 ১ গ্রাম স্বর্ণের মূল্য (৳)</label>' +
          '<input type="number" id="gold-price" placeholder="যেমন: ৯৫০০" oninput="calcNisabValue()" />' +
        '</div>' +
        '<div class="zakat-input-group">' +
          '<label>🥈 ১ গ্রাম রূপার মূল্য (৳)</label>' +
          '<input type="number" id="silver-price" placeholder="যেমন: ১২০" oninput="calcNisabValue()" />' +
        '</div>' +
      '</div>' +
      '<div id="nisab-result" class="nisab-result-box" style="display:none;"></div>' +
    '</div>' +

    // নগদ ও আর্থিক সম্পদ
    '<div class="zakat-section">' +
      '<h3 class="zakat-section-title">💼 নগদ ও আর্থিক সম্পদ</h3>' +

      '<div class="zakat-input-group">' +
        '<label>💵 নগদ টাকা ও ব্যাংক ব্যালেন্স (৳)</label>' +
        '<input type="number" id="cash" placeholder="০" oninput="autoSumZakat()" /></div>' +

// ভরি/তোলা কনভার্টার
'<div class="zakat-converter-bar">' +
  '<span>🔄 ভরি/তোলা → গ্রাম:</span>' +
  '<input type="number" id="vori-input" placeholder="ভরি/তোলা" oninput="convertVori()" style="width:70px;" />' +
  '<span>ভরি =</span>' +
  '<span id="vori-gram-result" class="converter-result">—</span>' +  
  '<span>গ্রাম</span>' +
'</div>' +

'<div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">' +
  '<div class="zakat-input-group">' +
    '<label>🥇 স্বর্ণ (গ্রাম)</label>' + 
         '<input type="number" id="gold-gram" placeholder="০" oninput="autoSumZakat()" />' +
          '<small id="gold-gram-val" class="zakat-auto-val"></small>' +
        '</div>' +
        '<div class="zakat-input-group">' +
          '<label>🥈 রূপা (গ্রাম)</label>' +
          '<input type="number" id="silver-gram" placeholder="০" oninput="autoSumZakat()" />' +
          '<small id="silver-gram-val" class="zakat-auto-val"></small>' +
        '</div>' +
      '</div>' +

      '<div class="zakat-input-group">' +
        '<label>📦 ব্যবসায়িক পণ্যের মূল্য (৳)</label>' +
        '<input type="number" id="business" placeholder="০" oninput="autoSumZakat()" /></div>' +

      '<div class="zakat-input-group">' +
        '<label>💹 বিনিয়োগ / শেয়ার (৳)</label>' +
        '<input type="number" id="investment" placeholder="০" oninput="autoSumZakat()" /></div>' +

      '<div class="zakat-input-group">' +
        '<label>🏦 পাওনা ঋণ (ফেরত পাওয়ার সম্ভাবনা আছে) (৳)</label>' +
        '<input type="number" id="receivable" placeholder="০" oninput="autoSumZakat()" /></div>' +

      '<div class="zakat-input-group">' +
        '<label>💳 আপনার দেনা / ঋণ বিয়োগ (৳)</label>' +
        '<input type="number" id="debt" placeholder="০" oninput="autoSumZakat()" /></div>' +

      // অটো যোগফল প্রিভিউ
      '<div id="asset-preview" class="zakat-preview-box" style="display:none;">' +
        '<span>মোট আর্থিক সম্পদ (ঋণ বাদে):</span>' +
        '<strong id="asset-preview-val">৳ ০</strong>' +
      '</div>' +
    '</div>' +

    // ফসলের যাকাত
    '<div class="zakat-section">' +
      '<h3 class="zakat-section-title">🌾 ফসলের যাকাত (উশর)</h3>' +
      '<p class="zakat-note">নিসাব: ৬৫৩ কেজি বা বেশি ফসল হলে প্রযোজ্য</p>' +
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">' +
        '<div class="zakat-input-group">' +
          '<label>💧 সেচের জমির ফসল (কেজি)</label>' +
          '<input type="number" id="crop-irrigated" placeholder="০" oninput="autoSumZakat()" />' +
          '<small class="zakat-hint">হার: ৫% (১/২০)</small>' +
        '</div>' +
        '<div class="zakat-input-group">' +
          '<label>🌧️ বৃষ্টির জমির ফসল (কেজি)</label>' +
          '<input type="number" id="crop-rain" placeholder="০" oninput="autoSumZakat()" />' +
          '<small class="zakat-hint">হার: ১০% (১/১০)</small>' +
        '</div>' +
      '</div>' +
      '<div class="zakat-input-group">' +
        '<label>🌾 ১ কেজি ফসলের গড় মূল্য (৳)</label>' +
        '<input type="number" id="crop-price" placeholder="যেমন: ৩০" oninput="autoSumZakat()" />' +
      '</div>' +
    '</div>' +

    // গবাদি পশুর যাকাত
    '<div class="zakat-section">' +
      '<h3 class="zakat-section-title">🐄 গবাদি পশুর যাকাত</h3>' +
      '<p class="zakat-note">১ বছর যাবৎ নিসাব পরিমাণ পশু থাকলে প্রযোজ্য</p>' +
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">' +
        '<div class="zakat-input-group">' +
          '<label>🐄 গরু / মহিষ (সংখ্যা)</label>' +
          '<input type="number" id="cattle" placeholder="০" oninput="showCattleZakat()" />' +
          '<small id="cattle-zakat-hint" class="zakat-hint"></small>' +
        '</div>' +
        '<div class="zakat-input-group">' +
          '<label>🐑 ছাগল / ভেড়া (সংখ্যা)</label>' +
          '<input type="number" id="goat" placeholder="০" oninput="showGoatZakat()" />' +
          '<small id="goat-zakat-hint" class="zakat-hint"></small>' +
        '</div>' +
      '</div>' +
      '<div class="zakat-input-group">' +
        '<label>🐪 উট (সংখ্যা)</label>' +
        '<input type="number" id="camel" placeholder="০" oninput="showCamelZakat()" />' +
        '<small id="camel-zakat-hint" class="zakat-hint"></small>' +
      '</div>' +
    '</div>' +

    '<button class="zakat-calc-btn" onclick="calculateZakat()">⚡ যাকাত হিসাব করুন</button>' +
    '<div id="zakat-result" style="display:none;"></div>' +

    '<div style="text-align:center; margin-top:15px;">' +
      '<button class="random-button" onclick="loadZakatCalc()" style="font-size:0.85rem;">🔙 যাকাত মেনুতে ফিরুন</button>' +
    '</div>' +
  '</div>';

  contentBox.innerHTML = '<div class="content-box">' + html + '</div>';
  contentBox.scrollIntoView({ behavior: "smooth" });
  window._nisabType = 'gold';
}

// নিসাব নির্বাচন
function selectNisab(type) {
  window._nisabType = type;
  document.getElementById('nisab-gold-btn').classList.toggle('nisab-active', type === 'gold');
  document.getElementById('nisab-silver-btn').classList.toggle('nisab-active', type === 'silver');
  calcNisabValue();
}

// নিসাব মূল্য + অটো সাম
function calcNisabValue() {
  var gPrice = parseFloat(document.getElementById('gold-price').value) || 0;
  var sPrice = parseFloat(document.getElementById('silver-price').value) || 0;
  var resultBox = document.getElementById('nisab-result');

  var nisabValue = 0;
  var label = '';
  if (window._nisabType === 'gold' && gPrice > 0) {
    nisabValue = gPrice * 85;
    label = '🥇 স্বর্ণের নিসাব (৮৫ গ্রাম) = ৳ ' + nisabValue.toLocaleString('bn-BD');
  } else if (window._nisabType === 'silver' && sPrice > 0) {
    nisabValue = sPrice * 595;
    label = '🥈 রূপার নিসাব (৫৯৫ গ্রাম) = ৳ ' + nisabValue.toLocaleString('bn-BD');
  }

  if (nisabValue > 0) {
    resultBox.style.display = 'block';
    resultBox.innerHTML = '📌 ' + label;
  } else {
    resultBox.style.display = 'none';
  }
  autoSumZakat();
}

// অটো যোগফল প্রিভিউ
function autoSumZakat() {
  var gPrice = parseFloat(document.getElementById('gold-price').value) || 0;
  var sPrice = parseFloat(document.getElementById('silver-price').value) || 0;

  var goldGram   = parseFloat(document.getElementById('gold-gram').value) || 0;
  var silverGram = parseFloat(document.getElementById('silver-gram').value) || 0;
  var goldVal    = goldGram * gPrice;
  var silverVal  = silverGram * sPrice;

  // গ্রামের নিচে অটো মূল্য দেখানো
  var goldHint = document.getElementById('gold-gram-val');
  var silverHint = document.getElementById('silver-gram-val');
  if (goldHint) goldHint.textContent = goldVal > 0 ? '≈ ৳ ' + goldVal.toLocaleString('bn-BD') : '';
  if (silverHint) silverHint.textContent = silverVal > 0 ? '≈ ৳ ' + silverVal.toLocaleString('bn-BD') : '';

  var cash       = parseFloat(document.getElementById('cash').value) || 0;
  var business   = parseFloat(document.getElementById('business').value) || 0;
  var investment = parseFloat(document.getElementById('investment').value) || 0;
  var receivable = parseFloat(document.getElementById('receivable').value) || 0;
  var debt       = parseFloat(document.getElementById('debt').value) || 0;

  var total = cash + goldVal + silverVal + business + investment + receivable - debt;
  var preview = document.getElementById('asset-preview');
  var previewVal = document.getElementById('asset-preview-val');
  if (preview && total > 0) {
    preview.style.display = 'flex';
    previewVal.textContent = '৳ ' + total.toLocaleString('bn-BD');
  } else if (preview) {
    preview.style.display = 'none';
  }
}

// গবাদি পশু হিন্ট
function showCattleZakat() {
  var n = parseInt(document.getElementById('cattle').value) || 0;
  var hint = document.getElementById('cattle-zakat-hint');
  if (n < 30) hint.textContent = 'নিসাব: ৩০টি থেকে শুরু';
  else if (n < 40) hint.textContent = '৩০-৩৯টি → ১টি ১ বছরের বাছুর';
  else if (n < 60) hint.textContent = '৪০-৫৯টি → ১টি ২ বছরের গরু';
  else hint.textContent = '৬০+ → প্রতি ৩০টিতে ১টি বাছুর';
}

function showGoatZakat() {
  var n = parseInt(document.getElementById('goat').value) || 0;
  var hint = document.getElementById('goat-zakat-hint');
  if (n < 40) hint.textContent = 'নিসাব: ৪০টি থেকে শুরু';
  else if (n <= 120) hint.textContent = '৪০-১২০টি → ১টি ছাগল';
  else if (n <= 200) hint.textContent = '১২১-২০০টি → ২টি ছাগল';
  else hint.textContent = '২০০+ → প্রতি ১০০টিতে ১টি';
}

function showCamelZakat() {
  var n = parseInt(document.getElementById('camel').value) || 0;
  var hint = document.getElementById('camel-zakat-hint');
  if (n < 5) hint.textContent = 'নিসাব: ৫টি থেকে শুরু';
  else if (n <= 9) hint.textContent = '৫-৯টি → ১টি ছাগল';
  else if (n <= 14) hint.textContent = '১০-১৪টি → ২টি ছাগল';
  else if (n <= 24) hint.textContent = '১৫-২৪টি → ৩টি ছাগল';
  else hint.textContent = '২৫+ → ১টি উটের বাচ্চা';
}

// মূল যাকাত গণনা
function calculateZakat() {
  var gPrice = parseFloat(document.getElementById('gold-price').value) || 0;
  var sPrice = parseFloat(document.getElementById('silver-price').value) || 0;

  if (gPrice <= 0 && sPrice <= 0) {
    alert('অনুগ্রহ করে স্বর্ণ বা রূপার মূল্য দিন।');
    return;
  }

  var nisabValue = window._nisabType === 'gold' ? gPrice * 85 : sPrice * 595;

  var cash       = parseFloat(document.getElementById('cash').value) || 0;
  var goldGram   = parseFloat(document.getElementById('gold-gram').value) || 0;
  var silverGram = parseFloat(document.getElementById('silver-gram').value) || 0;
  var business   = parseFloat(document.getElementById('business').value) || 0;
  var investment = parseFloat(document.getElementById('investment').value) || 0;
  var receivable = parseFloat(document.getElementById('receivable').value) || 0;
  var debt       = parseFloat(document.getElementById('debt').value) || 0;

  var goldVal   = goldGram * gPrice;
  var silverVal = silverGram * sPrice;
  var netAssets = cash + goldVal + silverVal + business + investment + receivable - debt;
  var moneyZakat = netAssets >= nisabValue ? netAssets * 0.025 : 0;

  // ফসলের যাকাত
  var cropIrr   = parseFloat(document.getElementById('crop-irrigated').value) || 0;
  var cropRain  = parseFloat(document.getElementById('crop-rain').value) || 0;
  var cropPrice = parseFloat(document.getElementById('crop-price').value) || 0;
  var cropZakat = 0;
  var cropIrrZakat = 0, cropRainZakat = 0;
  if (cropPrice > 0) {
    if (cropIrr >= 653)  { cropIrrZakat  = cropIrr  * cropPrice * 0.05; cropZakat += cropIrrZakat; }
    if (cropRain >= 653) { cropRainZakat = cropRain * cropPrice * 0.10; cropZakat += cropRainZakat; }
  }

  // গবাদি পশু — বর্ণনামূলক
  var cattle = parseInt(document.getElementById('cattle').value) || 0;
  var goat   = parseInt(document.getElementById('goat').value) || 0;
  var camel  = parseInt(document.getElementById('camel').value) || 0;
  var livestockNote = '';
  if (cattle >= 30 || goat >= 40 || camel >= 5) {
    livestockNote = '<div class="zakat-livestock-box">' +
      '<h4>🐄 গবাদি পশুর যাকাত (পশু দিয়ে পরিশোধ)</h4>';
    if (cattle >= 30) livestockNote += '<p>গরু/মহিষ (' + cattle + 'টি): ' + document.getElementById('cattle-zakat-hint').textContent + '</p>';
    if (goat >= 40)   livestockNote += '<p>ছাগল/ভেড়া (' + goat + 'টি): ' + document.getElementById('goat-zakat-hint').textContent + '</p>';
    if (camel >= 5)   livestockNote += '<p>উট (' + camel + 'টি): ' + document.getElementById('camel-zakat-hint').textContent + '</p>';
    livestockNote += '</div>';
  }

  var totalZakat = moneyZakat + cropZakat;
  var resultBox = document.getElementById('zakat-result');
  resultBox.style.display = 'block';

  var resultHTML = '';

  if (netAssets < nisabValue && cropZakat === 0 && !livestockNote) {
    resultHTML =
      '<div class="zakat-result-box zakat-no">' +
        '<div class="zakat-result-icon">❌</div>' +
        '<h3>যাকাত ফরজ নয়</h3>' +
        '<p>আপনার মোট সম্পদ <strong>৳ ' + netAssets.toLocaleString('bn-BD') + '</strong></p>' +
        '<p>নিসাবের পরিমাণ <strong>৳ ' + nisabValue.toLocaleString('bn-BD') + '</strong></p>' +
        '<p style="color:#888; font-size:0.82rem;">সম্পদ নিসাবের কম হওয়ায় এই বছর যাকাত ফরজ হয়নি।</p>' +
      '</div>';
  } else {
    resultHTML = '<div class="zakat-result-box zakat-yes">' +
      '<div class="zakat-result-icon">✅</div>' +
      '<h3>যাকাত ফরজ হয়েছে</h3>';

    // আর্থিক ব্রেকডাউন
    if (netAssets >= nisabValue) {
      resultHTML +=
        '<div class="zakat-breakdown">' +
          '<div class="zakat-row"><span>নগদ ও ব্যাংক</span><span>৳ ' + cash.toLocaleString('bn-BD') + '</span></div>' +
          '<div class="zakat-row"><span>স্বর্ণ (' + goldGram + 'গ্রাম)</span><span>৳ ' + goldVal.toLocaleString('bn-BD') + '</span></div>' +
          '<div class="zakat-row"><span>রূপা (' + silverGram + 'গ্রাম)</span><span>৳ ' + silverVal.toLocaleString('bn-BD') + '</span></div>' +
          '<div class="zakat-row"><span>ব্যবসায়িক পণ্য</span><span>৳ ' + business.toLocaleString('bn-BD') + '</span></div>' +
          '<div class="zakat-row"><span>বিনিয়োগ</span><span>৳ ' + investment.toLocaleString('bn-BD') + '</span></div>' +
          '<div class="zakat-row"><span>পাওনা ঋণ</span><span>৳ ' + receivable.toLocaleString('bn-BD') + '</span></div>' +
          '<div class="zakat-row zakat-row-debt"><span>বিয়োগ: দেনা</span><span>- ৳ ' + debt.toLocaleString('bn-BD') + '</span></div>' +
          '<div class="zakat-row zakat-row-total"><span>মোট যাকাতযোগ্য</span><span>৳ ' + netAssets.toLocaleString('bn-BD') + '</span></div>' +
        '</div>' +
        '<div class="zakat-final"><p>আর্থিক যাকাত (২.৫%)</p><h2>৳ ' + moneyZakat.toLocaleString('bn-BD') + '</h2></div>';
    }

    // ফসলের ব্রেকডাউন
    if (cropZakat > 0) {
      resultHTML +=
        '<div class="zakat-breakdown" style="margin-top:10px;">' +
          (cropIrr >= 653 ? '<div class="zakat-row"><span>সেচ ফসল (' + cropIrr + 'কেজি × ৳' + cropPrice + ' × ৫%)</span><span>৳ ' + cropIrrZakat.toLocaleString('bn-BD') + '</span></div>' : '') +
          (cropRain >= 653 ? '<div class="zakat-row"><span>বৃষ্টি ফসল (' + cropRain + 'কেজি × ৳' + cropPrice + ' × ১০%)</span><span>৳ ' + cropRainZakat.toLocaleString('bn-BD') + '</span></div>' : '') +
          '<div class="zakat-row zakat-row-total"><span>ফসলের যাকাত</span><span>৳ ' + cropZakat.toLocaleString('bn-BD') + '</span></div>' +
        '</div>';
    }

    // গবাদি পশু
    if (livestockNote) resultHTML += livestockNote;

    // মোট
    if (totalZakat > 0) {
      resultHTML +=
        '<div class="zakat-final" style="margin-top:10px; background:#1a5c38;">' +
          '<p>মোট প্রদেয় যাকাত</p>' +
          '<h2>৳ ' + totalZakat.toLocaleString('bn-BD') + '</h2>' +
        '</div>';
    }

    resultHTML += '<p style="font-size:0.78rem; color:#555; margin-top:8px; text-align:center;">* চন্দ্র বর্ষের হিসাবে ১ বছর পূর্ণ হলে প্রযোজ্য</p>' +
'<div class="zakat-madhhab-note">📌 এই হিসাব <strong>হানাফি মাযহাব</strong> অনুসারে প্রস্তুত করা হয়েছে। সঠিক নির্দেশনার জন্য স্থানীয় বিশ্বস্ত আলেমের পরামর্শ নিন।</div>' +
'</div>';
}

  resultBox.innerHTML = resultHTML;

  resultBox.scrollIntoView({ behavior: "smooth" });
}

function convertVori() {
  var vori = parseFloat(document.getElementById('vori-input').value) || 0;
  var gram = vori * 11.664;
  document.getElementById('vori-gram-result').textContent = vori > 0 ? gram.toFixed(3) : '—';
}


function loadZakatRules() {
  var contentBox = document.getElementById('content-section');
  var html = '<div class="tools-page">' +
    '<div class="rules-header">' +
    '<div class="close-btn" onclick="clearContent()"> ❎ </div>' +
      '<div style="text-align:center; margin-top:15px;">' +
'<button class="random-button" onclick="loadZakatCalc()" style="font-size:0.85rem;">🔙 পিছনে যান</button>' +
      '<h2 class="tools-title">📖 যাকাতের বিধি</h2>' +
      '<p class="rules-subtitle">কুরআন ও সুন্নাহর আলোকে যাকাতের বিস্তারিত বিধান</p>' +
    '</div>' +

    // মূল উৎস
    '<div class="rules-source-box">' +
  '<p>📖 <strong>কুরআন (তাওবা ৯:৬০):</strong> "যাকাত কেবল ফকির, মিসকিন, যাকাত আদায়কারী কর্মচারী, যাদের মন জয় করা প্রয়োজন, দাসমুক্তি, ঋণগ্রস্ত, আল্লাহর পথে এবং মুসাফিরদের জন্য — এটি আল্লাহর নির্ধারিত ফরজ। আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়।"</p>' +
  '<p>📖 <strong>কুরআন (তাওবা ৯:১০৩):</strong> "তাদের সম্পদ থেকে যাকাত নাও, এতে তুমি তাদের পবিত্র ও পরিশুদ্ধ করবে।"</p>' +
  '<p>📖 <strong>কুরআন (বাকারা ২:২৭৭):</strong> "যারা ঈমান আনে, সৎকাজ করে, নামাজ কায়েম করে ও যাকাত আদায় করে — তাদের পুরস্কার তাদের পালনকর্তার কাছে আছে।"</p>' +
  '<p>📌 <strong>হাদিস:</strong> রাসূলুল্লাহ ﷺ বলেছেন — "ইসলাম পাঁচটি স্তম্ভের উপর প্রতিষ্ঠিত... যাকাত আদায় করা।" <em>(সহিহ বুখারি: ৮, সহিহ মুসলিম: ১৬)</em></p>' +
'</div>' +

    // যাকাত কী
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">🌟 যাকাত কী?</h3>' +
      '<div class="rule-item rule-blue">' +
        '<span class="rule-num">📖</span>' +
        '<div>যাকাত ইসলামের পাঁচটি স্তম্ভের একটি। নিসাব পরিমাণ সম্পদ পূর্ণ এক চন্দ্র বছর (হাওলে হাওল) থাকলে নির্ধারিত হারে সম্পদের একটি অংশ গরিব-দুঃখীদের মধ্যে বিতরণ করা ফরজ। <em>(তাওবা ৯:১০৩)</em></div>' +
      '</div>' +
    '</div>' +

    // নিসাব
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">⚖️ নিসাবের পরিমাণ</h3>' +
      '<div class="rules-category-grid">' +
        '<div class="rules-category-card ashaab">' +
          '<div class="rules-category-icon">🥇</div>' +
          '<div class="rules-category-title">স্বর্ণ</div>' +
          '<div class="rules-category-desc">৮৫ গ্রাম বা ৭.৫ তোলা</div>' +
        '</div>' +
        '<div class="rules-category-card asaba">' +
          '<div class="rules-category-icon">🥈</div>' +
          '<div class="rules-category-title">রূপা</div>' +
          '<div class="rules-category-desc">৫৯৫ গ্রাম বা ৫২.৫ তোলা</div>' +
        '</div>' +
        '<div class="rules-category-card dhawil">' +
          '<div class="rules-category-icon">💵</div>' +
          '<div class="rules-category-title">নগদ / সম্পদ</div>' +
          '<div class="rules-category-desc">রূপার নিসাব সমপরিমাণ মূল্য</div>' +
        '</div>' +
      '</div>' +
      '<div class="rule-item rule-orange" style="margin-top:10px;">' +
        '<span class="rule-num">💡</span>' +
        '<div>হানাফি মাযহাব মতে নগদ অর্থের নিসাব <strong>রূপার নিসাব</strong> অনুযায়ী নির্ধারিত হয়, যা গরিবদের জন্য বেশি সুবিধাজনক।</div>' +
      '</div>' +
    '</div>' +

    // যাকাতের হার টেবিল
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">📊 যাকাতের হার</h3>' +
      '<div class="rules-table-wrapper">' +
        '<table class="rules-table">' +
          '<thead><tr><th>সম্পদের ধরন</th><th>হার</th><th>শর্ত</th></tr></thead>' +
          '<tbody>' +
            '<tr><td>💵 নগদ / ব্যাংক</td><td><span class="fraction">২.৫%</span></td><td>নিসাব + ১ বছর</td></tr>' +
            '<tr><td>🥇 স্বর্ণ</td><td><span class="fraction">২.৫%</span></td><td>৮৫ গ্রাম + ১ বছর</td></tr>' +
            '<tr><td>🥈 রূপা</td><td><span class="fraction">২.৫%</span></td><td>৫৯৫ গ্রাম + ১ বছর</td></tr>' +
            '<tr><td>📦 ব্যবসায়িক পণ্য</td><td><span class="fraction">২.৫%</span></td><td>নিসাব + ১ বছর</td></tr>' +
            '<tr><td>🌾 সেচের ফসল</td><td><span class="fraction">৫%</span></td><td>৬৫৩ কেজি+, প্রতি ফসলে</td></tr>' +
            '<tr><td>🌧️ বৃষ্টির ফসল</td><td><span class="fraction">১০%</span></td><td>৬৫৩ কেজি+, প্রতি ফসলে</td></tr>' +
            '<tr><td>🐄 গরু / মহিষ</td><td><span class="fraction">পশু</span></td><td>৩০টি থেকে শুরু</td></tr>' +
            '<tr><td>🐑 ছাগল / ভেড়া</td><td><span class="fraction">পশু</span></td><td>৪০টি থেকে শুরু</td></tr>' +
            '<tr><td>🐪 উট</td><td><span class="fraction">পশু</span></td><td>৫টি থেকে শুরু</td></tr>' +
          '</tbody>' +
        '</table>' +
      '</div>' +
    '</div>' +

    // গবাদি পশুর বিস্তারিত
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">🐄 গবাদি পশুর যাকাতের বিস্তারিত</h3>' +
      '<div class="rules-cards-list">' +

        '<div class="rule-item rule-green">' +
          '<span class="rule-num">🐄</span>' +
          '<div><strong>গরু / মহিষ</strong><br>' +
            '৩০-৩৯টি → ১টি এক বছরের বাছুর<br>' +
            '৪০-৫৯টি → ১টি দুই বছরের গরু<br>' +
            '৬০টি → ২টি এক বছরের বাছুর<br>' +
            'এরপর প্রতি ৩০টিতে ১টি বাছুর যোগ হয়' +
          '</div>' +
        '</div>' +

        '<div class="rule-item rule-teal">' +
          '<span class="rule-num">🐑</span>' +
          '<div><strong>ছাগল / ভেড়া</strong><br>' +
            '৪০-১২০টি → ১টি ছাগল<br>' +
            '১২১-২০০টি → ২টি ছাগল<br>' +
            '২০১-৩০০টি → ৩টি ছাগল<br>' +
            'এরপর প্রতি ১০০টিতে ১টি' +
          '</div>' +
        '</div>' +

        '<div class="rule-item rule-orange">' +
          '<span class="rule-num">🐪</span>' +
          '<div><strong>উট</strong><br>' +
            '৫-৯টি → ১টি ছাগল<br>' +
            '১০-১৪টি → ২টি ছাগল<br>' +
            '১৫-১৯টি → ৩টি ছাগল<br>' +
            '২০-২৪টি → ৪টি ছাগল<br>' +
            '২৫-৩৫টি → ১টি এক বছরের উটের বাচ্চা' +
          '</div>' +
        '</div>' +

      '</div>' +
    '</div>' +

    // যাকাত পাওয়ার যোগ্য
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">🤲 যাকাত পাওয়ার যোগ্য ৮ শ্রেণী</h3>' +
      '<p style="font-size:0.8rem; color:#666; margin-bottom:10px;">📖 সূরা আত-তাওবা, আয়াত ৬০</p>' +
      '<div class="rules-category-grid" style="grid-template-columns:1fr 1fr;">' +
        '<div class="rules-category-card ashaab"><div class="rules-category-icon">😔</div><div class="rules-category-title">১. ফকির</div><div class="rules-category-desc">যার কিছুই নেই</div></div>' +
        '<div class="rules-category-card asaba"><div class="rules-category-icon">🧑‍🦯</div><div class="rules-category-title">২. মিসকিন</div><div class="rules-category-desc">যার আছে কিন্তু যথেষ্ট নয়</div></div>' +
        '<div class="rules-category-card dhawil"><div class="rules-category-icon">👷</div><div class="rules-category-title">৩. আমিল</div><div class="rules-category-desc">যাকাত সংগ্রহকারী</div></div>' +
        '<div class="rules-category-card ashaab"><div class="rules-category-icon">❤️</div><div class="rules-category-title">৪. মুআল্লাফাতুল কুলুব</div><div class="rules-category-desc">নওমুসলিম বা ইসলামের প্রতি আগ্রহী</div></div>' +
        '<div class="rules-category-card asaba"><div class="rules-category-icon">⛓️</div><div class="rules-category-title">৫. দাসমুক্তি</div><div class="rules-category-desc">দাসত্ব থেকে মুক্তির জন্য</div></div>' +
        '<div class="rules-category-card dhawil"><div class="rules-category-icon">💸</div><div class="rules-category-title">৬. ঋণগ্রস্ত</div><div class="rules-category-desc">ঋণ পরিশোধে অক্ষম ব্যক্তি</div></div>' +
        '<div class="rules-category-card ashaab"><div class="rules-category-icon">🕌</div><div class="rules-category-title">৭. ফি সাবিলিল্লাহ</div><div class="rules-category-desc">আল্লাহর পথে জিহাদকারী</div></div>' +
        '<div class="rules-category-card asaba"><div class="rules-category-icon">🧳</div><div class="rules-category-title">৮. ইবনুস সাবিল</div><div class="rules-category-desc">বিদেশে আটকা পড়া মুসাফির</div></div>' +
      '</div>' +
    '</div>' +

    // গুরুত্বপূর্ণ নিয়ম
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">⚖️ গুরুত্বপূর্ণ বিধান</h3>' +
      '<div class="rules-cards-list">' +

        '<div class="rule-item rule-blue">' +
          '<span class="rule-num">১</span>' +
          '<div><strong>হাওলে হাওল (এক বছর পূর্ণ)</strong><br>' +
          'নিসাব পরিমাণ সম্পদ পূর্ণ এক চন্দ্র বছর থাকলে তবেই যাকাত ফরজ। <em>(সুনানে আবু দাউদ: ১৫৭৩)</em></div>' +
        '</div>' +

        '<div class="rule-item rule-green">' +
          '<span class="rule-num">২</span>' +
          '<div><strong>ফসলে বছর নেই</strong><br>' +
          'ফসলের যাকাতে এক বছর পূর্ণ হওয়ার শর্ত নেই। প্রতিবার ফসল কাটার সময়ই দিতে হবে। <em>(বাকারা ২:২৬৭)</em></div>' +
        '</div>' +

        '<div class="rule-item rule-orange">' +
          '<span class="rule-num">৩</span>' +
          '<div><strong>যাকাত দিতে পারবেন না যাদের</strong><br>' +
          'নিজের মা-বাবা, সন্তান, স্বামী/স্ত্রী এবং বনি হাশিম বংশকে (নবীজির বংশ) যাকাত দেওয়া যাবে না।</div>' +
        '</div>' +

        '<div class="rule-item rule-purple">' +
          '<span class="rule-num">৪</span>' +
          '<div><strong>ঋণ বাদ দেওয়া যাবে</strong><br>' +
          'নিজের দেনা সম্পদ থেকে বাদ দিয়ে অবশিষ্ট নিসাব পরিমাণ হলে যাকাত দিতে হবে। <em>(হানাফি মাযহাব)</em></div>' +
        '</div>' +

        '<div class="rule-item rule-red">' +
          '<span class="rule-num">৫</span>' +
          '<div><strong>ব্যবহারযোগ্য সম্পদে যাকাত নেই</strong><br>' +
          'বাড়ি, গাড়ি, আসবাবপত্র, ব্যক্তিগত ব্যবহারের জিনিসে যাকাত নেই। শুধু উপার্জনযোগ্য ও সঞ্চিত সম্পদে যাকাত।</div>' +
        '</div>' +

        '<div class="rule-item rule-teal">' +
          '<span class="rule-num">৬</span>' +
          '<div><strong>নিয়ত জরুরি</strong><br>' +
          'যাকাত আদায়ের সময় মনে নিয়ত থাকতে হবে যে এটি যাকাত। নিয়ত ছাড়া সাধারণ দান হিসেবে গণ্য হবে।</div>' +
        '</div>' +

      '</div>' +
    '</div>' +

    // যা যাকাতযোগ্য নয়
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">🚫 যে সম্পদে যাকাত নেই</h3>' +
      '<div class="rules-ref-box">' +
        '<p>🏠 বসবাসের বাড়ি ও জমি</p>' +
        '<p>🚗 ব্যক্তিগত ব্যবহারের যানবাহন</p>' +
        '<p>👔 পরিধানের পোশাক ও গহনা (ব্যবহারযোগ্য, হানাফি মতে)</p>' +
        '<p>📚 পেশাগত ব্যবহারের যন্ত্রপাতি ও সরঞ্জাম</p>' +
        '<p>🍽️ গৃহস্থালি আসবাবপত্র</p>' +
      '</div>' +
    '</div>' +

    // রেফারেন্স
    '<div class="rules-section">' +
      '<h3 class="rules-section-title">📚 রেফারেন্স</h3>' +
      '<div class="rules-ref-box">' +
        '<p>📖 <strong>কুরআন:</strong> সূরা আত-তাওবা (৯:৬০, ৯:১০৩), সূরা আল-বাকারা (২:২৭৭)</p>' +
        '<p>📘 <strong>হাদিস:</strong> সহিহ বুখারি (হা: ১৩৯৫), সহিহ মুসলিম (হা: ৯৭৯)</p>' +
        '<p>📗 <strong>হাদিস:</strong> সুনানে আবু দাউদ (হা: ১৫৭২-১৫৭৩)</p>' +
        '<p>📙 <strong>ফিকহ:</strong> আল-হিদায়া — শায়খ বুরহানুদ্দিন আল-মারগিনানি (হানাফি)</p>' +
        '<p>📕 <strong>বাংলা:</strong> যাকাতের মাসায়েল — মুফতি তাকি উসমানি (অনূদিত)</p>' +
        '<p>🌐 <strong>অনলাইন:</strong> islamqa.info | daruliftaa.com</p>' +
      '</div>' +
    '</div>' +
  '<div style="text-align:center; margin-top:15px;">' +
'<button class="random-button" onclick="loadZakatCalc()" style="font-size:0.85rem;">🔙 পিছনে যান</button>' +
  '</div>';

  contentBox.innerHTML = '<div class="content-box">' + html + '</div>';
  contentBox.scrollIntoView({ behavior: "smooth" });
}

//বয়স-নির্ধারণ// 

function loadAgeConverter() {
  closeSidebar();
  var contentBox = document.getElementById('content-section');
  var html = '<div class="tools-page">' +
    '<div class="close-btn" onclick="clearContent()"> ❎ </div>' +
    '<h2 class="tools-title">🎂 Age Converter</h2>' +
    '<p class="rules-subtitle" style="text-align:center;">জন্ম তারিখ দিন — বিস্তারিত বয়স জানুন</p>' +

    // ইনপুট
    '<div class="zakat-section">' +
      '<h3 class="zakat-section-title">📅  জন্ম তারিখ লিখুন</h3>' +
      '<div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px;">' +
        '<div class="zakat-input-group">' +
          '<label></label>' +
          '<input type="number" id="age-day" min="1" max="31" placeholder="দিন" /></div>' +
        '<div class="zakat-input-group">' +
          '<label></label>' +
          '<select id="age-month" style="width:100%; padding:9px 8px; border:1px solid #ccc; border-radius:8px; font-size:0.85rem; outline:none;">' +
            '<option value="">মাস</option>' +
            '<option value="1">জানুয়ারি</option><option value="2">ফেব্রুয়ারি</option>' +
            '<option value="3">মার্চ</option><option value="4">এপ্রিল</option>' +
            '<option value="5">মে</option><option value="6">জুন</option>' +
            '<option value="7">জুলাই</option><option value="8">আগস্ট</option>' +
            '<option value="9">সেপ্টেম্বর</option><option value="10">অক্টোবর</option>' +
            '<option value="11">নভেম্বর</option><option value="12">ডিসেম্বর</option>' +
          '</select></div>' +
        '<div class="zakat-input-group">' +
          '<label></label>' +
          '<input type="number" id="age-year" min="1900" max="2100" placeholder="বছর" /></div>' +
      '</div>' +

      '<button class="zakat-calc-btn" style="margin-top:10px;" onclick="calculateAge()">🔍 বয়স হিসাব করুন</button>' +
    '</div>' +

    // ফলাফল
    '<div id="age-result" style="display:none;"></div>' +

    '<div style="text-align:center; margin-top:15px;">' +
      '<button class="random-button" onclick="loadToolsPage()" style="font-size:0.85rem;">🔙 টুলস মেনুতে ফিরুন</button>' +
    '</div>' +
  '</div>';

  contentBox.innerHTML = '<div class="content-box">' + html + '</div>';
  contentBox.scrollIntoView({ behavior: "smooth" });
}

function calculateAge() {
  var day   = parseInt(document.getElementById('age-day').value);
  var month = parseInt(document.getElementById('age-month').value);
  var year  = parseInt(document.getElementById('age-year').value);

  if (!day || !month || !year || year < 1900 || year > 2100) {
    alert('অনুগ্রহ করে সঠিক জন্ম তারিখ দিন।');
    return;
  }

  var birth = new Date(year, month - 1, day);
  var today = new Date();

  if (birth > today) {
    alert('জন্ম তারিখ ভবিষ্যতে হতে পারে না।');
    return;
  }

  // বছর, মাস, দিন
  var ageY = today.getFullYear() - birth.getFullYear();
  var ageM = today.getMonth() - birth.getMonth();
  var ageD = today.getDate() - birth.getDate();

  if (ageD < 0) {
    ageM--;
    var prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    ageD += prevMonth.getDate();
  }
  if (ageM < 0) { ageY--; ageM += 12; }

  // মোট হিসাব
  var totalDays    = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
  var totalWeeks   = Math.floor(totalDays / 7);
  var totalMonths  = ageY * 12 + ageM;
  var totalHours   = totalDays * 24;
  var totalMinutes = totalHours * 60;

  // পরের জন্মদিন
  var nextBirthday = new Date(today.getFullYear(), month - 1, day);
  if (nextBirthday <= today) nextBirthday.setFullYear(today.getFullYear() + 1);
  var daysToNext = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

  // বার নির্ণয়
  var weekDays = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
  var birthWeekDay = weekDays[birth.getDay()];

  // বয়সকাল
  var lifeStage = '';
  if (ageY < 3)        lifeStage = '👶 শিশু';
  else if (ageY < 13)  lifeStage = '🧒 বালক/বালিকা';
  else if (ageY < 18)  lifeStage = '🧑 কিশোর/কিশোরী';
  else if (ageY < 30)  lifeStage = '🙋 তরুণ/তরুণী';
  else if (ageY < 60)  lifeStage = '🧑‍💼 পরিণত বয়স';
  else                 lifeStage = '👴 প্রবীণ';

  var resultBox = document.getElementById('age-result');
  resultBox.style.display = 'block';
  resultBox.innerHTML =

    // মূল বয়স কার্ড
    '<div class="age-main-card">' +
      '<div class="age-main-icon">🎂</div>' +
      '<div class="age-main-text">' +
        '<span class="age-big">' + ageY + '</span>' +
        '<span class="age-label">বছর</span>' +
        '<span class="age-big">' + ageM + '</span>' +
        '<span class="age-label">মাস</span>' +
        '<span class="age-big">' + ageD + '</span>' +
        '<span class="age-label">দিন</span>' +
      '</div>' +
      '<div class="age-stage">' + lifeStage + '</div>' +
    '</div>' +

    // বিস্তারিত গ্রিড
    '<div class="age-grid">' +
      '<div class="age-card age-card-blue">' +
        '<div class="age-card-icon">📆</div>' +
        '<div class="age-card-val">' + totalDays.toLocaleString('bn-BD') + '</div>' +
        '<div class="age-card-label">মোট দিন</div>' +
      '</div>' +
      '<div class="age-card age-card-green">' +
        '<div class="age-card-icon">🗓️</div>' +
        '<div class="age-card-val">' + totalWeeks.toLocaleString('bn-BD') + '</div>' +
        '<div class="age-card-label">মোট সপ্তাহ</div>' +
      '</div>' +
      '<div class="age-card age-card-purple">' +
        '<div class="age-card-icon">🌙</div>' +
        '<div class="age-card-val">' + totalMonths.toLocaleString('bn-BD') + '</div>' +
        '<div class="age-card-label">মোট মাস</div>' +
      '</div>' +
      '<div class="age-card age-card-orange">' +
        '<div class="age-card-icon">⏰</div>' +
        '<div class="age-card-val">' + totalHours.toLocaleString('bn-BD') + '</div>' +
        '<div class="age-card-label">মোট ঘণ্টা</div>' +
      '</div>' +
    '</div>' +

    // জন্মদিনের তথ্য
    '<div class="age-info-box">' +
      '<div class="age-info-row">' +
        '<span>📅 জন্মবার</span><span><strong>' + birthWeekDay + '</strong></span>' +
      '</div>' + 
      '<div class="age-info-row">' +
        '<span>🎉 পরের জন্মদিন</span><span><strong>' + daysToNext + ' দিন পরে</strong></span>' +
      '</div>' +
      '<div class="age-info-row">' +
        '<span>⏱️ মোট মিনিট</span><span><strong>' + totalMinutes.toLocaleString('bn-BD') + '</strong></span>' +
      '</div>' +
    '</div>' +

    // মজার তথ্য
    '<div class="age-fun-box">' +
      '<h4>🌟 মজার তথ্য</h4>' +
      '<p>আপনি পৃথিবীতে এসেছেন <strong>' + totalDays.toLocaleString('bn-BD') + '</strong> দিন আগে!</p>' +
      '<p>আপনার হৃদয় এ পর্যন্ত প্রায় <strong>' + Math.floor(totalMinutes * 70).toLocaleString('bn-BD') + '</strong> বার স্পন্দিত হয়েছে।</p>' +
      (daysToNext === 1 ? '<p>🎊 আগামীকাল আপনার জন্মদিন! শুভেচ্ছা!</p>' : '') +
      (daysToNext <= 7 && daysToNext > 1 ? '<p>🎊 মাত্র ' + daysToNext + ' দিন পরেই আপনার জন্মদিন!</p>' : '') +
    '</div>';

  resultBox.scrollIntoView({ behavior: "smooth" });
}

//তারিখ রূপান্তর//

async function loadDateConverter() {
  closeSidebar();
  const contentBox = document.getElementById('content-section');

  const enMonths = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
  const bnMonths = ['বৈশাখ','জ্যৈষ্ঠ','আষাঢ়','শ্রাবণ','ভাদ্র','আশ্বিন','কার্তিক','অগ্রহায়ণ','পৌষ','মাঘ','ফাল্গুন','চৈত্র'];
  const arMonths = ['মুহাররম','সফর','রবিউল আউয়াল','রবিউস সানি','জুমাদাল উলা','জুমাদাস সানিয়া','রজব','শাবান','রমজান','শাওয়াল','জিলকদ','জিলহজ'];
  const arMonthInfo = [
    'আশুরার মাস — হজরত মুসা আ. এর মুক্তির দিন',
    'সফর — বিশেষ কোনো নিষেধ নেই, কুসংস্কার বর্জনীয়',
    'রবিউল আউয়াল — নবীজি ﷺ এর জন্ম ও ওফাতের মাস',
    'রবিউস সানি — ফাতেমা রা. এর ওফাত এই মাসে',
    'জুমাদাল উলা — শীতকালীন মাস',
    'জুমাদাস সানিয়া — হজরত আবু বকর রা. এর ওফাত',
    'রজব — হারাম মাস, ইসরা ও মিরাজের মাস',
    'শাবান — নবীজির প্রিয় মাস, শবে বরাত',
    'রমজান — কুরআন নাজিলের মাস, রোজার মাস',
    'শাওয়াল — ঈদুল ফিতর, ছয় রোজার মাস',
    'জিলকদ — হারাম মাস, হজের প্রস্তুতির মাস',
    'জিলহজ — হারাম মাস, হজ ও ঈদুল আজহার মাস'
  ];

  // গণনার ফাংশনগুলো
  function gregorianToJD(d, m, y) {
    const a = Math.floor((14 - m) / 12);
    const yr = y + 4800 - a;
    const mn = m + 12 * a - 3;
    return d + Math.floor((153 * mn + 2) / 5) + 365 * yr +
      Math.floor(yr / 4) - Math.floor(yr / 100) + Math.floor(yr / 400) - 32045;
  }

  function jdToGregorian(jd) {
    const z = Math.floor(jd + 0.5);
    const a = Math.floor((z - 1867216.25) / 36524.25);
    const A = z + 1 + a - Math.floor(a / 4);
    const b = A + 1524;
    const c = Math.floor((b - 122.1) / 365.25);
    const d = Math.floor(365.25 * c);
    const e = Math.floor((b - d) / 30.6001);
    const day = b - d - Math.floor(30.6001 * e);
    const month = e < 14 ? e - 1 : e - 13;
    const year = month > 2 ? c - 4716 : c - 4715;
    return { d: day, m: month, y: year };
  }

  function jdToBangla(jd) {
  const date = new Date((jd - 2440588) * 86400000);
  const gDay = date.getDate();
  const gMonth = date.getMonth() + 1;
  const gYear = date.getFullYear();

  const leap =
    (gYear % 400 === 0) ||
    (gYear % 4 === 0 && gYear % 100 !== 0);

  const banglaMonths = [
    "বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র",
    "আশ্বিন","কার্তিক","অগ্রহায়ণ","পৌষ",
    "মাঘ","ফাল্গুন","চৈত্র"
  ];
  const monthDays = [31,31,31,31,31,30,30,30,30,30,29,30];
  if (leap) monthDays[10] = 30;

  let bnYear = gYear - 593;
  let startYear = gYear;

  if (
    gMonth < 4 ||
    (gMonth === 4 && gDay < 14)
  ) {
    bnYear--;
    startYear--;
  }

  const banglaNewYear = new Date(startYear, 3, 14);
  const diffDays =
    Math.floor((date - banglaNewYear) / 86400000);
  let dayCount = diffDays;
  let bnMonth = 0;
  while (dayCount >= monthDays[bnMonth]) {
    dayCount -= monthDays[bnMonth];
    bnMonth++;
  }
  return {
    d: dayCount + 1,
    m: bnMonth + 1,
    y: bnYear
  };
}

  function banglaToJD(d, m, y) {
  const gYear = y + 593;
  const leap =
    (gYear % 400 === 0) ||
    (gYear % 4 === 0 && gYear % 100 !== 0);
  const monthDays = [31,31,31,31,31,30,30,30,30,30,29,30];
  if (leap) monthDays[10] = 30;
  let days = 0;
  for (let i = 0; i < m - 1; i++) {
    days += monthDays[i];
  }
  days += d - 1;
  const date = new Date(gYear, 3, 14);
  date.setDate(date.getDate() + days);
  return Math.floor(date.getTime() / 86400000) + 2440588;
}

  function jdToHijri(jd) {
    let l = Math.floor(jd) - 1948441 + 10632;
    const n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
              Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
        Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const hMonth = Math.floor((24 * l) / 709);
    const hDay = l - Math.floor((709 * hMonth) / 24);
    const hYear = 30 * n + j - 30;
    return { d: hDay, m: hMonth, y: hYear };
  }

  function hijriToJD(d, m, y) {
    return d + Math.ceil(29.5 * (m - 1)) +
      (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + 1948439 - 385;
  }

  

  function getWeekDays(enY, enM, enD) {
    const bn = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
    const en = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const ar = ['আল-আহাদ','আল-ইসনাইন','আস-সুলাসা','আল-আরবিআ','আল-খামিস','আল-জুমুআ','আস-সাবত'];
    const i = new Date(enY, enM - 1, enD).getDay();
    return { bn: bn[i], en: en[i], ar: ar[i] };
  }

  function showResult(enD, enM, enY, bnObj, arObj) {
    const w = getWeekDays(enY, enM, enD);
    const arInfo = (arObj && arObj.m >= 1 && arObj.m <= 12) ? arMonthInfo[arObj.m - 1] : '';
    document.getElementById('dc-result').style.display = 'block';
    document.getElementById('dc-result').innerHTML = `
      <div class="dc-result-wrapper">
        <div class="dc-result-card dc-en">
          <div class="dc-result-flag">🌐</div>
          <div class="dc-result-title">ইংরেজি (গ্রেগরিয়ান)</div>
          <div class="dc-result-date">${enD} ${enMonths[enM-1]} ${enY}</div>
          <div class="dc-result-sub">${w.en} | ${w.bn}</div>
        </div>
        <div class="dc-result-card dc-bn">
          <div class="dc-result-flag">🇧🇩</div>
          <div class="dc-result-title">বাংলা (বঙ্গাব্দ)</div>
          <div class="dc-result-date">${bnObj.d} ${bnMonths[bnObj.m-1]} ${bnObj.y}</div>
          <div class="dc-result-sub">${w.bn} | বাংলা সন</div>
        </div>
        <div class="dc-result-card dc-ar">
          <div class="dc-result-flag">🌙</div>
          <div class="dc-result-title">হিজরি (ইসলামি)</div>
          <div class="dc-result-date">${arObj.d} ${arMonths[arObj.m-1]} ${arObj.y} হি.</div>
          <div class="dc-result-sub">${w.ar}<br>${arInfo}</div>
        </div>
      </div>`;
    document.getElementById('dc-result').scrollIntoView({ behavior: 'smooth' });
  }

  // বাটন ফাংশন window এ রাখা
  window.dcTab = function(type) {
    ['en','bn','ar'].forEach(t => {
      document.getElementById('dc-panel-' + t).style.display = t === type ? 'block' : 'none';
      document.getElementById('tab-' + t).classList.toggle('dc-tab-active', t === type);
    });
    document.getElementById('dc-result').style.display = 'none';
  };

  window.convertFromEnglish = function() {
    const d = parseInt(document.getElementById('en-day').value);
    const m = parseInt(document.getElementById('en-month').value);
    const y = parseInt(document.getElementById('en-year').value);
    if (!d || !m || !y) { alert('সঠিক তারিখ দিন।'); return; }
    const jd = gregorianToJD(d, m, y);
    showResult(d, m, y, jdToBangla(jd), jdToHijri(jd));
  };

  window.convertFromBangla = function() {
    const d = parseInt(document.getElementById('bn-day').value);
    const m = parseInt(document.getElementById('bn-month').value);
    const y = parseInt(document.getElementById('bn-year').value);
    if (!d || !m || !y) { alert('সঠিক তারিখ দিন।'); return; }
    const jd = banglaToJD(d, m, y);
    const en = jdToGregorian(jd);
    showResult(en.d, en.m, en.y, { d, m, y }, jdToHijri(jd));
  };

  window.convertFromHijri = function() {
    const d = parseInt(document.getElementById('ar-day').value);
    const m = parseInt(document.getElementById('ar-month').value);
    const y = parseInt(document.getElementById('ar-year').value);
    if (!d || !m || !y) { alert('সঠিক তারিখ দিন।'); return; }
    const jd = hijriToJD(d, m, y);
    const en = jdToGregorian(jd);
    showResult(en.d, en.m, en.y, jdToBangla(jd), { d, m, y });
  };

  // আজকের তারিখ
  const today = new Date();
  const td = today.getDate(), tm = today.getMonth() + 1, ty = today.getFullYear();
  const tjd = gregorianToJD(td, tm, ty);
  const tbn = jdToBangla(tjd);
  const tw = getWeekDays(ty, tm, td);

  // ✅ ব্যাকআপ হিসেবে গাণিতিক হিসাব
  let tar = jdToHijri(tjd);

  // ✅ Aladhan API থেকে সঠিক হিজরি তারিখ আনো
  try {
    const day = td.toString().padStart(2, '0');
    const month = tm.toString().padStart(2, '0');
    const res = await fetch(`https://api.aladhan.com/v1/gToH?date=${day}-${month}-${ty}`);
    const data = await res.json();
    const h = data.data.hijri;

    // ✅ বাংলাদেশের জন্য ১ দিন বিয়োগ
    let hDay = parseInt(h.day) - 1;
    let hMonth = parseInt(h.month.number);
    let hYear = parseInt(h.year);

    if (hDay < 1) {
      hMonth -= 1;
      if (hMonth < 1) {
        hMonth = 12;
        hYear -= 1;
      }
      hDay = 30; // হিজরি মাস সর্বোচ্চ ৩০ দিন
    }

    tar = { d: hDay, m: hMonth, y: hYear };
  } catch (e) {
    // ইন্টারনেট না থাকলে গাণিতিক হিসাব চলবে
  }

  const html = `
    <div class="tools-page">
   <div class="close-btn" onclick="clearContent()"> ❎ </div>
  <div style="text-align:center;margin-top:15px;">
        <button class="random-button" onclick="loadToolsPage()" style="font-size:0.85rem;">🔙 টুলস মেনুতে ফিরুন</button>
      </div>
      <h2 class="tools-title">📅 তারিখ রূপান্তরকারী</h2>
      <p class="rules-subtitle" style="text-align:center;">ইংরেজি ↔ বাংলা ↔ আরবি (হিজরি)</p>

      <div class="dc-tab-bar">
        <button class="dc-tab dc-tab-active" id="tab-en" onclick="dcTab('en')">🌐 ইংরেজি</button>
        <button class="dc-tab" id="tab-bn" onclick="dcTab('bn')">🇧🇩 বাংলা</button>
        <button class="dc-tab" id="tab-ar" onclick="dcTab('ar')">🌙 হিজরি</button>
      </div>

      <div id="dc-panel-en" class="dc-panel">
        <div class="zakat-section">
          <h3 class="zakat-section-title">📅 ইংরেজি তারিখ দিন</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
            <div class="zakat-input-group">
              <input type="number" id="en-day" min="1" max="31" placeholder="দিন" />
            </div>
            <div class="zakat-input-group">
              <select id="en-month" style="width:100%;padding:9px 8px;border:1px solid #ccc;border-radius:8px;font-size:0.85rem;outline:none;">
                <option value="">মাস</option>
                <option value="1">জানুয়ারি</option><option value="2">ফেব্রুয়ারি</option>
                <option value="3">মার্চ</option><option value="4">এপ্রিল</option>
                <option value="5">মে</option><option value="6">জুন</option>
                <option value="7">জুলাই</option><option value="8">আগস্ট</option>
                <option value="9">সেপ্টেম্বর</option><option value="10">অক্টোবর</option>
                <option value="11">নভেম্বর</option><option value="12">ডিসেম্বর</option>
              </select>
            </div>
            <div class="zakat-input-group">
              <input type="number" id="en-year" placeholder="বছর" />
            </div>
          </div>
          <button class="zakat-calc-btn" style="margin-top:10px;" onclick="convertFromEnglish()">🔄 রূপান্তর করুন</button>
        </div>
      </div>

      <div id="dc-panel-bn" class="dc-panel" style="display:none;">
        <div class="zakat-section">
          <h3 class="zakat-section-title">🇧🇩 বাংলা তারিখ দিন</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
            <div class="zakat-input-group">
              <input type="number" id="bn-day" min="1" max="31" placeholder="দিন" />
            </div>
            <div class="zakat-input-group">
              <select id="bn-month" style="width:100%;padding:9px 8px;border:1px solid #ccc;border-radius:8px;font-size:0.85rem;outline:none;">
                <option value="">মাস</option>
                <option value="1">বৈশাখ</option><option value="2">জ্যৈষ্ঠ</option>
                <option value="3">আষাঢ়</option><option value="4">শ্রাবণ</option>
                <option value="5">ভাদ্র</option><option value="6">আশ্বিন</option>
                <option value="7">কার্তিক</option><option value="8">অগ্রহায়ণ</option>
                <option value="9">পৌষ</option><option value="10">মাঘ</option>
                <option value="11">ফাল্গুন</option><option value="12">চৈত্র</option>
              </select>
            </div>
            <div class="zakat-input-group">
              <input type="number" id="bn-year" placeholder="বঙ্গাব্দ" />
            </div>
          </div>
          <button class="zakat-calc-btn" style="margin-top:10px;" onclick="convertFromBangla()">🔄 রূপান্তর করুন</button>
        </div>
      </div>

      <div id="dc-panel-ar" class="dc-panel" style="display:none;">
        <div class="zakat-section">
          <h3 class="zakat-section-title">🌙 হিজরি তারিখ দিন</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
            <div class="zakat-input-group">
              <input type="number" id="ar-day" min="1" max="30" placeholder="দিন" />
            </div>
            <div class="zakat-input-group">
              <select id="ar-month" style="width:100%;padding:9px 8px;border:1px solid #ccc;border-radius:8px;font-size:0.85rem;outline:none;">
                <option value="">মাস</option>
                <option value="1">মুহাররম</option><option value="2">সফর</option>
                <option value="3">রবিউল আউয়াল</option><option value="4">রবিউস সানি</option>
                <option value="5">জুমাদাল উলা</option><option value="6">জুমাদাস সানিয়া</option>
                <option value="7">রজব</option><option value="8">শাবান</option>
                <option value="9">রমজান</option><option value="10">শাওয়াল</option>
                <option value="11">জিলকদ</option><option value="12">জিলহজ</option>
              </select>
            </div>
            <div class="zakat-input-group">
              <input type="number" id="ar-year" placeholder="হিজরি" />
            </div>
          </div>
          <button class="zakat-calc-btn" style="margin-top:10px;" onclick="convertFromHijri()">🔄 রূপান্তর করুন</button>
        </div>
      </div>

      <div id="dc-result" style="display:none;"></div>

      <div class="dc-today-box">
        <div class="dc-today-title">📌 আজকের তারিখ — ${tw.bn} | ${tw.en} | ${tw.ar}</div>
        <div class="dc-today-grid">
          <div class="dc-today-item dc-today-en">
            <div class="dc-today-icon">🌐</div>
            <div class="dc-today-label">ইংরেজি</div>
            <div class="dc-today-val">${td} ${enMonths[tm-1]}</div>
            <div class="dc-today-year">${ty}</div>
          </div>
          <div class="dc-today-item dc-today-bn">
            <div class="dc-today-icon">🇧🇩</div>
            <div class="dc-today-label">বাংলা</div>
            <div class="dc-today-val">${tbn.d} ${bnMonths[tbn.m-1]}</div>
            <div class="dc-today-year">${tbn.y} বঙ্গাব্দ</div>
          </div>
          <div class="dc-today-item dc-today-ar">
            <div class="dc-today-icon">🌙</div>
            <div class="dc-today-label">হিজরি</div>
            <div class="dc-today-val">${tar.d} ${arMonths[tar.m-1]}</div>
            <div class="dc-today-year">${tar.y} হিজরি</div>
          </div>
        </div>
        <div class="zakat-madhhab-note" style="margin-top:10px;">⚠️ হিজরি তারিখ গাণিতিক হিসাবে প্রদর্শিত। চাঁদ দেখার উপর নির্ভরশীল প্রকৃত তারিখ ১ দিন কম-বেশি হতে পারে।</div>
      </div>

      <div style="text-align:center;margin-top:15px;">
        <button class="random-button" onclick="loadToolsPage()" style="font-size:0.85rem;">🔙 টুলস মেনুতে ফিরুন</button>
      </div>
    </div>`;

  contentBox.innerHTML = `<div class="content-box">${html}</div>`;
  contentBox.scrollIntoView({ behavior: 'smooth' });
}

// =============================================
// কুরআন শব্দাবলি — vocab-data.js হিসাবে quran ফোল্ডারে আছে
// =============================================

// স্টেট
let vScreen  = "home"; // home | cat | list | flashcard | quiz | result
let vPrevScreen = "home";
let vCat     = "all";
let vSearch  = "";
let vPage    = 1;
let vFcIdx   = 0;
let vFcFlip  = false;
let vLearned = new Set();
let vQWords  = [];
let vQIdx    = 0;
let vQOpts   = [];
let vQAns    = null;
let vScore   = 0;
let vQCat    = "all";
const PER_PAGE = 20;
const QUIZ_N   = 10;

// =============================================
// মেইন এন্ট্রি — index.html বাটন থেকে কল হবে
// =============================================
function loadVocabSection() {
  // অটো ক্লোজ বন্ধ করো
  const box = document.getElementById('random-display');
  if (box) box.onclick = null;

  vScreen = "home";
  renderVocab();
  setTimeout(() => {
    document.getElementById('vocab-root')?.scrollIntoView({ behavior:'smooth', block:'start' });
  }, 50);
}

// =============================================
// রেন্ডার
// =============================================
function renderVocab() {
  let el = document.getElementById('vocab-root');
  if (!el) {
    el = document.createElement('div');
    el.id = 'vocab-root';
    document.getElementById('random-display').innerHTML = '';
    document.getElementById('random-display').appendChild(el);
  }
  if (vScreen === "home")      el.innerHTML = vocabHomeHTML();
  else if (vScreen === "cat")  el.innerHTML = vocabCatHTML();
  else if (vScreen === "list") el.innerHTML = vocabListHTML();
  else if (vScreen === "flashcard") el.innerHTML = vocabFcHTML();
  else if (vScreen === "quiz")      el.innerHTML = vocabQuizHTML();
  else if (vScreen === "result")    el.innerHTML = vocabResultHTML();
}

// =============================================
// TOPBAR হেল্পার
// =============================================
function vocabTopbar(title, backScreen) {
  return `
  <div class="vocab-topbar">
    <button class="vocab-btn-back" onclick="vocabGo('${backScreen}')">🏠 হোম</button>
    <span class="vocab-topbar-title">${title}</span>
    <button class="vocab-btn-close" onclick="vocabClose()">✕ বন্ধ</button>
  </div>`;
}

function vocabGo(screen) { vScreen = screen; renderVocab(); }

function vocabClose() {
  document.getElementById('random-display').innerHTML = '';
  setAutoCloseBoxSimple(); // আবার চালু করো
  scrollToTop();
}


// =============================================
// HOME
// =============================================
    function vocabHomeHTML() {
  const savedCat = localStorage.getItem('lastFcCat');
  const savedIdx = localStorage.getItem('lastFcIdx');
  const savedWord = savedIdx ? VOCAB_WORDS.find((w,i) => {
    const words = savedCat==="all" ? VOCAB_WORDS : VOCAB_WORDS.filter(w=>w.cat===savedCat);
    return words[parseInt(savedIdx)]?.id === w.id;
  }) : null;

  const lastReadHTML = savedWord ? `
    <div class="vocab-last-read" onclick="vocabGoFc('${savedCat}')">
      📖 সর্বশেষ পড়েছিলে —
      <span class="vocab-last-arabic">${savedWord.arabic}</span>
      <span class="vocab-last-bangla">${savedWord.bangla}</span>
      <span class="vocab-last-btn">সেখান থেকে শুরু →</span>
    </div>` : '';

  return `
  <div class="vocab-wrap">
    ${vocabTopbar('কুরআনের <br> শব্দাবলি', 'home')}
    <div class="vocab-home-body">
      <div class="vocab-home-title">📖 কুরআনের শব্দাবলি</div>
      <div class="vocab-home-subtitle">শিখুন · অনুশীলন করুন · মনে রাখুন</div>
      ${lastReadHTML}
      <div class="vocab-home-stats">
        <span><b>${vLearned.size}</b> শেখা</span>
        <span>|</span>
        <span><b>${VOCAB_WORDS.length}</b> মোট</span>
      </div>

      <div class="vocab-quick-grid">
        <button class="vocab-quick-btn" onclick="vocabGoFc('all')">
          <div class="icon">🃏</div>
          <div class="label">ফ্ল্যাশকার্ড</div>
        </button>
        <button class="vocab-quick-btn" onclick="vocabGoQuiz('all')">
          <div class="icon">❓</div>
          <div class="label">কুইজ</div>
        </button>
        <button class="vocab-quick-btn" onclick="vocabGoList('all')">
          <div class="icon">📋</div>
          <div class="label">সব শব্দ</div>
        </button>
        <button class="vocab-quick-btn" onclick="vocabGoList('all', true)">
          <div class="icon">🔍</div>
          <div class="label">শব্দ খুঁজুন</div>
        </button>
      </div>
    </div>

    <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('cat')">☰ ক্যাটাগরি / সূচি</button>
    </div>
  </div>`;
}

// =============================================
// CATEGORY PAGE
// =============================================
function vocabCatHTML() {
  const items = VOCAB_CATEGORIES.map(cat => {

    if (cat.locked) return `
      <div class="vocab-cat-item locked">
        <div class="vocab-cat-item-title">${cat.label} <span style="font-size:13px;color:#aaa;">🔒 শীঘ্রই</span></div>
      </div>`;

   if (cat.type === 'grammar1') return `
      <div class="vocab-cat-item" onclick="showArabicGrammar1()" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;">
        <div class="vocab-cat-item-title" style="margin:0;">📖 ${cat.label}</div>
        <span style="font-size:19.5px;color:#1a6b6b;">›</span>
      </div>`;

    if (cat.type === 'grammar') return `
      <div class="vocab-cat-item" onclick="showArabicGrammar2()" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;">
        <div class="vocab-cat-item-title" style="margin:0;">📖 ${cat.label}</div>
        <span style="font-size:19.5px;color:#1a6b6b;">›</span>
      </div>`;

    if (cat.type === 'grammar2') return `
      <div class="vocab-cat-item" onclick="showArabicGrammar3()" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;">
        <div class="vocab-cat-item-title" style="margin:0;">📖 ${cat.label}</div>
        <span style="font-size:19.5px;color:#1a6b6b;">›</span>
      </div>`;

      if (cat.type === 'tajweed') return `
  <div class="vocab-cat-item" onclick="showArabicTajweed()" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;">
    <div class="vocab-cat-item-title" style="margin:0;">🗣️ ${cat.label}</div>
    <span style="font-size:19.5px;color:#1a6b6b;">›</span>
  </div>`;

    return `
      <div class="vocab-cat-item">
        <div class="vocab-cat-item-title">${cat.label}</div>
        <div class="vocab-cat-item-btns">
          <button class="vocab-cat-action" onclick="vocabGoFc('${cat.id}')">🃏 ফ্ল্যাশকার্ড</button>
          <button class="vocab-cat-action" onclick="vocabGoQuiz('${cat.id}')">❓ কুইজ</button>
          <button class="vocab-cat-action" onclick="vocabGoList('${cat.id}')">📋 শব্দ</button>
        </div>
      </div>`;

  }).join('');

  return `
  <div class="vocab-wrap">
    ${vocabTopbar('ক্যাটাগরি / সূচি', 'home')}
    <div class="vocab-cat-body">${items}</div>
    <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('home')">↩️ হোমে পেজ</button>
    </div>
  </div>`;
}

// =============================================
// LIST
// =============================================
function vocabGoList(cat, focusSearch) {
  vCat = cat || "all"; vSearch = ""; vPage = 1;
  vScreen = "list"; renderVocab();
  if (focusSearch) setTimeout(() => document.getElementById('vSearchBox')?.focus(), 100);
}

function vocabGetFiltered() {
  let w = VOCAB_WORDS;
  if (vCat !== "all") w = w.filter(x => x.cat === vCat);
  if (vSearch.trim()) {
    const q = vSearch.trim().toLowerCase();

    // আইডি সার্চ — শুধু নম্বর হলে
    if (/^\d+$/.test(q)) {
      return w.filter(x => x.id === parseInt(q));
    }

    w = w.filter(x =>
      x.arabic.includes(vSearch.trim()) ||
      x.bangla.toLowerCase().includes(q) ||
      x.english.toLowerCase().includes(q) ||
      x.pro.toLowerCase().includes(q)
    );
  }
  return w;
}

function vocabListHTML() {
  const filtered  = vocabGetFiltered();
  const total     = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageWords = filtered.slice((vPage-1)*PER_PAGE, vPage*PER_PAGE);

  const chips = [
    `<button class="vocab-chip ${vCat==='all'?'active':''}" onclick="vocabFilterCat('all')">সব</button>`,
    ...VOCAB_CATEGORIES.filter(c=>!c.locked).map(c => {
      const short = c.label.split('(')[0].split('–')[0].trim().split(' ').slice(0,3).join(' ');
      return `<button class="vocab-chip ${vCat===c.id?'active':''}" onclick="vocabFilterCat('${c.id}')">${short}</button>`;
    })
  ].join('');

  
  const rows = pageWords.length === 0
    ? `<div style="text-align:center;padding:36px 0;color:#aaa;font-size:17px;">🔍 কোনো শব্দ পাওয়া যায়নি</div>`
    : pageWords.map(w => `
      <div class="vocab-word-row" id="vWord_${w.id}" onclick="vocabGoFcFromWord(${w.id})">
        <span class="vocab-word-dot ${vLearned.has(w.id)?'learned':''}">●</span>
        <span class="vocab-word-arabic">${w.arabic}</span>
        <div class="vocab-word-info">
          <div class="vocab-word-bangla">${w.bangla}</div>
          <div class="vocab-word-english">${w.english}</div>
         <div class="vocab-word-sub">${w.pro}${w.sub ? ` · ${w.sub}` : ''}${w.count ? ` · 📖 ${w.count} বার` : ''}</div>
        </div>
         <span class="vocab-word-id">#${w.id}</span>
      </div>`).join('');

  const pages = total > 1 ? `
    <div class="vocab-pagination">
      <button class="vocab-page-btn" onclick="vocabChangePage(${vPage-1})" ${vPage===1?'disabled':''}>← আগে</button>
      <span style="font-size:14.5px;color:#555;">${vPage} / ${total}</span>
      <button class="vocab-page-btn" onclick="vocabChangePage(${vPage+1})" ${vPage===total?'disabled':''}>পরে →</button>
    </div>` : '';

  return `
  <div class="vocab-wrap">
    ${vocabTopbar(`শব্দ তালিকা (<span id="vWordCount">${filtered.length}টি</span>)`, 'home')}
    <div class="vocab-list-body">
      <div class="vocab-search-wrap">
        <input id="vSearchBox" class="vocab-search-input" type="text" value="${vSearch}"
          oninput="vocabDoSearch(this.value)" placeholder="🔍 আরবি / বাংলা / English লিখুন..." />
        ${vSearch ? `<button class="vClearBtn" onclick="vocabDoSearch('')">✕</button>` : ''}
      </div>
      <div class="vocab-filter-chips">${chips}</div>
     ${pages}
    <div id="vWordList">${rows}</div>
      ${pages}
    </div>
    <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('cat')">☰ ক্যাটাগরি / সূচি</button>
    </div>
  </div>`;
}

function vocabFilterCat(c) { vCat = c; vPage = 1; renderVocab(); }
function vocabDoSearch(v) {
  vSearch = v;
  vPage = 1;
  const filtered = vocabGetFiltered();
  const pageWords = filtered.slice(0, PER_PAGE);
  const rows = pageWords.length === 0
    ? `<div style="text-align:center;padding:36px 0;color:#aaa;font-size:17px;">🔍 কোনো শব্দ পাওয়া যায়নি</div>`
    : pageWords.map(w => `
      <div class="vocab-word-row" id="vWord_${w.id}" onclick="vocabGoFcFromWord(${w.id})">
        <span class="vocab-word-dot ${vLearned.has(w.id)?'learned':''}">●</span>
        <span class="vocab-word-arabic">${w.arabic}</span>
        <div class="vocab-word-info">
          <div class="vocab-word-bangla">${w.bangla}</div>
          <div class="vocab-word-english">${w.english}</div>
         <div class="vocab-word-sub">${w.pro}${w.sub ? ` · ${w.sub}` : ''}${w.count ? ` · 📖 ${w.count}বার` : ''}</div>
        </div>
       <span class="vocab-word-id">#${w.id}</span>
      </div>`).join('');
  const el = document.getElementById('vWordList');
  if (el) el.innerHTML = rows;
  const countEl = document.getElementById('vWordCount');
  if (countEl) countEl.textContent = filtered.length + 'টি';
  const clearBtn = document.getElementById('vClearBtn');
  if (clearBtn) clearBtn.style.display = v ? 'block' : 'none';
}
function vocabChangePage(p) {
  vPage = p;
  renderVocab();
  setTimeout(() => {
    document.getElementById('vocab-root')?.scrollIntoView({ behavior:'smooth', block:'start' });
  }, 50);
}
function vocabGoFcFromWord(id) {
  const word = VOCAB_WORDS.find(w => w.id === id);
  if (!word) return;

  vCat = word.cat;
  const words = VOCAB_WORDS.filter(w => w.cat === vCat);
  vFcIdx = words.findIndex(w => w.id === id);
  vFcFlip = false;
  vScreen = "flashcard";

  localStorage.setItem('lastFcIdx', vFcIdx);
  localStorage.setItem('lastFcCat', vCat);

  renderVocab();
}
// =============================================
// FLASHCARD
// =============================================
function vocabGoFc(cat) {
  vCat = cat || "all";
  vFcFlip = false;
  const savedCat = localStorage.getItem('lastFcCat');
  const savedIdx = localStorage.getItem('lastFcIdx');
  if (savedCat && savedIdx && savedCat === vCat) {
    vFcIdx = parseInt(savedIdx);
  } else {
    vFcIdx = 0;
  }
  vScreen = "flashcard";
  renderVocab();
}

function vocabFcHTML() {
  const words = vCat === "all" ? VOCAB_WORDS : VOCAB_WORDS.filter(w => w.cat === vCat);
  const word  = words[vFcIdx] || words[0];
  const catLabel = VOCAB_CATEGORIES.find(x => x.id === word?.cat)?.label || "";
  const pct   = ((vFcIdx+1)/words.length*100).toFixed(1);

    const cardInner = !vFcFlip
  ? `<div class="vocab-fc-arabic">${word?.arabic}</div>
     <div class="vocab-fc-pro">${word?.pro}</div>
     ${word?.count ? `<div style="margin-top:10px;background:#f0d99e;border:1px solid #ffe082;border-radius:20px;padding:4px 14px;display:inline-block;font-size:14px;color:#333;">📖 কুরআনে ${word.count} বার</div>` : ''}
     <div class="vocab-fc-btn-row">
       <button class="vocab-fc-meaning-btn" onclick="event.stopPropagation();vocabFlip()">অর্থ দেখুন</button>
       ${word?.forms ? `<button class="vocab-fc-form-btn" onclick="event.stopPropagation();vocabShowForms(${word.id})">রূপান্তর</button>` : ''}
     </div>`
  : `<div class="vocab-fc-bangla">${word?.bangla}</div>
     <div class="vocab-fc-english">${word?.english}</div>
     <div class="vocab-fc-arabic-sm">${word?.arabic}</div>`;

  return `
  <div class="vocab-wrap">
    ${vocabTopbar(`ফ্ল্যাশকার্ড — ${vFcIdx+1}/${words.length}`, 'home')}
    <div class="vocab-fc-body">
      <div class="vocab-fc-progress-bar">
  <div class="vocab-fc-progress-fill" style="width:${pct}%"></div>
</div>
<input type="range" class="vocab-fc-slider"
  min="0" max="${words.length-1}" value="${vFcIdx}"
  onchange="vocabSliderNav(this.value)">
     <div class="vocab-fc-badge">
  <span>${catLabel}</span>
  ${word?.sub ? `<span style="margin-left:6px;background:#000000;border:1px solid #ffe082;border-radius:12px;padding:3px 10px;font-size:14.5px;color:#fff;">${word.sub}</span>` : ''}
</div>
      <div class="vocab-fc-card ${vFcFlip?'flipped':''}" onclick="vocabFlip()">
        ${cardInner}
      </div>
      <div style="text-align:center;margin-bottom:10px;">
  <button onclick="vocabFcGoToList()" style="background:#bef5f7;border:1px solid #6cabad;border-radius:10px;padding:6px 16px;font-size:14px;color:#111;cursor:pointer;">
    📋 শব্দতালিকায় দেখুন
  </button>
</div>
<div class="vocab-fc-actions">
        <button class="vocab-fc-nav" onclick="vocabFcNav(-1)">← আগের</button>
        <button class="vocab-fc-learned ${vLearned.has(word?.id)?'active':''}" onclick="vocabToggleLearned(${word?.id})">
          ${vLearned.has(word?.id) ? '✓ শিখেছি' : 'শিখেছি'}
        </button>
        <button class="vocab-fc-nav" onclick="vocabFcNav(1)">পরের →</button>
      </div>
    </div>
    <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('cat')">☰ ক্যাটাগরি / সূচি</button>
    </div>
  </div>`;
}

function vocabFcGoToList() {
  const words = vCat === "all" ? VOCAB_WORDS : VOCAB_WORDS.filter(w => w.cat === vCat);
  const currentWord = words[vFcIdx];
  if (!currentWord) return;

  // যে পেজে এই শব্দ আছে সেটা বের করি
  const filtered = VOCAB_WORDS.filter(w => vCat === "all" || w.cat === vCat);
  const wordIndex = filtered.findIndex(w => w.id === currentWord.id);
  vPage = Math.ceil((wordIndex + 1) / PER_PAGE);
  vSearch = "";
  vScreen = "list";
  renderVocab();

  // শব্দটিতে হাইলাইট করি
  setTimeout(() => {
    const el = document.getElementById('vWord_' + currentWord.id);
    if (el) {
      el.scrollIntoView({ behavior:'smooth', block:'center' });
      el.style.background = '#fff8e1';
      el.style.border = '1px solid #ffe082';
      setTimeout(() => {
        el.style.background = '';
        el.style.border = '';
      }, 2000);
    }
  }, 100);
}

function vocabSliderNav(val) {
  vFcIdx = parseInt(val);
  vFcFlip = false;
  localStorage.setItem('lastFcIdx', vFcIdx);
  localStorage.setItem('lastFcCat', vCat);
  renderVocab();
}

function vocabFlip() { vFcFlip = !vFcFlip; renderVocab(); }
function vocabFcNav(d) {
  const words = vCat==="all" ? VOCAB_WORDS : VOCAB_WORDS.filter(w=>w.cat===vCat);
  vFcFlip = false;
  vFcIdx  = (vFcIdx + d + words.length) % words.length;
  localStorage.setItem('lastFcIdx', vFcIdx);
  localStorage.setItem('lastFcCat', vCat);
  renderVocab();
}

function vocabToggleLearned(id) {
  vLearned.has(id) ? vLearned.delete(id) : vLearned.add(id);
  renderVocab();
}

// =============================================
// QUIZ
// =============================================
function vocabGoQuiz(cat) {
  const pool = cat==="all" ? VOCAB_WORDS : VOCAB_WORDS.filter(w=>w.cat===cat);
  if (pool.length < 4) { alert("এই ক্যাটাগরিতে পর্যাপ্ত শব্দ নেই!"); return; }
  vQWords = [...pool].sort(()=>Math.random()-0.5).slice(0, Math.min(QUIZ_N, pool.length));
  vQCat = cat; vQIdx = 0; vScore = 0; vQAns = null;
  vocabGenOpts(pool);
  vScreen = "quiz"; renderVocab();
}

function vocabGenOpts(pool) {
  const correct = vQWords[vQIdx];
  const others  = [...pool].filter(w=>w.id!==correct.id).sort(()=>Math.random()-0.5).slice(0,3);
  vQOpts = [...others, correct].sort(()=>Math.random()-0.5);
}

function vocabHandleQuiz(optId) {
  if (vQAns !== null) return;
  vQAns = optId;
  if (optId === vQWords[vQIdx].id) vScore++;
  renderVocab();
  setTimeout(() => {
    const next = vQIdx + 1;
    if (next >= vQWords.length) { vScreen = "result"; renderVocab(); return; }
    vQIdx = next; vQAns = null;
    const pool = vQCat==="all" ? VOCAB_WORDS : VOCAB_WORDS.filter(w=>w.cat===vQCat);
    vocabGenOpts(pool);
    renderVocab();
  }, 900);
}

function vocabQuizHTML() {
  const word = vQWords[vQIdx];
  const pct  = (vQIdx/vQWords.length*100).toFixed(1);

  const opts = vQOpts.map(opt => {
    let cls = '';
    if (vQAns !== null) {
      if (opt.id === word.id) cls = 'correct';
      else if (opt.id === vQAns) cls = 'wrong';
    }
    return `<button class="vocab-quiz-opt ${cls}" onclick="vocabHandleQuiz(${opt.id})">
      ${opt.bangla} <span class="vocab-quiz-opt-sub">(${opt.english})</span>
    </button>`;
  }).join('');

  return `
  <div class="vocab-wrap">
    <div class="vocab-topbar">
      <button class="vocab-btn-back" onclick="vocabGo('home')">হোম পেজ</button>
      <span class="vocab-quiz-score">✓ ${vScore} / ${vQIdx}</span>
      <button class="vocab-btn-close" onclick="vocabClose()">✕ বন্ধ</button>
    </div>
    <div class="vocab-quiz-body">
      <div class="vocab-fc-progress-bar">
        <div class="vocab-fc-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="vocab-quiz-question">
        <div class="vocab-quiz-qnum">প্রশ্ন ${vQIdx+1} / ${vQWords.length}</div>
        <div class="vocab-quiz-arabic">${word?.arabic}</div>
        <div class="vocab-quiz-pro">${word?.pro}</div>
        <div class="vocab-quiz-label">বাংলা অর্থ কি?</div>
      </div>
      <div>${opts}</div>
    </div>
  </div>`;
}

// =============================================
// RESULT
// =============================================
function vocabResultHTML() {
  const pct   = Math.round(vScore/vQWords.length*100);
  const emoji = pct>=80?"🌟":pct>=50?"👍":"📚";
  return `
  <div class="vocab-wrap">
    ${vocabTopbar('ফলাফল', 'home')}
    <div class="vocab-result-body">
      <div class="vocab-result-emoji">${emoji}</div>
      <div class="vocab-result-title">কুইজ শেষ!</div>
      <div class="vocab-result-box">
        <div class="vocab-result-pct">${pct}%</div>
        <div class="vocab-result-sub">${vScore} / ${vQWords.length} সঠিক</div>
      </div>
      <div class="vocab-result-btns">
        <button class="vocab-result-retry" onclick="vocabGoQuiz(vQCat)">🔄 আবার চেষ্টা</button>
        <button class="vocab-result-home"  onclick="vocabGo('home')">🏠 হোমে ফিরুন</button>
      </div>
    </div>
  </div>`;
}

function vocabShowForms(id) {
  const word = VOCAB_WORDS.find(w => w.id === id);
  if (!word?.forms) return;

  const section = (label, items, isOther=false) => {
    if (!items?.length) return '';
    if (isOther) {
      return `
        <div class="vocab-forms-section">কর্মবাচক</div>
        ${items.map(f => `
          <div class="vocab-forms-row">
            <div class="vocab-forms-ar">${f.arabic} <span style="font-size:14px;color:#888;font-family:tiro_bangla;">(${f.pro})</span></div>
            <div class="vocab-forms-bn">${f.bangla}</div>
          </div>`).join('')}`;
    }
    return `
      <div class="vocab-forms-section">${label}</div>
      ${items.map(f => `
        <div class="vocab-forms-row">
          <div class="vocab-forms-ar">${f.arabic} <span style="font-size:14px;color:#888;font-family:tiro_bangla;">(${f.pro})</span></div>
          <div class="vocab-forms-bn">${f.bangla}</div>
        </div>`).join('')}`;
  };

  const html = `
    <div class="vocab-forms-overlay" onclick="this.remove()">
      <div class="vocab-forms-modal" onclick="event.stopPropagation()">
        <button class="vocab-forms-close" onclick="document.querySelector('.vocab-forms-overlay').remove()">✕</button>
        <div class="vocab-forms-title">${word.arabic} (${word.pro}) — ${word.bangla}</div>
        <div class="vocab-forms-root">শব্দমূল: ${word.root} (${word.form})</div>
        ${section('অতীত কাল', word.forms.past)}
        ${section('বর্তমান ও ভবিষ্যৎ কাল', word.forms.present)}        
        ${section('আদেশ', word.forms.command)}
        ${section('কর্তাবাচক', word.forms.active)}
        ${section('কর্মবাচক', word.forms.passive, true)}
        <button class="vocab-forms-close-btn" onclick="document.querySelector('.vocab-forms-overlay').remove()">বন্ধ করুন</button>
      </div>
    </div>`;

  document.body.insertAdjacentHTML('beforeend', html);
}

//------+-------- //

// ═══════════════════════════════════════════════════════════
//  grammar.js  —  আরবি ব্যাকরণ মডিউল
//  My Islam App  |  Hopweb Platform
//
//  showArabicGrammar2() → অ্যাপের vocab-root এ লোড হয়
//                          vocabTopbar সহ (আপনার অ্যাপের স্টাইলে)
//  showArabicGrammar1()  → standalone হিসেবে লোড হয়
//                          নিজস্ব হেডার ও ব্যাক বাটনসহ
// ═══════════════════════════════════════════════════════════

// ── অ্যাপের ভেতরে লোড (vocabTopbar সহ) ──
window.showArabicGrammar1 = function () {
  document.getElementById('vocab-root').innerHTML = `
  <div class="vocab-wrap">
    ${vocabTopbar('আরবি ব্যাকরণ', 'vocab-cat')}
    <div style="flex:1;overflow-y:auto;background:#f5f0e8;padding-bottom:2rem;">
    <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('home')">↩️ হোমে পেজ</button>
    </div>
      <div id="grm-wrap">
        <div class="grm-tab-scroll">      
          <div class="grm-tabs">
            <button class="grm-tab-btn active" onclick="grmTab('kalima',this)">🔤 হরফ ও কালিমা</button>
            <button class="grm-tab-btn" onclick="grmTab('ism',this)">📚 ইসম</button>
            <button class="grm-tab-btn" onclick="grmTab('fil',this)">⚡ ফি'ল</button>
            <button class="grm-tab-btn" onclick="grmTab('harf',this)">🔗 হরফ</button>
            <button class="grm-tab-btn" onclick="grmTab('irab',this)">🏷️ ই'রাব</button>
            <button class="grm-tab-btn" onclick="grmTab('wazn',this)">⚖️ ওযন</button>
            <button class="grm-tab-btn" onclick="grmTab('summary',this)">📋 সারসংক্ষেপ</button>
          </div>
        </div>
        <div class="grm-content">
          ${grammarBodyHTML()}
      <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('home')">↩️ হোমে পেজ</button>
    </div>
        </div>
      </div>
    </div>
  </div>`;
  grammarInitStyles();
  grammarInitScripts();
};

// ───────────────────────────────────────────────
//  CSS — scoped under #grm-wrap
// ───────────────────────────────────────────────
function grammarInitStyles() {
  if (document.getElementById('grm-style')) return; // একবারই যোগ হবে
  const style = document.createElement('style');
  style.id = 'grm-style';
  style.textContent = `
    #grm-wrap {
      font-family: 'me_quran', sans-serif;
      background: #f5f0e8;
      min-height: 100vh;
      color: #1e1a10;
      line-height: 1.7;
    }

    /* ── Tab bar ── */
    #grm-wrap .grm-tab-scroll {
      overflow-x: auto;
      background: #ffffff;
      border-bottom: 2px solid #ddd5c0;
      scrollbar-width: none;
      box-shadow: 0 2px 6px rgba(0,0,0,.06);
      -webkit-overflow-scrolling: touch;
    }
    #grm-wrap .grm-tab-scroll::-webkit-scrollbar { display: none; }
    #grm-wrap .grm-tabs {
      display: flex;
      padding: 0 .8rem;
      min-width: max-content;
      gap: .15rem;
    }
    #grm-wrap .grm-tab-btn {
      padding: .7rem 1rem;
      background: none;
      border: none;
      border-bottom: 3px solid transparent;
      color: #6b6045;
      font-family: 'tiro_bangla', sans-serif;
      font-size: 14.5px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: color .2s, border-color .2s;
    }
    #grm-wrap .grm-tab-btn:hover { color: #1e1a10; }
    #grm-wrap .grm-tab-btn.active {
      color: #b07d20;
      border-bottom-color: #b07d20;
      font-weight: 700;
    }
    /* ── Content area ── */
    #grm-wrap .grm-content {
      max-width: 780px;
      margin: 0 auto;
      padding: 1.4rem 1rem 4rem;
    }
    #grm-wrap .grm-section { display: none; }
    #grm-wrap .grm-section.active { display: block; }
    /* ── Lesson intro ── */
    #grm-wrap .grm-intro {
      background: #fffbf0;
      border: 1px solid #e2cc90;
      border-left: 4px solid #b07d20;
      border-radius: 10px;
      padding: 1.1rem 1.3rem;
      margin-bottom: 1.4rem;
      font-size: 16px;
      color: #1e1a10;
    }
    #grm-wrap .grm-intro .ar-big {
      font-family: 'me_quran', serif;
      font-size: calc(1.7rem + 2px);
      color: #b07d20;
      direction: rtl;
      display: block;
      text-align: center;
      margin-bottom: .5rem;
    }
    /* ── Rule card ── */
    #grm-wrap .grm-card {
      background: #ffffff;
      border: 1px solid #ddd5c0;
      border-radius: 12px;
      margin-bottom: 1.1rem;
      overflow: hidden;
      box-shadow: 0 1px 4px rgba(0,0,0,.07);
      transition: border-color .2s, box-shadow .2s;
    }
    #grm-wrap .grm-card:hover {
      border-color: #b07d20;
      box-shadow: 0 3px 10px rgba(0,0,0,.1);
    }
    #grm-wrap .grm-card-hdr {
      display: flex;
      align-items: center;
      gap: .7rem;
      padding: .85rem 1.1rem;
      cursor: pointer;
      user-select: none;
    }
    #grm-wrap .grm-num {
      width: 28px; height: 28px;
      background: linear-gradient(135deg, #b07d20, #8a5e10);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 14.5px; font-weight: 700; color: #fff;
      flex-shrink: 0;
    }
    #grm-wrap .grm-card-title {
      font-size: 16px;
      font-weight: 600;
      flex: 1;
      color: #1e1a10;
    }
    #grm-wrap .grm-card-ar {
      font-family: 'me_quran', serif;
      font-size: calc(1.3rem + 2px);
      color: #b07d20;
      direction: rtl;
    }
    #grm-wrap .grm-chevron {
      color: #6b6045;
      font-size: 13.5px;
      transition: transform .25s;
    }
    #grm-wrap .grm-card.open .grm-chevron { transform: rotate(180deg); }
    #grm-wrap .grm-card-body {
      display: none;
      padding: 0 1.1rem 1.1rem;
    }
    #grm-wrap .grm-card.open .grm-card-body { display: block; }
    /* ── Def box ── */
    #grm-wrap .grm-def {
      background: #fffbf0;
      border: 1px solid #e2cc90;
      border-radius: 8px;
      padding: .85rem 1rem;
      margin-bottom: .9rem;
      font-size: 16px;
      color: #1e1a10;
    }
    #grm-wrap .grm-def-lbl {
      font-size: 13px;
      font-weight: 700;
      color: #b07d20;
      text-transform: uppercase;
      letter-spacing: .08em;
      margin-bottom: .3rem;
    }
    /* ── Ex grid ── */
    #grm-wrap .grm-ex-title {
      font-size: 14px;
      font-weight: 700;
      color: #1a7a74;
      margin: .9rem 0 .4rem;
      text-transform: uppercase;
      letter-spacing: .06em;
    }
    #grm-wrap .grm-ex-grid { display: grid; gap: .45rem; }
    #grm-wrap .grm-ex-row {
      background: #f9f5ec;
      border: 1px solid #e5d9b8;
      border-radius: 8px;
      padding: .65rem .9rem;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: .45rem;
      align-items: center;
    }
    #grm-wrap .grm-col-heads {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      padding: 0 .9rem;
      gap: .45rem;
    }
    #grm-wrap .grm-col-head {
      font-size: 13px;
      font-weight: 700;
      color: #6b6045;
      text-align: center;
      margin-bottom: .25rem;
      letter-spacing: .05em;
    }
    #grm-wrap .ex-ar {
      font-family: 'me_quran', serif;
      font-size: calc(1.75rem + 2px);
      color: #7a4e00;
      direction: rtl;
      text-align: right;
    }
    #grm-wrap .ex-trans {
      font-size: 16px;
      color: #1a7a74;
      font-style: italic;
    }
    #grm-wrap .ex-meaning { font-size: 15.5px; color: #1e1a10; }
    /* ── Chips ── */
    #grm-wrap .chip {
      display: inline-block;
      background: #e0f5f4;
      border: 1px solid #9dd4d0;
      color: #1a7a74;
      border-radius: 20px;
      padding: .12rem .6rem;
      font-size: 13.5px;
      font-weight: 600;
      margin: .12rem;
    }
    #grm-wrap .chip.gold {
      background: #fef3d5;
      border-color: #d4a830;
      color: #7a4e00;
    }
    #grm-wrap .chip.rose {
      background: #fde8e8;
      border-color: #d08080;
      color: #b94f4f;
    }
    /* ── Conjugation table ── */
    #grm-wrap .grm-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14.5px;
      margin-top: .55rem;
    }
    #grm-wrap .grm-table th {
      background: #fef3d5;
      color: #7a4e00;
      font-weight: 700;
      padding: .45rem .65rem;
      text-align: center;
      border: 1px solid #e2cc90;
      font-size: 14px;
    }
    #grm-wrap .grm-table td {
      padding: .45rem .65rem;
      border: 1px solid #e5d9b8;
      text-align: center;
      vertical-align: middle;
      color: #1e1a10;
    }
    #grm-wrap .grm-table tr:nth-child(even) td { background: #fafaf5; }
    #grm-wrap .td-ar {
      font-family: 'me_quran', serif;
      font-size: calc(1.1rem + 2px);
      color: #7a4e00;
      direction: rtl;
    }
    #grm-wrap .td-trans { color: #1a7a74; font-style: italic; }
    /* ── Tip box ── */
    #grm-wrap .grm-tip {
      background: #f0edf8;
      border-left: 3px solid #6b5fa0;
      border-radius: 0 8px 8px 0;
      padding: .65rem .9rem;
      margin-top: .85rem;
      font-size: 15.5px;
      color: #3d3560;
    }
    #grm-wrap .grm-tip strong { color: #6b5fa0; }
    /* ── Summary grid ── */
    #grm-wrap .grm-sum-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: .9rem;
      margin-top: .9rem;
    }
    #grm-wrap .grm-sum-card {
      background: #ffffff;
      border: 1px solid #ddd5c0;
      border-radius: 10px;
      padding: .9rem;
      text-align: center;
      box-shadow: 0 1px 4px rgba(0,0,0,.07);
    }
    #grm-wrap .grm-sum-card .s-ar {
      font-family: 'me_quran', serif;
      font-size: calc(1.65rem + 2px);
      color: #7a4e00;
      direction: rtl;
    }
    #grm-wrap .grm-sum-card .s-lbl {
      font-size: 14.5px;
      color: #6b6045;
      margin-top: .25rem;
    }
    #grm-wrap .grm-sum-card .s-val {
      font-size: 16px;
      color: #1e1a10;
      font-weight: 500;
      margin-top: .18rem;
    }
    /* ── Ayah box ── */
    #grm-wrap .grm-ayah-box {
      text-align: center;
      margin-bottom: .9rem;
    }
    #grm-wrap .grm-ayah-ar {
      font-family: 'me_quran', serif;
      font-size: calc(1.8rem + 2px);
      color: #7a4e00;
      direction: rtl;
      margin-bottom: .4rem;
      line-height: 2;
    }
    #grm-wrap .grm-ayah-trans { color: #1a7a74; font-size: 16px; }
    #grm-wrap .grm-ayah-meaning { color: #6b6045; font-size: 15px; margin-top: .25rem; }
    /* ── Responsive ── */
    @media (max-width: 480px) {
      #grm-wrap .grm-ex-row { grid-template-columns: 1fr; gap: .25rem; }
      #grm-wrap .grm-col-heads { display: none; }
      #grm-wrap .ex-ar { text-align: center; }
      #grm-wrap .grm-hdr-ar { font-size: calc(1.45rem + 2px); }
      #grm-wrap .grm-hdr-title { font-size: calc(1.1rem + 1.5px); }
    }
   #grm-wrap .grm-table {
  width: 105%;
  border-collapse: collapse;
  font-size: 14.5px;
  margin-top: .55rem;
  table-layout: fixed;        /* ← এটা যোগ করুন */
  word-break: break-word;     /* ← এটা যোগ করুন */
}

#grm-wrap .grm-table th,
#grm-wrap .grm-table td {
  word-break: break-word;     /* ← এটা যোগ করুন */
  overflow-wrap: break-word;  /* ← এটা যোগ করুন */
}

/* আয়াত বিশ্লেষণ টেবিলের কলাম width নির্দিষ্ট করুন */
#grm-wrap .grm-table th:nth-child(1),
#grm-wrap .grm-table td:nth-child(1) { width: 29%; }  /* শব্দ */

#grm-wrap .grm-table th:nth-child(2),
#grm-wrap .grm-table td:nth-child(2) { width: 26%; }  /* উচ্চারণ */

#grm-wrap .grm-table th:nth-child(3),
#grm-wrap .grm-table td:nth-child(3) { width: 24%; }  /* প্রকার */

#grm-wrap .grm-table th:nth-child(4),
#grm-wrap .grm-table td:nth-child(4) { width: 26%; }  /* অর্থ */
  `;
  document.head.appendChild(style);
}

// ───────────────────────────────────────────────
//  HTML — Standalone (হেডারসহ)
// ───────────────────────────────────────────────
function grammarHTML() {
  return `
<div id="grm-wrap">
  <!-- ══ TAB BAR ══ -->
  <div class="grm-tab-scroll">
    <div class="grm-tabs">
      <button class="grm-tab-btn active" onclick="grmTab('kalima',this)">🔤 হরফ ও কালিমা</button>
      <button class="grm-tab-btn" onclick="grmTab('ism',this)">📚 ইসম</button>
      <button class="grm-tab-btn" onclick="grmTab('fil',this)">⚡ ফি'ল</button>
      <button class="grm-tab-btn" onclick="grmTab('harf',this)">🔗 হরফ</button>
      <button class="grm-tab-btn" onclick="grmTab('irab',this)">🏷️ ই'রাব</button>
      <button class="grm-tab-btn" onclick="grmTab('wazn',this)">⚖️ ওযন</button>
      <button class="grm-tab-btn" onclick="grmTab('summary',this)">📋 সারসংক্ষেপ</button>
    </div>
  </div>
  <!-- ══ CONTENT ══ -->
  <div class="grm-content">
    ${grammarBodyHTML()}
  </div>
</div><!-- /#grm-wrap -->
  `;
}

// ───────────────────────────────────────────────
//  HTML — Body only (হেডার ছাড়া, অ্যাপের ভেতরে ব্যবহারের জন্য)
// ───────────────────────────────────────────────
function grammarBodyHTML() {
  return `
         
    <div class="grm-section active" id="grm-kalima">

      <div class="grm-intro">
        <span class="ar-big">الْكَلِمَةُ</span>
        আরবি ব্যাকরণে প্রতিটি শব্দকে <strong>কালিমা</strong> বলে। প্রতিটি কালিমা তিনটি ভাগের একটিতে পড়ে —
        <span class="chip gold">ইসম</span> <span class="chip">ফি'ল</span> <span class="chip rose">হরফ</span>
      </div>

      <!-- কার্ড ১ -->
      <div class="grm-card open" id="gc1">
        <div class="grm-card-hdr" onclick="grmToggle('gc1')">
          <div class="grm-num">১</div>
          <div class="grm-card-title">কালিমার তিন প্রকার</div>
          <div class="grm-card-ar">أَقْسَامُ الْكَلِمَة</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">সংজ্ঞা</div>
            আরবি প্রতিটি শব্দ তিন ভাগের একটি — <strong>ইসম</strong> (বিশেষ্য/নাম), <strong>ফি'ল</strong> (ক্রিয়া), অথবা <strong>হরফ</strong> (অব্যয়)।
            ইসম ও ফি'ল স্বাধীনভাবে অর্থ দেয়, কিন্তু হরফ অন্য শব্দের সাথে যুক্ত হলেই অর্থ দেয়।
          </div>
          <div class="grm-col-heads">
            <div class="grm-col-head">আরবি</div>
            <div class="grm-col-head">উচ্চারণ</div>
            <div class="grm-col-head">অর্থ ও প্রকার</div>
          </div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">كِتَابٌ</div>
              <div class="ex-trans">কিতাবুন</div>
              <div class="ex-meaning">বই → <span class="chip gold">ইসম</span></div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">كَتَبَ</div>
              <div class="ex-trans">কাতাবা</div>
              <div class="ex-meaning">সে লিখেছে → <span class="chip">ফি'ল</span></div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">فِي</div>
              <div class="ex-trans">ফী</div>
              <div class="ex-meaning">মধ্যে → <span class="chip rose">হরফ</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- কার্ড ২ -->
      <div class="grm-card" id="gc2">
        <div class="grm-card-hdr" onclick="grmToggle('gc2')">
          <div class="grm-num">২</div>
          <div class="grm-card-title">মুযাক্কার ও মুআন্নাছ (পুং ও স্ত্রী)</div>
          <div class="grm-card-ar">مُذَكَّر وَمُؤَنَّث</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">সংজ্ঞা</div>
            আরবিতে প্রতিটি বিশেষ্য হয় <strong>মুযাক্কার</strong> (পুংলিঙ্গ) অথবা <strong>মুআন্নাছ</strong> (স্ত্রীলিঙ্গ)।
            স্ত্রীলিঙ্গের বেশিরভাগ শব্দের শেষে <span class="chip rose">ة</span> (তা মারবূতা) থাকে।
          </div>
          <div class="grm-col-heads">
            <div class="grm-col-head">পুংলিঙ্গ (مُذَكَّر)</div>
            <div class="grm-col-head">স্ত্রীলিঙ্গ (مُؤَنَّث)</div>
            <div class="grm-col-head">অর্থ</div>
          </div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">مُعَلِّمٌ</div>
              <div class="ex-ar">مُعَلِّمَةٌ</div>
              <div class="ex-meaning">শিক্ষক / শিক্ষিকা</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">طَالِبٌ</div>
              <div class="ex-ar">طَالِبَةٌ</div>
              <div class="ex-meaning">ছাত্র / ছাত্রী</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">مُسْلِمٌ</div>
              <div class="ex-ar">مُسْلِمَةٌ</div>
              <div class="ex-meaning">মুসলিম পুরুষ / মহিলা</div>
            </div>
          </div>
          <div class="grm-tip"><strong>💡 ব্যতিক্রম:</strong> কিছু শব্দ ة ছাড়াই স্ত্রীলিঙ্গ — যেমন
            <span style="font-family:'me_quran',serif;font-size:calc(1.05rem + 2px);color:#7a4e00">أُمٌّ</span> (মা),
            <span style="font-family:'me_quran',serif;font-size:calc(1.05rem + 2px);color:#7a4e00">شَمْسٌ</span> (সূর্য)।
          </div>
        </div>
      </div>

      <!-- কার্ড ৩ -->
      <div class="grm-card" id="gc3">
        <div class="grm-card-hdr" onclick="grmToggle('gc3')">
          <div class="grm-num">৩</div>
          <div class="grm-card-title">একবচন, দ্বিবচন ও বহুবচন</div>
          <div class="grm-card-ar">مُفْرَد، مُثَنَّى، جَمْع</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">সংজ্ঞা</div>
            আরবিতে তিনটি সংখ্যা — একটির জন্য <strong>মুফরাদ</strong>, দুটির জন্য <strong>মুসান্না</strong> (দ্বিবচন — বাংলায় নেই!),
            তিন বা তার বেশির জন্য <strong>জামা'</strong>।
          </div>
          <div class="grm-ex-title">পুংলিঙ্গ উদাহরণ: كِتَاب (বই)</div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">كِتَابٌ</div>
              <div class="ex-trans">কিতাবুন</div>
              <div class="ex-meaning">একটি বই (মুফরাদ)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">كِتَابَانِ</div>
              <div class="ex-trans">কিতাবানি</div>
              <div class="ex-meaning">দুটি বই (মুসান্না)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">كُتُبٌ</div>
              <div class="ex-trans">কুতুবুন</div>
              <div class="ex-meaning">কয়েকটি বই (জামা')</div>
            </div>
          </div>
          <div class="grm-ex-title" style="margin-top:.9rem">স্ত্রীলিঙ্গ উদাহরণ: طَالِبَة (ছাত্রী)</div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">طَالِبَةٌ</div>
              <div class="ex-trans">তালিবাতুন</div>
              <div class="ex-meaning">একজন ছাত্রী</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">طَالِبَتَانِ</div>
              <div class="ex-trans">তালিবাতানি</div>
              <div class="ex-meaning">দুজন ছাত্রী</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">طَالِبَاتٌ</div>
              <div class="ex-trans">তালিবাতুন</div>
              <div class="ex-meaning">কয়েকজন ছাত্রী</div>
            </div>
          </div>
          <div class="grm-tip"><strong>💡 দ্বিবচন গঠন:</strong> পুংলিঙ্গে শেষে <strong>ـَانِ / ـَيْنِ</strong> যোগ হয়, স্ত্রীলিঙ্গে <strong>ـَتَانِ / ـَتَيْنِ</strong>।</div>
        </div>
      </div>

    </div><!-- /grm-kalima -->


    <!-- ════════════════════════════════
         TAB 2: ইসম
    ════════════════════════════════ -->
    <div class="grm-section" id="grm-ism">

      <div class="grm-intro">
        <span class="ar-big">الِاسْمُ</span>
        <strong>ইসম</strong> হলো আরবির বিশেষ্য শ্রেণি — যা কোনো ব্যক্তি, স্থান, বস্তু, বা গুণ বোঝায়।
        দুটি প্রধান ধরন: <span class="chip gold">মা'রিফা</span> (নির্দিষ্ট) ও <span class="chip">নাকিরা</span> (অনির্দিষ্ট)।
      </div>

      <!-- কার্ড ১ -->
      <div class="grm-card open" id="gc4">
        <div class="grm-card-hdr" onclick="grmToggle('gc4')">
          <div class="grm-num">১</div>
          <div class="grm-card-title">নাকিরা ও মা'রিফা</div>
          <div class="grm-card-ar">نَكِرَة وَمَعْرِفَة</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">সংজ্ঞা</div>
            <strong>নাকিরা</strong> = অনির্দিষ্ট → শেষে তানউইন <span class="chip">ـٌ ـٍ ـً</span><br>
            <strong>মা'রিফা</strong> = নির্দিষ্ট → শুরুতে <span class="chip gold">الـ</span> (আলিফ লাম)
          </div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">رَجُلٌ</div>
              <div class="ex-trans">রাজুলুন</div>
              <div class="ex-meaning">একজন পুরুষ (নাকিরা)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">الرَّجُلُ</div>
              <div class="ex-trans">আর-রাজুলু</div>
              <div class="ex-meaning">সেই পুরুষটি (মা'রিফা)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">بَيْتٌ</div>
              <div class="ex-trans">বায়তুন</div>
              <div class="ex-meaning">একটি ঘর (নাকিরা)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">الْبَيْتُ</div>
              <div class="ex-trans">আল-বায়তু</div>
              <div class="ex-meaning">সেই ঘরটি (মা'রিফা)</div>
            </div>
          </div>
          <div class="grm-tip"><strong>💡 কুরআনে:</strong>
            <span style="font-family:'me_quran',serif;font-size:calc(1.1rem + 2px);color:#7a4e00">الْحَمْدُ لِلَّهِ</span>
            — এখানে <strong>الْحَمْد</strong> মা'রিফা, মানে "সমস্ত প্রশংসা"।
          </div>
        </div>
      </div>

      <!-- কার্ড ২ -->
      <div class="grm-card" id="gc5">
        <div class="grm-card-hdr" onclick="grmToggle('gc5')">
          <div class="grm-num">২</div>
          <div class="grm-card-title">যমির — সর্বনাম</div>
          <div class="grm-card-ar">الضَّمَائِر</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">সংজ্ঞা</div>
            আরবি সর্বনামে পুরুষ-লিঙ্গ-বচন সবকিছু আলাদা।
            তিনটি পুরুষ: উত্তম <span class="chip gold">مُتَكَلِّم</span> মধ্যম <span class="chip">مُخَاطَب</span> নাম <span class="chip rose">غَائِب</span>
          </div>
          <table class="grm-table">
            <thead>
              <tr><th>পুরুষ</th><th>আরবি</th><th>উচ্চারণ</th><th>অর্থ</th></tr>
            </thead>
            <tbody>
              <tr><td>উত্তম (একা)</td><td class="td-ar">أَنَا</td><td class="td-trans">আনা</td><td>আমি</td></tr>
              <tr><td>উত্তম (দল)</td><td class="td-ar">نَحْنُ</td><td class="td-trans">নাহনু</td><td>আমরা</td></tr>
              <tr><td>মধ্যম (পুং)</td><td class="td-ar">أَنْتَ</td><td class="td-trans">আন্তা</td><td>তুমি (পুরুষ)</td></tr>
              <tr><td>মধ্যম (স্ত্রী)</td><td class="td-ar">أَنْتِ</td><td class="td-trans">আন্তি</td><td>তুমি (মহিলা)</td></tr>
              <tr><td>নাম (পুং)</td><td class="td-ar">هُوَ</td><td class="td-trans">হুওয়া</td><td>সে (পুরুষ)</td></tr>
              <tr><td>নাম (স্ত্রী)</td><td class="td-ar">هِيَ</td><td class="td-trans">হিয়া</td><td>সে (মহিলা)</td></tr>
              <tr><td>নাম (দুজন)</td><td class="td-ar">هُمَا</td><td class="td-trans">হুমা</td><td>তারা দুজন</td></tr>
              <tr><td>নাম (পুং দল)</td><td class="td-ar">هُمْ</td><td class="td-trans">হুম</td><td>তারা (পুরুষ দল)</td></tr>
              <tr><td>নাম (স্ত্রী দল)</td><td class="td-ar">هُنَّ</td><td class="td-trans">হুন্না</td><td>তারা (মহিলা দল)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- কার্ড ৩ -->
      <div class="grm-card" id="gc6">
        <div class="grm-card-hdr" onclick="grmToggle('gc6')">
          <div class="grm-num">৩</div>
          <div class="grm-card-title">মুবতাদা ও খাবার (বাক্যের মূল গঠন)</div>
          <div class="grm-card-ar">الْمُبْتَدَأُ وَالْخَبَر</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">সংজ্ঞা</div>
            আরবির সহজ বাক্য গঠন: <strong>মুবতাদা</strong> (subject) + <strong>খাবার</strong> (predicate)।
            এখানে কোনো "হওয়া" ক্রিয়া লাগে না!
          </div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">مُحَمَّدٌ نَبِيٌّ</div>
              <div class="ex-trans">মুহাম্মাদুন নাবিয়্যুন</div>
              <div class="ex-meaning">মুহাম্মাদ নবী।</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">الْكِتَابُ جَدِيدٌ</div>
              <div class="ex-trans">আল-কিতাবু জাদীদুন</div>
              <div class="ex-meaning">বইটি নতুন।</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">هُوَ طَالِبٌ</div>
              <div class="ex-trans">হুওয়া তালিবুন</div>
              <div class="ex-meaning">সে একজন ছাত্র।</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">اللهُ أَكْبَرُ</div>
              <div class="ex-trans">আল্লাহু আকবারু</div>
              <div class="ex-meaning">আল্লাহ সবচেয়ে বড়।</div>
            </div>
          </div>
          <div class="grm-tip"><strong>💡 লক্ষ্য করুন:</strong> মুবতাদা ও খাবার উভয়ই সবসময় <strong>মারফু'</strong> (পেশ) হয়।</div>
        </div>
      </div>

    </div><!-- /grm-ism -->


    <!-- ════════════════════════════════
         TAB 3: ফি'ল
    ════════════════════════════════ -->
    <div class="grm-section" id="grm-fil">

      <div class="grm-intro">
        <span class="ar-big">الْفِعْلُ</span>
        <strong>ফি'ল</strong> হলো ক্রিয়া। তিন কাল:
        <span class="chip gold">মাযী</span> (অতীত) <span class="chip">মুযারে'</span> (বর্তমান/ভবিষ্যৎ) <span class="chip rose">আমর</span> (আদেশ)।
      </div>

      <!-- কার্ড ১ -->
      <div class="grm-card open" id="gc7">
        <div class="grm-card-hdr" onclick="grmToggle('gc7')">
          <div class="grm-num">১</div>
          <div class="grm-card-title">মাযী — অতীত কাল</div>
          <div class="grm-card-ar">الْفِعْلُ الْمَاضِي</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">মূল ধাতু: كَتَبَ = লেখা</div>
            মাযীর মূল রূপ হলো তৃতীয় পুরুষ একবচন পুংলিঙ্গ। অন্য রূপ এর সাথে প্রত্যয় যোগে তৈরি।
          </div>
          <table class="grm-table">
            <thead>
              <tr><th>পুরুষ</th><th>আরবি</th><th>উচ্চারণ</th><th>অর্থ</th></tr>
            </thead>
            <tbody>
              <tr><td>সে (পুং)</td><td class="td-ar">كَتَبَ</td><td class="td-trans">কাতাবা</td><td>সে লিখেছে</td></tr>
              <tr><td>সে (স্ত্রী)</td><td class="td-ar">كَتَبَتْ</td><td class="td-trans">কাতাবাত</td><td>সে (মহিলা) লিখেছে</td></tr>
              <tr><td>তারা দুজন</td><td class="td-ar">كَتَبَا</td><td class="td-trans">কাতাবা</td><td>তারা দুজন লিখেছে</td></tr>
              <tr><td>তারা (পুং দল)</td><td class="td-ar">كَتَبُوا</td><td class="td-trans">কাতাবূ</td><td>তারা লিখেছে</td></tr>
              <tr><td>তারা (স্ত্রী দল)</td><td class="td-ar">كَتَبْنَ</td><td class="td-trans">কাতাবনা</td><td>তারা (মহিলারা) লিখেছে</td></tr>
              <tr><td>তুমি (পুং)</td><td class="td-ar">كَتَبْتَ</td><td class="td-trans">কাতাবতা</td><td>তুমি লিখেছ</td></tr>
              <tr><td>তুমি (স্ত্রী)</td><td class="td-ar">كَتَبْتِ</td><td class="td-trans">কাতাবতি</td><td>তুমি লিখেছ</td></tr>
              <tr><td>আমি</td><td class="td-ar">كَتَبْتُ</td><td class="td-trans">কাতাবতু</td><td>আমি লিখেছি</td></tr>
              <tr><td>আমরা</td><td class="td-ar">كَتَبْنَا</td><td class="td-trans">কাতাবনা</td><td>আমরা লিখেছি</td></tr>
            </tbody>
          </table>
          <div class="grm-tip"><strong>💡 সহজ সূত্র:</strong> "আমি" → <strong>ـتُ</strong> &nbsp;|&nbsp; "তুমি পুং" → <strong>ـتَ</strong> &nbsp;|&nbsp; "তুমি মহিলা" → <strong>ـتِ</strong></div>
        </div>
      </div>

      <!-- কার্ড ২ -->
      <div class="grm-card" id="gc8">
        <div class="grm-card-hdr" onclick="grmToggle('gc8')">
          <div class="grm-num">২</div>
          <div class="grm-card-title">মুযারে' — বর্তমান ও ভবিষ্যৎ কাল</div>
          <div class="grm-card-ar">الْفِعْلُ الْمُضَارِع</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">গঠন পদ্ধতি</div>
            শুরুতে চারটি অক্ষরের একটি যোগ হয়:
            <span class="chip gold">أ</span> (আমি) <span class="chip">ن</span> (আমরা) <span class="chip rose">ت</span> (তুমি/সে-মহিলা) <span class="chip">ي</span> (সে-পুং)
          </div>
          <table class="grm-table">
            <thead>
              <tr><th>পুরুষ</th><th>আরবি</th><th>উচ্চারণ</th><th>অর্থ</th></tr>
            </thead>
            <tbody>
              <tr><td>সে (পুং)</td><td class="td-ar">يَكْتُبُ</td><td class="td-trans">ইয়াকতুবু</td><td>সে লিখছে / লিখবে</td></tr>
              <tr><td>সে (স্ত্রী)</td><td class="td-ar">تَكْتُبُ</td><td class="td-trans">তাকতুবু</td><td>সে (মহিলা) লিখছে</td></tr>
              <tr><td>তুমি (পুং)</td><td class="td-ar">تَكْتُبُ</td><td class="td-trans">তাকতুবু</td><td>তুমি লিখছ</td></tr>
              <tr><td>তুমি (মহিলা)</td><td class="td-ar">تَكْتُبِينَ</td><td class="td-trans">তাকতুবীনা</td><td>তুমি (মহিলা) লিখছ</td></tr>
              <tr><td>আমি</td><td class="td-ar">أَكْتُبُ</td><td class="td-trans">আকতুবু</td><td>আমি লিখছি</td></tr>
              <tr><td>আমরা</td><td class="td-ar">نَكْتُبُ</td><td class="td-trans">নাকতুবু</td><td>আমরা লিখছি</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- কার্ড ৩ -->
      <div class="grm-card" id="gc9">
        <div class="grm-card-hdr" onclick="grmToggle('gc9')">
          <div class="grm-num">৩</div>
          <div class="grm-card-title">আমর — আদেশ ক্রিয়া</div>
          <div class="grm-card-ar">فِعْلُ الْأَمْر</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">গঠন পদ্ধতি</div>
            মুযারে' থেকে শুরুর <span class="chip rose">ت</span> বাদ দিয়ে, শেষের হরকত সরিয়ে, প্রয়োজনে শুরুতে <strong>اِ</strong> যোগ করো।
          </div>
          <div class="grm-ex-title">কুরআনের আদেশ বাক্য</div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">اِقْرَأْ</div>
              <div class="ex-trans">ইকরা'</div>
              <div class="ex-meaning">পড়! (সূরা আলাক ১:১)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">قُلْ</div>
              <div class="ex-trans">কুল</div>
              <div class="ex-meaning">বলো! (কুরআনে ৩৩২ বার)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">أَقِيمُوا الصَّلَاةَ</div>
              <div class="ex-trans">আকীমুস সালাহ</div>
              <div class="ex-meaning">নামায কায়েম করো!</div>
            </div>
          </div>
        </div>
      </div>

    </div><!-- /grm-fil -->


    <!-- ════════════════════════════════
         TAB 4: হরফ
    ════════════════════════════════ -->
    <div class="grm-section" id="grm-harf">

      <div class="grm-intro">
        <span class="ar-big">حُرُوفُ الْجَرِّ</span>
        <strong>হরফুল জার</strong> হলো সেইসব অব্যয় যা ইসমের আগে বসে এবং ইসমকে <span class="chip rose">মাজরূর</span> করে।
      </div>

      <!-- কার্ড ১ -->
      <div class="grm-card open" id="gc10">
        <div class="grm-card-hdr" onclick="grmToggle('gc10')">
          <div class="grm-num">১</div>
          <div class="grm-card-title">গুরুত্বপূর্ণ হরফুল জার</div>
          <div class="grm-card-ar">حُرُوفُ الْجَرّ</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">فِي</div><div class="ex-trans">ফী</div><div class="ex-meaning">মধ্যে, ভেতরে</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">مِنْ</div><div class="ex-trans">মিন</div><div class="ex-meaning">থেকে</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">إِلَى</div><div class="ex-trans">ইলা</div><div class="ex-meaning">দিকে, পর্যন্ত</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">عَلَى</div><div class="ex-trans">আলা</div><div class="ex-meaning">উপরে</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">بِ</div><div class="ex-trans">বি</div><div class="ex-meaning">দিয়ে, সাথে, নামে</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">لِ</div><div class="ex-trans">লি</div><div class="ex-meaning">জন্য, কারণে</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">عَنْ</div><div class="ex-trans">আন</div><div class="ex-meaning">সম্পর্কে, থেকে দূরে</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">مَعَ</div><div class="ex-trans">মা'আ</div><div class="ex-meaning">সাথে</div>
            </div>
          </div>
          <div class="grm-ex-title">বাক্যে প্রয়োগ</div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">الْكِتَابُ فِي الْبَيْتِ</div>
              <div class="ex-trans">আল-কিতাবু ফিল বায়তি</div>
              <div class="ex-meaning">বইটি ঘরের মধ্যে।</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">ذَهَبْتُ إِلَى الْمَسْجِدِ</div>
              <div class="ex-trans">যাহাবতু ইলাল মাসজিদি</div>
              <div class="ex-meaning">আমি মসজিদে গেছি।</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">بِسْمِ اللهِ</div>
              <div class="ex-trans">বিসমিল্লাহি</div>
              <div class="ex-meaning">আল্লাহর নামে।</div>
            </div>
          </div>
        </div>
      </div>

      <!-- কার্ড ২ -->
      <div class="grm-card" id="gc11">
        <div class="grm-card-hdr" onclick="grmToggle('gc11')">
          <div class="grm-num">২</div>
          <div class="grm-card-title">সংযোজক হরফ</div>
          <div class="grm-card-ar">حُرُوفُ الْعَطْف</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">وَ</div><div class="ex-trans">ওয়া</div><div class="ex-meaning">এবং, আর</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">فَ</div><div class="ex-trans">ফা</div><div class="ex-meaning">তখন, তারপর (ধারাবাহিক)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">أَوْ</div><div class="ex-trans">আও</div><div class="ex-meaning">অথবা</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">لَكِنْ</div><div class="ex-trans">লাকিন</div><div class="ex-meaning">কিন্তু</div>
            </div>
          </div>
        </div>
      </div>

    </div><!-- /grm-harf -->


    <!-- ════════════════════════════════
         TAB 5: ই'রাব
    ════════════════════════════════ -->
    <div class="grm-section" id="grm-irab">

      <div class="grm-intro">
        <span class="ar-big">الْإِعْرَابُ</span>
        <strong>ই'রাব</strong> হলো আরবির সবচেয়ে গুরুত্বপূর্ণ বৈশিষ্ট্য — শব্দের শেষের হরকত পরিবর্তন হয়ে বাক্যে তার ভূমিকা বোঝায়।
      </div>

      <!-- কার্ড ১ -->
      <div class="grm-card open" id="gc12">
        <div class="grm-card-hdr" onclick="grmToggle('gc12')">
          <div class="grm-num">১</div>
          <div class="grm-card-title">তিন ধরনের ই'রাব</div>
          <div class="grm-card-ar">أَحْوَالُ الْإِعْرَاب</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-ex-grid" style="margin-bottom:.9rem">
            <div class="grm-ex-row">
              <div class="ex-ar">ـُ / ـٌ</div>
              <div class="ex-trans">পেশ / তানউইন পেশ</div>
              <div class="ex-meaning"><span class="chip gold">মারফু'</span> — কর্তা</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">ـَ / ـً</div>
              <div class="ex-trans">যবর / তানউইন যবর</div>
              <div class="ex-meaning"><span class="chip">মানসুব</span> — কর্ম</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">ـِ / ـٍ</div>
              <div class="ex-trans">যের / তানউইন যের</div>
              <div class="ex-meaning"><span class="chip rose">মাজরূর</span> — হরফ জারের পরে</div>
            </div>
          </div>
          <div class="grm-ex-title">একই শব্দ তিন রূপে</div>
          <table class="grm-table">
            <thead>
              <tr><th>অবস্থা</th><th>আরবি</th><th>উচ্চারণ</th><th>ব্যাখ্যা</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="chip gold">মারফু'</span></td>
                <td class="td-ar">الْوَلَدُ</td>
                <td class="td-trans">আল-ওয়ালাদু</td>
                <td>ছেলেটি এলো (কর্তা)</td>
              </tr>
              <tr>
                <td><span class="chip">মানসুব</span></td>
                <td class="td-ar">الْوَلَدَ</td>
                <td class="td-trans">আল-ওয়ালাদা</td>
                <td>ছেলেটিকে দেখলাম (কর্ম)</td>
              </tr>
              <tr>
                <td><span class="chip rose">মাজরূর</span></td>
                <td class="td-ar">الْوَلَدِ</td>
                <td class="td-trans">আল-ওয়ালাদি</td>
                <td>ছেলেটির বাবা (জারের পরে)</td>
              </tr>
            </tbody>
          </table>
          <div class="grm-tip"><strong>💡 কুরআনে:</strong>
            <span style="font-family:'me_quran',serif;font-size:calc(1.1rem + 2px);color:#7a4e00">رَبِّ الْعَالَمِينَ</span>
            — <strong>رَبِّ</strong> মাজরূর কারণ এর আগে <strong>لِ</strong> (লিল্লাহি) আছে।
          </div>
        </div>
      </div>

      <!-- কার্ড ২ -->
      <div class="grm-card" id="gc13">
        <div class="grm-card-hdr" onclick="grmToggle('gc13')">
          <div class="grm-num">২</div>
          <div class="grm-card-title">মুযাফ ও মুযাফ ইলায়হি</div>
          <div class="grm-card-ar">الْمُضَافُ وَالْمُضَافُ إِلَيْه</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">সংজ্ঞা</div>
            "কারো কিছু" বোঝানোর পদ্ধতি। প্রথমটি (<strong>মুযাফ</strong>) তানউইন হারায়,
            দ্বিতীয়টি (<strong>মুযাফ ইলায়হি</strong>) সবসময় মাজরূর।
          </div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">كِتَابُ الطَّالِبِ</div>
              <div class="ex-trans">কিতাবুত তালিবি</div>
              <div class="ex-meaning">ছাত্রের বই</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">بَيْتُ اللهِ</div>
              <div class="ex-trans">বায়তুল্লাহি</div>
              <div class="ex-meaning">আল্লাহর ঘর</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">رَسُولُ اللهِ</div>
              <div class="ex-trans">রাসূলুল্লাহি</div>
              <div class="ex-meaning">আল্লাহর রাসূল</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">عَبْدُ اللهِ</div>
              <div class="ex-trans">আবদুল্লাহি</div>
              <div class="ex-meaning">আল্লাহর বান্দা</div>
            </div>
          </div>
        </div>
      </div>

    </div><!-- /grm-irab -->


    <!-- ════════════════════════════════
         TAB 6: ওযন (সরফ)
    ════════════════════════════════ -->
    <div class="grm-section" id="grm-wazn">

      <div class="grm-intro">
        <span class="ar-big">الْمِيزَانُ الصَّرْفِيّ</span>
        আরবি শব্দের মূল ধাতু সাধারণত <strong>তিন অক্ষরের</strong>। সরফ শাস্ত্রে ওযন
        <span class="chip gold">فَعَلَ</span> (ফা-আইন-লাম) দিয়ে মাপা হয়।
      </div>

      <!-- কার্ড ১ -->
      <div class="grm-card open" id="gc14">
        <div class="grm-card-hdr" onclick="grmToggle('gc14')">
          <div class="grm-num">১</div>
          <div class="grm-card-title">ত্রিঅক্ষরী মূল ধাতু</div>
          <div class="grm-card-ar">الْجَذْرُ الثُّلَاثِيّ</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">মূল ধারণা</div>
            তিনটি মূল হরফ থেকে ডজন ডজন শব্দ তৈরি হয়।
            যেমন: <span class="chip gold">ك-ت-ب</span> মূল থেকে লেখা-সংক্রান্ত সব শব্দ।
          </div>
          <div class="grm-ex-grid">
            <div class="grm-ex-row">
              <div class="ex-ar">كَتَبَ</div><div class="ex-trans">কাতাবা</div><div class="ex-meaning">সে লিখেছে (ক্রিয়া)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">كِتَابٌ</div><div class="ex-trans">কিতাবুন</div><div class="ex-meaning">বই (বিশেষ্য)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">كَاتِبٌ</div><div class="ex-trans">কাতিবুন</div><div class="ex-meaning">লেখক (কর্তৃবাচ্য)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">مَكْتُوبٌ</div><div class="ex-trans">মাকতূবুন</div><div class="ex-meaning">লিখিত (কর্মবাচ্য)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">مَكْتَبٌ</div><div class="ex-trans">মাকতাবুন</div><div class="ex-meaning">অফিস/লাইব্রেরি (স্থান)</div>
            </div>
            <div class="grm-ex-row">
              <div class="ex-ar">مِكْتَبٌ</div><div class="ex-trans">মিকতাবুন</div><div class="ex-meaning">কলম (যন্ত্র)</div>
            </div>
          </div>
          <div class="grm-tip"><strong>💡 মজার বিষয়:</strong>
            মূল <span style="font-family:'me_quran',serif;font-size:calc(1rem + 2px);color:#7a4e00">ع-ل-م</span> থেকে:
            عِلْمٌ (জ্ঞান) • عَالِمٌ (আলেম) • مُعَلِّمٌ (শিক্ষক) • تَعْلِيمٌ (শিক্ষাদান) — সব একই মূল!
          </div>
        </div>
      </div>

      <!-- কার্ড ২ -->
      <div class="grm-card" id="gc15">
        <div class="grm-card-hdr" onclick="grmToggle('gc15')">
          <div class="grm-num">২</div>
          <div class="grm-card-title">বাব — ক্রিয়ার ছয় শ্রেণি</div>
          <div class="grm-card-ar">الْأَبْوَابُ السِّتَّة</div>
          <div class="grm-chevron">▼</div>
        </div>
        <div class="grm-card-body">
          <div class="grm-def">
            <div class="grm-def-lbl">৬টি প্রধান বাব</div>
            ত্রিঅক্ষরী ক্রিয়ার ৬টি বাব আছে — মাঝের হরকত দিয়ে আলাদা হয়।
          </div>
          <table class="grm-table">
            <thead>
              <tr><th>বাব</th><th>মাযী</th><th>মুযারে'</th><th>উদাহরণ</th></tr>
            </thead>
            <tbody>
              <tr><td>১</td><td class="td-ar">فَعَلَ</td><td class="td-ar">يَفْعُلُ</td><td>نَصَرَ / يَنْصُرُ (সাহায্য)</td></tr>
              <tr><td>২</td><td class="td-ar">فَعَلَ</td><td class="td-ar">يَفْعِلُ</td><td>ضَرَبَ / يَضْرِبُ (আঘাত)</td></tr>
              <tr><td>৩</td><td class="td-ar">فَعَلَ</td><td class="td-ar">يَفْعَلُ</td><td>فَتَحَ / يَفْتَحُ (খোলা)</td></tr>
              <tr><td>৪</td><td class="td-ar">فَعِلَ</td><td class="td-ar">يَفْعَلُ</td><td>عَلِمَ / يَعْلَمُ (জানা)</td></tr>
              <tr><td>৫</td><td class="td-ar">فَعُلَ</td><td class="td-ar">يَفْعُلُ</td><td>حَسُنَ / يَحْسُنُ (সুন্দর হওয়া)</td></tr>
              <tr><td>৬</td><td class="td-ar">فَعِلَ</td><td class="td-ar">يَفْعِلُ</td><td>حَسِبَ / يَحْسِبُ (মনে করা)</td></tr>
            </tbody>
          </table>
          <div class="grm-tip"><strong>💡 মনে রাখুন:</strong> প্রতিটি ক্রিয়ার বাব অভিধানে দেওয়া থাকে। সঠিক বাব না জানলে মুযারে' উচ্চারণ ভুল হবে।</div>
        </div>
      </div>

    </div><!-- /grm-wazn -->


    <!-- ════════════════════════════════
         TAB 7: সারসংক্ষেপ
    ════════════════════════════════ -->
    <div class="grm-section" id="grm-summary">

      <div class="grm-intro">
        <span class="ar-big">الْمُلَخَّصُ</span>
        মূল বিষয়গুলোর দ্রুত পর্যালোচনা — পুনরাবৃত্তি জ্ঞান পাকা করে।
      </div>

      <div class="grm-sum-grid">
        <div class="grm-sum-card">
          <div class="s-ar">كَلِمَة</div>
          <div class="s-lbl">কালিমার তিন প্রকার</div>
          <div class="s-val">ইসম • ফি'ল • হরফ</div>
        </div>
        <div class="grm-sum-card">
          <div class="s-ar">جِنْس</div>
          <div class="s-lbl">লিঙ্গ</div>
          <div class="s-val">مُذَكَّر • مُؤَنَّث</div>
        </div>
        <div class="grm-sum-card">
          <div class="s-ar">عَدَد</div>
          <div class="s-lbl">বচন</div>
          <div class="s-val">মুফরাদ • মুসান্না • জামা'</div>
        </div>
        <div class="grm-sum-card">
          <div class="s-ar">إِعْرَاب</div>
          <div class="s-lbl">ই'রাবের তিন অবস্থা</div>
          <div class="s-val">مَرْفُوع • مَنْصُوب • مَجْرُور</div>
        </div>
        <div class="grm-sum-card">
          <div class="s-ar">زَمَن</div>
          <div class="s-lbl">কালের তিন প্রকার</div>
          <div class="s-val">مَاضٍ • مُضَارِع • أَمْر</div>
        </div>
        <div class="grm-sum-card">
          <div class="s-ar">جَذْر</div>
          <div class="s-lbl">ত্রিঅক্ষরী মূল</div>
          <div class="s-val">ফা + আইন + লাম</div>
        </div>
      </div>

      <!-- আয়াত বিশ্লেষণ -->
      <div style="margin-top:1.3rem">
        <div class="grm-card open" id="gc16">
          <div class="grm-card-hdr" onclick="grmToggle('gc16')">
            <div class="grm-num">✦</div>
            <div class="grm-card-title">কুরআনের একটি আয়াত বিশ্লেষণ</div>
            <div class="grm-card-ar">تَحْلِيلُ آيَة</div>
            <div class="grm-chevron">▼</div>
          </div>
          <div class="grm-card-body">
            <div class="grm-ayah-box">
              <div class="grm-ayah-ar">إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ</div>
              <div class="grm-ayah-trans">ইয়্যাকা না'বুদু ওয়া ইয়্যাকা নাস্তাঈনু</div>
              <div class="grm-ayah-meaning">"আমরা কেবল তোমারই ইবাদত করি এবং কেবল তোমারই কাছে সাহায্য চাই।" (আলফাতিহা ১:৫)</div>
            </div>
            <table class="grm-table">
              <thead>
                <tr><th>শব্দ</th><th>উচ্চারণ</th><th>প্রকার</th><th>অর্থ</th></tr>
              </thead>
              <tbody>
                <tr><td class="td-ar">إِيَّاكَ</td><td class="td-trans">ইয়্যাকা</td><td><span class="chip">যমির</span></td><td>তোমাকেই (কর্ম)</td></tr>
                <tr><td class="td-ar">نَعْبُدُ</td><td class="td-trans">না'বুদু</td><td><span class="chip gold">ফি'ল মুযারে'</span></td><td>আমরা ইবাদত করি</td></tr>
                <tr><td class="td-ar">وَ</td><td class="td-trans">ওয়া</td><td><span class="chip rose">হরফ আতফ</span></td><td>এবং</td></tr>
                <tr><td class="td-ar">إِيَّاكَ</td><td class="td-trans">ইয়্যাকা</td><td><span class="chip">যমির</span></td><td>তোমার কাছেই</td></tr>
                <tr><td class="td-ar">نَسْتَعِينُ</td><td class="td-trans">নাস্তাঈনু</td><td><span class="chip gold">ফি'ল মুযারে'</span></td><td>আমরা সাহায্য চাই</td></tr>
              </tbody>
            </table>
            <div class="grm-tip"><strong>💡 বিশেষ নিয়ম:</strong> কর্তার (আমরা) আগে কর্ম (তোমাকে) এনে <strong>একচেটিয়া সম্পর্ক</strong> বোঝানো হয়েছে — "শুধু তোমারই।"</div>
          </div>
        </div>
      </div>

    </div><!-- /grm-summary -->
  `;
}


// ───────────────────────────────────────────────
//  JavaScript — tab switching & card toggle
// ───────────────────────────────────────────────
function grammarInitScripts() {
  // Tab switching
  window.grmTab = function (id, btn) {
    const wrap = document.getElementById('grm-wrap');
    if (!wrap) return;
    wrap.querySelectorAll('.grm-section').forEach(s => s.classList.remove('active'));
    wrap.querySelectorAll('.grm-tab-btn').forEach(b => b.classList.remove('active'));
    const sec = document.getElementById('grm-' + id);
    if (sec) sec.classList.add('active');
    if (btn) btn.classList.add('active');
  };

  // Card accordion
  window.grmToggle = function (id) {
    const card = document.getElementById(id);
    if (card) card.classList.toggle('open');
  };
}

/* -+++--------*/

function showArabicGrammar2() {
  document.getElementById('vocab-root').innerHTML = `
  <div class="vocab-wrap">
    ${vocabTopbar('আরবি ব্যাকরণ', 'vocab-cat')}
    <div style="flex:1;overflow-y:auto;background:#f7f3ec;">
     <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('home')">↩️ হোমে পেজ</button>
    </div>
      <!-- ট্যাব নেভিগেশন -->
      <div id="gr-tabs" style="display:flex;overflow-x:auto;background:#ede8df;border-bottom:2px solid #d6ccb8;padding:0 8px;scrollbar-width:none;">
        ${[
          ['kalima','কালিমা'],
          ['isim','ইসম'],
          ['fil','ফিআল'],
          ['harf','হরফ'],
          ['sorf','সরফ'],
          ['jumlah','জুমলা']
        ].map(([id,label],i) => `
          <button onclick="grTab('${id}')" id="grtab-${id}"
            style="flex-shrink:0;padding:11px 14px;font-size:14.5px;font-weight:600;
            border:none;background:none;border-bottom:3px solid ${i===0?'#1a6b6b':'transparent'};
            color:${i===0?'#1a6b6b':'#6b6050'};cursor:pointer;white-space:nowrap;
            font-family:inherit;margin-bottom:-2px;">
            ${label}
          </button>`).join('')}
      </div>
     
      <!-- ট্যাব কন্টেন্ট -->
      <div id="gr-content" style="padding:16px 14px 60px;"></div>
    </div>
    <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('home')">↩️ হোমে পেজ</button>
    </div>
  </div>`;

  grTab('kalima');
}

function grTab(id) {
  // সব ট্যাব রিসেট
  ['kalima','isim','fil','harf','sorf','jumlah'].forEach(t => {
    const btn = document.getElementById('grtab-'+t);
    if(btn){ btn.style.borderBottomColor='transparent'; btn.style.color='#6b6050'; }
  });
  const active = document.getElementById('grtab-'+id);
  if(active){ active.style.borderBottomColor='#1a6b6b'; active.style.color='#1a6b6b'; }
  document.getElementById('gr-content').innerHTML = grContent(id);
}

function grCard(num, title, badge, badgeColor, bodyHTML) {
  const uid = 'grc-'+Math.random().toString(36).slice(2);
  return `
  <div style="background:#fff;border:1px solid #d6ccb8;border-radius:12px;margin-bottom:16px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
    <div onclick="this.classList.toggle('gropen');this.nextElementSibling.style.display=this.classList.contains('gropen')?'block':'none';"
      style="display:flex;align-items:center;gap:10px;padding:13px 14px;background:#ede8df;cursor:pointer;">
      <div style="width:28px;height:28px;border-radius:50%;background:#1a6b6b;color:#fff;font-size:13.5px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${num}</div>
      <div style="flex:1;font-size:17px;font-weight:700;">${title} <span style="display:inline-block;padding:2px 8px;border-radius:20px;font-size:12.5px;font-weight:700;background:${badgeColor[0]};color:${badgeColor[1]};margin-left:4px;">${badge}</span></div>
      <div style="color:#6b6050;font-size:13.5px;">▼</div>
    </div>
    <div style="display:none;padding:14px;">${bodyHTML}</div>
  </div>`;
}

function grTable(headers, rows) {
  return `<table style="width:100%;border-collapse:collapse;font-size:14.5px;margin-top:8px;">
    <tr>${headers.map(h=>`<th style="background:#ede8df;padding:7px 8px;text-align:left;font-size:12.5px;font-weight:700;color:#6b6050;border-bottom:1px solid #d6ccb8;">${h}</th>`).join('')}</tr>
    ${rows.map(r=>`<tr>${r.map((c,i)=>`<td style="padding:9px 8px;border-bottom:1px solid #eee;${i===0?'font-family:\'me_quran\',serif;font-size:22px;direction:rtl;text-align:right;':''}">${c}</td>`).join('')}</tr>`).join('')}
  </table>`;
}

function grDef(text) {
  return `<div style="background:#d4eeee;border-left:4px solid #1a6b6b;border-radius:6px;padding:11px 13px;margin-bottom:12px;font-size:15px;line-height:1.7;">${text}</div>`;
}

function grTip(text) {
  return `<div style="background:linear-gradient(90deg,#fdf4e3,#fff9f0);border:1px solid #f0d9a8;border-left:4px solid #c9922a;border-radius:6px;padding:10px 13px;font-size:15px;color:#5a3e00;margin-top:10px;line-height:1.7;">💡 ${text}</div>`;
}

function grContent(id) {
  const ar = (t,sz=20) => '<span style="font-family:\'me_quran\',serif;font-size:'+(Number(sz)+2)+'px;direction:rtl;">'+t+'</span>';

  const data = {

    kalima: [
      grCard('১','কালিমাহ্ — শব্দের তিন ভাগ','ভূমিকা',['#dde8fc','#1a3a8b'],
        grDef('আরবি প্রতিটি শব্দ তিন ভাগের একটি — <strong>ইসম (বিশেষ্য), ফিআল (ক্রিয়া), হরফ (অব্যয়)</strong>।') +
        grTable(['ভাগ','আরবি','উচ্চারণ','অর্থ'],[
          [ar('كِتَابٌ'),'ইসম','কিতাবুন','বই'],
          [ar('كَتَبَ'),'ফিআল','কাতাবা','লিখেছে'],
          [ar('فِي'),'হরফ','ফী','-এ / -তে'],
        ]) +
        grTip('ইসম চেনার উপায় — তানভীন (ٌ) বা আলিফ-লাম (ال) থাকে।')
      ),
      grCard('২','মুফরাদ, মুসান্না ও জমা','সংখ্যা',['#d1f5e8','#1a6b3c'],
        grDef('আরবিতে তিন রকম সংখ্যা — <strong>একবচন (مُفْرَد), দ্বিবচন (مُثَنَّى), বহুবচন (جَمْع)</strong>।') +
        grTable(['সংখ্যা','আরবি','উচ্চারণ','অর্থ'],[
          [ar('طَالِبٌ'),'একবচন','ত্বালিবুন','একজন ছাত্র'],
          [ar('طَالِبَانِ'),'দ্বিবচন','ত্বালিবানি','দুজন ছাত্র'],
          [ar('طُلَّابٌ'),'বহুবচন','তুল্লাবুন','অনেক ছাত্র'],
        ]) +
        grTip('দ্বিবচন বানাতে <strong>ـانِ</strong> (আনি) বা <strong>ـيْنِ</strong> (আইনি) যোগ হয়।')
      ),
    ],

    isim: [
      grCard('১','মারিফা ও নাকিরা','নির্দিষ্ট/অনির্দিষ্ট',['#dde8fc','#1a3a8b'],
        grDef('<strong>নাকিরা</strong> = অনির্দিষ্ট → শেষে তানভীন (ٌ)<br><strong>মারিফা</strong> = নির্দিষ্ট → শুরুতে '+ar('ال','18')+' যোগ') +
        grTable(['','আরবি','উচ্চারণ','অর্থ'],[
          [ar('بَيْتٌ'),'নাকিরা','বাইতুন','একটি ঘর'],
          [ar('الْبَيْتُ'),'মারিফা','আল-বাইতু','সেই ঘর'],
          [ar('مَدْرَسَةٌ'),'নাকিরা','মাদরাসাতুন','একটি মাদরাসা'],
          [ar('الْمَدْرَسَةُ'),'মারিফা','আল-মাদরাসাতু','সেই মাদরাসা'],
        ])
      ),
      grCard('২','ইরাব — তিনটি হরকত','গুরুত্বপূর্ণ',['#fde8e8','#8b1a1a'],
        grDef('বাক্যে ইসমের ভূমিকা অনুযায়ী শেষ হরফের হরকত বদলায় — এটিই <strong>ইরাব (إِعْرَاب)</strong>।') +
        grTable(['হালত','হরকত','উদাহরণ','উচ্চারণ','অর্থ'],[
          [ar('جَاءَ الطَّالِبُ'),'রফা','পেশ (ُ)','জা-আ ত্বালিবু','ছাত্র এলো (কর্তা)'],
          [ar('رَأَيْتُ الطَّالِبَ'),'নাসব','যবর (َ)','রাআইতু ত্বালিবা','ছাত্রকে দেখলাম (কর্ম)'],
          [ar('عَلَى الطَّالِبِ'),'জার','যের (ِ)','আলা ত্বালিবি','ছাত্রের উপর (সম্বন্ধ)'],
        ]) +
        grTip('<strong>কর্তা → পেশ | কর্ম → যবর | হরফ-জারের পর → যের</strong>')
      ),
      grCard('৩','মুযাফ ও মুযাফ ইলাইহি','সম্বন্ধ',['#d1f5e8','#1a6b3c'],
        grDef('দুটি ইসম পাশাপাশি রেখে সম্পর্ক বোঝানো — প্রথমটি মুযাফ (তানভীন/আল থাকে না), দ্বিতীয়টি মুযাফ ইলাইহি (জার হয়)।') +
        grTable(['আরবি','উচ্চারণ','অর্থ'],[
          [ar('كِتَابُ الطَّالِبِ'),'কিতাবুত-ত্বালিবি','ছাত্রের বই'],
          [ar('بَيْتُ اللهِ'),'বাইতুল্লাহি','আল্লাহর ঘর'],
          [ar('مَسْجِدُ الْمَدِينَةِ'),'মাসজিদুল-মাদীনাতি','মদিনার মসজিদ'],
        ])
      ),
    ],

    fil: [
      grCard('১','তিন কাল — মাযী, মুযারি, আমর','কাল',['#dde8fc','#1a3a8b'],
        grDef('আরবি ক্রিয়া তিন কালের — <strong>মাযী (অতীত), মুযারি (বর্তমান/ভবিষ্যৎ), আমর (আদেশ)</strong>।') +
        grTable(['কাল','আরবি','উচ্চারণ','অর্থ'],[
          [ar('كَتَبَ'),'মাযী','কাতাবা','সে লিখেছে'],
          [ar('يَكْتُبُ'),'মুযারি','ইয়াকতুবু','সে লেখে'],
          [ar('اُكْتُبْ'),'আমর','উকতুব','লেখো!'],
        ])
      ),
      grCard('২','মাযীর সম্পূর্ণ ছক','সরফ',['#fde8e8','#8b1a1a'],
        grDef('ক্রিয়ার রূপ বদলায় কর্তার লিঙ্গ ও সংখ্যা অনুযায়ী।') +
        grTable(['কর্তা','আরবি','উচ্চারণ','অর্থ'],[
          [ar('كَتَبَ'),'সে (পুং, ১)','কাতাবা','সে লিখেছে'],
          [ar('كَتَبَا'),'তারা (পুং, ২)','কাতাবা','তারা দুজন লিখেছে'],
          [ar('كَتَبُوا'),'তারা (পুং, ৩+)','কাতাবূ','তারা লিখেছে'],
          [ar('كَتَبَتْ'),'সে (স্ত্রী, ১)','কাতাবাত','সে (মেয়ে) লিখেছে'],
          [ar('كَتَبْتُ'),'আমি','কাতাবতু','আমি লিখেছি'],
          [ar('كَتَبْنَا'),'আমরা','কাতাবনা','আমরা লিখেছি'],
          [ar('كَتَبْتَ'),'তুমি (পুং)','কাতাবতা','তুমি লিখেছ'],
          [ar('كَتَبْتِ'),'তুমি (স্ত্রী)','কাতাবতি','তুমি লিখেছ'],
        ])
      ),
      grCard('৩','ফিআলের বাবসমূহ','প্যাটার্ন',['#d1f5e8','#1a6b3c'],
        grDef('আরবি ক্রিয়ার মূল তিনটি হরফ (جذر) থাকে। এর উপর বিভিন্ন প্যাটার্ন বসিয়ে অর্থ তৈরি হয়।') +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;margin-top:10px;">' +
          [
            ['فَعَلَ','বাব ১ — ফাআলা'],
            ['فَعَّلَ','বাব ২ — ফাআ*আলা'],
            ['فَاعَلَ','বাব ৩ — ফাআলা'],
            ['أَفْعَلَ','বাব ৪ — আফআলা'],
            ['تَفَعَّلَ','বাব ৫ — তাফাআ*আলা'],
            ['انْفَعَلَ','বাব ৭ — ইনফাআলা'],
            ['افْتَعَلَ','বাব ৮ — ইফতাআলা'],
            ['اسْتَفْعَلَ','বাব ১০ — ইস্তাফআলা'],
          ].map(function(x){ return '<div style="background:#fde8e8;border:1px solid #e2bfbf;border-radius:8px;padding:10px 8px;text-align:center;"><span style="font-family:\'me_quran\',serif;font-size:24px;direction:rtl;display:block;color:#8b3a3a;">'+x[0]+'</span><span style="font-size:12px;color:#6b6050;margin-top:4px;display:block;font-weight:600;">'+x[1]+'</span></div>'; }).join('') +
        '</div>' +
        grTip('যেমন '+ar('كَتَبَ','16')+' (লিখেছে) → '+ar('كَاتَبَ','16')+' (পত্র বিনিময়) → '+ar('اسْتَكْتَبَ','16')+' (লিখতে বলেছে)')
      ),
    ],

    harf: [
      grCard('১','হুরুফে জার','সম্বন্ধবাচক',['#fde8e8','#8b1a1a'],
        grDef('এই হরফগুলো ইসমের আগে বসলে ইসমটি জার (যের) হয়।') +
        grTable(['হরফ','উচ্চারণ','অর্থ','উদাহরণ'],[
          [ar('فِي'),'ফী','-এ / ভেতরে',ar('فِي الْمَسْجِدِ','16')],
          [ar('مِنْ'),'মিন','থেকে',ar('مِنَ الْبَيْتِ','16')],
          [ar('إِلَى'),'ইলা','দিকে / পর্যন্ত',ar('إِلَى الْمَدْرَسَةِ','16')],
          [ar('عَلَى'),'আলা','উপরে',ar('عَلَى الْمَكْتَبِ','16')],
          [ar('عَنْ'),'আন','সম্পর্কে',ar('عَنِ الْحَقِّ','16')],
          [ar('بِ'),'বি','দিয়ে / সাথে',ar('بِالْقَلَمِ','16')],
          [ar('لِ'),'লি','জন্য',ar('لِلهِ','16')],
        ])
      ),
      grCard('২','হুরুফে নাসিবা','নাসব করে',['#dde8fc','#1a3a8b'],
        grDef('এই হরফগুলো মুযারি ক্রিয়াকে নাসব করে এবং অর্থ বদলায়।') +
        grTable(['হরফ','উচ্চারণ','অর্থ','উদাহরণ'],[
          [ar('أَنْ'),'আন','যে (ক্রিয়া)',ar('أُرِيدُ أَنْ أَكْتُبَ','14')+' = আমি লিখতে চাই'],
          [ar('لَنْ'),'লান','কখনো না',ar('لَنْ أَكْذِبَ','14')+' = মিথ্যা বলব না'],
          [ar('كَيْ'),'কাই','যাতে / যেন',ar('جِئْتُ كَيْ أَتَعَلَّمَ','14')+' = শেখার জন্য এলাম'],
        ])
      ),
    ],

    sorf: [
      grCard('১','মাসদার — ক্রিয়ামূল','Verbal Noun',['#d1f5e8','#1a6b3c'],
        grDef('মাসদার (مَصْدَر) হলো ক্রিয়ার বিশেষ্য রূপ। প্রতিটি ফিআলের একটি মাসদার আছে।') +
        grTable(['ফিআল','উচ্চারণ','মাসদার','উচ্চারণ','অর্থ'],[
          [ar('كَتَبَ'),'কাতাবা',ar('كِتَابَةٌ'),'কিতাবাতুন','লেখা'],
          [ar('عَلِمَ'),'আলিমা',ar('عِلْمٌ'),'ইলমুন','জ্ঞান'],
          [ar('ذَهَبَ'),'যাহাবা',ar('ذَهَابٌ'),'যাহাবুন','যাওয়া'],
          [ar('دَرَسَ'),'দারাসা',ar('دِرَاسَةٌ'),'দিরাসাতুন','পড়াশোনা'],
        ])
      ),
      grCard('২','ইসমুল ফাইল ও মাফউল','কর্তৃ/কর্মবাচ্য',['#dde8fc','#1a3a8b'],
        grDef('<strong>ইসমুল ফাইল</strong> = যে করে | <strong>ইসমুল মাফউল</strong> = যার উপর করা হয়') +
        grTable(['ফিআল','ইসমুল ফাইল','উচ্চারণ','ইসমুল মাফউল','উচ্চারণ'],[
          [ar('كَتَبَ'),ar('كَاتِبٌ'),'কাতিব (লেখক)',ar('مَكْتُوبٌ'),'মাকতূবুন (লিখিত)'],
          [ar('عَلِمَ'),ar('عَالِمٌ'),'আলিম (জ্ঞানী)',ar('مَعْلُومٌ'),'মা*লূমুন (জ্ঞাত)'],
          [ar('رَحِمَ'),ar('رَاحِمٌ'),'রাহিম (দয়ালু)',ar('مَرْحُومٌ'),'মারহূমুন (রহমতপ্রাপ্ত)'],
        ]) +
        grTip('ইসমুল মাফউলের প্যাটার্ন সবসময় '+ar('مَفْعُول','16')+' — শুরুতে মিম-যবর, মাঝে উ।')
      ),
      grCard('৩','জমউ তাকসীর — ভাঙা বহুবচন','অনিয়মিত',['#fde8e8','#8b1a1a'],
        grDef('আরবিতে অনেক শব্দের বহুবচন অনিয়মিতভাবে বদলে যায় — মুখস্থ করতে হয়।') +
        grTable(['একবচন','উচ্চারণ','বহুবচন','উচ্চারণ','অর্থ'],[
          [ar('كِتَابٌ'),'কিতাব',ar('كُتُبٌ'),'কুতুব','বই'],
          [ar('بَيْتٌ'),'বাইত',ar('بُيُوتٌ'),'বুয়ূত','ঘর'],
          [ar('رَجُلٌ'),'রাজুল',ar('رِجَالٌ'),'রিজাল','পুরুষ'],
          [ar('عَيْنٌ'),'আইন',ar('أَعْيُنٌ'),'আয়উন','চোখ'],
        ])
      ),
    ],

    jumlah: [
      grCard('১','জুমলা ইসমিয়া','বিশেষ্য-বাক্য',['#dde8fc','#1a3a8b'],
        grDef('<strong>মুবতাদা</strong> (বিষয়) + <strong>খবর</strong> (বিবরণ) — দুটোই রফা। ক্রিয়া ছাড়াই সম্পূর্ণ বাক্য।') +
        grTable(['মুবতাদা','খবর','উচ্চারণ','অর্থ'],[
          [ar('الْعِلْمُ'),ar('نُورٌ'),'আল-ইলমু নূরুন','জ্ঞান হলো আলো'],
          [ar('اللهُ'),ar('أَكْبَرُ'),'আল্লাহু আকবারু','আল্লাহ সবচেয়ে বড়'],
          [ar('الْبَيْتُ'),ar('كَبِيرٌ'),'আল-বাইতু কাবীরুন','ঘরটি বড়'],
          [ar('مُحَمَّدٌ'),ar('رَسُولُ اللهِ'),'মুহাম্মাদুর রাসূলুল্লাহ','মুহাম্মাদ আল্লাহর রাসূল'],
        ])
      ),
      grCard('২','জুমলা ফিলিয়া','ক্রিয়া-বাক্য',['#d1f5e8','#1a6b3c'],
        grDef('আরবিতে ক্রিয়া সাধারণত কর্তার আগে আসে — <strong>ফিআল + ফাইল + মাফউল</strong>') +
        grTable(['বাক্য','উচ্চারণ','অর্থ'],[
          [ar('ذَهَبَ الطَّالِبُ إِلَى الْمَدْرَسَةِ'),'যাহাবা ত্বালিবু ইলাল-মাদরাসাতি','ছাত্রটি মাদরাসায় গেল'],
          [ar('قَرَأَ الطِّفْلُ الْقُرْآنَ'),'ক্বারাআ তিফলু আল-কুরআনা','শিশুটি কুরআন পড়ল'],
          [ar('نَزَلَ الْمَطَرُ مِنَ السَّمَاءِ'),'নাযালা মাতারু মিনাস-সামাই','আকাশ থেকে বৃষ্টি নামল'],
        ]) +
        grTip('ক্রিয়া কর্তার আগে থাকলে সবসময় একবচনের রূপ নেয় — '+ar('ذَهَبَ الطُّلَّابُ','16')+' (ছাত্ররা গেল)')
      ),
      grCard('৩','না-বোধক বাক্য','নাফি',['#fde8e8','#8b1a1a'],
        grDef('না বোঝাতে বিভিন্ন হরফ ব্যবহার হয় কালভেদে।') +
        grTable(['না-বোধক','কোথায়','উদাহরণ','অর্থ'],[
          [ar('لَا'),'জেনারেল',ar('لَا إِلَهَ إِلَّا اللهُ','14'),'আল্লাহ ছাড়া কোনো উপাস্য নেই'],
          [ar('لَمْ'),'অতীত (জাযম)',ar('لَمْ يَكْتُبْ','14'),'সে লেখেনি'],
          [ar('لَنْ'),'ভবিষ্যৎ (নাসব)',ar('لَنْ أَكْذِبَ','14'),'কখনো মিথ্যা বলব না'],
          [ar('مَا'),'ইসমিয়া বাক্যে',ar('مَا هَذَا بَشَرًا','14'),'এটি মানুষ নয়'],
        ])
      ),
    ],
  };

  return (data[id] || []).join('');
}


/*-----++++-------*/

function showArabicGrammar3() {
  document.getElementById('vocab-root').innerHTML = `
  <div class="vocab-wrap">
    ${vocabTopbar('আরবি ক্রিয়াপদের রূপান্তর ও ফর্ম', 'vocab-cat')}
    <div style="flex:1;overflow-y:auto;background:#f7f3ec;">
      <div class="vocab-footer">
        <button class="vocab-cat-btn" onclick="vocabGo('home')">↩️ হোমে পেজ</button>        
      </div>
      <!-- প্রধান দুটি হেডিং -->
      <div id="gr3-main-tabs" style="display:flex;background:#ede8df;border-bottom:2px solid #d6ccb8;padding:0 8px;">
        ${[
          ['rules','ক্রিয়া পদের রূপান্তর নিয়ম'],
          ['forms','ক্রিয়াপদের ক্যাটাগরি বা ফর্ম']
        ].map(([id,label],i) => `
          <button onclick="grMainTab3('${id}')" id="grmain3-${id}"
            style="flex:1;padding:13px 10px;font-size:15px;font-weight:700;
            border:none;background:none;border-bottom:3px solid ${i===0?'#1a6b6b':'transparent'};
            color:${i===0?'#1a6b6b':'#6b6050'};cursor:pointer;
            font-family:inherit;margin-bottom:-2px;">
            ${label}
          </button>`).join('')}
      </div>

      <!-- সাব-ট্যাব নেভিগেশন (উভয় হেডিং-এর জন্য একই কাঠামো) -->
      <div id="gr3-tabs" style="display:flex;overflow-x:auto;background:#f0ebe0;border-bottom:2px solid #d6ccb8;padding:0 8px;scrollbar-width:none;"></div>

      <!-- কন্টেন্ট -->
      <div id="gr3-content" style="padding:16px 14px 60px;"></div>
    </div>
    <div class="vocab-footer">
      <button class="vocab-cat-btn" onclick="vocabGo('home')">↩️ হোমে পেজ</button>
    </div>
  </div>`;

  grMainTab3('rules');
}

function grMainTab3(id) {
  ['rules','forms'].forEach(t => {
    const btn = document.getElementById('grmain3-'+t);
    if(btn){ btn.style.borderBottomColor='transparent'; btn.style.color='#6b6050'; }
  });
  const active = document.getElementById('grmain3-'+id);
  if(active){ active.style.borderBottomColor='#1a6b6b'; active.style.color='#1a6b6b'; }

  window.gr3Mode = id;

  const subTabsWrap = document.getElementById('gr3-tabs');
  const subs = id === 'rules'
    ? [['past','অতীত'],['present','বর্তমান-ভবিষ্যৎ'],['imperative','আদেশ'],['negative','নেতিবাচক']]
    : [['f1','I'],['f2','II'],['f3','III'],['f4','IV'],['f5','V'],['f6','VI'],['f7','VII'],['f8','VIII'],['f9','IX'],['f10','X']];

  subTabsWrap.innerHTML = subs.map(([sid,label],i) => `
    <button onclick="grTab3('${sid}')" id="grtab3-${sid}"
      style="flex-shrink:0;padding:11px 14px;font-size:14px;font-weight:600;
      border:none;background:none;border-bottom:3px solid ${i===0?'#1a6b6b':'transparent'};
      color:${i===0?'#1a6b6b':'#6b6050'};cursor:pointer;white-space:nowrap;
      font-family:inherit;margin-bottom:-2px;">
      ${id==='forms' ? 'ফর্ম - '+label : label}
    </button>`).join('');

  grTab3(subs[0][0]);
}

function grTab3(id) {
  const subs = window.gr3Mode === 'rules'
    ? ['past','present','imperative','negative']
    : ['f1','f2','f3','f4','f5','f6','f7','f8','f9','f10'];

  subs.forEach(t => {
    const btn = document.getElementById('grtab3-'+t);
    if(btn){ btn.style.borderBottomColor='transparent'; btn.style.color='#6b6050'; }
  });
  const active = document.getElementById('grtab3-'+id);
  if(active){ active.style.borderBottomColor='#1a6b6b'; active.style.color='#1a6b6b'; }

  document.getElementById('gr3-content').innerHTML = window.gr3Mode === 'rules'
    ? grRule3Content(id)
    : (grFormDef3() + grForm3Content(id));
}

function grRule3Table(rows) {
  const ar = (t,sz=26) => '<span style="font-family:\'me_quran\',serif;font-size:'+(Number(sz)+2)+'px;direction:rtl;">'+t+'</span>';
  return rows.map(r => `
    <div style="background:#fff;border:1px solid #d6ccb8;border-radius:10px;padding:13px;margin-bottom:12px;">
      <div style="font-size:15px;line-height:1.7;margin-bottom:10px;">${r.niyom}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;background:#f7f3ec;border-radius:8px;padding:10px 12px;">
        <div>${ar(r.arabic)}</div>
        <div style="font-size:15px;font-weight:600;color:#1a6b6b;text-align:right;">${r.orthho}</div>
      </div>
    </div>`).join('');
}

function grRule3Content(id) {
  const data = {
    past: {
      title: 'অতীত কালের রূপান্তরের অর্থ করার নিয়ম',
      rows: [
        { niyom:'শব্দের শেষে <strong>تُ (তু)</strong> থাকলে \'আমি\' দিয়ে অর্থ হয়।', arabic:'عَلِمْتُ', orthho:'আমি জেনেছি' },
        { niyom:'শব্দের শেষে <strong>نَا (না)</strong> থাকলে \'আমরা\' দিয়ে অর্থ হয়।', arabic:'عَلِمْنَا', orthho:'আমরা জেনেছি' },        
        { niyom:'শব্দের শেষে <strong>تَ (তা)</strong> থাকলে \'তুমি\' দিয়ে অর্থ হয়।', arabic:'عَلِمْتَ', orthho:'তুমি জেনেছো' },
        { niyom:'শব্দের শেষে <strong>تُمْ (তুম)</strong> থাকলে \'তোমরা\' দিয়ে অর্থ হয়।', arabic:'عَلِمْتُمْ', orthho:'তোমরা জেনেছো' },
         { niyom:'শব্দের শেষে <strong>যবর</strong> থাকলে \'সে\' দিয়ে অর্থ হয়।', arabic:'عَلِمَ', orthho:'সে জেনেছে' },
        { niyom:'শব্দের শেষে <strong>وا (ওয়াও আলিফ)</strong> থাকলে \'তারা\' দিয়ে অর্থ হয়।', arabic:'عَلِمُوا', orthho:'তারা জেনেছে' },
      ]
    },
    present: {
      title: 'বর্তমান-ভবিষ্যৎ কালের রূপান্তরের অর্থ করার নিয়ম',
      rows: [
        { niyom:'শুরুতে <strong>أ (আলিফ)</strong> এবং শেষে \'পেশ\' থাকলে \'আমি\' দিয়ে অর্থ হয়।', arabic:'أَعْلَمُ', orthho:'আমি জানি / জানবো' },
        { niyom:'শুরুতে <strong>ن (নুন)</strong> এবং শেষে \'পেশ\' থাকলে \'আমরা\' দিয়ে অর্থ হয়।', arabic:'نَعْلَمُ', orthho:'আমরা জানি / জানবো' },
        { niyom:'শুরুতে <strong>ت (তা)</strong> এবং শেষে \'পেশ\' থাকলে \'তুমি\' দিয়ে অর্থ হয়।', arabic:'تَعْلَمُ', orthho:'তুমি জানো / জানবে' },
        { niyom:'শুরুতে <strong>ت (তা)</strong> এবং শেষে <strong>ون (ওয়াও নুন)</strong> থাকলে \'তোমরা\' দিয়ে অর্থ হয়।', arabic:'تَعْلَمُونَ', orthho:'তোমরা জানো / জানবে' },        
        { niyom:'শুরুতে <strong>ي (ইয়া)</strong> এবং শেষে \'পেশ\' থাকলে \'সে\' দিয়ে অর্থ হয়।', arabic:'يَعْلَمُ', orthho:'সে জানে / জানবে' },
        { niyom:'শুরুতে <strong>ي (ইয়া)</strong> এবং শেষে <strong>ون (ওয়াও নুন)</strong> থাকলে \'তারা\' দিয়ে অর্থ হয়।', arabic:'يَعْلَمُونَ', orthho:'তারা জানে / জানবে' },
      ]
    },
    imperative: {
      title: 'আদেশসূচক রূপান্তরের অর্থ করার নিয়ম',
      rows: [
        { niyom:'শব্দের শুরুতে আলিফ এবং শেষে \'সাকিন\' থাকলে \'তুমি\' দিয়ে অর্থ হয়। (এর ব্যতিক্রম নিয়ম আছে, তা আলাদাভাবে বুঝিয়ে দেওয়া হবে)', arabic:'اِعْلَمْ', orthho:'জানো (তুমি)' },
        { niyom:'শব্দের শুরুতে আলিফ এবং শেষে <strong>وا (ওয়াও আলিফ)</strong> থাকলে \'তোমরা\' দিয়ে অর্থ হয়।', arabic:'اِعْلَمُوا', orthho:'জানো (তোমরা)' },
      ]
    },
    negative: {
      title: 'বিধেয়/হ্যাঁবাচক থেকে না-বাচক করার নিয়ম',
      rows: [
        { niyom:'অতীত কালের শুরুতে <strong>مَا (মা)</strong> যুক্ত করে না-বাচক করা হয়।', arabic:'مَا عَلِمَ', orthho:'সে জানেনি' },
        { niyom:'বর্তমান-ভবিষ্যৎ কালের শুরুতে <strong>لَا (লা)</strong> যুক্ত করে না-বাচক করা হয়।', arabic:'لَا يَعْلَمُ', orthho:'সে জানে না / জানবে না' },
        { niyom:'বর্তমান-ভবিষ্যৎ কালের শুরুতে <strong>لَا (লা)</strong> এবং শেষে সাকিন দিয়ে অথবা নুন বিলুপ্ত করে আদেশ থেকে নিষেধ করা হয়।', arabic:'لَا تَعْلَمْ', orthho:'জেনো না (তুমি)' },
      ]
    },
  };

  const d = data[id];
  if(!d) return '';

  return `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;padding:14px;background:#ede8df;border-radius:10px;">
      <div style="font-size:17px;font-weight:700;color:#1a6b6b;">${d.title}</div>
    </div>
    ${grRule3Table(d.rows)}
  `;
}

function grFormDef3() {
  return `
  <div style="background:#d4eeee;border-left:4px solid #1a6b6b;border-radius:6px;padding:11px 13px;margin-bottom:16px;font-size:15px;line-height:1.7;">
    💡 <strong>ফর্ম কী?</strong> আরবি একটি মূল ক্রিয়ামূল (৩ অক্ষর) থেকে অক্ষর যোগ/পরিবর্তন করে ১০টি ভিন্ন অর্থের ক্রিয়া বা "ক্যাটাগরি/ফর্ম" তৈরি হয়, যার প্রতিটির নিজস্ব অর্থ ও ব্যবহার আছে — যেমন কে করছে, কাকে দিয়ে করানো হচ্ছে, বা পরস্পর করা হচ্ছে কিনা।
  </div>`;
}

function grForm3Section(label, bodyHTML, color) {
  return `
  <div style="margin-bottom:12px;">
    <div style="font-size:14px;font-weight:700;color:${color};margin-bottom:5px;">${label}</div>
    <div style="background:#fff;border:1px solid #d6ccb8;border-radius:8px;padding:11px 13px;font-size:15px;line-height:1.7;">${bodyHTML}</div>
  </div>`;
}

function grForm3Content(id) {
  const ar = (t,sz=26) => '<span style="font-family:\'me_quran\',serif;font-size:'+(Number(sz)+2)+'px;direction:rtl;">'+t+'</span>';

  const data = {
    f1: {
      title: 'ফর্ম - I (মৌলিক/সরল ক্রিয়া)', patternAr:'فَعَلَ', patternEn:'Fa\u2019ala',
      bujhi: 'এটাই ক্রিয়ার সবচেয়ে মূল/আসল রূপ। অক্ষর সংখ্যা তিনটি, কোনো বাড়তি অক্ষর যোগ হয় না।',
      udaharan: ar('عَلِمَ') + ' <span style="font-size:15px;color:#6b6050;">(আলিমা)</span>',
      orthho: 'সে জেনেছে',
      niyom: 'মূল অক্ষর সংখ্যা তিনটি ('+ar('ف ع ل',18)+' প্যাটার্নে)। এটাই বাকি সব ফর্মের ভিত্তি — অন্য ফর্মগুলো এই মূল ক্রিয়ায় অক্ষর যোগ করেই তৈরি হয়।'
    },
    f2: {
      title: 'ফর্ম - II (২য় অক্ষরে তাশদীদ)', patternAr:'فَعَّلَ', patternEn:'Fa\u2019\u2019ala',
      bujhi: '২য় অক্ষরে তাশদীদ (দ্বিত্ব) হয়। প্রায়ই causative (কাউকে দিয়ে করানো) বা intensive অর্থ প্রকাশ করে।',
      udaharan: ar('كَذَّبَ') + ' <span style="font-size:15px;color:#6b6050;">(কাযযাবা)</span>',
      orthho: 'সে অস্বীকার করেছে',
      niyom: '২য় অক্ষরে তাশদীদ (ّ) যোগ হয় — প্যাটার্ন হয় '+ar('فَعَّلَ',18)+'।'
    },
    f3: {
      title: 'ফর্ম - III (১ম ও ২য় অক্ষরের মাঝে আলিফ)', patternAr:'فَاعَلَ', patternEn:'Fa\u0101\u2019ala',
      bujhi: '১ম ও ২য় অক্ষরের মাঝে একটি আলিফ (ا) যোগ হয়। প্রায়ই পারস্পরিক ক্রিয়া (দুইজনের মধ্যে) বোঝায়।',
      udaharan: ar('قَاتَلَ') + ' <span style="font-size:15px;color:#6b6050;">(কাতালা)</span>',
      orthho: 'সে যুদ্ধ করেছে',
      niyom: '১ম ও ২য় মূল অক্ষরের মাঝে আলিফ যোগ হয় — প্যাটার্ন হয় '+ar('فَاعَلَ',18)+'।'
    },
    f4: {
      title: 'ফর্ম - IV (শুরুতে আলিফ, অক্ষর সংখ্যা ৪)', patternAr:'أَفْعَلَ', patternEn:'Af\u2019ala',
      bujhi: 'অক্ষর সংখ্যা চারটি — শুরুতে আলিফ যোগ হয়। সাধারণ causative ফর্ম — "কাউকে দিয়ে কিছু করানো/ঘটানো"।',
      udaharan: ar('أَنْزَلَ') + ' <span style="font-size:15px;color:#6b6050;">(আনযালা)</span>',
      orthho: 'সে নাযিল করেছে',
      niyom: 'শুরুতে '+ar('أَ',18)+' যোগ হয় — প্যাটার্ন হয় '+ar('أَفْعَلَ',18)+'।'
    },
    f5: {
      title: 'ফর্ম - V (শুরুতে তা, ২য় অক্ষরে তাশদীদ)', patternAr:'تَفَعَّلَ', patternEn:'Tafa\u2019\u2019ala',
      bujhi: 'শুরুতে ت আসে এবং ২য় অক্ষরে তাশদীদ হয়। প্রায়ই reflexive (নিজের উপর প্রভাব) বোঝায়।',
      udaharan: ar('تَفَكَّرَ') + ' <span style="font-size:15px;color:#6b6050;">(তাফাক্কারা)</span>',
      orthho: 'সে চিন্তা-ভাবনা করেছে',
      niyom: 'শুরুতে ت এবং ২য় অক্ষরে তাশদীদ — প্যাটার্ন হয় '+ar('تَفَعَّلَ',18)+'।'
    },
    f6: {
      title: 'ফর্ম - VI (শুরুতে তা, ১ম-২য় অক্ষরের মাঝে আলিফ)', patternAr:'تَفَاعَلَ', patternEn:'Tafa\u0101\u2019ala',
      bujhi: 'শুরুতে ت আসে। ১ম ও ২য় অক্ষরের মাঝে আলিফ হয়। পারস্পরিক ক্রিয়া বোঝায় (দুই পক্ষ একে অপরের সাথে জড়িত)।',
      udaharan: ar('تَبَارَكَ') + ' <span style="font-size:15px;color:#6b6050;">(তাবারাকা)</span>',
      orthho: 'সে বরকতময় হয়েছে',
      niyom: 'শুরুতে ت এবং মাঝে আলিফ — প্যাটার্ন হয় '+ar('تَفَاعَلَ',18)+'।'
    },
    f7: {
      title: 'ফর্ম - VII (শুরুতে আলিফ ও নুন)', patternAr:'اِنْفَعَلَ', patternEn:'Infa\u2019ala',
      bujhi: 'শুরুতে আলিফ এবং নুন আসে। সাধারণত passive/reflexive ভাব বোঝায় — নিজে থেকে কোনো অবস্থা ঘটা।',
      udaharan: ar('اِنْقَلَبَ') + ' <span style="font-size:15px;color:#6b6050;">(ইনকালাবা)</span>',
      orthho: 'সে ফিরে গিয়েছে',
      niyom: 'শুরুতে '+ar('اِنْ',18)+' যোগ হয় — প্যাটার্ন হয় '+ar('اِنْفَعَلَ',18)+'। কুরআনে এই ফর্ম কম ব্যবহৃত হয়।'
    },
    f8: {
      title: 'ফর্ম - VIII (শুরুতে আলিফ, ১ম-২য় অক্ষরের মাঝে তা)', patternAr:'اِفْتَعَلَ', patternEn:'Ifta\u2019ala',
      bujhi: 'শুরুতে আলিফ আসে। ১ম ও ২য় অক্ষরের মাঝে ت আসে। প্রায়ই reflexive বা "নিজের জন্য করা" বোঝায়।',
      udaharan: ar('اِخْتَلَفَ') + ' <span style="font-size:15px;color:#6b6050;">(ইখতালাফা)</span>',
      orthho: 'সে মতবিরোধ করেছে',
      niyom: 'শুরুতে اِ এবং ১ম-২য় অক্ষরের মাঝে ت — প্যাটার্ন হয় '+ar('اِفْتَعَلَ',18)+'।'
    },
    f9: {
      title: 'ফর্ম - IX (বিরল ব্যবহার)', patternAr:'اِفْعَلَّ', patternEn:'If\u2019alla',
      bujhi: 'শেষ অক্ষরে তাশদীদ যোগ হয়। প্রধানত রং বা শারীরিক অবস্থা/ত্রুটি বোঝাতে ব্যবহৃত হয়।',
      udaharan: ar('اِحْمَرَّ') + ' <span style="font-size:15px;color:#6b6050;">(ইহমাররা)</span>',
      orthho: 'সেটা লাল হয়ে গেছে',
      niyom: 'শেষ অক্ষরে দ্বিত্ব — প্যাটার্ন হয় '+ar('اِفْعَلَّ',18)+'। কুরআনে এই ফর্মের ব্যবহার খুবই কম।'
    },
    f10: {
      title: 'ফর্ম - X (শুরুতে আলিফ, সীন, তা)', patternAr:'اِسْتَفْعَلَ', patternEn:'Istaf\u2019ala',
      bujhi: 'শুরুতে আলিফ, সীন ও তা আসে। "চাওয়া/অনুরোধ করা" বা "বিবেচনা করা" ভাব বোঝায়।',
      udaharan: ar('اِسْتَغْفَرَ') + ' <span style="font-size:15px;color:#6b6050;">(ইস্তাগফারা)</span>',
      orthho: 'সে ক্ষমা চেয়েছে',
      niyom: 'শুরুতে '+ar('اِسْتَ',18)+' যোগ হয় — প্যাটার্ন হয় '+ar('اِسْتَفْعَلَ',18)+'।'
    },
  };

  const d = data[id];
  if(!d) return '';

  return `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;padding:14px;background:#ede8df;border-radius:10px;">
      <div style="font-size:17px;font-weight:700;color:#1a6b6b;">${d.title}</div>
    </div>
    <div style="text-align:center;background:#fde8e8;border:1px solid #e2bfbf;border-radius:10px;padding:16px;margin-bottom:16px;">
      <span style="font-family:'me_quran',serif;font-size:36px;direction:rtl;color:#8b3a3a;">${d.patternAr}</span>
      <div style="font-size:13px;color:#6b6050;margin-top:4px;font-weight:600;">${d.patternEn}</div>
    </div>
  ${grForm3Section('🔹 নিয়ম', d.niyom, '#c9922a')}
   ${grForm3Section('🔹 কি বুঝবো ?', d.bujhi, '#1a3a8b')}
    ${grForm3Section('🔹 উদাহরণ', d.udaharan, '#1a6b3c')}
    ${grForm3Section('🔹 অর্থ', d.orthho, '#8b1a1a')}    
  `;
}


// =====================================================
// আরবি উচ্চারণ নিয়মাবলী (মাখরাজ, তাজবীদ, মাদ, থামার প্রতীক)
// রঙ: PDF অনুযায়ী। এই ফাইলের কোড নিজে সম্পূর্ণ, আলাদা কোনো gr ফাংশন লাগবে না।
// =====================================================

var TR_COLOR = {
  gunna:   '#C86000',
  ikhfa:   '#FF0000',
  idgham:  '#C800FF',
  iqlab:   '#0070C0',
  qalqala: '#00B050',
  gray:    '#808080',
  black:   '#222222',
  teal:    '#1a6b6b'
};

var TR_TABS = [
  ['makhraj', 'মাখরাজ', '#1a6b6b'],
  ['gunna', 'গুন্নাহ', '#C86000'],
  ['ikhfa', 'ইখফা', '#FF0000'],
  ['idgham', 'ইদগাম', '#C800FF'],
  ['iqlab', 'ইকলাব', '#0070C0'],
  ['qalqala', 'কলকলা', '#00B050'],
  ['izhar', 'ইযহার', '#808080'],
  ['alif', 'আলিফ লাম', '#222222'],
  ['madd', 'মাদ, রা, লাম', '#1a6b6b'],
  ['waqf', 'থামার প্রতীক', '#5E9663']
];

// ---------- ছোট সহায়ক ফাংশন ----------
function trAr(t, sz, color) {
  return '<span style="font-family:Noto Naskh Arabic,serif;font-size:' + ((sz || 20) + 2) + 'px;direction:rtl;' + (color ? 'color:' + color + ';' : '') + '">' + t + '</span>';
}

function trToggle(el) {
  var body = el.nextElementSibling;
  body.style.display = (body.style.display === 'none') ? 'block' : 'none';
}

function trCard(num, title, badge, color, body) {
  return '<div style="background:#fff;border:1px solid #d6ccb8;border-left:5px solid ' + color + ';border-radius:12px;margin-bottom:16px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.04);">' +
    '<div onclick="trToggle(this)" style="display:flex;align-items:center;gap:10px;padding:13px 14px;background:' + color + '1a;cursor:pointer;">' +
      '<div style="width:28px;height:28px;border-radius:50%;background:' + color + ';color:#fff;font-size:13.5px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + num + '</div>' +
      '<div style="flex:1;font-size:17px;font-weight:700;color:' + color + ';">' + title +
        ' <span style="display:inline-block;padding:2px 8px;border-radius:20px;font-size:12.5px;font-weight:700;background:#fff;color:' + color + ';border:1px solid ' + color + ';margin-left:4px;">' + badge + '</span></div>' +
      '<div style="color:#6b6050;font-size:13.5px;">▼</div>' +
    '</div>' +
    '<div style="display:block;padding:14px;">' + body + '</div>' +
  '</div>';
}

function trDef(color, text) {
  return '<div style="background:' + color + '14;border-left:4px solid ' + color + ';border-radius:6px;padding:11px 13px;margin-bottom:12px;font-size:15px;line-height:1.7;">' + text + '</div>';
}

function trTip(text) {
  return '<div style="background:linear-gradient(90deg,#fdf4e3,#fff9f0);border:1px solid #f0d9a8;border-left:4px solid #c9922a;border-radius:6px;padding:10px 13px;font-size:15px;color:#5a3e00;margin-top:10px;line-height:1.7;">💡 ' + text + '</div>';
}

function trLetters(color, letters, size) {
  return '<div style="text-align:center;padding:10px 4px;line-height:2;">' + trAr(letters, size || 26, color) + '</div>';
}

function trTable(color, headers, rows) {
  var h = headers.map(function (x) {
    return '<th style="background:' + color + '1a;color:' + color + ';padding:7px 8px;text-align:left;font-size:12.5px;font-weight:700;border-bottom:1px solid #d6ccb8;">' + x + '</th>';
  }).join('');
  var r = rows.map(function (row) {
    return '<tr>' + row.map(function (c, i) {
      return '<td style="padding:9px 8px;border-bottom:1px solid #eee;' + (i === 0 ? 'font-family:Noto Naskh Arabic,serif;font-size:22px;direction:rtl;text-align:right;' : '') + '">' + c + '</td>';
    }).join('') + '</tr>';
  }).join('');
  return '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:14.5px;margin-top:8px;"><tr>' + h + '</tr>' + r + '</table></div>';
}

function trWaqfRow(bg, sym, symSize, title, sub, count) {
  return '<div style="display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid #eee;">' +
    '<div style="width:48px;height:48px;border-radius:50%;background:' + bg + ';color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-family:Noto Naskh Arabic,serif;font-size:' + symSize + 'px;">' + sym + '</div>' +
    '<div style="flex:1;min-width:0;"><div style="font-size:17px;font-weight:700;">' + title + '</div>' +
    '<div style="font-size:13.5px;color:#6b6050;margin-top:2px;">' + sub + '</div></div>' +
    '<div style="font-size:13.5px;color:#6b6050;text-align:right;flex-shrink:0;max-width:90px;">' + count + '</div>' +
  '</div>';
}

// ---------- মূল স্ক্রিন ----------
function showArabicTajweed() {
  var tabs = TR_TABS.map(function (t, i) {
    return `<button onclick="trTab('` + t[0] + `')" id="trtab-` + t[0] + `"
      style="flex-shrink:0;padding:11px 14px;font-size:14.5px;font-weight:700;
      border:none;background:none;border-bottom:3px solid ` + (i === 0 ? t[2] : 'transparent') + `;
      color:` + (i === 0 ? t[2] : '#6b6050') + `;cursor:pointer;white-space:nowrap;
      font-family:inherit;margin-bottom:-2px;">` + t[1] + `</button>`;
  }).join('');

  document.getElementById('vocab-root').innerHTML = `
  <div class="vocab-wrap">
    ${vocabTopbar('আরবি উচ্চারণ নিয়মাবলী', 'cat')}
    <div style="flex:1;overflow-y:auto;background:#f7f3ec;">
      <div style="display:flex;overflow-x:auto;background:#ede8df;border-bottom:2px solid #d6ccb8;padding:0 8px;scrollbar-width:none;">` + tabs + `</div>
      <div id="tr-content" style="padding:16px 14px 60px;"></div>
    </div>
  </div>`;

  trTab('makhraj');
}

function trTab(id) {
  TR_TABS.forEach(function (t) {
    var b = document.getElementById('trtab-' + t[0]);
    if (b) { b.style.borderBottomColor = 'transparent'; b.style.color = '#6b6050'; }
  });
  TR_TABS.forEach(function (t) {
    if (t[0] === id) {
      var a = document.getElementById('trtab-' + id);
      if (a) { a.style.borderBottomColor = t[2]; a.style.color = t[2]; }
    }
  });
  document.getElementById('tr-content').innerHTML = trContent(id);
}

// ---------- কনটেন্ট ----------
function trContent(id) {
  var C = TR_COLOR;
  var ar = trAr;

  var data = {

    // ═════════ মাখরাজ ═════════
    makhraj: [
      trCard('১', 'মাখরাজ কী?', 'ভূমিকা', C.teal,
        trDef(C.teal, '<strong>মাখরাজ (مَخْرَج)</strong> মানে হরফ উচ্চারণের স্থান। প্রতিটি হরফ মুখ, গলা, জিহ্বা বা ঠোঁটের নির্দিষ্ট জায়গা থেকে বের হয়। সঠিক মাখরাজ না জানলে হরফের উচ্চারণ বদলে যায়, কখনো অর্থও বদলে যায়।') +
        trTip('মোট <strong>৫টি মূল স্থান</strong>, <strong>১৭টি মাখরাজ</strong> এবং <strong>২৯টি হরফ</strong>।')
      ),
      trCard('২', 'পাঁচটি মূল স্থান', 'মূল', C.teal,
        trTable(C.teal, ['মাখরাজ', 'নাম', 'হরফ'], [
          [ar('الْجَوْفُ'), 'জাওফ (মুখ ও গলার খালি জায়গা)', ar('ا  و  ي') + '<br>মাদের হরফ'],
          [ar('الْحَلْقُ'), 'হলক (কণ্ঠ)', ar('ء  ه  ع  ح  غ  خ')],
          [ar('اللِّسَانُ'), 'লিসান (জিহ্বা), ১০টি স্থান', ar('ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث', 17)],
          [ar('الشَّفَتَانِ'), 'শাফাতাইন (ঠোঁট)', ar('ف  و  ب  م')],
          [ar('الْخَيْشُومُ'), 'খাইশুম (নাকের বাঁশি)', 'গুন্নার জায়গা']
        ])
      ),
      trCard('৩', 'হলকের তিন ভাগ', 'কণ্ঠ', C.teal,
        trDef(C.teal, 'গলার ভেতর থেকে ছয়টি হরফ বের হয়। গলার নিচ থেকে উপরের দিকে ক্রম:') +
        trTable(C.teal, ['হরফ', 'স্থান', 'উচ্চারণ'], [
          [ar('ء   ه'), 'গলার একদম নিচ', 'হামযা, হা'],
          [ar('ع   ح'), 'গলার মাঝ', 'আইন, হা (মোটা হা)'],
          [ar('غ   خ'), 'গলার উপর (মুখের কাছে)', 'গাইন, খা']
        ])
      ),
      trCard('৪', 'কাছাকাছি হরফের পার্থক্য', 'সতর্কতা', C.teal,
        trDef(C.teal, 'বাংলাভাষীদের জন্য এই হরফগুলো আলাদা করে বলা সবচেয়ে কঠিন। পাশাপাশি অনুশীলন করুন।') +
        trTable(C.teal, ['হরফ', 'উচ্চারণ', 'কীভাবে'], [
          [ar('ث'), 'সা', 'জিহ্বার আগা উপরের দাঁতের ধারে ছুঁয়ে, হালকা সুরে'],
          [ar('س'), 'সীন', 'দাঁতের পেছন দিয়ে শিসের মতো হাওয়া'],
          [ar('ص'), 'সোয়াদ', 'সীনের মতোই, কিন্তু মোটা সুরে, মুখ ভরে'],
          [ar('ذ'), 'যাল', 'জিহ্বার আগা দাঁতের ধারে, হালকা'],
          [ar('ز'), 'যা', 'শিসের মতো, কম্পনসহ'],
          [ar('ظ'), 'যোয়া', 'যালের মতোই, কিন্তু মোটা সুরে'],
          [ar('ت'), 'তা', 'হালকা ত'],
          [ar('ط'), 'ত্বোয়া', 'মোটা সুরে, জোরালো ত'],
          [ar('ك'), 'কাফ', 'হালকা ক'],
          [ar('ق'), 'ক্বাফ', 'গলার গভীর থেকে, মোটা ক'],
          [ar('ه'), 'হা', 'হালকা হ, গলার নিচ থেকে'],
          [ar('ح'), 'হা', 'গলার মাঝ থেকে, ফুঁ দেওয়ার মতো']
        ])
      )
    ],

    // ═════════ গুন্নাহ ═════════
    gunna: [
      trCard('১', 'গুন্নাহ', 'নাকের বাঁশী হতে উচ্চারণ', C.gunna,
        trDef(C.gunna, '<strong>গুন্নাহ (غُنَّة)</strong> মানে নাকের বাঁশী থেকে উচ্চারণ (nasal voice)।<br><br><strong>নিয়ম:</strong> ' + ar('م', 20, C.gunna) + ' (মীম) ও ' + ar('ن', 20, C.gunna) + ' (নুন)-এর উপরে তাশদীদ ( ّ ) থাকলে গুন্নাহ হবে।') +
        trTable(C.gunna, ['আরবি', 'উচ্চারণ', 'অর্থ'], [
          [ar('إِنَّ'), 'ইন্না', 'নিশ্চয়ই'],
          [ar('ثُمَّ'), 'সুম্মা', 'তারপর'],
          [ar('الْجَنَّةِ'), 'আল-জান্নাতি', 'জান্নাত'],
          [ar('النَّاسِ'), 'আন-নাস', 'মানুষ']
        ]) +
        trTip('গুন্নার সময় আওয়াজ নাক দিয়ে বের হয়। নাক চেপে ধরলে আওয়াজ বন্ধ হয়ে যাবে, এভাবে যাচাই করতে পারেন।')
      )
    ],

    // ═════════ ইখফা ═════════
    ikhfa: [
      trCard('১', 'ইখফা', 'গোপন করা / অস্পষ্ট করে পড়া', C.ikhfa,
        trDef(C.ikhfa, '<strong>নিয়ম:</strong> ' + ar('ن', 20, C.ikhfa) + ' (নুন সাকিন) অথবা তানভীনের ( ً ٍ ٌ ) পরে ইখফার বর্ণগুলো (১৫টি) এলে ঐ বর্ণটিকে অস্পষ্ট করে গুন্নাহ করতে হবে।') +
        '<div style="font-size:15px;color:' + C.ikhfa + ';font-weight:700;margin-top:6px;">ইখফার বর্ণগুলো হলো:</div>' +
        trLetters(C.ikhfa, 'ت  ث  ج  د  ذ  ز  س  ش  ص  ض  ط  ظ  ف  ق  ك', 26) +
        trTable(C.ikhfa, ['আরবি', 'উচ্চারণ', 'অর্থ'], [
          [ar('مِنْ قَبْلُ'), 'মিন কাবলু', 'আগে থেকে'],
          [ar('كُنْتُمْ'), 'কুনতুম', 'তোমরা ছিলে'],
          [ar('أَنْفُسَهُمْ'), 'আনফুসাহুম', 'তাদের নিজেদের']
        ])
      ),
      trCard('২', 'ইখফায়ে শাফায়ী', 'মীম সাকিন', C.ikhfa,
        trDef(C.ikhfa, ar('م', 20, C.ikhfa) + ' (মীম সাকিন)-এর পর ' + ar('ب', 20, C.ikhfa) + ' (বা) এলে এই মীম সাকিনকে গুন্নাহ করতে হবে।') +
        trTable(C.ikhfa, ['আরবি', 'উচ্চারণ'], [
          [ar('تَرْمِيهِمْ بِحِجَارَةٍ', 17), 'তারমীহিম বিহিজারাতিন'],
          [ar('هُمْ بِهِ', 17), 'হুম বিহী']
        ])
      )
    ],

    // ═════════ ইদগাম ═════════
    idgham: [
      trCard('১', 'ইদগাম (গুন্নাহসহ)', 'তাশদীদ ধরে মিলিয়ে পড়া', C.idgham,
        trDef(C.idgham, '<strong>নিয়ম:</strong> ' + ar('ن', 20, C.idgham) + ' (নুন সাকিন) অথবা তানভীনের পরে নিম্নলিখিত ইদগাম বর্ণগুলো এলে এদের মিলিয়ে গুন্নাহ করতে হবে।') +
        trLetters(C.idgham, 'ي  ن  م  و', 30) +
        trTable(C.idgham, ['আরবি', 'উচ্চারণ', 'হরফ'], [
          [ar('مَنْ يَقُولُ'), 'মাইয়্যাকূলু', ar('ي', 18, C.idgham)],
          [ar('مِنْ نِعْمَةٍ'), 'মিন-নিয়ামাতিন', ar('ن', 18, C.idgham)],
          [ar('مِنْ مَالٍ'), 'মিম-মালিন', ar('م', 18, C.idgham)],
          [ar('مِنْ وَالٍ'), 'মিও-ওয়ালিন', ar('و', 18, C.idgham)]
        ]) +
        trTip('চারটি হরফ মনে রাখার সূত্র: ' + ar('يَنْمُو', 18, C.idgham) + ' (ইয়ানমূ)')
      ),
      trCard('২', 'ইদগামে মিছলাইন সগীর', 'মীম সাকিন', C.idgham,
        trDef(C.idgham, ar('م', 20, C.idgham) + ' (মীম সাকিন)-এর পরে ' + ar('مّ', 20, C.idgham) + ' (মীম তাশদীদ) এলে এই মীম সাকিনকে তার পরের মীমের সাথে মিলিয়ে গুন্নাহ করতে হবে।') +
        trTable(C.idgham, ['আরবি', 'উচ্চারণ'], [
          [ar('لَهُمْ مَا', 17), 'লাহুম-মা'],
          [ar('لَكُمْ مَا', 17), 'লাকুম-মা']
        ])
      ),
      trCard('৩', 'ইদগাম (গুন্নাহ ছাড়া)', 'তাশদীদ ধরে মিলিয়ে পড়া', C.gray,
        trDef(C.gray, '<strong>নিয়ম:</strong> ' + ar('ن', 20, C.gray) + ' (নুন সাকিন) অথবা তানভীনের পরে নিম্নলিখিত ইদগাম বর্ণগুলো এলে গুন্নাহ ছাড়া মিলিয়ে পড়তে হবে।') +
        trLetters(C.gray, 'ر  ل', 30) +
        trTable(C.gray, ['আরবি', 'উচ্চারণ', 'হরফ'], [
          [ar('مِنْ رَبِّهِمْ'), 'মির-রাব্বিহিম', ar('ر', 18, C.gray)],
          [ar('مِنْ لَدُنْهُ'), 'মিল-লাদুনহু', ar('ل', 18, C.gray)]
        ])
      )
    ],

    // ═════════ ইকলাব ═════════
    iqlab: [
      trCard('১', 'ইকলাব', 'পরিবর্তন করে পড়া', C.iqlab,
        trDef(C.iqlab, '<strong>নিয়ম:</strong> ' + ar('ن', 20, C.iqlab) + ' (নুন সাকিন) অথবা তানভীনের পরে ' + ar('ب', 20, C.iqlab) + ' (বা) এলে নুন সাকিন অথবা তানভীনকে ' + ar('م', 20, C.iqlab) + ' (মীম)-এর মতো উচ্চারণ করে গুন্নাহ করে পড়তে হবে।') +
        trLetters(C.iqlab, 'ب', 32) +
        trTable(C.iqlab, ['আরবি', 'উচ্চারণ', 'অর্থ'], [
          [ar('مِنْ بَعْدِ'), 'মিম-বাদি', 'পরে'],
          [ar('سَمِيعٌ بَصِيرٌ'), 'সামীউম-বাসীর', 'সর্বশ্রোতা, সর্বদ্রষ্টা'],
          [ar('أَنْبِئْهُمْ'), 'আম-বিহুম', 'তাদের জানিয়ে দাও']
        ])
      )
    ],

    // ═════════ কলকলা ═════════
    qalqala: [
      trCard('১', 'কলকলা', 'প্রতিধ্বনিত বা ঝাঁকি দিয়ে থামা', C.qalqala,
        trDef(C.qalqala, '<strong>কলকলা (قَلْقَلَة)</strong> মানে প্রতিধ্বনি বা ঝাঁকি দিয়ে থামা (echoing or jerking sound)।<br><br><strong>নিয়ম:</strong> নিম্নলিখিত বর্ণগুলোর উপরে সাকিন ( ْ ) হলে অথবা আয়াতের শেষ বর্ণ হলে কলকলা করতে হবে।') +
        trLetters(C.qalqala, 'ب  ج  د  ط  ق', 32) +
        trTable(C.qalqala, ['আরবি', 'উচ্চারণ', 'অর্থ'], [
          [ar('أَحَدٌ'), 'আহাদ', 'এক'],
          [ar('الْفَلَقِ'), 'আল-ফালাক', 'ভোরবেলা'],
          [ar('يَجْعَلُ'), 'ইয়াজআলু', 'সে করে']
        ]) +
        trTip('সূত্র: ' + ar('قُطْبُ جَدٍّ', 18, C.qalqala) + ' (কুতবু জাদ্দিন)')
      )
    ],

    // ═════════ ইযহার ═════════
    izhar: [
      trCard('১', 'ইযহার', 'স্পষ্ট করে পড়া', C.gray,
        trDef(C.gray, '<strong>নিয়ম:</strong> ' + ar('ن', 20, C.gray) + ' (নুন সাকিন) অথবা তানভীনের পরে নিম্নলিখিত ইযহার বর্ণগুলো এলে পরিষ্কার ভাবে পড়তে হবে।') +
        trLetters(C.gray, 'ء  ه  ع  ح  غ  خ', 30) +
        trTable(C.gray, ['আরবি', 'উচ্চারণ', 'অর্থ'], [
          [ar('مَنْ آمَنَ'), 'মান আমানা', 'যে ঈমান আনল'],
          [ar('مِنْ عِلْمٍ'), 'মিন ইলমিন', 'জ্ঞান থেকে'],
          [ar('مِنْ غِلٍّ'), 'মিন গিল্লিন', 'হিংসা থেকে']
        ]) +
        trTip('এই হরফগুলো গলা থেকে বের হয়, তাই নুনকে নাকের সুর ছাড়া পরিষ্কার পড়া হয়।')
      ),
      trCard('২', 'ইযহারে শাফায়ী', 'মীম সাকিন', C.gray,
        trDef(C.gray, ar('م', 20, C.gray) + ' (মীম সাকিন)-এর পরে ' + ar('م', 20, C.gray) + ' (মীম) অথবা ' + ar('ب', 20, C.gray) + ' (বা) ছাড়া অন্য হরফ আসলে এই মীম সাকিনকে পরিষ্কার ভাবে গুন্নাহ ছাড়া পড়তে হবে।') +
        trTable(C.gray, ['আরবি', 'উচ্চারণ'], [
          [ar('أَنْعَمْتَ عَلَيْهِمْ', 17), 'আনআমতা আলাইহিম'],
          [ar('هُمْ فِيهَا', 17), 'হুম ফীহা']
        ]) +
        trTip('মীম সাকিনের পরে <strong>و</strong> বা <strong>ف</strong> এলে মীম লুকিয়ে ফেলার ভুল বেশি হয়। এ দুই ক্ষেত্রে মীম স্পষ্ট রাখুন।')
      )
    ],

    // ═════════ আলিফ লাম ═════════
    alif: [
      trCard('১', 'আলিফ লাম শামসিয়াহ', 'লাম উচ্চারিত হয় না', C.black,
        trDef(C.black, 'নিম্নলিখিত বর্ণগুলোর পূর্বে আলিফ লাম যোগ করলে বর্ণগুলো মিলিয়ে (লাম উচ্চারিত হয় না) পড়তে হবে।') +
        trLetters(C.black, 'ت  ث  د  ذ  ر  ز  س  ش  ص  ض  ط  ظ  ن  ل', 26) +
        trTable(C.black, ['আরবি', 'উচ্চারণ', 'অর্থ'], [
          [ar('الشَّمْسُ'), 'আশ-শামসু', 'সূর্য'],
          [ar('النَّاسِ'), 'আন-নাস', 'মানুষ'],
          [ar('الرَّحْمَنِ'), 'আর-রাহমান', 'পরম দয়ালু']
        ])
      ),
      trCard('২', 'আলিফ লাম কামরিয়াহ', 'লাম উচ্চারিত হয়', C.black,
        trDef(C.black, 'নিম্নলিখিত বর্ণগুলোর পূর্বে আলিফ লাম যোগ করলে বর্ণগুলো পরিষ্কার ভাবে (লাম উচ্চারিত হয়) পড়তে হবে।') +
        trLetters(C.black, 'ء  ب  ح  خ  ج  ع  غ  ف  ق  ك  م  و  ه  ي', 26) +
        trTable(C.black, ['আরবি', 'উচ্চারণ', 'অর্থ'], [
          [ar('الْقَمَرُ'), 'আল-কামারু', 'চাঁদ'],
          [ar('الْكِتَابُ'), 'আল-কিতাবু', 'কিতাব'],
          [ar('الْحَمْدُ'), 'আল-হামদু', 'প্রশংসা']
        ])
      )
    ],

    // ═════════ মাদ, রা, লাম ═════════
    madd: [
      trCard('১', 'মাদ কী?', 'ভূমিকা', C.teal,
        trDef(C.teal, '<strong>মাদ (مَدّ)</strong> মানে টেনে পড়া। তিনটি মাদের হরফ আছে:<br>• <strong>আলিফ ا</strong> (আগের হরফে যবর)<br>• <strong>ওয়াও و সাকিন</strong> (আগের হরফে পেশ)<br>• <strong>ইয়া ي সাকিন</strong> (আগের হরফে যের)') +
        trTip('টানের মাপ: <strong>১ হরকত</strong> = একটি আঙুল একবার খুলতে বা বন্ধ করতে যতটুকু সময় লাগে।')
      ),
      trCard('২', 'মাদ্দে আসলী (তাবিয়ী)', 'মূল মাদ', C.teal,
        trDef(C.teal, 'মাদের হরফের পরে হামযা বা সাকিন না থাকলে স্বাভাবিক টান। দৈর্ঘ্য <strong>২ হরকত</strong>।') +
        trTable(C.teal, ['আরবি', 'উচ্চারণ', 'অর্থ'], [
          [ar('قَالَ'), 'কা-লা', 'সে বলল'],
          [ar('يَقُولُ'), 'ইয়াকূ-লু', 'সে বলে'],
          [ar('قِيلَ'), 'কী-লা', 'বলা হলো']
        ])
      ),
      trCard('৩', 'মাদ্দে ফারঈ (অতিরিক্ত টান)', 'নিয়ম', C.teal,
        trTable(C.teal, ['উদাহরণ', 'উচ্চারণ', 'নাম', 'টান'], [
          [ar('جَاءَ'), 'জা-আ', 'মাদ্দে মুত্তাসিল: একই শব্দে মাদের পরে হামযা', '৪ বা ৫ হরকত (ওয়াজিব)'],
          [ar('بِمَا أُنْزِلَ'), 'বিমা উনযিলা', 'মাদ্দে মুনফাসিল: মাদ এক শব্দে, হামযা পরের শব্দে', '৪ বা ৫ হরকত (জায়েয)'],
          [ar('الضَّالِّينَ'), 'আদ-দ্বোয়া-ল্লীন', 'মাদ্দে লাযিম: মাদের পরে স্থায়ী সাকিন বা তাশদীদ', '৬ হরকত'],
          [ar('نَسْتَعِينُ'), 'নাসতাঈ-ন (ওয়াক্বফে)', 'মাদ্দে আরিয: ওয়াক্বফের কারণে শেষ হরফ সাকিন', '২, ৪ বা ৬ হরকত']
        ]) +
        trTip('মনে রাখার সহজ নিয়ম: <strong>হামযা এলে ৪-৫, সাকিন বা তাশদীদ এলে ৬, আর কিছু না থাকলে ২ হরকত।</strong>')
      ),
      trCard('৪', 'রা-এর নিয়ম', 'তাফখীম/তারকীক', C.teal,
        trDef(C.teal, '<strong>তাফখীম</strong> মানে মোটা সুরে, <strong>তারকীক</strong> মানে চিকন সুরে পড়া।') +
        trTable(C.teal, ['আরবি', 'উচ্চারণ', 'নিয়ম'], [
          [ar('رَبِّ'), 'রব্বি', 'রা-তে যবর বা পেশ হলে মোটা'],
          [ar('رِزْقٌ'), 'রিযকুন', 'রা-তে যের হলে চিকন']
        ])
      ),
      trCard('৫', 'আল্লাহ শব্দের লাম', 'লাফযুল জালালা', C.teal,
        trDef(C.teal, 'লামের আগের হরফে যবর বা পেশ থাকলে <strong>মোটা (পোর)</strong>, যের থাকলে <strong>চিকন (বারীক)</strong>।') +
        trTable(C.teal, ['আরবি', 'উচ্চারণ', 'লাম'], [
          [ar('هُوَ اللهُ'), 'হুওয়াল্লাহু', 'মোটা'],
          [ar('بِسْمِ اللهِ'), 'বিসমিল্লাহি', 'চিকন']
        ])
      ),
      trCard('৬', 'মোটা সুরের ৭ হরফ', 'ইসতিলা', C.teal,
        trDef(C.teal, 'নিচের সাতটি হরফ সবসময় মুখ ভরে মোটা সুরে পড়তে হয়।') +
        trLetters(C.teal, 'خ  ص  ض  غ  ط  ق  ظ', 26) +
        trTip('সূত্র: ' + ar('خُصَّ ضَغْطٍ قِظْ', 18))
      )
    ],

    // ═════════ থামার প্রতীক ═════════
    waqf: [
      trCard('১', 'থামার প্রতীক', 'ওয়াকফের চিহ্ন', '#5E9663',
        trDef('#5E9663', 'কুরআন শরীফে আয়াতের মাঝে বা শেষে এই চিহ্নগুলো থাকে। চিহ্ন দেখে বোঝা যায় সেখানে থামতে হবে, না চালিয়ে যেতে হবে।') +
        trWaqfRow('#C0414B', 'مـ', 26, 'অবশ্যই থামতে হবে', 'ওয়াকফে লাযিম', '২২ বার পাওয়া গিয়েছে') +
        trWaqfRow('#C4702A', 'قلى', 20, 'থামা ভাল', 'ওয়াকফ আউলা', '৬০৩ বার পাওয়া গিয়েছে') +
        trWaqfRow('#D4A060', '∴', 26, 'দুটির একটিতে থামুন', 'মুআনাকা। দুই জায়গার যেকোনো একটিতে থামা যায়', '১২ বার পাওয়া গিয়েছে') +
        trWaqfRow('#DDBE78', 'س', 24, 'স্বল্প বিরতি নিন', 'সাকতা। শ্বাস না ছেড়ে অল্প থামা', '৭ বার পাওয়া গিয়েছে') +
        trWaqfRow('#9CBE97', 'ج', 26, 'থামুন অথবা পড়তে থাকুন', 'ওয়াকফে জায়েয', '১৯৭২ বার পাওয়া গিয়েছে') +
        trWaqfRow('#70AE7B', 'صلى', 20, 'পড়া চালিয়ে যাওয়া ভাল', 'ওয়াসল আউলা', '১৬৮২ বার পাওয়া গিয়েছে') +
        trWaqfRow('#5E9663', 'لا', 26, 'থামবেন না', 'এই চিহ্নে থামা যাবে না', '৬৮ বার পাওয়া গিয়েছে') +
        trTip('চিহ্নের রঙ লাল থেকে সবুজের দিকে গেলে থামার প্রয়োজন কমে আসে। লাল মানে অবশ্যই থামা, সবুজ মানে না থামা।')
      )
    ]

  };

  return (data[id] || []).join('');
}



/* ================================================
   sirat.js — ফাংশন ও UI লজিক
   ================================================ */

/* ---- গ্রিড কার্ড রেন্ডার ---- */
const renderGrid = (containerId, dataArr) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = dataArr.map(item => `
    <div
      class="cat-card ${item.cardClass}"
      onclick="openModal('${item.id}', '${containerId}')"
      role="button"
      tabindex="0"
      aria-label="${item.title}"
    >
      <span class="card-icon">${item.icon}</span>
      <div class="card-title">${item.title}</div>
      <div class="card-period">${item.period}</div>
      <span class="card-arrow">বিস্তারিত →</span>
    </div>
  `).join('');
};

/* ---- ট্যাব সুইচ ---- */
const switchTab = (tabId) => {
  document.querySelectorAll('.tab-content').forEach(el => {
    el.classList.remove('active');
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  document.getElementById(`tab-${tabId}`)?.classList.add('active');
  document.querySelector(`[data-tab="${tabId}"]`)?.classList.add('active');
};

/* ---- মোডাল খোলা ---- */
const openModal = (itemId, gridId) => {
  saveLastSiratState({ itemId, gridId });   // ⬅️ নতুন লাইন

  const dataset = gridId === 'timeline-grid' ? TIMELINE_ERAS : TOPICS;
  const item = dataset.find(d => d.id === itemId);
  if (!item) return;
  // ... বাকি অপরিবর্তিত

  const iconEl    = document.getElementById('modal-icon');
  const titleEl   = document.getElementById('modal-title');
  const metaEl    = document.getElementById('modal-meta');
  const bodyEl    = document.getElementById('modal-body');
  const overlayEl = document.getElementById('modal-overlay');

  if (!iconEl || !titleEl || !metaEl || !bodyEl || !overlayEl) return;

  iconEl.textContent  = item.icon;
  titleEl.textContent = item.title;
  metaEl.textContent  = item.period;

  /* গাযওয়া / মজেজা আইডির জন্য সাব-মেনু দেখাও */
  if (item.id === 'ghazwa') {
    renderGhazwaSubMenu(bodyEl);
  } else if (item.id === 'mojeza') {
    renderMojezaSubMenu(bodyEl);
  } else if (item.cards && item.cards.length > 0) {
    renderCards(bodyEl, item);
  } else {
    bodyEl.innerHTML = `
      <p style="text-align:center; color:#9ca3af; padding: 24px 0; font-size:16px;">
        কন্টেন্ট শীঘ্রই যুক্ত হবে...
      </p>
    `;
  }

  overlayEl.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    document.querySelector('.modal-box')?.scrollTo({ top: 0, behavior: 'instant' });
  }, 10);
};

// এই হেল্পার ফাংশন যোগ করুন
const formatBody = (body) => {
  return body
    .replace(/🔹([^:：]+)::/g, '🔹<span style="color:#0e5917; font-weight:700;">$1:</span>')
    .replace(/\n/g, '<br>');
};

/* ---- কার্ড রেন্ডার (কমন ফাংশন) ---- */
const renderCards = (bodyEl, item) => {
  bodyEl.innerHTML = item.cards.map(card => `
    <div class="info-card ${card.type === 'ref' ? 'info-card--ref' : ''}"
         style="background:${card.bg}; --card-left: ${card.accent};">
      <div class="info-card__heading">${card.heading}</div>
      <div class="info-card__body">
       ${card.type === 'html' ? card.body : formatBody(card.body)}
      </div>
    </div>
  `).join('') + `
    <button class="copy-btn" onclick="copyModalContent('${item.id}')">
      📋 সম্পূর্ণ টেক্সট কপি করুন
    </button>
    <button class="modal-back-btn" onclick="scrollModalToTop()">⬆️ উপরে যান</button>
    <button class="modal-back-btn" onclick="closeModal()">↩️ পিছনে</button>
  `;
};

function scrollModalToTop() {
  document.querySelector('.modal-box')?.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---- গাযওয়া সাব-মেনু ---- */
const renderGhazwaSubMenu = (bodyEl) => {
  bodyEl.innerHTML = `
    <p style="text-align:center; font-size:15px; color:#6b7280; margin-bottom:16px;">
      একটি বিভাগ বেছে নিন
    </p>
    <div class="submenu-grid">
      <button class="submenu-btn" onclick="openGhazwaSection('ghazwa-list')">
        <span class="submenu-icon">⚔️</span>
        <span class="submenu-label">গাযওয়া</span>
        <span class="submenu-sub">২৭টি যুদ্ধ</span>
      </button>
      <button class="submenu-btn" onclick="openGhazwaSection('sariyya-list')">
        <span class="submenu-icon">🏇</span>
        <span class="submenu-label">সারিয়্যা</span>
        <span class="submenu-sub">প্রেরিত অভিযান</span>
      </button>
      <button class="submenu-btn" onclick="openGhazwaSection('sandhi-list')">
        <span class="submenu-icon">🤝</span>
        <span class="submenu-label">সন্ধি</span>
        <span class="submenu-sub">চুক্তি ও সন্ধি</span>
      </button>
      <button class="submenu-btn" onclick="openGhazwaSection('zihad-list')">
        <span class="submenu-icon">⚔️ </span>
        <span class="submenu-label">ইসলামে অন্যান্য ঐতিহাসিক যুদ্ধ</span>
        <span class="submenu-sub">রাসূলুল্লাহ ﷺ এর ওফাত পরবর্তী</span>
      </button>
    </div>
  `;
};

/* ---- মজেজা সাব-মেনু ---- */
const renderMojezaSubMenu = (bodyEl) => {
  bodyEl.innerHTML = `
    <p style="text-align:center; font-size:15px; color:#6b7280; margin-bottom:16px;">
      একটি বিভাগ বেছে নিন
    </p>
    <div class="submenu-grid">
      <button class="submenu-btn" onclick="openMojezaSection('quran-moj')">
        <span class="submenu-icon">📖</span>
        <span class="submenu-label">কোরআন</span>
        <span class="submenu-sub">শ্রেষ্ঠ অলৌকিকত্ব</span>
      </button>
      <button class="submenu-btn" onclick="openMojezaSection('meraj-moj')">
        <span class="submenu-icon">🌙</span>
        <span class="submenu-label">ইসরা ও মেরাজ</span>
        <span class="submenu-sub">আল্লাহর নিদর্শন</span>
      </button>
      <button class="submenu-btn" onclick="openMojezaSection('mojeza-list')">
        <span class="submenu-icon">✨</span>
        <span class="submenu-label">অন্যান্য মু'জিযা সমূহ</span>
        <span class="submenu-sub">উল্লেখযোগ্য সমূহ</span>
      </button>
    </div>
  `;
};

/* ---- গাযওয়া সাব-সেকশন খোলা ---- */
const openGhazwaSection = (sectionId) => {
  const bodyEl = document.getElementById('modal-body');
  if (!bodyEl) return;

  const section = GHAZWA_SECTIONS[sectionId];
  if (!section) return;

  bodyEl.innerHTML = section.cards.map(card => `
<button class="modal-back" onclick="renderGhazwaSubMenu(document.getElementById('modal-body'))">↩️</button>
    <div class="info-card ${card.type === 'ref' ? 'info-card--ref' : ''}"
         style="background:${card.bg}; --card-left: ${card.accent};">
      <div class="info-card__heading">${card.heading}</div>
      <div class="info-card__body">
        ${card.type === 'html' ? card.body : formatBody(card.body)}
      </div>
    </div>
  `).join('') + `
    <button class="copy-btn" onclick="copyGhazwaSection('${sectionId}')">
      📋 সম্পূর্ণ টেক্সট কপি করুন
    </button>
    <button class="modal-back-btn" onclick="scrollModalToTop()">⬆️ উপরে যান</button>
    <button class="modal-back-btn" onclick="renderGhazwaSubMenu(document.getElementById('modal-body'))">
      ← সাব-মেনুতে ফিরুন
    </button>
  `;

  document.querySelector('.modal-box')?.scrollTo({ top: 0, behavior: 'instant' });
};

/* ---- মোজেজা সাব-সেকশন খোলা ---- */
const openMojezaSection = (sectionId) => {
  const bodyEl = document.getElementById('modal-body');
  if (!bodyEl) return;

  const section = MOJEZA_SECTIONS[sectionId];
  if (!section) return;

  bodyEl.innerHTML = section.cards.map(card => `
<button class="modal-back" onclick="renderMojezaSubMenu(document.getElementById('modal-body'))">↩️</button>
    <div class="info-card ${card.type === 'ref' ? 'info-card--ref' : ''}"
         style="background:${card.bg}; --card-left: ${card.accent};">
      <div class="info-card__heading">${card.heading}</div>
      <div class="info-card__body">
        ${card.type === 'html' ? card.body : formatBody(card.body)}
      </div>
    </div>
  `).join('') + `
    <button class="copy-btn" onclick="copyMojezaSection('${sectionId}')">
      📋 সম্পূর্ণ টেক্সট কপি করুন
    </button>
    <button class="modal-back-btn" onclick="scrollModalToTop()">⬆️ উপরে যান</button>
    <button class="modal-back-btn" onclick="renderMojezaSubMenu(document.getElementById('modal-body'))">
      ← সাব-মেনুতে ফিরুন
    </button>
  `;

  document.querySelector('.modal-box')?.scrollTo({ top: 0, behavior: 'instant' });
};

/* ---- গাযওয়া সেকশন কপি ---- */
const copyGhazwaSection = (sectionId) => {
  const section = GHAZWA_SECTIONS[sectionId];
  if (!section) return;

  const text = section.cards
    .filter(card => card.type !== 'html')
    .map(card => `${card.heading}\n${card.body}`)
    .join('\n\n─────────────\n\n') + '\n\n📱 My Islam App';

  navigator.clipboard.writeText(text).then(() => {
    customAlert('✅ কপি হয়েছে!');
  });
};

/* ---- মোজেজা সেকশন কপি ---- */
const copyMojezaSection = (sectionId) => {
  const section = MOJEZA_SECTIONS[sectionId];
  if (!section) return;

  const text = section.cards
    .filter(card => card.type !== 'html')
    .map(card => `${card.heading}\n${card.body}`)
    .join('\n\n─────────────\n\n') + '\n\n📱 My Islam App';

  navigator.clipboard.writeText(text).then(() => {
    customAlert('✅ কপি হয়েছে!');
  });
};

/* ---- কন্টেন্ট কপি ---- */
const copyModalContent = (itemId) => {
  const dataset = [...TIMELINE_ERAS, ...TOPICS];
  const item = dataset.find(d => d.id === itemId);
  if (!item) return;

  const text = item.cards
    .filter(card => card.type !== 'html')
    .map(card => `${card.heading}\n${card.body}`)
    .join('\n\n─────────────\n\n');

  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector('.copy-btn');
    if (btn) {
      btn.textContent = '✅ কপি হয়েছে!';
      setTimeout(() => { btn.textContent = '📋 সম্পূর্ণ টেক্সট কপি করুন'; }, 2000);
    }
  });
};

/* ---- মোডাল বন্ধ ---- */
const closeModal = () => {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
};

/* ---- কীবোর্ড সাপোর্ট ---- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ---- সিরাত সেকশন লোড (ফ্রন্ট পেজ বাটন থেকে কল হয়) ---- */
const loadSiratSection = () => {
  const appRoot = document.getElementById('content-section');

  appRoot.innerHTML = `
    <!-- ===== SIRAT PAGE ===== -->
    <div id="sirat-page">

      <!-- HEADER -->
      <header class="sirat-header">
        <div class="header-bg-pattern"></div>
        <div class="header-content">
          <button class="sirat-back-btn" onclick="closeSiratSection()">🏠 হোম</button>
          <p class="header-label">সিরাতুন নবী</p>
          <h1 class="header-title">মুহাম্মাদ ﷺ</h1>
          <p class="header-sub">রহমাতুল্লিল আলামিন</p>
          <div class="header-divider">
            <span></span><span class="diamond">◆</span><span></span>
          </div>
          <p class="header-dates">৫৭০ খ্রি. — ৬৩২ খ্রি.</p>
        </div>
      </header>

      <div id="sirat-continue-container"></div>

      <!-- TAB NAV -->
      <nav class="tab-nav">
        <button class="tab-btn active" data-tab="timeline" onclick="switchTab('timeline')">
          <span class="tab-icon">📅</span>
          <span>টাইমলাইন</span>
        </button>
        <button class="tab-btn" data-tab="topics" onclick="switchTab('topics')">
          <span class="tab-icon">📚</span>
          <span>বিষয়ভিত্তিক</span>
        </button>
      </nav>

      <!-- MAIN CONTENT -->
      <main class="sirat-main">
        <section id="tab-timeline" class="tab-content active">
          <p class="tab-intro">নবীজির ﷺ জীবনের পাঁচটি গুরুত্বপূর্ণ যুগ</p>
          <div class="grid-container" id="timeline-grid"></div>
        </section>

        <section id="tab-topics" class="tab-content">
          <p class="tab-intro">বিভিন্ন দিক থেকে নবীজির ﷺ জীবন জানুন</p>
          <div class="grid-container" id="topics-grid"></div>
        </section>
      </main>

      <!-- MODAL -->
      <div class="modal-overlay" id="modal-overlay" onclick="closeModal()">
        <div class="modal-box" onclick="event.stopPropagation()">         
          <button class="modal-close" onclick="closeModal()">✕</button>
          <div class="modal-header">
            <div class="modal-icon" id="modal-icon"></div>
            <h2 class="modal-title" id="modal-title"></h2>
            <p class="modal-meta" id="modal-meta"></p>
          </div>
          <div class="modal-body-wrap">
            <div class="modal-body" id="modal-body"></div>
          </div>
    
        </div>
      </div>

    </div><!-- /#sirat-page -->
  `;

  renderGrid('timeline-grid', TIMELINE_ERAS);
  renderGrid('topics-grid', TOPICS);
  renderSiratContinueCard();   // ⬅️ নতুন লাইন

  setTimeout(() => {
    document.getElementById('sirat-page')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
};

function saveLastSiratState(state) {
  localStorage.setItem('lastOpenedSirat', JSON.stringify(state));
}

function restoreLastSirat() {
  const saved = localStorage.getItem('lastOpenedSirat');
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    const tabId = state.gridId === 'timeline-grid' ? 'timeline' : 'topics';
    switchTab(tabId);
    openModal(state.itemId, state.gridId);
  } catch (e) {
    console.error('সিরাত রিস্টোর করতে সমস্যা:', e);
  }
}

function renderSiratContinueCard() {
  const container = document.getElementById('sirat-continue-container');
  if (!container) return;

  const saved = localStorage.getItem('lastOpenedSirat');
  if (!saved) {
    container.innerHTML = '';
    return;
  }

  const state = JSON.parse(saved);
  const dataset = state.gridId === 'timeline-grid' ? TIMELINE_ERAS : TOPICS;
  const item = dataset.find(d => d.id === state.itemId);
  const label = item ? item.title : '';

  if (!label) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div id="continue-last-sirat" class="continue-card">
       <b>${label}</b>
      <button onclick="restoreLastSirat()">▶️ সর্বশেষ দেখেছিলেন</button>
    </div>
  `;
}

/* ---- সিরাত থেকে ফিরে যাওয়া ---- */
const closeSiratSection = () => {
  clearContent();
};

/* ---- ইনিশিয়ালাইজ (সরাসরি sirat.html খুললে) ---- */
document.addEventListener('DOMContentLoaded', () => {
  /* শুধু তখনই রেন্ডার করবে যদি গ্রিড আগে থেকে HTML-এ থাকে */
  if (document.getElementById('timeline-grid')) {
    renderGrid('timeline-grid', TIMELINE_ERAS);
  }
  if (document.getElementById('topics-grid')) {
    renderGrid('topics-grid', TOPICS);
  }
});