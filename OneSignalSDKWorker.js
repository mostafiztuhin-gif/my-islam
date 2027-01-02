// Keep notifications persistent & heads-up (renotify + requireInteraction), and respect per-prayer silent flag
function resolveSilentPreference(title, options) {
  const safeOptions = options || {};
  const customData =
    (safeOptions.data && safeOptions.data.__oneSignal && safeOptions.data.__oneSignal.customData) ||
    (safeOptions.data && safeOptions.data.custom && safeOptions.data.custom.a) ||
    safeOptions.data ||
    {};

  // Explicit per-user setting from backend payload always wins (even if user enables sound for Sunrise/Ishraq)
  if (customData && customData.silent === true) {
    return true;
  }
  if (customData && customData.silent === false) {
    return false;
  }

  // Legacy fallback only when no explicit silent boolean is present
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
    const safeOptions = options || {};
    const silent = resolveSilentPreference(title, safeOptions);
    const nextOptions = Object.assign({}, safeOptions, {
      tag: safeOptions.tag || "my-islam-prayer",
      renotify: true,
      requireInteraction: true,
      ...(silent ? { silent: true } : { silent: false }),
    });
    if (silent && "vibrate" in nextOptions) {
      delete nextOptions.vibrate;
    }
    return originalShowNotification.call(this, title, nextOptions);
  };
}

importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
