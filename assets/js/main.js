/* Wang Lab — nav interactions (mobile menu, active-link highlight) */
(function () {
  "use strict";

  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");

  // Single path for closing, so `.open` and aria-expanded can never desync.
  function closeMenu() {
    if (!menu || !menu.classList.contains("open")) return;
    menu.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && menu) {
    // Mobile hamburger open/close
    toggle.addEventListener("click", function (e) {
      e.stopPropagation(); // don't let the document handler immediately re-close it
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close after tapping a link (mobile)
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });

    // Close on Escape, returning focus to the control that opened the menu
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && menu.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });

    // Close on a click anywhere outside the menu and its toggle
    document.addEventListener("click", function (e) {
      if (!menu.classList.contains("open")) return;
      if (!menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });
  }

  // Highlight the nav link for the section currently in view
  var links = Array.prototype.slice.call(menu ? menu.querySelectorAll("a") : []);
  var sections = links
    .map(function (a) {
      var id = a.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    // A section is "current" once its top has scrolled above this line (45% down the
    // viewport). Because the sections are contiguous, exactly one qualifies as the
    // last to have crossed it — so there is never a tie to break, and the result is
    // identical scrolling up or down through the same position.
    var LINE_RATIO = 0.45;
    var activeId = null;

    function setActive(id) {
      if (id === activeId) return;
      activeId = id;
      links.forEach(function (a) {
        var on = a.getAttribute("href") === id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }

    function pickActive() {
      var line = window.innerHeight * LINE_RATIO;
      var winner = null;
      var winnerTop = -Infinity;
      sections.forEach(function (s) {
        var top = s.getBoundingClientRect().top;
        if (top <= line && top > winnerTop) {
          winnerTop = top;
          winner = s;
        }
      });
      // Nothing has crossed the line yet (very top of the page): fall back to the first.
      setActive("#" + (winner || sections[0]).id);
    }

    // The observer is only a cheap trigger: it fires exactly when a section boundary
    // crosses the detection band, which is exactly when the winner can change. The
    // decision itself is made from geometry above.
    var observer = new IntersectionObserver(pickActive, {
      rootMargin: "-45% 0px -50% 0px",
      threshold: 0
    });
    sections.forEach(function (s) { observer.observe(s); });

    // innerHeight changes move the line, so recompute on resize.
    window.addEventListener("resize", pickActive);
    pickActive();
  }
})();
