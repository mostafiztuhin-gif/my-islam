const ONESIGNAL_APP_ID = "775c0b85-7154-42c7-9c64-cc515c796bb9";
const ONESIGNAL_API_URL = "https://api.onesignal.com/notifications";
const NOTIFICATION_ICON_URL = "https://my-islam-bd.vercel.app/towhid.jpg";
const APP_URL = "https://my-islam-bd.vercel.app/";
const PUSH_WINDOW_MINUTES = 5;

const BD_DISTRICTS = [
  { key: "Chattogram", bn: "চট্টগ্রাম", lat: 22.3569, lon: 91.7832, method: 1, isDefault: true },
  { key: "Dhaka", bn: "ঢাকা", lat: 23.8103, lon: 90.4125, method: 1 },
  { key: "Cox's Bazar", bn: "কক্সবাজার", lat: 21.4272, lon: 92.0058, method: 1 },
  { key: "Sylhet", bn: "সিলেট", lat: 24.8949, lon: 91.8687, method: 1 },
  { key: "Rajshahi", bn: "রাজশাহী", lat: 24.3745, lon: 88.6042, method: 1 },
  { key: "Khulna", bn: "খুলনা", lat: 22.8456, lon: 89.5403, method: 1 },
  { key: "Barishal", bn: "বরিশাল", lat: 22.701, lon: 90.3535, method: 1 },
  { key: "Mymensingh", bn: "ময়মনসিংহ", lat: 24.7471, lon: 90.4203, method: 1 },
  { key: "Rangpur", bn: "রংপুর", lat: 25.7439, lon: 89.2752, method: 1 },
  { key: "Cumilla", bn: "কুমিল্লা", lat: 23.4607, lon: 91.1809, method: 1 },
  { key: "Noakhali", bn: "নোয়াখালী", lat: 22.8696, lon: 91.0996, method: 1 },
  { key: "Lakshmipur", bn: "লক্ষ্মীপুর", lat: 22.9425, lon: 90.8412, method: 1 },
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
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function resolveEightPrayerMinutes(timings) {
  const fajr = parseTimeToMinutes(timings.Fajr);
  const sunrise = parseTimeToMinutes(timings.Sunrise);
  const dhuhr = parseTimeToMinutes(timings.Dhuhr);
  const asr = parseTimeToMinutes(timings.Asr);
  const maghrib = parseTimeToMinutes(timings.Maghrib);
  const isha = parseTimeToMinutes(timings.Isha);

  const ishraq = sunrise !== null ? (sunrise + 15) % 1440 : null;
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

function getDhakaNowParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== "literal") {
      parts[part.type] = part.value;
    }
  }
  const hour = Number(parts.hour === "24" ? "00" : parts.hour);
  const minute = Number(parts.minute);
  return {
    day: parts.day,
    month: parts.month,
    year: parts.year,
    hour,
    minute,
    totalMinutes: hour * 60 + minute,
    hhmm: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    aladhanDate: `${parts.day}-${parts.month}-${parts.year}`,
    dateKey: `${parts.year}-${parts.month}-${parts.day}`,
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

async function fetchDistrictTimings(district, aladhanDate) {
  const url = `https://api.aladhan.com/v1/timings/${encodeURIComponent(aladhanDate)}?latitude=${district.lat}&longitude=${district.lon}&method=${district.method}`;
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

function buildDistrictFilters(prayerTag, district) {
  if (district.isDefault) {
    return [
      { field: "tag", key: prayerTag, relation: "=", value: "true" },
      { operator: "AND" },
      { field: "tag", key: "district", relation: "=", value: district.key },
      { operator: "OR" },
      { field: "tag", key: prayerTag, relation: "=", value: "true" },
      { operator: "AND" },
      { field: "tag", key: "district", relation: "not_exists" },
    ];
  }
  return [
    { field: "tag", key: prayerTag, relation: "=", value: "true" },
    { operator: "AND" },
    { field: "tag", key: "district", relation: "=", value: district.key },
  ];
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

  // Optional allowlisted district filter (?district=Dhaka)
  const requestedDistrict = typeof query.district === "string" ? query.district.trim() : "";
  const targetDistricts = requestedDistrict
    ? BD_DISTRICTS.filter((d) => d.key.toLowerCase() === requestedDistrict.toLowerCase())
    : BD_DISTRICTS;

  if (targetDistricts.length === 0) {
    return res.status(400).json({
      ok: false,
      error: "Invalid district parameter.",
      allowedDistricts: BD_DISTRICTS.map((d) => d.key),
    });
  }

  const timingsResults = await Promise.allSettled(
    targetDistricts.map(async (district) => ({
      district,
      timings: await fetchDistrictTimings(district, dhakaNow.aladhanDate),
    }))
  );

  const sent = [];
  const failed = [];
  const checked = [];

  for (const entry of timingsResults) {
    if (entry.status !== "fulfilled") {
      continue;
    }

    const { district, timings } = entry.value;
    const summary = { district: district.key, matched: null };

    const resolvedMinutes = resolveEightPrayerMinutes(timings);

    for (const prayer of SCHEDULED_PRAYERS) {
      const prayerMinutes = resolvedMinutes[prayer.key];
      if (prayerMinutes === null || prayerMinutes === undefined) continue;

      const diffMinutes = (dhakaNow.totalMinutes - prayerMinutes + 1440) % 1440;
      if (diffMinutes >= 0 && diffMinutes < PUSH_WINDOW_MINUTES) {
        const prayerHHMM = formatMinutesHHMM(prayerMinutes);
        summary.matched = `${prayer.tag} (${prayerHHMM})`;
        const messageText = `${prayer.message} (${district.bn})`;

        try {
          const pushResult = await sendOneSignalNotification(apiKey, {
            filters: buildDistrictFilters(prayer.tag, district),
            headings: {
              en: prayer.title,
              bn: prayer.title,
            },
            contents: {
              en: messageText,
              bn: messageText,
            },
            web_push_topic: `${dhakaNow.dateKey}_${prayer.tag}`,
          });

          if (pushResult.ok) {
            sent.push({
              district: district.key,
              prayer: prayer.tag,
              prayerTime: prayerHHMM,
              notificationId: pushResult.id,
              recipients: pushResult.recipients,
            });
          } else {
            failed.push({
              district: district.key,
              prayer: prayer.tag,
              error: pushResult.errors || "OneSignal rejected notification",
            });
          }
        } catch {
          failed.push({
            district: district.key,
            prayer: prayer.tag,
            error: "OneSignal request failed",
          });
        }
      }
    }

    checked.push(summary);
  }

  return res.status(failed.length > 0 && sent.length === 0 ? 502 : 200).json({
    ok: failed.length === 0,
    dhakaDate: dhakaNow.dateKey,
    dhakaTime: dhakaNow.hhmm,
    windowMinutes: PUSH_WINDOW_MINUTES,
    sentCount: sent.length,
    sent,
    failedCount: failed.length,
    failed,
    checkedCount: checked.length,
  });
};
