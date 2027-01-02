const crypto = require("crypto");

const ONESIGNAL_APP_ID = "775c0b85-7154-42c7-9c64-cc515c796bb9";
const ONESIGNAL_API_URL = "https://api.onesignal.com/notifications";
const NOTIFICATION_ICON_URL = "https://my-islam-bd.vercel.app/towhid.jpg";
const APP_URL = "https://my-islam-bd.vercel.app/";
const PUSH_WINDOW_MINUTES = 5;
const PRAYER_METHOD = 3; // Muslim World League (MWL): Fajr 18°, Isha 17°
const PRAYER_SCHOOL = 0; // Standard / Shafi'i, Maliki, Hanbali (Asr shadow factor = 1)
const DEFAULT_CITY_KEY = "Chattogram";

const MWL_FAJR_ANGLE = 18;
const MWL_ISHA_ANGLE = 17;
const SUNRISE_SUNSET_ANGLE = 0.833;
const STANDARD_ASR_FACTOR = 1;

const ALL_CITIES = [
  // Bangladesh (12 cities — Asia/Dhaka)
  { key: "Chattogram", bn: "চট্টগ্রাম", lat: 22.3569, lon: 91.7832, tz: "Asia/Dhaka", isDefault: true },
  { key: "Dhaka", bn: "ঢাকা", lat: 23.8103, lon: 90.4125, tz: "Asia/Dhaka" },
  { key: "Coxs_Bazar", bn: "কক্সবাজার", lat: 21.4272, lon: 92.0058, tz: "Asia/Dhaka" },
  { key: "Sylhet", bn: "সিলেট", lat: 24.8949, lon: 91.8687, tz: "Asia/Dhaka" },
  { key: "Rajshahi", bn: "রাজশাহী", lat: 24.3745, lon: 88.6042, tz: "Asia/Dhaka" },
  { key: "Khulna", bn: "খুলনা", lat: 22.8456, lon: 89.5403, tz: "Asia/Dhaka" },
  { key: "Barishal", bn: "বরিশাল", lat: 22.7010, lon: 90.3535, tz: "Asia/Dhaka" },
  { key: "Mymensingh", bn: "ময়মনসিংহ", lat: 24.7471, lon: 90.4203, tz: "Asia/Dhaka" },
  { key: "Rangpur", bn: "রংপুর", lat: 25.7439, lon: 89.2752, tz: "Asia/Dhaka" },
  { key: "Cumilla", bn: "কুমিল্লা", lat: 23.4607, lon: 91.1809, tz: "Asia/Dhaka" },
  { key: "Noakhali", bn: "নোয়াখালী", lat: 22.8696, lon: 91.0996, tz: "Asia/Dhaka" },
  { key: "Lakshmipur", bn: "লক্ষ্মীপুর", lat: 22.9425, lon: 90.8412, tz: "Asia/Dhaka" },

  // International (15 cities — exact coordinates & local timezones)
  { key: "Makkah", bn: "মক্কা", lat: 21.3891, lon: 39.8579, tz: "Asia/Riyadh" },
  { key: "Madinah", bn: "মদিনা", lat: 24.5247, lon: 39.5692, tz: "Asia/Riyadh" },
  { key: "Riyadh", bn: "রিয়াদ", lat: 24.7136, lon: 46.6753, tz: "Asia/Riyadh" },
  { key: "Dubai", bn: "দুবাই", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai" },
  { key: "Abu_Dhabi", bn: "আবুধাবি", lat: 24.4539, lon: 54.3773, tz: "Asia/Dubai" },
  { key: "Singapore", bn: "সিঙ্গাপুর", lat: 1.3521, lon: 103.8198, tz: "Asia/Singapore" },
  { key: "London", bn: "লন্ডন", lat: 51.5074, lon: -0.1278, tz: "Europe/London" },
  { key: "Surrey", bn: "সারে", lat: 51.3148, lon: -0.5600, tz: "Europe/London" },
  { key: "Edinburgh", bn: "এডিনবার্গ", lat: 55.9533, lon: -3.1883, tz: "Europe/London" },
  { key: "New_York", bn: "নিউ ইয়র্ক", lat: 40.7128, lon: -74.0060, tz: "America/New_York" },
  { key: "Los_Angeles", bn: "লস এঞ্জেলস", lat: 34.0522, lon: -118.2437, tz: "America/Los_Angeles" },
  { key: "Florida", bn: "ফ্লোরিডা", lat: 27.9944, lon: -81.7603, tz: "America/New_York" },
  { key: "Washington", bn: "ওয়াশিংটন", lat: 38.9072, lon: -77.0369, tz: "America/New_York" },
  { key: "Toronto", bn: "টরন্টো", lat: 43.6532, lon: -79.3832, tz: "America/Toronto" },
  { key: "Montreal", bn: "মন্ট্রিল", lat: 45.5017, lon: -73.5673, tz: "America/Toronto" },
];

const SCHEDULED_PRAYERS = [
  {
    key: "Fajr",
    tag: "fajr",
    defaultSound: true,
    title: "🕌 ফজরের ওয়াক্ত শুরু হয়েছে",
    message: "এখন ফজরের নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Sunrise",
    tag: "sunrise",
    defaultSound: false,
    title: "🌅 সূর্যোদয় (Sunrise) হয়েছে",
    message: "ফজরের ওয়াক্ত শেষ হয়েছে। এখন সূর্যোদয়কালীন নিষিদ্ধ সময় চলছে।",
  },
  {
    key: "Ishraq",
    tag: "ishraq",
    defaultSound: false,
    title: "☀️ ইশরাকের ওয়াক্ত শুরু হয়েছে",
    message: "নিষিদ্ধ সময় শেষ হয়েছে। এখন ইশরাকের নফল নামাজ আদায় করতে পারেন।",
  },
  {
    key: "Dhuhr",
    tag: "dhuhr",
    defaultSound: true,
    title: "🕌 যোহরের ওয়াক্ত শুরু হয়েছে",
    message: "এখন যোহরের নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Asr",
    tag: "asr",
    defaultSound: true,
    title: "🕌 আসরের ওয়াক্ত শুরু হয়েছে",
    message: "এখন আসরের নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Maghrib",
    tag: "maghrib",
    defaultSound: true,
    title: "🕌 মাগরিবের ওয়াক্ত শুরু হয়েছে",
    message: "এখন মাগরিবের নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Isha",
    tag: "isha",
    defaultSound: true,
    title: "🕌 ইশার ওয়াক্ত শুরু হয়েছে",
    message: "এখন ইশার নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Tahajjud",
    tag: "tahajjud",
    defaultSound: false,
    title: "🌌 তাহাজ্জুদের সময় শুরু হয়েছে",
    message: "রাতের শেষ প্রহরে তাহাজ্জুদ নামাজ ও দোয়া কবুলের উত্তম সময়।",
  },
];

// ===== Offline Mathematical Solar Position & Prayer Time Engine (MWL + Standard/Shafi'i) =====
function degToRad(d) {
  return (d * Math.PI) / 180;
}

function radToDeg(r) {
  return (r * 180) / Math.PI;
}

function fixAngle(a) {
  return a - 360 * Math.floor(a / 360);
}

function fixHour(h) {
  return h - 24 * Math.floor(h / 24);
}

function julianDate(year, month, day) {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
}

function sunPosition(jd) {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * Math.sin(degToRad(g)) + 0.02 * Math.sin(degToRad(2 * g)));
  const e = 23.439 - 0.00000036 * D;

  const RA = radToDeg(Math.atan2(Math.cos(degToRad(e)) * Math.sin(degToRad(L)), Math.cos(degToRad(L)))) / 15;
  const decl = radToDeg(Math.asin(Math.sin(degToRad(e)) * Math.sin(degToRad(L))));
  const eqTime = q / 15 - fixHour(RA);

  return { decl, eqTime };
}

