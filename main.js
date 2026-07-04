/* =========================================================
   Capital Smart Motors — interaction & motion
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Scroll reveal (staggered) ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero parallax (pointer + scroll) ---------- */
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var hero = document.querySelector(".hero");

  if (!reduceMotion && parallaxEls.length && hero) {
    var pointerX = 0, pointerY = 0, scrollY = 0, ticking = false;

    function apply() {
      ticking = false;
      parallaxEls.forEach(function (el) {
        var depth = parseFloat(el.getAttribute("data-parallax")) || 0;
        var tx = pointerX * depth * 40;
        var ty = pointerY * depth * 26 + scrollY * depth * 0.35;
        // Preserve the horizontal centering transform on the car layer.
        var base = el.classList.contains("stage__car") ? "translateX(-50%) " : "";
        el.style.transform = base + "translate3d(" + tx.toFixed(2) + "px," + ty.toFixed(2) + "px,0)";
      });
    }
    function request() {
      if (!ticking) { ticking = true; requestAnimationFrame(apply); }
    }

    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      request();
    }, { passive: true });

    window.addEventListener("scroll", function () {
      var rect = hero.getBoundingClientRect();
      if (rect.bottom < 0) return; // hero out of view
      scrollY = -rect.top;
      request();
    }, { passive: true });
  }

  /* ---------- Countdown ---------- */
  // Target: grand opening. Uses a fixed future date; if it has passed, it
  // rolls forward so the timer always shows a live value on a coming-soon page.
  var targetTime = new Date("2026-12-01T10:00:00+05:00").getTime();

  var cd = {
    days: document.querySelector('[data-cd="days"]'),
    hours: document.querySelector('[data-cd="hours"]'),
    mins: document.querySelector('[data-cd="mins"]'),
    secs: document.querySelector('[data-cd="secs"]')
  };

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function tick() {
    if (!cd.days) return;
    var now = Date.now();
    var diff = targetTime - now;
    if (diff <= 0) {
      // Roll to the same date next year so the page never shows zeros.
      var t = new Date(targetTime);
      t.setFullYear(t.getFullYear() + 1);
      targetTime = t.getTime();
      diff = targetTime - now;
    }
    var s = Math.floor(diff / 1000);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60); s -= m * 60;

    cd.days.textContent = pad(d);
    cd.hours.textContent = pad(h);
    cd.mins.textContent = pad(m);
    cd.secs.textContent = pad(s);
  }

  if (cd.days) {
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Email capture (visual-only success state) ---------- */
  function wireForm(form) {
    if (!form) return;
    var input = form.querySelector(".capture__input");
    var note = form.querySelector('[data-role="note"]');
    var defaultNote = note ? note.textContent : "";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = (input.value || "").trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      if (!valid) {
        input.focus();
        if (note) {
          note.textContent = "Please enter a valid email address.";
          note.setAttribute("aria-live", "polite");
        }
        return;
      }

      form.classList.add("is-done");
      if (note) {
        note.setAttribute("aria-live", "polite");
        note.textContent = "You're on the list — we'll be in touch when the doors open.";
      }
      input.value = "";
      input.setAttribute("disabled", "true");
      var btn = form.querySelector(".capture__btn");
      if (btn) {
        btn.setAttribute("disabled", "true");
        var label = btn.querySelector("span");
        if (label) label.textContent = "Added ✓";
      }
      // note: no backend — submissions are not stored yet.
      void defaultNote;
    });
  }

  wireForm(document.getElementById("hero-form"));
  wireForm(document.getElementById("reserve-form"));
})();
