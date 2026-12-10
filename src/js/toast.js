(function () {
"use strict";
let container = document.querySelector(".toast-container");

if (!container) {
  container = document.createElement("div");
  container.className = "toast-container";
  container.setAttribute("aria-live", "polite");
  document.body.appendChild(container);
}

const showToast = (message, duration = 3000) => {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast__icon">✓</span> <span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("is-visible");
  });

  setTimeout(() => {
    toast.classList.remove("is-visible");
    setTimeout(() => toast.remove(), 250);
  }, duration);
};

window.showToast = showToast;

document.addEventListener("click", (event) => {
  const emailLink = event.target.closest('a[href^="mailto:"]');
  if (emailLink) {
    const email = emailLink.getAttribute("href").replace("mailto:", "");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Copied ${email} to clipboard`);
      }).catch(() => {});
    }
  }
});

})();
