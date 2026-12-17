// Challenge #10: The Regenerating Shield
// Watches #boss-arena for removed nodes (childList ONLY, not style/attribute changes!).

(function () {
  var regenCount = 0;
  var defeated = false;

  function buildForcefield(count) {
    var overlay = document.createElement("div");
    overlay.id = "forcefield-overlay";
    overlay.className = "forcefield-overlay";

    var badge = document.createElement("span");
    badge.id = "regen-badge";
    badge.className = "regen-badge";
    badge.textContent = "BOSS FORCEFIELD ACTIVE · REGENERATED " + count + "x";

    var heading = document.createElement("h2");
    heading.textContent = "Nice Try, Hacker!";

    var taunt = document.createElement("p");
    taunt.id = "regen-taunt";
    if (count === 1) {
      taunt.textContent = "Haha! Grew right back! You can't get rid of me that easily!";
    } else if (count === 2) {
      taunt.textContent = "Regenerated 2 times! Deleting me won't work!";
    } else {
      taunt.textContent = "Regenerated " + count + " times! Wait... what if you DON'T delete me, and find another way to make me invisible?";
    }

    overlay.appendChild(badge);
    overlay.appendChild(heading);
    overlay.appendChild(taunt);
    return overlay;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var arena = document.getElementById("boss-arena");
    var trophyBtn = document.getElementById("boss-trophy-btn");
    var reactorText = document.getElementById("boss-reactor-text");

    if (!arena || !trophyBtn) return;

    window.shieldObserver = new MutationObserver(function () {
      if (defeated) return;
      if (!document.getElementById("forcefield-overlay")) {
        regenCount += 1;
        arena.appendChild(buildForcefield(regenCount));
      }
    });

    // Observe childList ONLY so CSS display: none / visibility: hidden / pointer-events: none works cleanly!
    window.shieldObserver.observe(arena, { childList: true });

    trophyBtn.addEventListener("click", function () {
      if (defeated) return;
      defeated = true;

      if (window.shieldObserver) {
        window.shieldObserver.disconnect();
      }

      var shield = document.getElementById("forcefield-overlay");
      if (shield && shield.parentNode) {
        shield.parentNode.removeChild(shield);
      }

      arena.style.background = "var(--lab-emerald-soft)";
      arena.style.borderColor = "var(--lab-emerald)";
      if (reactorText) {
        reactorText.textContent = "REACTOR DEACTIVATED! Boss shield bypassed cleanly!";
      }
      trophyBtn.textContent = "Reactor Deactivated!";
      trophyBtn.classList.remove("btn-primary");
      trophyBtn.classList.add("btn-emerald");

      if (window.AlexLab) {
        window.AlexLab.markSolved("regenerating-shield");
      }
    });
  });
})();
