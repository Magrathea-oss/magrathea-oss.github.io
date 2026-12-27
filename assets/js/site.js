(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  // Theme switcher (dark default, light optional)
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
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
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

  // Suite catalog domain filter
  const filterBar = document.querySelector("[data-filter-bar]");
  const productCards = [...document.querySelectorAll("[data-product-grid] .product-card")];
  if (filterBar && productCards.length) {
    const chips = [...filterBar.querySelectorAll("[data-filter]")];
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const selected = chip.dataset.filter || "all";
        chips.forEach((other) => {
          const active = other === chip;
          other.classList.toggle("is-selected", active);
          other.setAttribute("aria-pressed", String(active));
        });
        productCards.forEach((card) => {
          const categories = (card.dataset.category || "").split(/\s+/);
          card.hidden = selected !== "all" && !categories.includes(selected);
        });
      });
    });
  }

  // Interactive adapter -> SVG schematic trace highlighting on /object-storage/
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

  // Active section highlight
  const sectionLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      sectionLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${visible.target.id}`) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-20% 0px -60%", threshold: [0, 0.15, 0.4] });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = year;
  });
})();
