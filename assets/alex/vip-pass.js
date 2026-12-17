(function () {
  "use strict";

  function initDefaults() {
    try {
      if (localStorage.getItem("isAdmin") === null) {
        localStorage.setItem("isAdmin", "false");
      }
      if (localStorage.getItem("vipCoins") === null) {
        localStorage.setItem("vipCoins", "5");
      }
    } catch (err) {
      // Ignore storage errors
    }
  }

  function cleanValue(raw) {
    return String(raw || "").trim().replace(/^["']|["']$/g, "");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initDefaults();

    var rope = document.getElementById("velvet-rope");
    var headline = document.getElementById("vip-headline");
    var subline = document.getElementById("vip-subline");
    var cardAdmin = document.getElementById("card-is-admin");
    var cardCoins = document.getElementById("card-vip-coins");
    var valAdminEl = document.getElementById("val-is-admin");
    var valCoinsEl = document.getElementById("val-vip-coins");
    var recheckBtn = document.getElementById("recheck-vip-btn");

    var alreadySolvedOnLoad = Boolean(window.AlexLab && window.AlexLab.isSolved("vip-pass"));
    var victoryTriggered = false;
    var pollId = null;

    function checkVip(shouldCelebrate) {
      var adminRaw = null;
      var coinsRaw = null;
      try {
        adminRaw = localStorage.getItem("isAdmin");
        coinsRaw = localStorage.getItem("vipCoins");
      } catch (err) {
        adminRaw = null;
        coinsRaw = null;
      }

      var adminOk = cleanValue(adminRaw).toLowerCase() === "true";
      var coinsClean = cleanValue(coinsRaw);
      var coinsNum = Number(coinsClean);
      var coinsOk = coinsClean !== "" && !isNaN(coinsNum) && coinsNum >= 1000;

      if (valAdminEl) valAdminEl.textContent = adminRaw === null ? "(missing)" : adminRaw;
      if (valCoinsEl) valCoinsEl.textContent = coinsRaw === null ? "(missing)" : coinsRaw;

      if (cardAdmin) cardAdmin.classList.toggle("is-pass", adminOk);
      if (cardCoins) cardCoins.classList.toggle("is-pass", coinsOk);

      if (adminOk && coinsOk) {
        if (rope) rope.classList.add("is-open");
        if (headline) headline.textContent = "VIP Access Granted!";
        if (subline) subline.textContent = "Step right past the velvet rope, High-Roller Admin!";
        if (!victoryTriggered) {
          victoryTriggered = true;
          if (pollId !== null) {
            clearInterval(pollId);
            pollId = null;
          }
          if (shouldCelebrate !== false && window.AlexLab) {
            window.AlexLab.markSolved("vip-pass");
          }
        }
      } else {
        if (rope) rope.classList.remove("is-open");
        if (headline) headline.textContent = "Velvet Rope Closed";
        if (subline) subline.textContent = "Sorry kid, normal visitors stay outside the velvet rope.";
      }
    }

    if (recheckBtn) {
      recheckBtn.addEventListener("click", function () {
        checkVip(true);
      });
    }

    window.addEventListener("storage", function () {
      checkVip(true);
    });

    checkVip(!alreadySolvedOnLoad);
    if (!victoryTriggered) {
      pollId = setInterval(function () {
        if (!victoryTriggered) {
          checkVip(true);
        }
      }, 800);
    }
  });
})();
