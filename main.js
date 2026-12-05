/* Integrated Benefit Systems
   Mobile menu, scroll reveals, placeholder form handling. */
(function () {
  "use strict";

  /* --- Placeholder form (to be replaced by a GoHighLevel embed) --- */
  Array.prototype.forEach.call(document.querySelectorAll("form"), function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  });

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

  /* --- 8.7 Scroll reveals --- */
  if (!("IntersectionObserver" in window)) return;

  try {
    // Section reveal
    var blocks = document.querySelectorAll("section:not(#top) > div, footer > div");
    var sectionObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });

    Array.prototype.forEach.call(blocks, function (el) {
      el.classList.add("reveal");
      sectionObserver.observe(el);
    });

    // Card reveal
    var tiles = document.querySelectorAll("section:not(#top) .tile");
    var tileObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("wait");
          entry.target.classList.add("go");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    Array.prototype.forEach.call(tiles, function (el) {
      el.classList.add("wait");
      tileObserver.observe(el);
    });
  } catch (err) {
    // If anything fails, make sure nothing stays hidden.
    Array.prototype.forEach.call(
      document.querySelectorAll(".reveal, .wait"),
      function (el) { el.classList.remove("reveal", "wait"); }
    );
  }
})();
