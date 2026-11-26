(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("catla-lang"); } catch (e) {}
  var lang = stored === "ru" || stored === "en" ? stored : "en";
  setLang(lang);

  document.querySelectorAll(".lang [data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-set-lang"));
    });
  });

  function setLang(next) {
    lang = next === "ru" ? "ru" : "en";
    root.setAttribute("lang", lang);
    root.setAttribute("data-lang", lang);
    try { localStorage.setItem("catla-lang", lang); } catch (e) {}
    document.querySelectorAll(".lang [data-set-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
