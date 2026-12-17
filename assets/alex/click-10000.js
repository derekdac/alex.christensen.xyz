// Challenge #08: Clickocalypse 10,000
// Hint: Try inspecting these global variables in the DevTools Console!

window.clicks = 0;
window.GOAL = 10000;

(function () {
  var solved = false;
  var renderScheduled = false;
  var pollId = null;

  function milestoneText(count) {
    if (count >= window.GOAL) return "CLICKOCALYPSE COMPLETE! Arcade unlocked!";
    if (count >= 5000) return "Halfway there! Is your mouse smoking yet?";
    if (count >= 100) return "Only " + (window.GOAL - count).toLocaleString() + " left. Surely there's a faster way...";
    if (count >= 10) return "Nice start! At this speed, you'll finish tomorrow.";
    if (count >= 1) return "Keep going... or open the Console tab!";
    return "Only 10,000 more to go. Better get clicking!";
  }

  function render() {
    renderScheduled = false;
    var countEl = document.getElementById("clicker-count");
    var barEl = document.getElementById("clicker-bar");
    var msgEl = document.getElementById("clicker-milestone");
    var btn = document.getElementById("click-btn");

    var current = Math.max(0, Number(window.clicks) || 0);
    var pct = Math.min(100, (current / window.GOAL) * 100);

    if (countEl) countEl.textContent = current.toLocaleString();
    if (barEl) barEl.style.width = pct.toFixed(1) + "%";
    if (msgEl) msgEl.textContent = milestoneText(current);

    if (!solved && current >= window.GOAL) {
      solved = true;
      if (pollId !== null) {
        clearInterval(pollId);
        pollId = null;
      }
      if (btn) {
        btn.textContent = "10,000 Reached!";
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-emerald");
      }
      if (window.AlexLab) {
        window.AlexLab.markSolved("click-10000");
      }
    }
  }

  function scheduleRender() {
    if (renderScheduled) return;
    renderScheduled = true;
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(render);
    } else {
      setTimeout(render, 0);
    }
  }

  window.addClick = function () {
    if (solved) return;
    window.clicks += 1;
    if (window.clicks >= window.GOAL) {
      render();
    } else {
      scheduleRender();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    console.log("%cCLICKOCALYPSE READY — clicks = " + window.clicks + " / " + window.GOAL, "color:#00ff88;font-weight:bold;");
    console.log("Tip: Try typing clicks in the Console below!");

    var btn = document.getElementById("click-btn");
    if (btn) {
      btn.addEventListener("click", window.addClick);
    }

    render();

    // Sync UI if Alex changes `clicks` directly in the Console
    pollId = setInterval(function () {
      if (!solved) {
        render();
      }
    }, 250);
  });
})();