function computeMidDay(jd, dayFraction) {
  const { eqTime } = sunPosition(jd + dayFraction);
  return fixHour(12 - eqTime);
}

function computeSunAngleOffset(jd, dayFraction, lat, angle) {
  const { decl } = sunPosition(jd + dayFraction);
  const numerator = -Math.sin(degToRad(angle)) - Math.sin(degToRad(decl)) * Math.sin(degToRad(lat));
  const denominator = Math.cos(degToRad(decl)) * Math.cos(degToRad(lat));
  const ratio = numerator / denominator;
  if (ratio < -1 || ratio > 1) return null;
  return radToDeg(Math.acos(ratio)) / 15;
}

function computeAsrOffset(jd, dayFraction, lat, shadowFactor) {
  const { decl } = sunPosition(jd + dayFraction);
  const angle = -radToDeg(Math.atan(1 / (shadowFactor + Math.tan(Math.abs(degToRad(lat - decl))))));
  return computeSunAngleOffset(jd, dayFraction, lat, angle);
}

function getTimeZoneOffsetHours(year, month, day, timeZone) {
  // Compare UTC noon of the target local date against formatted local wall-clock parts (DST-accurate)
  const utcNoon = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const parts = {};
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  for (const part of formatter.formatToParts(utcNoon)) {
    if (part.type !== "literal") parts[part.type] = part.value;
  }
  const h = Number(parts.hour === "24" ? "00" : parts.hour);
  const localAsUtcMs = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    h,
    Number(parts.minute),
    Number(parts.second)
  );
  return (localAsUtcMs - utcNoon.getTime()) / 3600000;
}

