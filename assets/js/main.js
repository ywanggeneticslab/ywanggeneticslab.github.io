/* Wang Lab — mobile menu. The current page is marked in the HTML with aria-current="page". */
(function () {
  "use strict";

  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  // Single path for closing, so `.open` and aria-expanded never desync.
  function closeMenu() {
    if (!menu.classList.contains("open")) return;
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function (e) {
    e.stopPropagation(); // don't let the document handler immediately re-close it
    var open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Close after following a link (matters for same-page anchors).
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeMenu();
  });

  // Escape closes the menu and returns focus to the toggle.
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Escape" || e.key === "Esc") && menu.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });

  // Click outside closes the menu.
  document.addEventListener("click", function (e) {
    if (menu.classList.contains("open") && !menu.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  });
})();
