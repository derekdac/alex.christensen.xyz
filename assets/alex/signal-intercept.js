// Challenge #06: Signal Intercept
// Fetches the secret transmission JSON behind the scenes so it appears in DevTools -> Network!

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var pingBtn = document.getElementById("ping-satellite-btn");
    var statusEl = document.getElementById("signal-status");
    var form = document.getElementById("signal-form");
    var input = document.getElementById("signal-code-input");
    var feedback = document.getElementById("signal-feedback");

    if (!form || !input) return;

    var expectedCode = "";
    var pingCount = 0;

    function normalizeCode(val) {
      return String(val || "").trim().toUpperCase().replace(/\s+/g, "-");
    }

    function pingSatellite() {
      pingCount += 1;
      if (statusEl) {
        statusEl.textContent = "Pinging ORBITAL-RELAY-7 (#" + pingCount + ")...";
      }

      fetch("/assets/alex/secret-transmission.json?ping=" + Date.now(), { cache: "no-store" })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (data) {
          expectedCode = normalizeCode(data && data.access_code);
          if (statusEl) {
            statusEl.textContent = "Signal #" + pingCount + " received from " + ((data && data.station) || "orbit") + " (hidden from screen)";
          }
        })
        .catch(function () {
          if (statusEl) {
            statusEl.textContent = "Signal static! Try clicking Ping Satellite again.";
          }
        });
    }

    if (pingBtn) {
      pingBtn.addEventListener("click", pingSatellite);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var guess = normalizeCode(input.value);

      if (!expectedCode) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = "feedback-banner is-error";
          feedback.textContent = "Waiting for satellite signal! Click Ping Satellite first.";
        }
        return;
      }

      if (guess && guess === expectedCode) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = "feedback-banner is-success";
          feedback.textContent = "Transmission decoded! Access code " + expectedCode + " confirmed!";
        }
        if (window.AlexLab) {
          window.AlexLab.markSolved("signal-intercept");
        }
      } else if (feedback) {
        feedback.hidden = false;
        feedback.className = "feedback-banner is-error";
        feedback.textContent = "Wrong code! Open the Network tab, click Ping Satellite, and inspect the JSON response.";
      }
    });

    pingSatellite();
  });
})();