function hoursToWrappedMinutes(hours) {
  if (hours === null || !Number.isFinite(hours)) return null;
  const totalMinutes = Math.round(fixHour(hours) * 60);
  return ((totalMinutes % 1440) + 1440) % 1440;
}

function calculateOfflinePrayerMinutes(city, localNow) {
  const year = Number(localNow.year);
  const month = Number(localNow.month);
  const day = Number(localNow.day);
  const tzOffset = getTimeZoneOffsetHours(year, month, day, city.tz);
  const jd = julianDate(year, month, day) - city.lon / (15 * 24);
  const shift = tzOffset - city.lon / 15;

  // Iterative pass using PrayTimes standard seed fractions for high accuracy
  const dhuhrSeed = computeMidDay(jd, 0.5);
  const sunriseOff = computeSunAngleOffset(jd, 6 / 24, city.lat, SUNRISE_SUNSET_ANGLE);
  const sunsetOff = computeSunAngleOffset(jd, 18 / 24, city.lat, SUNRISE_SUNSET_ANGLE);
  const fajrOff = computeSunAngleOffset(jd, 5 / 24, city.lat, MWL_FAJR_ANGLE);
  const ishaOff = computeSunAngleOffset(jd, 18 / 24, city.lat, MWL_ISHA_ANGLE);
  const asrOff = computeAsrOffset(jd, 13 / 24, city.lat, STANDARD_ASR_FACTOR);

  const sunriseUtc = sunriseOff !== null ? computeMidDay(jd, 6 / 24) - sunriseOff : null;
  const sunsetUtc = sunsetOff !== null ? computeMidDay(jd, 18 / 24) + sunsetOff : null;

  // Night length fallback (angle-based = angle / 60) for high-latitude summer dates (e.g., Edinburgh)
  const nightHours =
    sunriseUtc !== null && sunsetUtc !== null ? fixHour(sunriseUtc - sunsetUtc) : 8;

  const fajrUtc =
    fajrOff !== null
      ? computeMidDay(jd, 5 / 24) - fajrOff
      : sunriseUtc !== null
        ? sunriseUtc - (MWL_FAJR_ANGLE / 60) * nightHours
        : null;

  const ishaUtc =
    ishaOff !== null
      ? computeMidDay(jd, 18 / 24) + ishaOff
      : sunsetUtc !== null
        ? sunsetUtc + (MWL_ISHA_ANGLE / 60) * nightHours
        : null;

  const asrUtc = asrOff !== null ? computeMidDay(jd, 13 / 24) + asrOff : null;

  const fajrMin = fajrUtc !== null ? hoursToWrappedMinutes(fajrUtc + shift) : null;
  const sunriseMin = sunriseUtc !== null ? hoursToWrappedMinutes(sunriseUtc + shift) : null;
  const dhuhrMin = hoursToWrappedMinutes(dhuhrSeed + shift);
  const asrMin = asrUtc !== null ? hoursToWrappedMinutes(asrUtc + shift) : null;
  const maghribMin = sunsetUtc !== null ? hoursToWrappedMinutes(sunsetUtc + shift) : null;
  const ishaMin = ishaUtc !== null ? hoursToWrappedMinutes(ishaUtc + shift) : null;

  const ishraqMin = sunriseMin !== null ? (sunriseMin + 20) % 1440 : null;
  let tahajjudMin = null;
  if (ishaMin !== null && fajrMin !== null) {
    const nightDuration = fajrMin + 1440 - ishaMin;
    tahajjudMin = (ishaMin + Math.floor((nightDuration * 2) / 3)) % 1440;
  }

  return {
    Fajr: fajrMin,
    Sunrise: sunriseMin,
    Ishraq: ishraqMin,
    Dhuhr: dhuhrMin,
    Asr: asrMin,
    Maghrib: maghribMin,
    Isha: ishaMin,
    Tahajjud: tahajjudMin,
  };
}

