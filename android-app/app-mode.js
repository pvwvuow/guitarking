/* GuitarKing Android app-mode (injected by MainActivity after page load).
   The website already ships the mobile bottom nav and the More page, so
   this script must NOT add any UI of its own. The splash and the status
   bar colour are handled natively in MainActivity; the only job left is
   letting Android Back close More/search/dialogs before history/exit. */
(function () {
  "use strict";
  document.documentElement.dataset.gkApp = "1";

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
