(function () {
"use strict";
const page = document.body.dataset.page;
const nav = document.querySelector(".primary-nav");
const menuButton = document.querySelector(".menu-toggle");
const themeButton = document.querySelector(".theme-toggle");
const root = document.documentElement;
const firstNavLink = nav?.querySelector("a");

const moonSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
const sunSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;

const getStoredTheme = () => {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch (e) {
    return null;
  }
};

const setStoredTheme = (val) => {
  try {
    localStorage.setItem("portfolio-theme", val);
  } catch (e) {}
};

const applyTheme = (theme) => {
  root.dataset.theme = theme;
  document.body.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton?.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  if (themeButton) {
    themeButton.innerHTML = isDark ? sunSvg : moonSvg;
  }
};

const storedTheme = getStoredTheme();
const currentTheme = storedTheme || root.dataset.theme || "dark";
applyTheme(currentTheme);

document.querySelector(`[data-nav="${page}"]`)?.setAttribute("data-active", "true");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  nav?.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
  if (!isOpen) firstNavLink?.focus();
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (!link.classList.contains("button")) {
      nav.querySelectorAll("a:not(.button)").forEach((l) => l.removeAttribute("data-active"));
      link.setAttribute("data-active", "true");
    }
    menuButton?.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  });
});

themeButton?.addEventListener("click", () => {
  const current = root.dataset.theme || "dark";
  const nextTheme = current === "dark" ? "light" : "dark";
  setStoredTheme(nextTheme);
  applyTheme(nextTheme);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuButton?.getAttribute("aria-expanded") !== "true") return;
  menuButton.setAttribute("aria-expanded", "false");
  nav?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  menuButton.focus();
});

window.addEventListener("scroll", () => {
  document.body.classList.toggle("has-scrolled", window.scrollY > 12);
}, { passive: true });

})();
