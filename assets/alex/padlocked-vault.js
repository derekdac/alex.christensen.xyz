(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var claimBtn = document.getElementById("claim-btn");
    var vaultBox = document.getElementById("vault-box");
    var statusText = document.getElementById("vault-status-text");

    if (!claimBtn) return;

    claimBtn.addEventListener("click", function () {
      if (claimBtn.disabled) return;
      if (vaultBox) vaultBox.classList.add("is-open");
      if (statusText) statusText.textContent = "VAULT OPENED! Golden circuit board claimed!";
      claimBtn.textContent = "Vault Unlocked!";
      if (window.AlexLab) {
        window.AlexLab.markSolved("padlocked-vault");
      }
    });
  });
})();
