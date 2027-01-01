const ONESIGNAL_APP_ID = "775c0b85-7154-42c7-9c64-cc515c796bb9";
const ONESIGNAL_API_URL = "https://api.onesignal.com/notifications";
const NOTIFICATION_ICON_URL = "https://my-islam-bd.vercel.app/towhid.jpg";
const APP_URL = "https://my-islam-bd.vercel.app/";
const PUSH_WINDOW_MINUTES = 1;
const PRAYER_METHOD = 3; // Muslim World League (MWL)
const PRAYER_SCHOOL = 0; // Standard / Shafi'i, Maliki, Hanbali
const DEFAULT_CITY = "Chattogram";

const BD_CITIES = [
  { key: "Chattogram", bn: "চট্টগ্রাম" },
  { key: "Dhaka", bn: "ঢাকা" },
  { key: "Cox's Bazar", bn: "কক্সবাজার" },
  { key: "Sylhet", bn: "সিলেট" },
  { key: "Rajshahi", bn: "রাজশাহী" },
  { key: "Khulna", bn: "খুলনা" },
  { key: "Barishal", bn: "বরিশাল" },
  { key: "Mymensingh", bn: "ময়মনসিংহ" },
  { key: "Rangpur", bn: "রংপুর" },
  { key: "Cumilla", bn: "কুমিল্লা" },
  { key: "Noakhali", bn: "নোয়াখালী" },
  { key: "Lakshmipur", bn: "লক্ষ্মীপুর" },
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

function formatMinutesHHMM(totalMinutes) {
  if (totalMinutes === null || totalMinutes === undefined) return null;
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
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

function getDhakaNowParts(date = new Date()) {
  const formattedTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  const [rawHour, rawMinute] = formattedTime.split(":");
  const hour = Number(rawHour === "24" ? "00" : rawHour);
  const minute = Number(rawMinute);
  const hhmm = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

  const dateKey = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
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

function buildAuthHeader(apiKey) {
  const trimmed = String(apiKey || "").trim();
  return trimmed.startsWith("os_v2_") ? `Key ${trimmed}` : `Basic ${trimmed}`;
}

async function fetchCityTimings(cityName) {
  const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(cityName)}&country=Bangladesh&method=${PRAYER_METHOD}&school=${PRAYER_SCHOOL}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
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
    return timings;
  } finally {
    clearTimeout(timeout);
  }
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
    return {
      ok: res.ok,
      status: res.status,
      id: data && data.id ? data.id : null,
      recipients: typeof data.recipients === "number" ? data.recipients : undefined,
      errors: !res.ok || (data && data.errors) ? data.errors || `HTTP ${res.status}` : undefined,
    };
  } finally {
    clearTimeout(timeout);
  }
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

  const dhakaNow = getDhakaNowParts();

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

  // Resolve allowlisted city (defaults to Chattogram; accepts ?city= or ?district=)
  const rawCity =
    typeof query.city === "string" && query.city.trim()
      ? query.city.trim()
      : typeof query.district === "string" && query.district.trim()
        ? query.district.trim()
        : DEFAULT_CITY;

  const cityInfo = BD_CITIES.find((c) => c.key.toLowerCase() === rawCity.toLowerCase());
  if (!cityInfo) {
    return res.status(400).json({
      ok: false,
      error: "Invalid city parameter.",
      allowedCities: BD_CITIES.map((c) => c.key),
    });
  }

  let rawTimings;
  try {
    rawTimings = await fetchCityTimings(cityInfo.key);
  } catch {
    return res.status(502).json({
      ok: false,
      city: cityInfo.key,
      dhakaDate: dhakaNow.dateKey,
      dhakaTime: dhakaNow.hhmm,
      timings: null,
      matchedPrayer: null,
      sent: false,
      error: "Unable to fetch prayer timings from Aladhan API.",
    });
  }

  const resolvedMinutes = resolveEightPrayerMinutes(rawTimings);
  const timingsDebug = formatTimingsDebug(resolvedMinutes);

  let matchedPrayer = null;
  let matchedTime = null;

  for (const prayer of SCHEDULED_PRAYERS) {
    const prayerMinutes = resolvedMinutes[prayer.key];
    if (prayerMinutes === null || prayerMinutes === undefined) continue;

    const diffMinutes = (dhakaNow.totalMinutes - prayerMinutes + 1440) % 1440;
    if (diffMinutes >= 0 && diffMinutes <= PUSH_WINDOW_MINUTES) {
      matchedPrayer = prayer;
      matchedTime = formatMinutesHHMM(prayerMinutes);
      break;
    }
  }

  if (!matchedPrayer) {
    return res.status(200).json({
      ok: true,
      city: cityInfo.key,
      method: PRAYER_METHOD,
      school: PRAYER_SCHOOL,
      dhakaDate: dhakaNow.dateKey,
      dhakaTime: dhakaNow.hhmm,
      windowMinutes: PUSH_WINDOW_MINUTES,
      timings: timingsDebug,
      matchedPrayer: null,
      matchedTime: null,
      sent: false,
    });
  }

  const messageText = `${matchedPrayer.message} (${cityInfo.bn})`;

  try {
    const pushResult = await sendOneSignalNotification(apiKey, {
      included_segments: ["Subscribed Users"],
      headings: {
        en: matchedPrayer.title,
        bn: matchedPrayer.title,
      },
      contents: {
        en: messageText,
        bn: messageText,
      },
      web_push_topic: `${dhakaNow.dateKey}_${matchedPrayer.tag}`,
    });

    if (!pushResult.ok) {
      return res.status(502).json({
        ok: false,
        city: cityInfo.key,
        method: PRAYER_METHOD,
        school: PRAYER_SCHOOL,
        dhakaDate: dhakaNow.dateKey,
        dhakaTime: dhakaNow.hhmm,
        windowMinutes: PUSH_WINDOW_MINUTES,
        timings: timingsDebug,
        matchedPrayer: matchedPrayer.tag,
        matchedTime,
        sent: false,
        error: pushResult.errors || "OneSignal rejected notification",
      });
    }

    return res.status(200).json({
      ok: true,
      city: cityInfo.key,
      method: PRAYER_METHOD,
      school: PRAYER_SCHOOL,
      dhakaDate: dhakaNow.dateKey,
      dhakaTime: dhakaNow.hhmm,
      windowMinutes: PUSH_WINDOW_MINUTES,
      timings: timingsDebug,
      matchedPrayer: matchedPrayer.tag,
      matchedTime,
      sent: true,
      notificationId: pushResult.id,
      recipients: pushResult.recipients,
      ...(pushResult.errors ? { warning: pushResult.errors } : {}),
    });
  } catch {
    return res.status(502).json({
      ok: false,
      city: cityInfo.key,
      method: PRAYER_METHOD,
      school: PRAYER_SCHOOL,
      dhakaDate: dhakaNow.dateKey,
      dhakaTime: dhakaNow.hhmm,
      windowMinutes: PUSH_WINDOW_MINUTES,
      timings: timingsDebug,
      matchedPrayer: matchedPrayer.tag,
      matchedTime,
      sent: false,
      error: "OneSignal request failed",
    });
  }
};
