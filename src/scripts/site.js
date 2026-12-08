/* Progressive enhancement for the static site: theme and copy buttons. */
(function () {
  "use strict";

  var root = document.documentElement;
  var themeToggle = document.querySelector("[data-theme-toggle]");
  var media = window.matchMedia("(prefers-color-scheme: light)");

  function readStoredTheme() {
    try {
      return localStorage.getItem("theme");
    } catch (error) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      /* Storage can be unavailable (private mode, file://). */
    }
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
    themeToggle.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      storeTheme(next);
      syncToggleLabel();
    });

    media.addEventListener("change", function (event) {
      if (readStoredTheme()) return;
      root.dataset.theme = event.matches ? "light" : "dark";
      syncToggleLabel();
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    var targetId = button.getAttribute("data-copy");
    var target = targetId ? document.getElementById(targetId) : null;
    if (!target) return;

    var defaultLabel = button.querySelector(".copy-label");
    var original = defaultLabel ? defaultLabel.textContent : "";

    button.addEventListener("click", function () {
      var text = target.textContent || "";
      var done = function () {
        if (defaultLabel) defaultLabel.textContent = "Copied";
        button.dataset.copied = "true";
        window.setTimeout(function () {
          if (defaultLabel) defaultLabel.textContent = original;
          delete button.dataset.copied;
        }, 1600);
      };

      var legacyCopy = function () {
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
          defaultLabel.textContent = /Mac|iPod|iPhone|iPad/.test(
            navigator.platform,
          )
            ? "Press ⌘C"
            : "Press Ctrl+C";
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, legacyCopy);
      } else {
        legacyCopy();
      }
    });
  });
})();
