import { en } from "./i18n/en.js";
import { es } from "./i18n/es.js";
import { createLightbox } from "./lightbox.js";
import { setupNavigation } from "./navigation.js";
import { renderPage } from "./render.js";

const DICTIONARIES = { en, es };
const STORAGE_KEY = "ilargi_showcase_lang";

function getInitialLanguage() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang && DICTIONARIES[urlLang]) {
    return urlLang;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && DICTIONARIES[saved]) {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return "en";
}

function updateLangButtons(lang) {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
}

function bootstrap() {
  const lightbox = createLightbox();
  let currentLang = getInitialLanguage();

  function applyLanguage(lang, persist = true) {
    if (!DICTIONARIES[lang]) return;
    currentLang = lang;
    const copy = DICTIONARIES[lang];

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Ignore storage errors
      }
      const url = new URL(window.location.href);
      if (lang === "en") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", lang);
      }
      window.history.replaceState({}, "", url);
    }

    updateLangButtons(lang);
    const galleryItems = renderPage(copy, (index, trigger) => lightbox.open(index, trigger));
    lightbox.setItems(galleryItems, copy.ui);
    setupNavigation();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (next && next !== currentLang) {
        applyLanguage(next, true);
      }
    });
  });

  applyLanguage(currentLang, false);
}

bootstrap();
