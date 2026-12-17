// Challenge #07: The Time Freeze
// Hey Alex! Look right here in the Sources tab:
// `secondsLeft` tracks how many seconds remain on the 24-hour lock.
// `unlockVault()` opens the time vault immediately when time hits 0.

window.secondsLeft = 86400; // 24 hours * 60 minutes * 60 seconds

(function () {
  var unlocked = false;
  var timerId = null;

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function formatDuration(totalSeconds) {
    var s = Math.max(0, Math.floor(totalSeconds));
    var hours = Math.floor(s / 3600);
    var mins = Math.floor((s % 3600) / 60);
    var secs = s % 60;
    return pad2(hours) + ":" + pad2(mins) + ":" + pad2(secs);
  }

  function renderClock() {
    var digitsEl = document.getElementById("clock-digits");
    if (digitsEl) {
      digitsEl.textContent = formatDuration(window.secondsLeft);
    }
  }

  window.unlockVault = function () {
    if (unlocked) return;
    unlocked = true;
    window.secondsLeft = 0;

    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }

    var panel = document.getElementById("clock-panel");
    var digitsEl = document.getElementById("clock-digits");
    var statusEl = document.getElementById("clock-status");

    if (panel) panel.classList.add("is-unlocked");
    if (digitsEl) digitsEl.textContent = "00:00:00";
    if (statusEl) statusEl.textContent = "TIME VAULT UNLOCKED! Welcome back from the future!";

    if (window.AlexLab) {
      window.AlexLab.markSolved("time-freeze");
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    renderClock();

    // Tick every 250ms and decrement 1 second every 4 ticks so changing `secondsLeft = 0` feels snappy!
    var tickCount = 0;
    timerId = setInterval(function () {
      if (unlocked) return;

      if (Number(window.secondsLeft) <= 0) {
        window.unlockVault();
        return;
      }

      tickCount += 1;
      if (tickCount % 4 === 0) {
        window.secondsLeft = Math.max(0, Number(window.secondsLeft) - 1);
      }

      renderClock();

      if (Number(window.secondsLeft) <= 0) {
        window.unlockVault();
      }
    }, 250);
  });
})();
