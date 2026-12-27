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

  // Home page: user-need filter + instant keyword search
  const filterBar = document.querySelector("[data-filter-bar]");
  const searchInput = document.querySelector("[data-product-search]");
  const emptyState = document.querySelector("[data-empty-search]");
  const resetSearchButton = document.querySelector("[data-reset-search]");
  const productCards = [...document.querySelectorAll("[data-product-grid] .product-card")];

  if (productCards.length) {
    let activeCategory = "all";
    const chips = filterBar ? [...filterBar.querySelectorAll("[data-filter]")] : [];

    const applyCatalogFilters = () => {
      const query = (searchInput?.value || "").trim().toLowerCase();
      let visibleCount = 0;

      productCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const haystack = `${card.textContent || ""} ${card.dataset.keywords || ""}`.toLowerCase();
        const matchesCategory = activeCategory === "all" || categories.includes(activeCategory);
        const matchesQuery = !query || haystack.includes(query);
        const visible = matchesCategory && matchesQuery;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (emptyState) emptyState.hidden = visibleCount > 0;
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        activeCategory = chip.dataset.filter || "all";
        chips.forEach((other) => {
          const selected = other === chip;
          other.classList.toggle("is-selected", selected);
          other.setAttribute("aria-pressed", String(selected));
        });
        applyCatalogFilters();
      });
    });

    searchInput?.addEventListener("input", applyCatalogFilters);
    resetSearchButton?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      activeCategory = "all";
      chips.forEach((chip) => {
        const selected = chip.dataset.filter === "all";
        chip.classList.toggle("is-selected", selected);
        chip.setAttribute("aria-pressed", String(selected));
      });
      applyCatalogFilters();
    });
  }

  // Object Storage page: filter connection methods by user's device (macOS / Windows / Linux / S3 apps)
  const deviceBar = document.querySelector("[data-device-bar]");
  const deviceCards = [...document.querySelectorAll("[data-device-grid] .adapter-card")];
  if (deviceBar && deviceCards.length) {
    const deviceChips = [...deviceBar.querySelectorAll("[data-device]")];
    deviceChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const target = chip.dataset.device || "all";
        deviceChips.forEach((other) => {
          const selected = other === chip;
          other.classList.toggle("is-selected", selected);
          other.setAttribute("aria-pressed", String(selected));
        });
        deviceCards.forEach((card) => {
          const supported = (card.dataset.devices || "").split(/\s+/);
          card.hidden = target !== "all" && !supported.includes(target);
        });
      });
    });
  }

  // Guided Scenarios Tabs & Animated Walkthrough Player
  const scenarioTabContainer = document.querySelector("[data-scenario-tabs]");
  const scenarioPanels = [...document.querySelectorAll("[data-scenario-panel]")];
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const initAnimPlayer = (panel) => {
    const player = panel.querySelector("[data-anim-player]");
    if (!player || player.dataset.bound === "true") return;
    player.dataset.bound = "true";

    const canvas = player.querySelector(".anim-canvas");
    const slides = [...player.querySelectorAll("[data-slide]")];
    const dots = [...player.querySelectorAll("[data-goto-step]")];
    const toggleBtn = player.querySelector("[data-anim-toggle]");
    let currentStep = 0;
    let paused = reducedMotionQuery.matches;

    const renderStep = (stepIndex) => {
      currentStep = ((stepIndex % slides.length) + slides.length) % slides.length;
      canvas?.setAttribute("data-anim-step", String(currentStep));
      slides.forEach((slide, idx) => {
        slide.classList.toggle("is-active", idx === currentStep);
      });
      dots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === currentStep);
      });
    };

    const updatePauseState = () => {
      canvas?.classList.toggle("is-paused", paused);
      if (toggleBtn) {
        toggleBtn.textContent = paused ? "Play" : "Pause";
        toggleBtn.setAttribute("aria-pressed", String(paused));
      }
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        renderStep(Number(dot.dataset.gotoStep || 0));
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
    }, 3000);
  };

  if (scenarioTabContainer && scenarioPanels.length) {
    const tabs = [...scenarioTabContainer.querySelectorAll("[data-scenario-tab]")];
    scenarioPanels.forEach(initAnimPlayer);

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.scenarioTab;
        tabs.forEach((other) => {
          const selected = other === tab;
          other.classList.toggle("is-selected", selected);
          other.setAttribute("aria-selected", String(selected));
        });
        scenarioPanels.forEach((panel) => {
          panel.hidden = panel.dataset.scenarioPanel !== key;
        });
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

  // Highlight matching connection card, table row, and shared-folder diagram trace
  const focusTargets = [...document.querySelectorAll("[data-adapter-focus]")];
  const schematicNodes = [...document.querySelectorAll("[data-schematic-node]")];
  if (focusTargets.length && schematicNodes.length) {
    const highlightAdapter = (id, active) => {
      focusTargets
        .filter((el) => el.dataset.adapterFocus === id)
        .forEach((el) => el.classList.toggle("is-highlighted", active));
      schematicNodes
        .filter((node) => node.dataset.schematicNode === id)
        .forEach((node) => node.classList.toggle("is-highlighted", active));
    };

    focusTargets.forEach((el) => {
      const id = el.dataset.adapterFocus;
      el.addEventListener("mouseenter", () => highlightAdapter(id, true));
      el.addEventListener("mouseleave", () => highlightAdapter(id, false));
      el.addEventListener("focusin", () => highlightAdapter(id, true));
      el.addEventListener("focusout", () => highlightAdapter(id, false));
    });
  }

  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = year;
  });
})();
