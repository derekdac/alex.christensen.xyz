(function () {
  "use strict";

  var MAX_PORTAL_WIDTH = 430;

  document.addEventListener("DOMContentLoaded", function () {
    var scanner = document.getElementById("portal-scanner");
    var badge = document.getElementById("portal-badge");
    var widthEl = document.getElementById("width-readout");
    var barEl = document.getElementById("portal-bar");
    var msgEl = document.getElementById("portal-message");
    var enterBtn = document.getElementById("portal-enter-btn");

    if (!scanner || !widthEl || !enterBtn) return;

    var portalEntered = false;

    function checkViewport() {
      var w = window.innerWidth;
      widthEl.textContent = w + " px";

      // Shrink-o-meter fills up to 100% as width reaches <= 430px
      var pct = w <= MAX_PORTAL_WIDTH
        ? 100
        : Math.max(8, Math.min(96, Math.round((MAX_PORTAL_WIDTH / w) * 100)));
      if (barEl) barEl.style.width = pct + "%";

      if (w <= MAX_PORTAL_WIDTH) {
        scanner.classList.add("is-open");
        if (badge) {
          badge.textContent = "Phone Size Confirmed — Portal Open!";
          badge.classList.remove("is-locked");
          badge.classList.add("is-cracked");
        }
        if (msgEl) {
          msgEl.textContent = portalEntered
            ? "You stepped through the pocket portal! Final boss defeated!"
            : "Pocket mode active! Hit the button below to claim your final victory!";
        }
        enterBtn.hidden = false;
      } else {
        if (!portalEntered) {
          scanner.classList.remove("is-open");
          if (badge) {
            badge.textContent = "Giant Screen Detected — Phones Only!";
            badge.classList.remove("is-cracked");
            badge.classList.add("is-locked");
          }
          if (msgEl) {
            msgEl.textContent = "Too wide by " + (w - MAX_PORTAL_WIDTH) + " px! Try the Device Toolbar (phone icon) in DevTools.";
          }
          enterBtn.hidden = true;
        }
      }
    }

    enterBtn.addEventListener("click", function () {
      if (window.innerWidth > MAX_PORTAL_WIDTH) {
        if (msgEl) {
          msgEl.textContent = "Nice try unhiding the button, hacker! My scanner STILL sees a " + window.innerWidth + "px screen — shrink it to 430px or less!";
        }
        return;
      }
      portalEntered = true;
      enterBtn.textContent = "Portal Crossed!";
      if (msgEl) msgEl.textContent = "You stepped through the pocket portal! Final boss defeated!";
      if (window.AlexLab) {
        window.AlexLab.markSolved("pocket-portal");
      }
    });

    window.addEventListener("resize", checkViewport);
    checkViewport();
  });
})();
