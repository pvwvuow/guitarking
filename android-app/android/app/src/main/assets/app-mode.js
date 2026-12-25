// GuitarKing app shell: the site itself now ships the clean mobile
// bottom nav + More sheet, so no injection is needed (the old injected
// nav caused the ugly three-dots bar). Keep only the back-button hook.
(function () {
  window.__gkCloseMore = function () { return false; };
})();
