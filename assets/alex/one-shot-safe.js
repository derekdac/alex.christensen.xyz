(function () {
  "use strict";

  var SECRET_CODE = "482";
  var LOCK_KEY = "oneShotLockedOut";
  var SAW_CODE_KEY = "oneShotSawCode";

  document.addEventListener("DOMContentLoaded", function () {
    var display = document.getElementById("safe-display");
    var form = document.getElementById("safe-form");
    var input = document.getElementById("safe-code-input");
    var submitBtn = document.getElementById("safe-submit-btn");
    var rememberNote = document.getElementById("safe-remember-note");

    if (!display || !form || !input || !submitBtn) return;

    var opened = false;
    var pollId = null;

    function isLockedOut() {
      try {
        return localStorage.getItem(LOCK_KEY) === "true";
      } catch (err) {
        return false;
      }
    }

    function sawCode() {
      try {
        return sessionStorage.getItem(SAW_CODE_KEY) === "true";
      } catch (err) {
        return false;
      }
    }

    function renderLockState() {
      if (opened) return;
      if (isLockedOut()) {
        try {
          sessionStorage.setItem(SAW_CODE_KEY, "true");
        } catch (err) {
          // Ignore storage error
        }
        display.className = "safe-display is-alarm";
        display.textContent = "ALARM! LOCKED OUT FOREVER! (Haha, the code was " + SECRET_CODE + " — too bad your browser saved oneShotLockedOut = true!)";
        input.disabled = true;
        submitBtn.disabled = true;
        if (rememberNote) rememberNote.hidden = true;
      } else {
        display.className = "safe-display";
        display.textContent = "STATUS: READY — Enter 3-digit combination (1 attempt allowed).";
        input.disabled = false;
        submitBtn.disabled = false;
        if (rememberNote) {
          if (sawCode()) {
            rememberNote.textContent = "Lockout cleared! Remember the secret code the safe blurted out? " + SECRET_CODE;
            rememberNote.hidden = false;
          } else {
            rememberNote.hidden = true;
          }
        }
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
        if (pollId !== null) {
          clearInterval(pollId);
          pollId = null;
        }
        display.className = "safe-display is-open";
        display.textContent = "CLICK! SAFE UNLOCKED WITH CODE " + SECRET_CODE + "!";
        input.disabled = true;
        submitBtn.disabled = true;
        if (rememberNote) rememberNote.hidden = true;
        if (window.AlexLab) {
          window.AlexLab.markSolved("one-shot-safe");
        }
      } else {
        try {
          localStorage.setItem(LOCK_KEY, "true");
          sessionStorage.setItem(SAW_CODE_KEY, "true");
        } catch (err) {
          // Ignore storage error
        }
        renderLockState();
      }
    });

    window.addEventListener("storage", renderLockState);
    pollId = setInterval(renderLockState, 600);
    renderLockState();
  });
})();
