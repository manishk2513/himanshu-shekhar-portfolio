(function () {
"use strict";

const dialog = document.createElement("dialog");
dialog.className = "palette-dialog";
dialog.setAttribute("aria-label", "Command palette and quick search");

dialog.innerHTML = `
  <div class="palette-frame">
    <div class="palette-header">
      <svg class="palette-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input class="palette-input" type="text" placeholder="Search projects, prototypes, pages, or actions..." aria-label="Search" autocomplete="off" spellcheck="false">
      <kbd class="palette-kbd-badge">Esc</kbd>
    </div>
    <ul class="palette-results" role="listbox" id="palette-listbox"></ul>
    <div class="palette-footer">
      <div class="palette-footer__shortcuts">
        <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
        <span><kbd>↵</kbd> Select</span>
        <span><kbd>Esc</kbd> Close</span>
      </div>
      <span>Himanshu Shekhar</span>
    </div>
  </div>
`;

document.body.appendChild(dialog);

const input = dialog.querySelector(".palette-input");
const resultsList = dialog.querySelector(".palette-results");

const items = [
  // Pages
  { title: "Home", desc: "Return to the main overview", group: "Pages", url: url("index.html"), badge: "Page" },
  { title: "Work", desc: "Browse all product case studies", group: "Pages", url: url("src/work.html"), badge: "Page" },
  { title: "About", desc: "Design philosophy, background and journey", group: "Pages", url: url("src/about.html"), badge: "Page" },
  { title: "Resume", desc: "Experience, skills, and printable CV", group: "Pages", url: url("src/resume.html"), badge: "Page" },

  // Case Studies
  ...projects.map((p) => ({
    title: p.title,
    desc: p.summary,
    group: "Case Studies",
    url: url(p.caseStudyUrl || `src/projects/${p.slug}.html`),
    badge: p.nda ? "NDA" : p.metricValue
  })),

  // AI Prototypes
  ...aiProjects.map((a) => ({
    title: a.title,
    desc: a.summary,
    group: "AI Prototypes",
    url: url(`src/ai.html#${a.slug}`),
    badge: "AI"
  })),

  // Actions
  {
    title: "Switch Theme",
    desc: "Toggle between Dark and Light color palettes",
    group: "Actions",
    action: () => {
      const themeBtn = document.querySelector(".theme-toggle");
      if (themeBtn) themeBtn.click();
      if (window.showToast) window.showToast("Theme switched");
    },
    badge: "Theme"
  },
  {
    title: "Copy Email",
    desc: site.email,
    group: "Actions",
    action: () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(site.email).then(() => {
          if (window.showToast) window.showToast(`Copied ${site.email} to clipboard`);
        });
      }
    },
    badge: "Copy"
  },
  {
    title: "Download Resume (PDF)",
    desc: "Vector-sharp printable curriculum vitae",
    group: "Actions",
    url: url(site.links.resume),
    badge: "Download"
  },
  {
    title: "LinkedIn Profile",
    desc: "Professional network and connections",
    group: "Actions",
    url: site.links.linkedin,
    external: true,
    badge: "External"
  },
  {
    title: "Instagram",
    desc: "Visual explorations and design photography",
    group: "Actions",
    url: site.links.instagram,
    external: true,
    badge: "External"
  }
];

let selectedIndex = 0;
let currentResults = [];

const renderResults = (query = "") => {
  const q = query.trim().toLowerCase();
  currentResults = items.filter((item) => {
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q) ||
      (item.badge && item.badge.toLowerCase().includes(q))
    );
  });

  selectedIndex = 0;

  if (currentResults.length === 0) {
    resultsList.innerHTML = `<li class="palette-empty">No results found for "${query}"</li>`;
    return;
  }

  // Group items by group
  const groups = {};
  currentResults.forEach((item, index) => {
    if (!groups[item.group]) groups[item.group] = [];
    groups[item.group].push({ item, originalIndex: index });
  });

  let html = "";
  let flatIndex = 0;

  for (const [groupName, groupItems] of Object.entries(groups)) {
    html += `<li class="palette-group-label" aria-hidden="true">${groupName}</li>`;
    groupItems.forEach(({ item }) => {
      const isSelected = flatIndex === selectedIndex;
      html += `
        <li class="palette-item ${isSelected ? "is-selected" : ""}" data-index="${flatIndex}" role="option" aria-selected="${isSelected}">
          <div class="palette-item__left">
            <span class="palette-item__title">${item.title}</span>
            <span class="palette-item__desc">${item.desc}</span>
          </div>
          <span class="palette-item__badge">${item.badge}</span>
        </li>
      `;
      flatIndex++;
    });
  }

  resultsList.innerHTML = html;
};

const updateSelection = () => {
  const domItems = resultsList.querySelectorAll(".palette-item");
  domItems.forEach((el, idx) => {
    const isSelected = idx === selectedIndex;
    el.classList.toggle("is-selected", isSelected);
    el.setAttribute("aria-selected", String(isSelected));
    if (isSelected) {
      el.scrollIntoView({ block: "nearest" });
    }
  });
};

const executeItem = (item) => {
  closePalette();
  if (item.action) {
    item.action();
  } else if (item.url) {
    if (item.external) {
      window.open(item.url, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = item.url;
    }
  }
};

const openPalette = () => {
  dialog.showModal();
  input.value = "";
  renderResults("");
  input.focus();
};

const closePalette = () => {
  if (dialog.open) {
    dialog.close();
  }
};

window.openPalette = openPalette;

// Search typing
input.addEventListener("input", () => {
  renderResults(input.value);
});

// Keyboard navigation
input.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    if (currentResults.length > 0) {
      selectedIndex = (selectedIndex + 1) % currentResults.length;
      updateSelection();
    }
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    if (currentResults.length > 0) {
      selectedIndex = (selectedIndex - 1 + currentResults.length) % currentResults.length;
      updateSelection();
    }
  } else if (event.key === "Enter") {
    event.preventDefault();
    if (currentResults[selectedIndex]) {
      executeItem(currentResults[selectedIndex]);
    }
  } else if (event.key === "Escape") {
    event.preventDefault();
    closePalette();
  }
});

// Click on results
resultsList.addEventListener("click", (event) => {
  const itemEl = event.target.closest(".palette-item");
  if (!itemEl) return;
  const idx = parseInt(itemEl.dataset.index, 10);
  if (currentResults[idx]) {
    executeItem(currentResults[idx]);
  }
});

// Backdrop click closes dialog
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    closePalette();
  }
});

// Global shortcut: ⌘K or Ctrl+K or '/'
document.addEventListener("keydown", (event) => {
  const isK = event.key === "k" || event.key === "K";
  if ((event.metaKey || event.ctrlKey) && isK) {
    event.preventDefault();
    if (dialog.open) closePalette();
    else openPalette();
  } else if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
    event.preventDefault();
    openPalette();
  }
});

// Listen for custom trigger elements
document.addEventListener("click", (event) => {
  if (event.target.closest("[data-palette-trigger]")) {
    openPalette();
  }
});

})();
