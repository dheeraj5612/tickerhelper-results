(function () {
  const key = "tickerhelper-results-theme";
  const root = document.documentElement;
  let saved = "";
  try {
    saved = localStorage.getItem(key) || "";
  } catch (_error) {
    // Storage may be unavailable.
  }
  const light = window.matchMedia("(prefers-color-scheme: light)").matches;
  root.dataset.theme = saved === "light" || saved === "dark" ? saved : light ? "light" : "dark";

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    const sync = () => {
      const isLight = root.dataset.theme === "light";
      button.textContent = isLight ? "Dark mode" : "Light mode";
      button.setAttribute("aria-pressed", String(isLight));
    };
    button.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch (_error) {
        // Storage may be unavailable.
      }
      sync();
    });
    sync();
    document.body.appendChild(button);
  });
})();
