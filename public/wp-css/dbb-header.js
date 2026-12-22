/* ID@Xbox page: behaviour for the home-site header that the plugin puts at the
   top of the page. This is a copy of the two small inline scripts on the home
   site (light/dark button, tap-to-open dropdowns). Loaded by
   public/wp-content/mu-plugins/dbb-idatxbox-style.php on the ID@Xbox page only.
   The early "which theme" script is printed by the plugin itself, in <head>. */

(function () {
  var STORAGE_KEY = "dbb-theme";
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;
  function labelFor(theme) {
    return theme === "light" ? "Switch to dark theme" : "Switch to light theme";
  }
  btn.setAttribute("aria-label", labelFor(root.getAttribute("data-theme") === "light" ? "light" : "dark"));
  btn.addEventListener("click", function () {
    var current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    var next = current === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    btn.setAttribute("aria-label", labelFor(next));
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      /* no localStorage available: theme still works for this page view */
    }
  });
})();

(function () {
  // Hover/focus already opens a submenu via CSS on devices that have a real
  // hover state; this adds click-to-toggle for touch. Closes on outside click
  // and on Escape, and only one submenu is open at a time.
  var items = document.querySelectorAll(".site-header .nav-item.has-submenu");
  function closeAll(except) {
    items.forEach(function (item) {
      if (item !== except) {
        item.classList.remove("is-open");
        var btn = item.querySelector(".submenu-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  }
  items.forEach(function (item) {
    var btn = item.querySelector(".submenu-toggle");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = item.classList.contains("is-open");
      closeAll(item);
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });
  document.addEventListener("click", function () {
    closeAll(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll(null);
  });
})();
