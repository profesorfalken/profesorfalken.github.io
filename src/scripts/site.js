/* Progressive enhancement: theme, theme-color and copy buttons. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var themeToggle = document.querySelector("[data-theme-toggle]");
  var media = window.matchMedia("(prefers-color-scheme: light)");

  function readStoredTheme() {
    try {
      var stored = localStorage.getItem("theme");
      return stored === "light" || stored === "dark" ? stored : null;
    } catch (error) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      /* Storage can be unavailable (private mode). */
    }
  }

  function syncThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    meta.setAttribute(
      "content",
      root.dataset.theme === "light" ? "#f7f4ee" : "#0b0d10",
    );
  }

  function syncToggleLabel() {
    if (!themeToggle) return;
    var isDark = root.dataset.theme !== "light";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme",
    );
    themeToggle.setAttribute("title", isDark ? "Light theme" : "Dark theme");
  }

  if (themeToggle) {
    syncToggleLabel();
    syncThemeColor();

    themeToggle.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      storeTheme(next);
      syncToggleLabel();
      syncThemeColor();
    });

    media.addEventListener("change", function (event) {
      if (readStoredTheme()) return;
      root.dataset.theme = event.matches ? "light" : "dark";
      syncToggleLabel();
      syncThemeColor();
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    var targetId = button.getAttribute("data-copy");
    var target = targetId ? document.getElementById(targetId) : null;
    if (!target) return;

    var defaultLabel = button.querySelector(".copy-label");
    var originalLabel = defaultLabel ? defaultLabel.textContent : "";
    var originalAria = button.getAttribute("aria-label");

    function restore() {
      if (defaultLabel) defaultLabel.textContent = originalLabel;
      if (originalAria) button.setAttribute("aria-label", originalAria);
      delete button.dataset.copied;
    }

    function done() {
      if (defaultLabel) defaultLabel.textContent = "Copied";
      button.setAttribute("aria-label", "Copied");
      button.dataset.copied = "true";
      window.clearTimeout(button._copyTimer);
      button._copyTimer = window.setTimeout(restore, 1600);
    }

    function legacyCopy() {
      var range = document.createRange();
      range.selectNodeContents(target);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);

      var copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }

      if (copied) {
        done();
      } else if (defaultLabel) {
        var isMac = /Mac|iPhone|iPad/.test(navigator.userAgent);
        defaultLabel.textContent = isMac ? "Press ⌘C" : "Press Ctrl+C";
      }
    }

    button.addEventListener("click", function () {
      var text = target.textContent || "";

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, legacyCopy);
      } else {
        legacyCopy();
      }
    });
  });
})();
