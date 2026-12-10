(function () {
"use strict";

const yearNodes = document.querySelectorAll("[data-current-year]");

document.documentElement.dataset.js = "true";

yearNodes.forEach((node) => {
  node.textContent = new Date().getFullYear();
});

if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.protocol === "http:")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(url("sw.js")).catch(() => {});
  });
}

})();
