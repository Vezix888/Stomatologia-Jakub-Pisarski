const STORAGE_KEY = "stomatologia-theme";

const rootEl = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");
const yearEl = document.getElementById("year");
const copyPhoneBtn = document.getElementById("copy-phone");
const copyStatusEl = document.getElementById("copy-status");

function applyTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  rootEl.setAttribute("data-theme", normalized);

  if (toggleBtn) {
    const isDark = normalized === "dark";
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.textContent = isDark ? "Tryb jasny" : "Tryb ciemny";
  }
}

function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

applyTheme(getInitialTheme());

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  });
}

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

if (copyPhoneBtn && copyStatusEl) {
  copyPhoneBtn.addEventListener("click", async () => {
    const phoneLink = document.querySelector('#kontakt a[href^="tel:"]');
    const phoneText = phoneLink ? phoneLink.textContent.trim() : "";
    if (!phoneText || phoneText.startsWith("[")) {
      copyStatusEl.textContent = "Uzupełnij numer";
      return;
    }
    try {
      await navigator.clipboard.writeText(phoneText);
      copyStatusEl.textContent = "Skopiowano";
    } catch {
      copyStatusEl.textContent = "Nie udało się skopiować";
    }
  });
}
