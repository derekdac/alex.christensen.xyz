(function () {
  "use strict";

  var STORAGE_KEY = "alex_lab_solved";
  var CHALLENGE_IDS = [
    "padlocked-vault",
    "invisible-ink",
    "catch-me",
    "vip-pass",
    "one-shot-safe",
    "signal-intercept",
    "source-secret",
    "click-10000",
    "time-freeze",
    "regenerating-shield",
    "pocket-portal"
  ];

  function getSolved() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (id) {
        return CHALLENGE_IDS.indexOf(id) !== -1;
      });
    } catch (err) {
      return [];
    }
  }

  function saveSolved(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
      // Ignore storage errors if blocked
    }
  }

  function isSolved(id) {
    return getSolved().indexOf(id) !== -1;
  }

  function setBadgeCracked() {
    var badge = document.getElementById("challenge-status-badge");
    if (!badge) return;
    badge.textContent = "Cracked!";
    badge.classList.remove("is-locked");
    badge.classList.add("is-cracked");
  }

  function showVictoryCard() {
    var card = document.getElementById("victory-card");
    if (!card) return;
    card.hidden = false;
    setTimeout(function () {
      try {
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } catch (err) {
        card.scrollIntoView();
      }
    }, 80);
  }

  function launchConfetti() {
    var canvas = document.getElementById("confetti-canvas");
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    var ctx = canvas.getContext("2d");
    var width = (canvas.width = window.innerWidth);
    var height = (canvas.height = window.innerHeight);
    var colors = ["#00ff88", "#00e5ff", "#ffb833", "#ff4d6d", "#a3ff12", "#e4fce9"];
    var pieces = [];
    var count = 110;

    for (var i = 0; i < count; i++) {
      pieces.push({
        x: Math.random() * width,
        y: -20 - Math.random() * height * 0.35,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 5,
        vy: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length]
      });
    }

    var frame = 0;
    var maxFrames = 140;

    function step() {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      var alpha = frame > 100 ? Math.max(0, 1 - (frame - 100) / 40) : 1;
      ctx.globalAlpha = alpha;

      for (var i = 0; i < pieces.length; i++) {
        var p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.rot += p.vRot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      ctx.globalAlpha = 1;

      if (frame < maxFrames) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }

    requestAnimationFrame(step);
  }

  function markSolved(id) {
    if (CHALLENGE_IDS.indexOf(id) === -1) return;
    var list = getSolved();
    if (list.indexOf(id) === -1) {
      list.push(id);
      saveSolved(list);
    }
    setBadgeCracked();
    showVictoryCard();
    launchConfetti();
  }

  function clearLegacyCookies() {
    document.cookie = "alex_role=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/vip-pass";
    document.cookie = "alex_role=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/vip-pass/";
    document.cookie = "alex_role=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  }

  function resetChallenge(id) {
    try {
      var list = getSolved().filter(function (item) {
        return item !== id;
      });
      saveSolved(list);

      if (id === "vip-pass") {
        localStorage.removeItem("isAdmin");
        localStorage.removeItem("vipCoins");
        clearLegacyCookies();
      } else if (id === "one-shot-safe") {
        localStorage.removeItem("oneShotLockedOut");
        sessionStorage.removeItem("oneShotSawCode");
      }
    } catch (err) {
      // Ignore storage errors
    }
    window.location.reload();
  }

  function resetAll() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem("isAdmin");
      localStorage.removeItem("vipCoins");
      localStorage.removeItem("oneShotLockedOut");
      sessionStorage.removeItem("oneShotSawCode");
      clearLegacyCookies();
    } catch (err) {
      // Ignore storage errors
    }
    window.location.reload();
  }

  function initHints() {
    var btn1 = document.getElementById("hint-btn-1");
    var btn2 = document.getElementById("hint-btn-2");
    var box1 = document.getElementById("hint-box-1");
    var box2 = document.getElementById("hint-box-2");

    if (btn1 && box1) {
      btn1.addEventListener("click", function () {
        box1.hidden = false;
        btn1.textContent = "Hint #1 Shown";
        btn1.disabled = true;
        if (btn2) btn2.hidden = false;
      });
    }

    if (btn2 && box2) {
      btn2.addEventListener("click", function () {
        box2.hidden = false;
        btn2.textContent = "Hint #2 Shown";
        btn2.disabled = true;
      });
    }
  }

  function initChallengePage(challengeId) {
    if (isSolved(challengeId)) {
      setBadgeCracked();
      var showBtn = document.getElementById("show-victory-btn");
      if (showBtn) {
        showBtn.hidden = false;
        showBtn.addEventListener("click", function () {
          showVictoryCard();
        });
      }
    }

    var resetBtn = document.getElementById("reset-challenge-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        resetChallenge(challengeId);
      });
    }
  }

  function initHubPage() {
    var solved = getSolved();
    var total = CHALLENGE_IDS.length;
    var count = solved.length;
    var pct = Math.round((count / total) * 100);

    var pill = document.getElementById("hub-progress-pill");
    if (pill) {
      pill.textContent = count + " / " + total + " Cracked";
      if (count === total) {
        pill.classList.add("is-complete");
      }
    }

    var countText = document.getElementById("hub-progress-count");
    if (countText) {
      countText.textContent = count + " / " + total + " Cracked";
    }

    var barFill = document.getElementById("hub-progress-fill");
    if (barFill) {
      barFill.style.width = pct + "%";
    }

    var cards = document.querySelectorAll("[data-challenge]");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var cid = card.getAttribute("data-challenge");
      var stamp = card.querySelector(".card-status");
      if (solved.indexOf(cid) !== -1) {
        card.classList.add("is-solved");
        if (stamp) stamp.textContent = "CRACKED";
      }
    }

    var finale = document.getElementById("grand-finale");
    if (finale && count === total) {
      finale.hidden = false;
      var celebrateBtn = document.getElementById("celebrate-again-btn");
      if (celebrateBtn) {
        celebrateBtn.addEventListener("click", launchConfetti);
      }
    }

    var resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (window.confirm("Reset all challenge progress and start fresh from 0 / 11?")) {
          resetAll();
        }
      });
    }
  }

  window.AlexLab = {
    STORAGE_KEY: STORAGE_KEY,
    CHALLENGE_IDS: CHALLENGE_IDS.slice(),
    getSolved: getSolved,
    isSolved: isSolved,
    markSolved: markSolved,
    resetChallenge: resetChallenge,
    resetAll: resetAll,
    launchConfetti: launchConfetti
  };

  document.addEventListener("DOMContentLoaded", function () {
    initHints();
    var body = document.body;
    if (!body) return;
    if (body.getAttribute("data-hub") === "true") {
      initHubPage();
    }
    var challengeId = body.getAttribute("data-challenge-id");
    if (challengeId) {
      initChallengePage(challengeId);
    }
  });
})();
