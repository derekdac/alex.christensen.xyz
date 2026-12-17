// Challenge #07: The Glass Lockbox
// Welcome to the Sources tab, Alex!
// Because this runs in the browser, you can read every single line right here:

window.checkSecretPassword = function (guess) {
  // Secret passphrase assembled from three silly pieces:
  const partA = "galactic";
  const partB = "ninja";
  const partC = "waffle";

  const secretPhrase = partA + "-" + partB + "-" + partC;
  const cleaned = String(guess || "").trim().toLowerCase().replace(/\s+/g, "-");

  return cleaned === secretPhrase;
};

window.openLockbox = function () {
  var feedback = document.getElementById("lockbox-feedback");
  if (feedback) {
    feedback.hidden = false;
    feedback.className = "feedback-banner is-success";
    feedback.textContent = "Glass lockbox swung wide open! Passphrase accepted!";
  }
  if (window.AlexLab) {
    window.AlexLab.markSolved("source-secret");
  }
};

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("lockbox-form");
  var input = document.getElementById("lockbox-input");
  var feedback = document.getElementById("lockbox-feedback");

  if (!form || !input) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (window.checkSecretPassword(input.value)) {
      window.openLockbox();
    } else if (feedback) {
      feedback.hidden = false;
      feedback.className = "feedback-banner is-error";
      feedback.textContent = "Access Denied! Have you looked at this page's JavaScript files in the Sources tab?";
    }
  });
});
