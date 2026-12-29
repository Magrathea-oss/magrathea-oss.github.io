(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  // Theme switcher (light default, dark optional)
  const themeButton = document.querySelector("[data-theme-toggle]");
  try {
    const saved = localStorage.getItem("magrathea-theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }
  } catch (_err) {
    // Storage access optional.
  }

  themeButton?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("magrathea-theme", next);
    } catch (_err) {
      // Storage access optional.
    }
  });

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");
  const mobileQuery = window.matchMedia("(max-width: 48rem)");

  const setMenu = (open) => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("is-open", open);
  };

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
      setMenu(false);
      menuButton.focus();
    });

    document.addEventListener("click", (event) => {
      if (!mobileQuery.matches || navigation.contains(event.target) || menuButton.contains(event.target)) return;
      setMenu(false);
    });

    mobileQuery.addEventListener?.("change", (event) => {
      if (!event.matches) setMenu(false);
    });
  }

  // Protocol Scenario Tabs & 1:1 Step-Synchronized Walkthrough Player
  // (paused by default so reading commands is never interrupted unless Play is pressed).
  const scenarioTabContainer = document.querySelector("[data-scenario-tabs]");
  const scenarioPanels = [...document.querySelectorAll("[data-scenario-panel]")];

  const initAnimPlayer = (panel) => {
    const player = panel.querySelector("[data-anim-player]");
    if (!player || player.dataset.bound === "true") return;
    player.dataset.bound = "true";

    const canvas = player.querySelector(".anim-canvas");
    const slides = [...player.querySelectorAll("[data-slide]")];
    const dots = [...player.querySelectorAll("[data-goto-step]")];
    const stepItems = [...panel.querySelectorAll("[data-step-item]")];
    const toggleBtn = player.querySelector("[data-anim-toggle]");
    let currentStep = 0;
    let paused = true;

    const renderStep = (stepIndex) => {
      currentStep = ((stepIndex % slides.length) + slides.length) % slides.length;
      canvas?.setAttribute("data-anim-step", String(currentStep));
      slides.forEach((slide, idx) => {
        slide.classList.toggle("is-active", idx === currentStep);
      });
      dots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === currentStep);
      });
      stepItems.forEach((item, idx) => {
        item.classList.toggle("is-active", idx === currentStep);
      });
    };

    const updatePauseState = () => {
      canvas?.classList.toggle("is-paused", paused);
      if (toggleBtn) {
        toggleBtn.textContent = paused ? "Play" : "Pause";
        toggleBtn.setAttribute("aria-pressed", String(!paused));
      }
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        paused = true;
        updatePauseState();
        renderStep(Number(dot.dataset.gotoStep || 0));
      });
    });

    stepItems.forEach((item) => {
      item.addEventListener("click", () => {
        paused = true;
        updatePauseState();
        renderStep(Number(item.dataset.stepItem || 0));
      });
    });

    toggleBtn?.addEventListener("click", () => {
      paused = !paused;
      updatePauseState();
    });

    updatePauseState();
    setInterval(() => {
      if (paused || panel.hidden) return;
      renderStep(currentStep + 1);
    }, 3200);
  };

  scenarioPanels.forEach(initAnimPlayer);

  if (scenarioTabContainer && scenarioPanels.length) {
    const tabs = [...scenarioTabContainer.querySelectorAll("[data-scenario-tab]")];

    const activateScenario = (key) => {
      if (!key) return;
      const matchingTab = tabs.find((tab) => tab.dataset.scenarioTab === key);
      if (!matchingTab) return;

      tabs.forEach((other) => {
        const selected = other === matchingTab;
        other.classList.toggle("is-selected", selected);
        other.setAttribute("aria-selected", String(selected));
      });

      scenarioPanels.forEach((panel) => {
        panel.hidden = panel.dataset.scenarioPanel !== key;
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activateScenario(tab.dataset.scenarioTab);
      });
    });
  }

  // One-click copy for example connection addresses & commands
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy") || "";
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const original = button.textContent;
        button.textContent = "Copied!";
        setTimeout(() => {
          button.textContent = original;
        }, 1400);
      } catch (_err) {
        // Clipboard permission optional.
      }
    });
  });

  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = year;
  });
})();
