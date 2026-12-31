/* GuitarKing Android app-mode (injected by MainActivity after page load).
   The website already ships the mobile bottom nav
   (خانه، جستجو، کوک، کتابخانه، بیشتر) and the More page, so this script
   must NOT add any UI of its own — the old version injected a duplicate
   three-dot More button over the finished nav. Its only jobs:
   1. hide the native splash as soon as the site is actually up
      (the asset used to be a stub, so the splash sat for the full
      10s native fallback — the "app is broken/slow" glitch);
   2. keep the native status bar in sync with the site theme;
   3. let Android Back close More/search/dialogs before history/exit. */
(function () {
  "use strict";
  document.documentElement.dataset.gkApp = "1";

  function plugins() {
    return (window.Capacitor && window.Capacitor.Plugins) || null;
  }

  function hideSplash() {
    try {
      var p = plugins();
      if (p && p.SplashScreen) p.SplashScreen.hide({ fadeOutDuration: 250 });
    } catch (e) { /* native 10s fallback still applies */ }
  }

  function syncStatusBar() {
    try {
      var p = plugins();
      if (!p || !p.StatusBar) return;
      var light = document.documentElement.classList.contains("light");
      /* Capacitor Style names the BACKGROUND: LIGHT = dark icons on a light bar,
         DARK = light icons on a dark bar. */
      p.StatusBar.setStyle({ style: light ? "LIGHT" : "DARK" });
      p.StatusBar.setBackgroundColor({ color: light ? "#fbfaf8" : "#620a0b" });
    } catch (e) { /* bars stay brand black with light icons */ }
  }

  /* gk-v185 ONE GK: native splash is the only GK. Keep it up until the
     homepage signals ready/painted (gk-app-ready), never hide on load
     alone — that exposed the black WebView, then the web boot showed a
     second GK. Hard cap so a stuck page can never trap the splash. */
  var splashHidden = false;
  function hideSplashOnce() {
    if (splashHidden) return;
    splashHidden = true;
    hideSplash();
  }
  function maybeHideSplash() {
    if (window.__gkAppReady) hideSplashOnce();
  }
  window.addEventListener("gk-app-ready", function () {
    requestAnimationFrame(function () { requestAnimationFrame(hideSplashOnce); });
  });
  var splashPoll = setInterval(function () {
    maybeHideSplash();
    if (splashHidden) clearInterval(splashPoll);
  }, 150);
  setTimeout(function () { clearInterval(splashPoll); hideSplashOnce(); }, 6000);
  maybeHideSplash();
  syncStatusBar();
  window.addEventListener("load", syncStatusBar);

  /* Theme toggle flips the .light class on <html>; follow it live. */
  try {
    new MutationObserver(syncStatusBar).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  } catch (e) { /* older WebView: load-time sync still ran */ }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) syncStatusBar();
  });

  /* Android Back: close the topmost overlay first. Returns true when
     something was closed so MainActivity does not also navigate. */
  window.__gkCloseMore = function () {
    var dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
    if (dialog) {
      var closeBtn = dialog.querySelector(
        'button[aria-label="بستن"], button[aria-label="Close"]'
      );
      if (closeBtn) {
        closeBtn.click();
        return true;
      }
    }
    var expanded = document.querySelector('button[aria-expanded="true"]');
    if (expanded) {
      expanded.click();
      return true;
    }
    return false;
  };
})();
