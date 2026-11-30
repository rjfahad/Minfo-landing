/* Minfo landing page interactions.
   Everything here is progressive enhancement: the page reads fine without it. */

(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");

  /* ---------- mobile navigation ---------- */

  function setMenu(open) {
    if (!header || !menuToggle) return;
    header.classList.toggle("nav-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    const label = menuToggle.querySelector(".sr-only");
    if (label) {
      const lang = document.documentElement.lang === "bn" ? "bn" : "en";
      label.textContent = open ? (lang === "bn" ? "মেনু বন্ধ করুন" : "Close menu") : (lang === "bn" ? "মেনু খুলুন" : "Open menu");
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });
  }

  if (siteNav) {
    siteNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  document.addEventListener("click", function (event) {
    if (!header || !header.classList.contains("nav-open")) return;
    if (!header.contains(event.target)) setMenu(false);
  });

  /* ---------- header state on scroll ---------- */

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- variant demo ---------- */

  const variantOptions = document.querySelectorAll(".variant-option");
  const variantPrice = document.getElementById("variant-price");
  const variantSub = document.getElementById("variant-sub");
  const variantDelta = document.getElementById("variant-delta");

  variantOptions.forEach(function (option) {
    option.addEventListener("click", function () {
      variantOptions.forEach(function (other) {
        other.classList.remove("is-selected");
        other.setAttribute("aria-pressed", "false");
      });
      option.classList.add("is-selected");
      option.setAttribute("aria-pressed", "true");

      if (variantPrice) {
        variantPrice.textContent = option.dataset.price;
        variantPrice.classList.remove("is-updating");
        /* restart the small price animation */
        void variantPrice.offsetWidth;
        variantPrice.classList.add("is-updating");
      }
      if (variantSub) variantSub.textContent = option.dataset.sub;
      if (variantDelta) {
        variantDelta.textContent = option.dataset.delta;
        variantDelta.classList.remove("down", "up", "flat");
        variantDelta.classList.add(option.dataset.direction || "flat");
      }
    });
  });

  if (variantPrice) {
    variantPrice.addEventListener("animationend", function () {
      variantPrice.classList.remove("is-updating");
    });
  }

  /* ---------- app screen tabs ---------- */

  const tabs = Array.from(document.querySelectorAll(".screen-tab"));
  const screens = Array.from(document.querySelectorAll(".app-screen"));
  const demoPhone = document.getElementById("demo-phone");

  function showScreen(name) {
    screens.forEach(function (screen) {
      const active = screen.dataset.screen === name;
      screen.hidden = !active;
      screen.classList.toggle("is-active", active);
    });
    tabs.forEach(function (tab) {
      const active = tab.dataset.target === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    if (demoPhone) demoPhone.dataset.activeScreen = name;
  }

  showScreen("watchlist");

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      showScreen(tab.dataset.target);
    });

    tab.addEventListener("keydown", function (event) {
      let next = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        next = tabs[(index + 1) % tabs.length];
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        next = tabs[(index - 1 + tabs.length) % tabs.length];
      } else if (event.key === "Home") {
        next = tabs[0];
      } else if (event.key === "End") {
        next = tabs[tabs.length - 1];
      }
      if (next) {
        event.preventDefault();
        next.focus();
        showScreen(next.dataset.target);
      }
    });
  });

  /* ---------- language + theme ---------- */

  const siteLangButtons = Array.from(document.querySelectorAll("[data-site-lang]"));
  const demoLangButtons = Array.from(document.querySelectorAll("[data-lang]"));
  const themeButtons = Array.from(document.querySelectorAll("[data-theme]"));

  function setPressed(group, activeButton) {
    group.forEach(function (button) {
      const active = button === activeButton;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  const i18nMeta = {
    en: {
      title: "Minfo — Track Android phone prices in Bangladesh",
      description: "Minfo checks Android phone prices in Bangladesh once a day. Track a specific model or variant, compare official and unofficial prices, and get notified when prices change."
    },
    bn: {
      title: "Minfo — বাংলাদেশের অ্যান্ড্রয়েড ফোনের দাম ট্র্যাক করুন",
      description: "Minfo দিনে একবার বাংলাদেশের অ্যান্ড্রয়েড ফোনের দাম চেক করে। নির্দিষ্ট মডেল বা ভ্যারিয়েন্ট ট্র্যাক করুন, Official আর Unofficial দাম তুলনা করুন, আর দাম বদলালে নোটিফিকেশন পান।"
    }
  };

  function applyLanguage(lang) {
    const bn = lang === "bn";
    document.documentElement.lang = bn ? "bn" : "en";
    const meta = i18nMeta[bn ? "bn" : "en"];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);
    document.querySelectorAll("[data-en][data-bn]").forEach(function (node) {
      const value = bn ? node.dataset.bn : node.dataset.en;
      node.innerHTML = value;
    });
    if (demoPhone) demoPhone.setAttribute("lang", bn ? "bn" : "en");
    document.querySelectorAll(".app-date").forEach(function (node) {
      node.textContent = bn ? "সোমবার, ৩০ নভেম্বর" : "MONDAY, 30 NOVEMBER";
    });
    siteLangButtons.forEach(function (btn) {
      const active = btn.dataset.siteLang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    demoLangButtons.forEach(function (btn) {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    if (menuToggle) {
      const open = header && header.classList.contains("nav-open");
      const label = menuToggle.querySelector(".sr-only");
      if (label) label.textContent = open ? (bn ? "মেনু বন্ধ করুন" : "Close menu") : (bn ? "মেনু খুলুন" : "Open menu");
    }
  }

  siteLangButtons.forEach(function (button) {
    button.addEventListener("click", function () { applyLanguage(button.dataset.siteLang); });
  });
  demoLangButtons.forEach(function (button) {
    button.addEventListener("click", function () { applyLanguage(button.dataset.lang); });
  });

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      if (demoPhone) demoPhone.classList.toggle("dark", button.dataset.theme === "dark");
      setPressed(Array.from(themeButtons), button);
    });
  });

  /* ---------- FAQ: one open at a time ---------- */

  const faqItems = Array.from(document.querySelectorAll(".faq details"));
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

})();