function formatMinutesHHMM(totalMinutes) {
  if (totalMinutes === null || totalMinutes === undefined) return null;
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function formatTimingsDebug(resolvedMinutes) {
  return {
    fajr: formatMinutesHHMM(resolvedMinutes.Fajr),
    sunrise: formatMinutesHHMM(resolvedMinutes.Sunrise),
    ishraq: formatMinutesHHMM(resolvedMinutes.Ishraq),
    dhuhr: formatMinutesHHMM(resolvedMinutes.Dhuhr),
    asr: formatMinutesHHMM(resolvedMinutes.Asr),
    maghrib: formatMinutesHHMM(resolvedMinutes.Maghrib),
    isha: formatMinutesHHMM(resolvedMinutes.Isha),
    tahajjud: formatMinutesHHMM(resolvedMinutes.Tahajjud),
  };
}

function getLocalNowParts(timeZone, date = new Date()) {
  const formattedTime = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  const [rawHour, rawMinute] = formattedTime.split(":");
  const hour = Number(rawHour === "24" ? "00" : rawHour);
  const minute = Number(rawMinute);
  const hhmm = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

  const dateKey = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
  const [year, month, day] = dateKey.split("-");

  return {
    year,
    month,
    day,
    hour,
    minute,
    totalMinutes: hour * 60 + minute,
    hhmm,
    dateKey,
  };
}

function buildAuthHeader(apiKey) {
  const trimmed = String(apiKey || "").trim();
  return trimmed.startsWith("os_v2_") ? `Key ${trimmed}` : `Basic ${trimmed}`;
}

function buildCityPrayerSoundFilters(city, prayer, mode) {
  const soundKey = `${prayer.tag}_sound`;
  const cityBranches = city.isDefault
    ? [
        { field: "tag", key: "city", relation: "=", value: DEFAULT_CITY_KEY },
        { field: "tag", key: "city", relation: "not_exists" },
      ]
    : [{ field: "tag", key: "city", relation: "=", value: city.key }];

  const defaultMode = prayer.defaultSound ? "sound" : "silent";
  const soundBranches =
    mode === "sound"
      ? [{ field: "tag", key: soundKey, relation: "=", value: "true" }]
      : [{ field: "tag", key: soundKey, relation: "=", value: "false" }];

  // Users who haven't toggled this prayer yet fall into its default mode (no dropped/duplicate pushes)
  if (mode === defaultMode) {
    soundBranches.push({ field: "tag", key: soundKey, relation: "not_exists" });
  }

  const filters = [];
  for (const cFilter of cityBranches) {
    for (const sFilter of soundBranches) {
      if (filters.length > 0) {
        filters.push({ operator: "OR" });
      }
      filters.push(cFilter, { operator: "AND" }, sFilter);
    }
  }
  return filters;
}

function toDeterministicUuid(input) {
  const hash = crypto.createHash("sha256").update(String(input)).digest("hex");
  const p1 = hash.slice(0, 8);
  const p2 = hash.slice(8, 12);
  const p3 = `4${hash.slice(13, 16)}`;
  const variantNibble = ((parseInt(hash[16], 16) & 0x3) | 0x8).toString(16);
  const p4 = `${variantNibble}${hash.slice(17, 20)}`;
  const p5 = hash.slice(20, 32);
  return `${p1}-${p2}-${p3}-${p4}-${p5}`;
}

function isDuplicateExternalIdError(errors) {
  if (!errors) return false;
  const text = typeof errors === "string" ? errors : JSON.stringify(errors);
  if (/not a valid uuid/i.test(text)) return false;
  return /external_id|idempotency_key|duplicate/i.test(text);
}

async function sendOneSignalNotification(apiKey, payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(ONESIGNAL_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        Authorization: buildAuthHeader(apiKey),
      },
      body: JSON.stringify({
        app_id: ONESIGNAL_APP_ID,
        target_channel: "push",
        chrome_web_icon: NOTIFICATION_ICON_URL,
        large_icon: NOTIFICATION_ICON_URL,
        url: APP_URL,
        ttl: 43200,
        priority: 10,
        android_visibility: 1,
        ...payload,
      }),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    const errors = !res.ok || (data && data.errors) ? data.errors || `HTTP ${res.status}` : undefined;
    const deduplicated = isDuplicateExternalIdError(errors);
    return {
      ok: res.ok,
      deduplicated,
      status: res.status,
      id: data && data.id ? data.id : null,
      recipients: typeof data.recipients === "number" ? data.recipients : undefined,
      errors,
    };
  } finally {
    clearTimeout(timeout);
  }
}

