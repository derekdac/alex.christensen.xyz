(function () {
  "use strict";

  var SECRET_CODE = "482";
  var LOCK_KEY = "oneShotLockedOut";

  document.addEventListener("DOMContentLoaded", function () {
    var display = document.getElementById("safe-display");
    var form = document.getElementById("safe-form");
    var input = document.getElementById("safe-code-input");
    var submitBtn = document.getElementById("safe-submit-btn");

    if (!display || !form || !input || !submitBtn) return;

    var opened = false;

    function isLockedOut() {
      try {
        return localStorage.getItem(LOCK_KEY) === "true";
      } catch (err) {
        return false;
      }
    }

    function renderLockState() {
      if (opened) return;
      if (isLockedOut()) {
        display.className = "safe-display is-alarm";
        display.textContent = "ALARM! LOCKED OUT FOREVER! (Haha, the code was " + SECRET_CODE + " — too bad your browser saved oneShotLockedOut = true!)";
        input.disabled = true;
        submitBtn.disabled = true;
      } else {
        display.className = "safe-display";
        display.textContent = "STATUS: READY — Enter 3-digit combination (1 attempt allowed).";
        input.disabled = false;
        submitBtn.disabled = false;
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (opened) return;

      if (isLockedOut()) {
        renderLockState();
        return;
      }

      var guess = String(input.value || "").trim();
      if (guess === SECRET_CODE) {
        opened = true;
        display.className = "safe-display is-open";
        display.textContent = "CLICK! SAFE UNLOCKED WITH CODE " + SECRET_CODE + "!";
        input.disabled = true;
        submitBtn.disabled = true;
        if (window.AlexLab) {
          window.AlexLab.markSolved("one-shot-safe");
        }
      } else {
        try {
          localStorage.setItem(LOCK_KEY, "true");
        } catch (err) {
          // Ignore storage error
        }
        renderLockState();
      }
    });

    window.addEventListener("storage", renderLockState);
    setInterval(renderLockState, 600);
    renderLockState();
  });
})();
