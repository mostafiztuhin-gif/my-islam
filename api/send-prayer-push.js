const ONESIGNAL_APP_ID = "775c0b85-7154-42c7-9c64-cc515c796bb9";
const ONESIGNAL_API_URL = "https://api.onesignal.com/notifications";
const NOTIFICATION_ICON_URL = "https://my-islam-bd.vercel.app/towhid.jpg";
const APP_URL = "https://my-islam-bd.vercel.app/";
const PUSH_WINDOW_MINUTES = 5;
const PRAYER_METHOD = 3; // Muslim World League (MWL)
const PRAYER_SCHOOL = 0; // Standard / Shafi'i, Maliki, Hanbali
const DEFAULT_CITY_KEY = "Chattogram";
const FETCH_BATCH_SIZE = 6;

const ALL_CITIES = [
  // Bangladesh (12 cities — Asia/Dhaka)
  { key: "Chattogram", bn: "চট্টগ্রাম", aladhanCity: "Chattogram", country: "Bangladesh", lat: 22.3569, lon: 91.7832, tz: "Asia/Dhaka", isDefault: true },
  { key: "Dhaka", bn: "ঢাকা", aladhanCity: "Dhaka", country: "Bangladesh", lat: 23.8103, lon: 90.4125, tz: "Asia/Dhaka" },
  { key: "Coxs_Bazar", bn: "কক্সবাজার", aladhanCity: "Cox's Bazar", country: "Bangladesh", lat: 21.4272, lon: 92.0058, tz: "Asia/Dhaka" },
  { key: "Sylhet", bn: "সিলেট", aladhanCity: "Sylhet", country: "Bangladesh", lat: 24.8949, lon: 91.8687, tz: "Asia/Dhaka" },
  { key: "Rajshahi", bn: "রাজশাহী", aladhanCity: "Rajshahi", country: "Bangladesh", lat: 24.3745, lon: 88.6042, tz: "Asia/Dhaka" },
  { key: "Khulna", bn: "খুলনা", aladhanCity: "Khulna", country: "Bangladesh", lat: 22.8456, lon: 89.5403, tz: "Asia/Dhaka" },
  { key: "Barishal", bn: "বরিশাল", aladhanCity: "Barishal", country: "Bangladesh", lat: 22.7010, lon: 90.3535, tz: "Asia/Dhaka" },
  { key: "Mymensingh", bn: "ময়মনসিংহ", aladhanCity: "Mymensingh", country: "Bangladesh", lat: 24.7471, lon: 90.4203, tz: "Asia/Dhaka" },
  { key: "Rangpur", bn: "রংপুর", aladhanCity: "Rangpur", country: "Bangladesh", lat: 25.7439, lon: 89.2752, tz: "Asia/Dhaka" },
  { key: "Cumilla", bn: "কুমিল্লা", aladhanCity: "Cumilla", country: "Bangladesh", lat: 23.4607, lon: 91.1809, tz: "Asia/Dhaka" },
  { key: "Noakhali", bn: "নোয়াখালী", aladhanCity: "Noakhali", country: "Bangladesh", lat: 22.8696, lon: 91.0996, tz: "Asia/Dhaka" },
  { key: "Lakshmipur", bn: "লক্ষ্মীপুর", aladhanCity: "Lakshmipur", country: "Bangladesh", lat: 22.9425, lon: 90.8412, tz: "Asia/Dhaka" },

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
    title: "🕌 ফজরের ওয়াক্ত শুরু হয়েছে",
    message: "এখন ফজরের নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Sunrise",
    tag: "sunrise",
    title: "🌅 সূর্যোদয় (Sunrise) হয়েছে",
    message: "ফজরের ওয়াক্ত শেষ হয়েছে। এখন সূর্যোদয়কালীন নিষিদ্ধ সময় চলছে।",
  },
  {
    key: "Ishraq",
    tag: "ishraq",
    title: "☀️ ইশরাকের ওয়াক্ত শুরু হয়েছে",
    message: "নিষিদ্ধ সময় শেষ হয়েছে। এখন ইশরাকের নফল নামাজ আদায় করতে পারেন।",
  },
  {
    key: "Dhuhr",
    tag: "dhuhr",
    title: "🕌 যোহরের ওয়াক্ত শুরু হয়েছে",
    message: "এখন যোহরের নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Asr",
    tag: "asr",
    title: "🕌 আসরের ওয়াক্ত শুরু হয়েছে",
    message: "এখন আসরের নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Maghrib",
    tag: "maghrib",
    title: "🕌 মাগরিবের ওয়াক্ত শুরু হয়েছে",
    message: "এখন মাগরিবের নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Isha",
    tag: "isha",
    title: "🕌 ইশার ওয়াক্ত শুরু হয়েছে",
    message: "এখন ইশার নামাজের সময়। আসসালামু আলাইকুম।",
  },
  {
    key: "Tahajjud",
    tag: "tahajjud",
    title: "🌌 তাহাজ্জুদের সময় শুরু হয়েছে",
    message: "রাতের শেষ প্রহরে তাহাজ্জুদ নামাজ ও দোয়া কবুলের উত্তম সময়।",
  },
];

