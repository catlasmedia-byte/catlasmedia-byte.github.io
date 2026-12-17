(function () {
  var root = document.documentElement;
  var LANGS = ["en", "ru", "es", "pt", "de", "fr", "ro"];
  var HTML_LANG = { pt: "pt-BR" };
  var KEY = "catla-lang";
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  // First visit is always English; other languages only via the switcher.
  var lang = LANGS.indexOf(stored) >= 0 ? stored : "en";
  var selects = document.querySelectorAll("[data-lang-select]");
  setLang(lang);

  selects.forEach(function (sel) {
    sel.addEventListener("change", function () {
      setLang(sel.value);
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    });
  });

  function setLang(next) {
    lang = LANGS.indexOf(next) >= 0 ? next : "en";
    root.setAttribute("lang", HTML_LANG[lang] || lang);
    root.setAttribute("data-lang", lang);
    selects.forEach(function (sel) { sel.value = lang; });
  }

  // Google Play: on Android open the Play Store app directly (works from
  // in-app browsers such as Instagram); elsewhere keep the plain https link.
  var PKG = "com.catla.zodiacshards";
  var isAndroid = /Android/i.test(navigator.userAgent || "");
  if (isAndroid) {
    document.querySelectorAll("a[data-play-link]").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        var web = a.href;
        var intent = "intent://details?id=" + PKG +
          "#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=" +
          encodeURIComponent(web) + ";end";
        var left = false;
        var mark = function () { left = true; };
        document.addEventListener("visibilitychange", function () { if (document.hidden) mark(); });
        window.addEventListener("pagehide", mark);
        window.addEventListener("blur", mark);
        ev.preventDefault();
        window.location.href = intent;
        setTimeout(function () {
          if (!left && !document.hidden) window.location.href = web;
        }, 1600);
      });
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