function findMatchingCity(rawInput) {
  const trimmed = String(rawInput || "").trim().toLowerCase();
  if (!trimmed) return null;
  const normalizedSlug = trimmed.replace(/['’]/g, "").replace(/\s+/g, "_");
  return (
    ALL_CITIES.find(
      (c) => c.key.toLowerCase() === trimmed || c.key.toLowerCase() === normalizedSlug
    ) || null
  );
}

function isAuthorizedIfCronSecretSet(req) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) return true;
  const authHeader = String((req.headers && req.headers.authorization) || "");
  const querySecret = req.query && typeof req.query.secret === "string" ? req.query.secret : "";
  return authHeader === `Bearer ${cronSecret}` || querySecret === cronSecret;
}

module.exports = async function handler(req, res) {
  try {
    if (req.method !== "GET" && req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).json({ ok: false, error: "Method not allowed" });
    }

    res.setHeader("Cache-Control", "no-store");

    const apiKey = process.env.ONESIGNAL_REST_API_KEY;
    if (!apiKey) {
      return res.status(200).json({
        ok: false,
        error: "ONESIGNAL_REST_API_KEY environment variable is not configured.",
      });
    }

    const query = req.query || {};
    const isTest = query.test === "true";

    // Protect scheduled push calls if CRON_SECRET is configured in environment
    if (!isTest && !isAuthorizedIfCronSecretSet(req)) {
      return res.status(401).json({ ok: false, error: "Unauthorized" });
    }

    const now = new Date();
    const dhakaNow = getLocalNowParts("Asia/Dhaka", now);

    // Instant test push: /api/send-prayer-push?test=true (or ?test=true&subId=<uuid>)
    if (isTest) {
      const testBody = {
        headings: {
          en: "🕌 My Islam টেস্ট নোটিফিকেশন",
          bn: "🕌 My Islam টেস্ট নোটিফিকেশন",
        },
        contents: {
          en: "আলহামদুলিল্লাহ! OneSignal ওয়েব পুশ সঠিকভাবে কাজ করছে। আসসালামু আলাইকুম।",
          bn: "আলহামদুলিল্লাহ! OneSignal ওয়েব পুশ সঠিকভাবে কাজ করছে। আসসালামু আলাইকুম।",
        },
        web_push_topic: `test-${Date.now()}`,
      };

      const rawSubId = typeof query.subId === "string" ? query.subId.trim() : "";
      const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (rawSubId && !uuidPattern.test(rawSubId)) {
        return res.status(400).json({
          ok: false,
          mode: "test",
          error: "Invalid subId format.",
        });
      }

      try {
        if (rawSubId) {
          const directResult = await sendOneSignalNotification(apiKey, {
            ...testBody,
            include_subscription_ids: [rawSubId],
          });

          return res.status(200).json({
            ok: directResult.ok,
            mode: "test",
            target: "subscription_id",
            dhakaTime: dhakaNow.hhmm,
            notificationId: directResult.id,
            recipients: directResult.recipients,
            ...(directResult.errors ? { warning: directResult.errors } : {}),
          });
        }

        const result = await sendOneSignalNotification(apiKey, {
          ...testBody,
          included_segments: ["Subscribed Users"],
        });

        return res.status(200).json({
          ok: result.ok,
          mode: "test",
          dhakaTime: dhakaNow.hhmm,
          segmentUsed: "Subscribed Users",
          notificationId: result.id,
          recipients: result.recipients,
          ...(result.errors ? { warning: result.errors } : {}),
        });
      } catch {
        return res.status(200).json({
          ok: false,
          mode: "test",
          dhakaTime: dhakaNow.hhmm,
          error: "Unable to reach OneSignal API.",
        });
      }
    }

    // Optional single-city query (?city=Makkah or ?district=Dhaka) for targeted inspection
    const rawCity =
      typeof query.city === "string" && query.city.trim()
        ? query.city.trim()
        : typeof query.district === "string" && query.district.trim()
          ? query.district.trim()
          : "";

    let targetCities = ALL_CITIES;
    if (rawCity) {
      const matchedCity = findMatchingCity(rawCity);
      if (!matchedCity) {
        return res.status(400).json({
          ok: false,
          error: "Invalid city parameter.",
          allowedCities: ALL_CITIES.map((c) => c.key),
        });
      }
      targetCities = [matchedCity];
    }

    const sent = [];
    const skipped = [];
    const failed = [];
    let singleCitySummary = null;
    const pendingPushes = [];

    // Pure offline solar calculation for every city (sub-millisecond)
    for (const city of targetCities) {
      const localNow = getLocalNowParts(city.tz, now);
      const resolvedMinutes = calculateOfflinePrayerMinutes(city, localNow);
      const timingsDebug = formatTimingsDebug(resolvedMinutes);

      let matchedPrayer = null;
      let matchedTime = null;
      for (const prayer of SCHEDULED_PRAYERS) {
        const prayerMinutes = resolvedMinutes[prayer.key];
        if (prayerMinutes === null || prayerMinutes === undefined) continue;

        const diffMinutes = (localNow.totalMinutes - prayerMinutes + 1440) % 1440;
        if (diffMinutes >= 0 && diffMinutes <= PUSH_WINDOW_MINUTES) {
          matchedPrayer = prayer;
          matchedTime = formatMinutesHHMM(prayerMinutes);
          break;
        }
      }

      if (targetCities.length === 1) {
        singleCitySummary = {
          city: city.key,
          tz: city.tz,
          localDate: localNow.dateKey,
          localTime: localNow.hhmm,
          timings: timingsDebug,
          matchedPrayer: matchedPrayer ? matchedPrayer.tag : null,
          matchedTime,
        };
      }

      if (matchedPrayer) {
        // Send two mutually exclusive heads-up pushes so every user always gets the message:
        //   - sound mode: ringtone plays for users with `${tag}_sound = "true"` (or untagged default-ON prayers)
        //   - silent mode: silent message for users with `${tag}_sound = "false"` (or untagged Sunrise/Ishraq)
        pendingPushes.push(
          { city, localNow, matchedPrayer, matchedTime, mode: "sound" },
          { city, localNow, matchedPrayer, matchedTime, mode: "silent" }
        );
      }
    }

    // Dispatch matched notifications concurrently with safe error capture
    const pushSettled = await Promise.allSettled(
      pendingPushes.map(async ({ city, localNow, matchedPrayer, matchedTime, mode }) => {
        const isSilent = mode === "silent";
        const topicKey = `${localNow.dateKey}-${city.key}-${matchedPrayer.key}`;
        const dedupKey = `${topicKey}-${mode}`;
        const externalId = toDeterministicUuid(dedupKey);
        const messageText = `${matchedPrayer.message} (${city.bn})`;

        const pushResult = await sendOneSignalNotification(apiKey, {
          external_id: externalId,
          filters: buildCityPrayerSoundFilters(city, matchedPrayer, mode),
          headings: {
            en: matchedPrayer.title,
            bn: matchedPrayer.title,
          },
          contents: {
            en: messageText,
            bn: messageText,
          },
          web_push_topic: topicKey,
          data: {
            prayerKey: matchedPrayer.key,
            silent: isSilent,
          },
          ...(isSilent
            ? {
                android_sound: "nil",
                ios_sound: "nil",
              }
            : {}),
        });

        return { city, localNow, matchedPrayer, matchedTime, mode, dedupKey, externalId, pushResult };
      })
    );

    for (let i = 0; i < pushSettled.length; i += 1) {
      const outcome = pushSettled[i];
      const fallbackMeta = pendingPushes[i];
      const fallbackDedupKey = `${fallbackMeta.localNow.dateKey}-${fallbackMeta.city.key}-${fallbackMeta.matchedPrayer.key}-${fallbackMeta.mode}`;
      const fallbackExternalId = toDeterministicUuid(fallbackDedupKey);

      if (outcome.status !== "fulfilled") {
        failed.push({
          city: fallbackMeta.city.key,
          prayer: fallbackMeta.matchedPrayer.key,
          mode: fallbackMeta.mode,
          externalKey: fallbackDedupKey,
          externalId: fallbackExternalId,
          error: "OneSignal request failed",
        });
        continue;
      }

      const { city, localNow, matchedPrayer, matchedTime, mode, dedupKey, externalId, pushResult } = outcome.value;
      if (pushResult.deduplicated) {
        skipped.push({
          city: city.key,
          prayer: matchedPrayer.key,
          mode,
          externalKey: dedupKey,
          externalId,
          reason: "duplicate_external_id",
        });
      } else if (pushResult.ok) {
        sent.push({
          city: city.key,
          tz: city.tz,
          localTime: localNow.hhmm,
          prayer: matchedPrayer.key,
          prayerTime: matchedTime,
          mode,
          externalKey: dedupKey,
          externalId,
          notificationId: pushResult.id,
          recipients: pushResult.recipients,
          ...(pushResult.errors ? { warning: pushResult.errors } : {}),
        });
      } else {
        failed.push({
          city: city.key,
          prayer: matchedPrayer.key,
          mode,
          externalKey: dedupKey,
          externalId,
          error: pushResult.errors || "OneSignal rejected notification",
        });
      }
    }

    return res.status(200).json({
      ok: failed.length === 0,
      source: "offline_solar_math",
      method: PRAYER_METHOD,
      school: PRAYER_SCHOOL,
      windowMinutes: PUSH_WINDOW_MINUTES,
      dhakaDate: dhakaNow.dateKey,
      dhakaTime: dhakaNow.hhmm,
      checkedCount: targetCities.length,
      matchedCount: pendingPushes.length,
      sentCount: sent.length,
      skippedCount: skipped.length,
      failedCount: failed.length,
      ...(singleCitySummary || {}),
      sent,
      ...(skipped.length > 0 ? { skipped } : {}),
      ...(failed.length > 0 ? { failed } : {}),
    });
  } catch {
    return res.status(200).json({
      ok: false,
      source: "offline_solar_math",
      error: "Unexpected error while processing prayer push.",
    });
  }
};
