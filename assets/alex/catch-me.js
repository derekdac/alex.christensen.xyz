(function () {
  "use strict";

  var TAUNTS = [
    "Too slow! Try again!",
    "Whoa, almost had me!",
    "Zoom! Over here now!",
    "Maybe the mouse isn't the right tool...",
    "Still chasing me? Think like a hacker!"
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var arena = document.getElementById("catch-arena");
    var btn = document.getElementById("runaway-btn");
    var dodgeCountEl = document.getElementById("dodge-count");
    var tauntEl = document.getElementById("catch-taunt");

    if (!arena || !btn) return;

    var dodges = 0;
    var lastX = -1;
    var lastY = -1;
    var caught = false;

    function dodgePointer() {
      if (caught) return;

      var pad = 12;
      var maxX = Math.max(pad, arena.clientWidth - btn.offsetWidth - pad);
      var maxY = Math.max(pad, arena.clientHeight - btn.offsetHeight - pad);

      var nextX = pad;
      var nextY = pad;
      for (var tries = 0; tries < 8; tries++) {
        nextX = Math.floor(pad + Math.random() * Math.max(1, maxX - pad));
        nextY = Math.floor(pad + Math.random() * Math.max(1, maxY - pad));
        if (Math.abs(nextX - lastX) > 60 || Math.abs(nextY - lastY) > 50) {
          break;
        }
      }

      lastX = nextX;
      lastY = nextY;
      btn.style.left = nextX + "px";
      btn.style.top = nextY + "px";

      dodges += 1;
      if (dodgeCountEl) dodgeCountEl.textContent = String(dodges);
      if (tauntEl) tauntEl.textContent = TAUNTS[(dodges - 1) % TAUNTS.length];
    }

    btn.addEventListener("mouseenter", dodgePointer);
    btn.addEventListener("pointerenter", dodgePointer);

    btn.addEventListener("click", function () {
      if (caught) return;
      caught = true;
      btn.removeEventListener("mouseenter", dodgePointer);
      btn.removeEventListener("pointerenter", dodgePointer);
      btn.textContent = "Caught!";
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-emerald");
      if (tauntEl) tauntEl.textContent = "Whoa! You outsmarted the trap!";

      if (window.AlexLab) {
        window.AlexLab.markSolved("catch-me");
      }
    });
  });
})();
