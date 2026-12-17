(function () {
  "use strict";

  var ANSWERS = {
    code1: "TURBO",
    code2: "PENGUIN",
    code3: "ROCKET42"
  };

  document.addEventListener("DOMContentLoaded", function () {
    var lockedCode = document.getElementById("locked-code");
    if (lockedCode) {
      lockedCode.value = ANSWERS.code3;
    }

    var form = document.getElementById("decoder-form");
    var input1 = document.getElementById("code-1");
    var input2 = document.getElementById("code-2");
    var input3 = document.getElementById("code-3");
    var feedback = document.getElementById("decoder-feedback");

    if (!form || !input1 || !input2 || !input3) return;

    function normalize(val) {
      return String(val || "").trim().toUpperCase();
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var ok1 = normalize(input1.value) === ANSWERS.code1;
      var ok2 = normalize(input2.value) === ANSWERS.code2;
      var ok3 = normalize(input3.value) === ANSWERS.code3;

      input1.classList.toggle("is-right", ok1);
      input1.classList.toggle("is-wrong", !ok1);
      input2.classList.toggle("is-right", ok2);
      input2.classList.toggle("is-wrong", !ok2);
      input3.classList.toggle("is-right", ok3);
      input3.classList.toggle("is-wrong", !ok3);

      var correctCount = (ok1 ? 1 : 0) + (ok2 ? 1 : 0) + (ok3 ? 1 : 0);

      if (feedback) {
        feedback.hidden = false;
        if (correctCount === 3) {
          feedback.className = "feedback-banner is-success";
          feedback.textContent = "All 3 secret words matched! Decoding complete!";
        } else {
          feedback.className = "feedback-banner is-error";
          feedback.textContent = correctCount + " of 3 clues matched. Green boxes are right, red boxes still need inspecting!";
        }
      }

      if (correctCount === 3 && window.AlexLab) {
        window.AlexLab.markSolved("invisible-ink");
      }
    });
  });
})();
