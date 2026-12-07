/* Keeps the address bar tidy: no ".html" and no "#section" endings. */
(function () {
  "use strict";
  if (window.location.protocol === "file:") return;

  function tidy() {
    var path = window.location.pathname.replace(/index(\.html)?$/, "").replace(/\.html$/, "");
    window.history.replaceState(window.history.state, "", path + window.location.search);
  }

  /* links to a section on the same page scroll there without changing the address */
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var id = link.getAttribute("href").slice(1);
    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView();
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    tidy();
  });

  /* arriving from another page: let the browser reach the section first, then tidy */
  window.addEventListener("load", function () { window.setTimeout(tidy, 600); });
})();