// In-memory cache per warm serverless instance: key = `${city.key}:${localDate}`
const timingsCache = new Map();
const MAX_CACHE_ENTRIES = 120;

function formatMinutesHHMM(totalMinutes) {
  if (totalMinutes === null || totalMinutes === undefined) return null;
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function parseTimeToMinutes(raw) {
  if (!raw) return null;
  const match = String(raw).match(/(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (!Number.isFinite(h) || !Number.isFinite(m) || h < 0 || h > 23 || m < 0 || m > 59) {
    return null;
  }
  return h * 60 + m;
}

function resolveEightPrayerMinutes(rawTimings) {
  const fajr = parseTimeToMinutes(rawTimings.Fajr);
  const sunrise = parseTimeToMinutes(rawTimings.Sunrise);
  const dhuhr = parseTimeToMinutes(rawTimings.Dhuhr);
  const asr = parseTimeToMinutes(rawTimings.Asr);
  const maghrib = parseTimeToMinutes(rawTimings.Maghrib);
  const isha = parseTimeToMinutes(rawTimings.Isha);

  const ishraq = sunrise !== null ? (sunrise + 20) % 1440 : null;
  let tahajjud = null;
  if (isha !== null && fajr !== null) {
    const nightDuration = fajr + 1440 - isha;
    tahajjud = (isha + Math.floor((nightDuration * 2) / 3)) % 1440;
  }

  return {
    Fajr: fajr,
    Sunrise: sunrise,
    Ishraq: ishraq,
    Dhuhr: dhuhr,
    Asr: asr,
    Maghrib: maghrib,
    Isha: isha,
    Tahajjud: tahajjud,
  };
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
    aladhanDate: `${day}-${month}-${year}`,
  };
}

function buildAuthHeader(apiKey) {
  const trimmed = String(apiKey || "").trim();
  return trimmed.startsWith("os_v2_") ? `Key ${trimmed}` : `Basic ${trimmed}`;
}

function buildCityAladhanUrl(city, localNow) {
  if (city.aladhanCity && city.country) {
    return `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city.aladhanCity)}&country=${encodeURIComponent(city.country)}&method=${PRAYER_METHOD}&school=${PRAYER_SCHOOL}`;
  }
  return `https://api.aladhan.com/v1/timings/${encodeURIComponent(localNow.aladhanDate)}?latitude=${city.lat}&longitude=${city.lon}&method=${PRAYER_METHOD}&school=${PRAYER_SCHOOL}&timezonestring=${encodeURIComponent(city.tz)}`;
}

async function fetchCityTimings(city, localNow) {
  const cacheKey = `${city.key}:${localNow.dateKey}`;
  if (timingsCache.has(cacheKey)) {
    return timingsCache.get(cacheKey);
  }

  const url = buildCityAladhanUrl(city, localNow);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Aladhan API returned ${res.status}`);
    }
    const json = await res.json();
    const timings = json && json.data && json.data.timings;
    if (!timings) {
      throw new Error("Missing timings in Aladhan response");
    }

    if (timingsCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = timingsCache.keys().next().value;
      if (oldestKey) timingsCache.delete(oldestKey);
    }
    timingsCache.set(cacheKey, timings);
    return timings;
  } finally {
    clearTimeout(timeout);
  }
}

function buildCityFilters(city) {
  if (city.isDefault) {
    return [
      { field: "tag", key: "city", relation: "=", value: DEFAULT_CITY_KEY },
      { operator: "OR" },
      { field: "tag", key: "city", relation: "not_exists" },
    ];
  }
  return [{ field: "tag", key: "city", relation: "=", value: city.key }];
}

function isDuplicateExternalIdError(errors) {
  if (!errors) return false;
  const text = typeof errors === "string" ? errors : JSON.stringify(errors);
  return /external_id|duplicate/i.test(text);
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
        ttl: 300,
        priority: 10,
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
      (c) =>
        c.key.toLowerCase() === trimmed ||
        c.key.toLowerCase() === normalizedSlug ||
        (c.aladhanCity && c.aladhanCity.toLowerCase() === trimmed)
    ) || null
  );
}

async function mapInBatches(items, batchSize, worker) {
  const results = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchResults = await Promise.allSettled(batch.map(worker));
    results.push(...batchResults);
  }
  return results;
}

function isAuthorizedIfCronSecretSet(req) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) return true;
  const authHeader = String((req.headers && req.headers.authorization) || "");
  const querySecret = req.query && typeof req.query.secret === "string" ? req.query.secret : "";
  return authHeader === `Bearer ${cronSecret}` || querySecret === cronSecret;
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  res.setHeader("Cache-Control", "no-store");

  const apiKey = process.env.ONESIGNAL_REST_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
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

        if (!directResult.ok) {
          return res.status(502).json({
            ok: false,
            mode: "test",
            target: "subscription_id",
            dhakaTime: dhakaNow.hhmm,
            error: directResult.errors || "Failed to send test notification",
          });
        }

        return res.status(200).json({
          ok: true,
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

      if (!result.ok) {
        return res.status(502).json({
          ok: false,
          mode: "test",
          dhakaTime: dhakaNow.hhmm,
          segmentUsed: "Subscribed Users",
          error: result.errors || "Failed to send test notification",
        });
      }

      return res.status(200).json({
        ok: true,
        mode: "test",
        dhakaTime: dhakaNow.hhmm,
        segmentUsed: "Subscribed Users",
        notificationId: result.id,
        recipients: result.recipients,
        ...(result.errors ? { warning: result.errors } : {}),
      });
    } catch {
      return res.status(502).json({
        ok: false,
        mode: "test",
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

  const cityResults = await mapInBatches(targetCities, FETCH_BATCH_SIZE, async (city) => {
    const localNow = getLocalNowParts(city.tz, now);
    const rawTimings = await fetchCityTimings(city, localNow);
    const resolvedMinutes = resolveEightPrayerMinutes(rawTimings);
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

    return { city, localNow, timingsDebug, matchedPrayer, matchedTime };
  });

  const sent = [];
  const skipped = [];
  const failed = [];
  const fetchErrors = [];
  let singleCitySummary = null;

  for (let i = 0; i < cityResults.length; i += 1) {
    const entry = cityResults[i];
    const cityRef = targetCities[i];

    if (entry.status !== "fulfilled") {
      fetchErrors.push(cityRef.key);
      continue;
    }

    const { city, localNow, timingsDebug, matchedPrayer, matchedTime } = entry.value;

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

    if (!matchedPrayer) {
      continue;
    }

    const externalId = `${localNow.dateKey}-${city.key}-${matchedPrayer.key}`;
    const messageText = `${matchedPrayer.message} (${city.bn})`;

    try {
      const pushResult = await sendOneSignalNotification(apiKey, {
        external_id: externalId,
        filters: buildCityFilters(city),
        headings: {
          en: matchedPrayer.title,
          bn: matchedPrayer.title,
        },
        contents: {
          en: messageText,
          bn: messageText,
        },
        web_push_topic: externalId,
      });

      if (pushResult.deduplicated) {
        skipped.push({
          city: city.key,
          prayer: matchedPrayer.key,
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
          externalId,
          notificationId: pushResult.id,
          recipients: pushResult.recipients,
          ...(pushResult.errors ? { warning: pushResult.errors } : {}),
        });
      } else {
        failed.push({
          city: city.key,
          prayer: matchedPrayer.key,
          externalId,
          error: pushResult.errors || "OneSignal rejected notification",
        });
      }
    } catch {
      failed.push({
        city: city.key,
        prayer: matchedPrayer.key,
        externalId,
        error: "OneSignal request failed",
      });
    }
  }

  const allFailed = failed.length > 0 && sent.length === 0 && skipped.length === 0;
  const responseBody = {
    ok: failed.length === 0,
    method: PRAYER_METHOD,
    school: PRAYER_SCHOOL,
    windowMinutes: PUSH_WINDOW_MINUTES,
    dhakaDate: dhakaNow.dateKey,
    dhakaTime: dhakaNow.hhmm,
    checkedCount: targetCities.length - fetchErrors.length,
    matchedCount: sent.length + skipped.length + failed.length,
    sentCount: sent.length,
    skippedCount: skipped.length,
    failedCount: failed.length,
    ...(singleCitySummary || {}),
    sent,
    ...(skipped.length > 0 ? { skipped } : {}),
    ...(failed.length > 0 ? { failed } : {}),
    ...(fetchErrors.length > 0 ? { fetchErrors } : {}),
  };

  return res.status(allFailed ? 502 : 200).json(responseBody);
};
