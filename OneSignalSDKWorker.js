// Keep notifications persistent on home screen & notification bar until dismissed
if (
  typeof ServiceWorkerRegistration !== "undefined" &&
  ServiceWorkerRegistration.prototype &&
  typeof ServiceWorkerRegistration.prototype.showNotification === "function"
) {
  const originalShowNotification = ServiceWorkerRegistration.prototype.showNotification;
  ServiceWorkerRegistration.prototype.showNotification = function (title, options) {
    const nextOptions = Object.assign({}, options || {}, {
      requireInteraction: true,
    });
    return originalShowNotification.call(this, title, nextOptions);
  };
}

importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
