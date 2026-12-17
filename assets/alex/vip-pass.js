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
      if (document.cookie.indexOf("alex_role=") === -1) {
        document.cookie = "alex_role=kid; path=/vip-pass";
      }
    } catch (err) {
      // Ignore storage errors
    }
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

    var victoryTriggered = false;

    function checkVip(shouldCelebrate) {
      var adminRaw = "";
      var coinsRaw = "";
      try {
        adminRaw = localStorage.getItem("isAdmin");
        coinsRaw = localStorage.getItem("vipCoins");
      } catch (err) {
        adminRaw = null;
        coinsRaw = null;
      }

      var adminOk = adminRaw === "true";
      var coinsNum = Number(coinsRaw);
      var coinsOk = coinsRaw !== null && coinsRaw !== "" && !isNaN(coinsNum) && coinsNum >= 1000;

      if (valAdminEl) valAdminEl.textContent = adminRaw === null ? "(missing)" : adminRaw;
      if (valCoinsEl) valCoinsEl.textContent = coinsRaw === null ? "(missing)" : coinsRaw;

      if (cardAdmin) cardAdmin.classList.toggle("is-pass", adminOk);
      if (cardCoins) cardCoins.classList.toggle("is-pass", coinsOk);

      if (adminOk && coinsOk) {
        if (rope) rope.classList.add("is-open");
        if (headline) headline.textContent = "VIP Access Granted!";
        if (subline) subline.textContent = "Step right past the velvet rope, High-Roller Admin!";
        if (!victoryTriggered && shouldCelebrate !== false) {
          victoryTriggered = true;
          if (window.AlexLab) {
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

    checkVip(true);
    setInterval(function () {
      if (!victoryTriggered) {
        checkVip(true);
      }
    }, 800);
  });
})();
