(function () {
  var STORAGE_KEY = "ruhlmann-lang";
  var header = document.querySelector(".site-header");
  var menuToggle = document.querySelector(".menu-toggle");
  var langButtons = document.querySelectorAll(".lang-switch button");

  var subjects = {
    fr: "Demande d'audit de stock à distance — Ruhlmann Consulting",
    en: "Remote stock audit request — Ruhlmann Consulting",
  };

  var bodies = {
    fr: "Bonjour,\n\nJe souhaite préciser le périmètre d'un audit de stock à distance, ou envoyer un export d'exemple.\n\nContexte (ERP / WMS / 3PL / Excel) :\n",
    en: "Hello,\n\nI would like to request the scope of a remote stock audit, or send a sample export.\n\nContext (ERP / WMS / 3PL / Excel):\n",
  };

  var titles = {
    fr: "RUHLMANN CONSULTING — Audit de stock à distance",
    en: "RUHLMANN CONSULTING — Remote Stock Audit",
  };

  var descriptions = {
    fr: "Audit de stock à distance à prix fixe, à partir de vos exports ERP, WMS, 3PL ou Excel. Ruhlmann Consulting, Jérémie Ruhlmann.",
    en: "Fixed-price remote stock audit based on your existing ERP, WMS, 3PL, or Excel exports. Ruhlmann Consulting, Jérémie Ruhlmann.",
  };

  function mailto(lang) {
    return (
      "mailto:jeremieruhlmann@gmail.com?subject=" +
      encodeURIComponent(subjects[lang]) +
      "&body=" +
      encodeURIComponent(bodies[lang])
    );
  }

  function setLang(lang, persist) {
    if (lang !== "fr" && lang !== "en") lang = "fr";

    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    document.title = titles[lang];

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", descriptions[lang]);

    document.querySelectorAll(".i18n-fr").forEach(function (el) {
      el.hidden = lang !== "fr";
    });
    document.querySelectorAll(".i18n-en").forEach(function (el) {
      el.hidden = lang !== "en";
    });

    document.querySelectorAll("[data-mailto]").forEach(function (el) {
      el.setAttribute("href", mailto(lang));
    });

    langButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    if (menuToggle) {
      menuToggle.setAttribute(
        "aria-label",
        lang === "fr" ? "Ouvrir le menu" : "Open menu"
      );
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url);
    }
  }

  function initialLang() {
    var params = new URLSearchParams(window.location.search);
    var fromQuery = params.get("lang");
    if (fromQuery === "fr" || fromQuery === "en") return fromQuery;
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "fr" || stored === "en") return stored;
    } catch (e) {}
    return "fr";
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang"), true);
    });
  });

  if (menuToggle && header) {
    menuToggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    header.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  setLang(initialLang(), false);
})();
