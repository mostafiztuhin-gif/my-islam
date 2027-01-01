// Keep notifications persistent until dismissed, and silence Sunrise & Ishraq only
function isSilentPrayerNotification(title, options) {
  const safeOptions = options || {};
  const customData =
    (safeOptions.data && safeOptions.data.__oneSignal && safeOptions.data.__oneSignal.customData) ||
    (safeOptions.data && safeOptions.data.custom && safeOptions.data.custom.a) ||
    safeOptions.data ||
    {};

  if (customData && customData.silent === true) {
    return true;
  }

  const prayerKey = String((customData && customData.prayerKey) || "").toLowerCase();
  if (prayerKey === "sunrise" || prayerKey === "ishraq") {
    return true;
  }

  const tag = String(safeOptions.tag || "").toLowerCase();
  if (tag.endsWith("-sunrise") || tag.endsWith("-ishraq")) {
    return true;
  }

  const titleText = String(title || "");
  if (titleText.includes("সূর্যোদয়") || titleText.includes("ইশরাক")) {
    return true;
  }

  return false;
}

if (
  typeof ServiceWorkerRegistration !== "undefined" &&
  ServiceWorkerRegistration.prototype &&
  typeof ServiceWorkerRegistration.prototype.showNotification === "function"
) {
  const originalShowNotification = ServiceWorkerRegistration.prototype.showNotification;
  ServiceWorkerRegistration.prototype.showNotification = function (title, options) {
    const silent = isSilentPrayerNotification(title, options);
    const nextOptions = Object.assign({}, options || {}, {
      requireInteraction: true,
      ...(silent ? { silent: true } : {}),
    });
    if (silent && "vibrate" in nextOptions) {
      delete nextOptions.vibrate;
    }
    return originalShowNotification.call(this, title, nextOptions);
  };
}

importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
