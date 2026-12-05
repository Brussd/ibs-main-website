/* Integrated Benefit Systems
   Mobile menu. */
(function () {
  "use strict";

  /* --- Mobile menu (phone widths; the button is hidden above 767px) --- */
  var header = document.querySelector(".site-header");
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");

  if (header && toggle && nav) {
    var setOpen = function (open) {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!header.classList.contains("is-open"));
    });

    // Close first, then let the link navigate / scroll.
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (e) {
      if (!header.classList.contains("is-open")) return;
      if (!header.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Leaving phone width with the panel open would strand the class.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 767 && header.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }
})();
