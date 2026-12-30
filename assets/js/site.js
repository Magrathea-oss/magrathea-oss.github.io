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

  // GitBook-style User Manual: Collapsible Lateral Chapter Tree + Single-Chapter Focus
  const gitbookReader = document.querySelector("[data-gitbook-reader]");
  const gitbookSidebar = document.querySelector("[data-gitbook-sidebar]");
  if (gitbookReader && gitbookSidebar) {
    const chapters = [...gitbookReader.querySelectorAll("[data-chapter]")];
    const treeNodes = [...gitbookSidebar.querySelectorAll("[data-tree-chapter]")];
    const chapterLinks = [...document.querySelectorAll("[data-chapter-link]")];
    const toggleButtons = [...gitbookSidebar.querySelectorAll("[data-tree-toggle]")];
    const filterInput = gitbookSidebar.querySelector("[data-tree-filter]");
    const drawerBtn = document.querySelector("[data-tree-drawer-toggle]");
    const mobileLabel = document.querySelector("[data-active-chapter-label]");

    const setDrawer = (open) => {
      gitbookSidebar.classList.toggle("is-open", open);
      drawerBtn?.setAttribute("aria-expanded", String(open));
    };

    drawerBtn?.addEventListener("click", () => {
      setDrawer(!gitbookSidebar.classList.contains("is-open"));
    });

    const setNodeExpanded = (chapterId, expanded) => {
      const node = treeNodes.find((item) => item.dataset.treeChapter === chapterId);
      if (!node) return;
      node.classList.toggle("is-expanded", expanded);
      const btn = node.querySelector("[data-tree-toggle]");
      btn?.setAttribute("aria-expanded", String(expanded));
    };

    toggleButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chapterId = btn.dataset.treeToggle;
        const node = treeNodes.find((item) => item.dataset.treeChapter === chapterId);
        if (!node) return;
        setNodeExpanded(chapterId, !node.classList.contains("is-expanded"));
      });
    });

    const activateChapter = (chapterId, sectionId, updateHash = true) => {
      const targetChapter = chapters.find((ch) => ch.dataset.chapter === chapterId) || chapters[0];
      if (!targetChapter) return;
      const resolvedId = targetChapter.dataset.chapter;

      chapters.forEach((ch) => {
        ch.hidden = ch.dataset.chapter !== resolvedId;
      });

      treeNodes.forEach((node) => {
        const isCurrent = node.dataset.treeChapter === resolvedId;
        node.classList.toggle("is-current", isCurrent);
        if (!filterInput?.value.trim()) {
          setNodeExpanded(node.dataset.treeChapter, isCurrent);
        } else if (isCurrent) {
          setNodeExpanded(resolvedId, true);
        }
      });

      gitbookSidebar.querySelectorAll(".tree-chapter-link").forEach((link) => {
        const active = link.dataset.chapterLink === resolvedId;
        link.classList.toggle("is-active", active);
        if (active) {
          link.scrollIntoView({ block: "nearest" });
        }
      });

      gitbookSidebar.querySelectorAll(".tree-sub-link").forEach((sub) => {
        sub.classList.toggle("is-active", Boolean(sectionId && sub.dataset.sectionLink === sectionId));
      });

      if (mobileLabel) {
        mobileLabel.textContent = targetChapter.dataset.chapterTitle || resolvedId;
      }

      setDrawer(false);

      const hashTarget = sectionId || resolvedId;
      if (updateHash && window.location.hash !== `#${hashTarget}`) {
        history.replaceState(null, "", `#${hashTarget}`);
      }

      if (sectionId) {
        const sectionEl = document.getElementById(sectionId);
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    };

    const resolveHashAndActivate = (rawHash, updateHash = false) => {
      const clean = (rawHash || "").replace(/^#/, "");
      if (!clean) {
        activateChapter(chapters[0]?.dataset.chapter, null, false);
        return;
      }
      if (clean.startsWith("api-group-")) {
        activateChapter("api-reference-chapter", null, false);
        gitbookSidebar.querySelectorAll(".tree-sub-link").forEach((sub) => {
          sub.classList.toggle("is-active", sub.dataset.sectionLink === clean);
        });
        window.dispatchEvent(new CustomEvent("magrathea:select-api-group", { detail: clean.slice("api-group-".length) }));
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }
      if (clean.startsWith("api-") && clean !== "api-reference-chapter") {
        activateChapter("api-reference-chapter", null, false);
        window.dispatchEvent(new CustomEvent("magrathea:select-api-op", { detail: clean.slice("api-".length) }));
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }
      const directChapter = chapters.find((ch) => ch.dataset.chapter === clean);
      if (directChapter) {
        activateChapter(clean, null, updateHash);
        return;
      }
      const targetEl = document.getElementById(clean);
      const ownerChapter = targetEl?.closest("[data-chapter]");
      if (ownerChapter) {
        activateChapter(ownerChapter.dataset.chapter, clean, updateHash);
        return;
      }
      activateChapter(chapters[0]?.dataset.chapter, null, false);
    };

    chapterLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const sec = link.dataset.sectionLink || null;
        if (sec && sec.startsWith("api-group-")) {
          activateChapter("api-reference-chapter", null, false);
          gitbookSidebar.querySelectorAll(".tree-sub-link").forEach((sub) => {
            sub.classList.toggle("is-active", sub.dataset.sectionLink === sec);
          });
          history.replaceState(null, "", `#${sec}`);
          window.dispatchEvent(new CustomEvent("magrathea:select-api-group", { detail: sec.slice("api-group-".length) }));
          return;
        }
        activateChapter(link.dataset.chapterLink, sec, true);
      });
    });

    gitbookReader.addEventListener("click", (event) => {
      const anchor = event.target.closest('a[href^="#api-"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href") || "";
      if (hash && hash !== "#api-reference-chapter") {
        event.preventDefault();
        history.replaceState(null, "", hash);
        resolveHashAndActivate(hash, false);
      }
    });

    window.addEventListener("hashchange", () => {
      resolveHashAndActivate(window.location.hash, false);
    });

    filterInput?.addEventListener("input", () => {
      const query = filterInput.value.trim().toLowerCase();
      treeNodes.forEach((node) => {
        const chTitle = (node.querySelector(".tree-chapter-link")?.textContent || "").toLowerCase();
        const subItems = [...node.querySelectorAll(".tree-children li")];
        if (!query) {
          node.hidden = false;
          subItems.forEach((li) => { li.hidden = false; });
          setNodeExpanded(node.dataset.treeChapter, node.classList.contains("is-current"));
          return;
        }
        const chapterMatches = chTitle.includes(query);
        let anySubMatches = false;
        subItems.forEach((li) => {
          const matches = chapterMatches || (li.textContent || "").toLowerCase().includes(query);
          li.hidden = !matches;
          if (matches) anySubMatches = true;
        });
        const visible = chapterMatches || anySubMatches;
        node.hidden = !visible;
        if (visible) setNodeExpanded(node.dataset.treeChapter, true);
      });
    });

    resolveHashAndActivate(window.location.hash, false);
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

  // Pure-JS SHA-256 fallback + WebCrypto SHA-256 for canonical pipeline parameterHash
  const sha256PureJs = (bytes) => {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const bitLen = bytes.length * 8;
    const padLen = ((bytes.length + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(padLen);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padLen - 4, bitLen >>> 0, false);
    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let i = 0; i < padLen; i += 64) {
      for (let j = 0; j < 16; j++) w[j] = view.getUint32(i + j * 4, false);
      for (let j = 16; j < 64; j++) {
        const s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
        const s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let j = 0; j < 64; j++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7].map((v) => v.toString(16).padStart(8, "0")).join("");
  };

  const sha256Hex = async (text) => {
    const bytes = new TextEncoder().encode(text);
    if (window.crypto?.subtle) {
      const buf = await window.crypto.subtle.digest("SHA-256", bytes);
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return sha256PureJs(bytes);
  };

  // Interactive Animated Pipeline Visualizer & Clickable YAML Storage-Class Builder
  const pipeBuilder = document.querySelector("[data-pipeline-builder]");
  if (pipeBuilder) {
    const canvas = document.querySelector("[data-pipe-canvas]");
    const animToggle = document.querySelector("[data-pipe-anim-toggle]");
    const yamlOut = pipeBuilder.querySelector("[data-yaml-output]");
    const fileLabel = pipeBuilder.querySelector("[data-yaml-filename]");
    const hashOut = pipeBuilder.querySelector("[data-param-hash]");
    const descOut = pipeBuilder.querySelector("[data-param-descriptor]");
    const pinBtn = pipeBuilder.querySelector("[data-pin-hash]");
    const compareStatus = pipeBuilder.querySelector("[data-compare-status]");
    const copyYamlBtn = pipeBuilder.querySelector("[data-copy-yaml]");
    const downloadYamlBtn = pipeBuilder.querySelector("[data-download-yaml]");
    const pqcNotice = pipeBuilder.querySelector("[data-pqc-notice]");

    const fields = {
      policyId: pipeBuilder.querySelector("#pb-policy-id"),
      storageClassId: pipeBuilder.querySelector("#pb-storage-class"),
      durability: pipeBuilder.querySelector("#pb-durability"),
      dedupEnabled: pipeBuilder.querySelector("#pb-dedup-enabled"),
      dedupScope: pipeBuilder.querySelector("#pb-dedup-scope"),
      dedupChunk: pipeBuilder.querySelector("#pb-dedup-chunk"),
      dedupAlgo: pipeBuilder.querySelector("#pb-dedup-algo"),
      dedupAlign: pipeBuilder.querySelector("#pb-dedup-align"),
      compEnabled: pipeBuilder.querySelector("#pb-comp-enabled"),
      compAlgo: pipeBuilder.querySelector("#pb-comp-algo"),
      compLevel: pipeBuilder.querySelector("#pb-comp-level"),
      cryptEnabled: pipeBuilder.querySelector("#pb-crypt-enabled"),
      cryptMode: pipeBuilder.querySelector("#pb-crypt-mode"),
      cryptKeyRef: pipeBuilder.querySelector("#pb-crypt-keyref"),
      ecEnabled: pipeBuilder.querySelector("#pb-ec-enabled"),
      ecData: pipeBuilder.querySelector("#pb-ec-data"),
      ecParity: pipeBuilder.querySelector("#pb-ec-parity"),
      replFactor: pipeBuilder.querySelector("#pb-repl-factor"),
    };

    let pinnedComparison = null;

    const presets = {
      plain: {
        policyId: "plain-streaming",
        storageClassId: "PLAIN",
        durability: "ASYNC_VERIFIED",
        dedupEnabled: false, dedupScope: "BUCKET", dedupChunk: "1048576", dedupAlgo: "SHA256", dedupAlign: "NONE",
        compEnabled: false, compAlgo: "ZSTD", compLevel: "0",
        cryptEnabled: false, cryptMode: "AES_GCM", cryptKeyRef: "default-aes-256-key",
        ecEnabled: false, ecData: "4", ecParity: "2", replFactor: "1",
      },
      standard: {
        policyId: "minio-standard",
        storageClassId: "STANDARD",
        durability: "ASYNC_VERIFIED",
        dedupEnabled: false, dedupScope: "BUCKET", dedupChunk: "1048576", dedupAlgo: "SHA256", dedupAlign: "NONE",
        compEnabled: false, compAlgo: "ZSTD", compLevel: "0",
        cryptEnabled: false, cryptMode: "AES_GCM", cryptKeyRef: "default-aes-256-key",
        ecEnabled: true, ecData: "4", ecParity: "2", replFactor: "1",
      },
      zstd: {
        policyId: "zstd-archive",
        storageClassId: "ZSTD_ARCHIVE",
        durability: "ASYNC_VERIFIED",
        dedupEnabled: false, dedupScope: "GLOBAL", dedupChunk: "1048576", dedupAlgo: "SHA256", dedupAlign: "NONE",
        compEnabled: true, compAlgo: "ZSTD", compLevel: "3",
        cryptEnabled: false, cryptMode: "AES_GCM", cryptKeyRef: "default-aes-256-key",
        ecEnabled: true, ecData: "4", ecParity: "2", replFactor: "1",
      },
      encrypted: {
        policyId: "encrypted-aes-gcm",
        storageClassId: "ENCRYPTED_STANDARD",
        durability: "GROUP_COMMIT_FSYNC",
        dedupEnabled: true, dedupScope: "GLOBAL", dedupChunk: "1048576", dedupAlgo: "SHA256", dedupAlign: "NONE",
        compEnabled: true, compAlgo: "ZSTD", compLevel: "3",
        cryptEnabled: true, cryptMode: "AES_GCM", cryptKeyRef: "default-aes-256-key",
        ecEnabled: true, ecData: "4", ecParity: "2", replFactor: "1",
      },
      paranoid: {
        policyId: "paranoid-post-quantum",
        storageClassId: "PARANOID_MODE",
        durability: "STRICT_FSYNC",
        dedupEnabled: true, dedupScope: "GLOBAL", dedupChunk: "1048576", dedupAlgo: "SHA256", dedupAlign: "BLOCK_BOUNDARY",
        compEnabled: true, compAlgo: "ZSTD", compLevel: "3",
        cryptEnabled: true, cryptMode: "ML_KEM_1024_AES_256_GCM", cryptKeyRef: "pqc-sovereign-mlkem1024-key",
        ecEnabled: true, ecData: "4", ecParity: "2", replFactor: "1",
      },
    };

    const updateBuilder = async () => {
      const sc = (fields.storageClassId?.value || "CUSTOM_CLASS").trim() || "CUSTOM_CLASS";
      const pid = (fields.policyId?.value || "custom-policy").trim().replace(/[^a-zA-Z0-9._-]/g, "-") || "custom-policy";
      const isParanoid = sc.toUpperCase() === "PARANOID_MODE";

      // Domain invariant 1: PARANOID_MODE strictly requires Post-Quantum encryption
      if (isParanoid && fields.cryptEnabled && fields.cryptMode) {
        fields.cryptEnabled.checked = true;
        if (!fields.cryptMode.value.startsWith("ML_KEM_")) {
          fields.cryptMode.value = "ML_KEM_1024_AES_256_GCM";
        }
        if (fields.cryptKeyRef && !fields.cryptKeyRef.value.trim()) {
          fields.cryptKeyRef.value = "pqc-sovereign-mlkem1024-key";
        }
      }
      if (pqcNotice) {
        pqcNotice.hidden = !isParanoid;
      }

      // Domain invariant 2: Erasure Coding and Replication > 1 are mutually exclusive
      if (fields.ecEnabled?.checked && fields.replFactor) {
        fields.replFactor.value = "1";
        fields.replFactor.disabled = true;
      } else if (fields.replFactor) {
        fields.replFactor.disabled = false;
      }

      const dedupOn = Boolean(fields.dedupEnabled?.checked);
      const compOn = Boolean(fields.compEnabled?.checked);
      const cryptOn = Boolean(fields.cryptEnabled?.checked);
      const ecOn = Boolean(fields.ecEnabled?.checked);

      const dedupDomainScope = fields.dedupScope?.value === "GLOBAL" ? "GLOBAL_LEVEL" : "BUCKET_LEVEL";
      const chunkBytes = Math.max(4096, Number(fields.dedupChunk?.value || 1048576));
      const dedupAlgo = fields.dedupAlgo?.value || "SHA256";
      const dedupAlign = fields.dedupAlign?.value || "NONE";
      const compAlgo = fields.compAlgo?.value || "ZSTD";
      const compLevel = Math.max(0, Math.min(22, Number(fields.compLevel?.value || 3)));
      const cryptMode = fields.cryptMode?.value || "AES_GCM";
      const keyRef = (fields.cryptKeyRef?.value || "").trim() || "-";
      const ecK = Math.max(2, Number(fields.ecData?.value || 4));
      const ecM = Math.max(1, Number(fields.ecParity?.value || 2));
      const repl = ecOn ? 1 : Math.max(1, Number(fields.replFactor?.value || 1));
      const durability = fields.durability?.value || "ASYNC_VERIFIED";

      // Exact canonical descriptor matching StoragePolicy.java byte-for-byte
      const descriptor =
        "magrathea-pipeline-v1" +
        "|dedup=" + (dedupOn ? `${dedupDomainScope}:${dedupAlgo}:${chunkBytes}:${dedupAlign}` : "NONE") +
        "|compress=" + (compOn ? `${compAlgo}:${compLevel}` : "NONE") +
        "|crypt=" + (cryptOn ? `${cryptMode}:${keyRef}` : "NONE") +
        "|redundancy=" + (ecOn ? `EC:${ecK}+${ecM}` : `REPL:${repl}`) +
        "|durability=" + durability;

      const hex = await sha256Hex(descriptor);
      const fullHash = `sha256:${hex}`;

      if (hashOut) hashOut.textContent = fullHash;
      if (descOut) descOut.textContent = descriptor;
      if (fileLabel) fileLabel.textContent = `storage-policies/${pid}.yaml`;

      // Update animated diagram nodes
      const syncNode = (stage, active, detailText) => {
        const node = document.querySelector(`[data-pipe-node="${stage}"]`);
        if (!node) return;
        node.classList.toggle("is-bypassed", !active);
        const detail = node.querySelector("[data-node-detail]");
        const status = node.querySelector("[data-node-status]");
        if (detail) detail.textContent = detailText;
        if (status) status.textContent = active ? "EXECUTED (Click to toggle)" : "SKIPPED (Click to enable)";
      };
      syncNode("dedup", dedupOn, dedupOn ? `1:N DEDUP_CHUNK · ${fields.dedupScope?.value} · ${Math.round(chunkBytes / 1024)} KiB` : "Bypassed (no window split)");
      syncNode("compress", compOn, compOn ? `1:1 ${compAlgo} · level ${compLevel}` : "Bypassed (raw stream)");
      syncNode("crypt", cryptOn, cryptOn ? `1:1 ${cryptMode} (${keyRef})` : "Bypassed (no policy CRYPT)");
      syncNode("ec", true, ecOn ? `1:N Reed-Solomon ${ecK}+${ecM} (${((ecK + ecM) / ecK).toFixed(2)}x)` : `1:1 Whole-Unit Replica ${repl}x`);

      const ingestDetail = document.querySelector('[data-pipe-node="ingest"] [data-node-detail]');
      if (ingestDetail) {
        if (!dedupOn && !ecOn) {
          ingestDetail.textContent = "1 FileUnit → WHOLE_OBJECT (0 chunks)";
        } else if (dedupOn && !ecOn) {
          ingestDetail.textContent = "1 FileUnit → Conditional DEDUP_CHUNK";
        } else if (!dedupOn && ecOn) {
          ingestDetail.textContent = `1 FileUnit → Conditional EC ${ecK}+${ecM} Shards`;
        } else {
          ingestDetail.textContent = `1 FileUnit → DEDUP_CHUNK → EC ${ecK}+${ecM}`;
        }
      }

      const manifestDetail = document.querySelector('[data-pipe-node="manifest"] [data-node-detail]');
      if (manifestDetail) {
        manifestDetail.textContent = `${sc} · ${durability} · ${fullHash.slice(0, 19)}…`;
      }

      const pkt1 = document.querySelector('[data-pipe-packet="1"]');
      const pkt2 = document.querySelector('[data-pipe-packet="2"]');
      const pkt3 = document.querySelector('[data-pipe-packet="3"]');
      if (pkt1) {
        pkt1.textContent = dedupOn
          ? `1 FileUnit → ${Math.round(chunkBytes / 1024)} KiB DEDUP_CHUNK (${dedupAlgo})`
          : "1 FileUnit (Unsplit Whole-Object Stream) → DEDUP Bypassed";
      }
      if (pkt2) {
        const cLabel = compOn ? `${compAlgo} L${compLevel}` : "No Compress";
        const eLabel = cryptOn ? cryptMode : "No Crypt";
        pkt2.textContent = `1:1 Framed Transform (${cLabel} → ${eLabel})`;
      }
      if (pkt3) {
        pkt3.textContent = ecOn
          ? `4 MiB EC Stripes → ${ecK}+${ecM} GF(2^8) Shards → Manifest Commit`
          : `Single WHOLE_OBJECT (${repl}x) → Manifest Commit`;
      }

      // Update interchangeability comparison badge
      if (compareStatus) {
        if (!pinnedComparison) {
          compareStatus.hidden = true;
        } else {
          compareStatus.hidden = false;
          const sameHash = pinnedComparison.hash === fullHash;
          compareStatus.className = "pipe-hash-status " + (sameHash ? "pipe-hash-status--match" : "pipe-hash-status--diff");
          compareStatus.textContent = sameHash
            ? `INTERCHANGEABLE with ${pinnedComparison.storageClassId} (${pinnedComparison.policyId}.yaml) — identical parameterHash!`
            : `NOT INTERCHANGEABLE with ${pinnedComparison.storageClassId} — stage parameters differ.`;
        }
      }

      // Generate standalone YAML file content
      const yamlLines = [
        `# Standalone Magrathea Storage Pipeline Configuration`,
        `# Save as: storage-policies/${pid}.yaml`,
        `policyId: ${pid}`,
        `version: "1.0"`,
        `storageClassId: ${sc}`,
        `parameterHash: "${fullHash}"`,
        `durabilityProfile: ${durability}`,
        ``,
        `dedup:`,
        `  enabled: ${dedupOn}`,
      ];
      if (dedupOn) {
        yamlLines.push(
          `  scope: ${fields.dedupScope?.value || "GLOBAL"}`,
          `  chunkSizeBytes: ${chunkBytes}`,
          `  algorithm: ${dedupAlgo}`,
          `  alignment: ${dedupAlign}`,
        );
      }
      yamlLines.push(
        ``,
        `compression:`,
        `  enabled: ${compOn}`,
        `  algorithm: ${compAlgo}`,
        `  level: ${compOn ? compLevel : 0}`,
        ``,
        `encryption:`,
        `  enabled: ${cryptOn}`,
        `  mode: ${cryptOn ? cryptMode : "NONE"}`,
      );
      if (cryptOn && keyRef !== "-") {
        yamlLines.push(`  keyReference: ${keyRef}`);
      }
      yamlLines.push(
        ``,
        `replication:`,
        `  factor: ${repl}`,
        ``,
        `erasureCoding:`,
        `  enabled: ${ecOn}`,
        `  dataBlocks: ${ecOn ? ecK : 1}`,
        `  parityBlocks: ${ecOn ? ecM : 0}`,
      );

      if (yamlOut) {
        yamlOut.textContent = yamlLines.join("\n");
      }
    };

    // Bind clickable animated diagram nodes directly to stage checkboxes
    document.querySelectorAll("[data-pipe-node]").forEach((node) => {
      node.addEventListener("click", () => {
        const stage = node.getAttribute("data-pipe-node");
        if (stage === "dedup" && fields.dedupEnabled) fields.dedupEnabled.checked = !fields.dedupEnabled.checked;
        if (stage === "compress" && fields.compEnabled) fields.compEnabled.checked = !fields.compEnabled.checked;
        if (stage === "crypt" && fields.cryptEnabled) fields.cryptEnabled.checked = !fields.cryptEnabled.checked;
        if (stage === "ec" && fields.ecEnabled) fields.ecEnabled.checked = !fields.ecEnabled.checked;
        updateBuilder();
      });
    });

    Object.values(fields).forEach((el) => {
      el?.addEventListener("input", updateBuilder);
      el?.addEventListener("change", updateBuilder);
    });

    pipeBuilder.querySelectorAll("[data-pipe-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = presets[btn.getAttribute("data-pipe-preset")];
        if (!p) return;
        pipeBuilder.querySelectorAll("[data-pipe-preset]").forEach((b) => b.classList.toggle("is-selected", b === btn));
        if (fields.policyId) fields.policyId.value = p.policyId;
        if (fields.storageClassId) fields.storageClassId.value = p.storageClassId;
        if (fields.durability) fields.durability.value = p.durability;
        if (fields.dedupEnabled) fields.dedupEnabled.checked = p.dedupEnabled;
        if (fields.dedupScope) fields.dedupScope.value = p.dedupScope;
        if (fields.dedupChunk) fields.dedupChunk.value = p.dedupChunk;
        if (fields.dedupAlgo) fields.dedupAlgo.value = p.dedupAlgo;
        if (fields.dedupAlign) fields.dedupAlign.value = p.dedupAlign;
        if (fields.compEnabled) fields.compEnabled.checked = p.compEnabled;
        if (fields.compAlgo) fields.compAlgo.value = p.compAlgo;
        if (fields.compLevel) fields.compLevel.value = p.compLevel;
        if (fields.cryptEnabled) fields.cryptEnabled.checked = p.cryptEnabled;
        if (fields.cryptMode) fields.cryptMode.value = p.cryptMode;
        if (fields.cryptKeyRef) fields.cryptKeyRef.value = p.cryptKeyRef;
        if (fields.ecEnabled) fields.ecEnabled.checked = p.ecEnabled;
        if (fields.ecData) fields.ecData.value = p.ecData;
        if (fields.ecParity) fields.ecParity.value = p.ecParity;
        if (fields.replFactor) fields.replFactor.value = p.replFactor;
        updateBuilder();
      });
    });

    pinBtn?.addEventListener("click", () => {
      pinnedComparison = {
        storageClassId: (fields.storageClassId?.value || "STANDARD").trim(),
        policyId: (fields.policyId?.value || "minio-standard").trim(),
        hash: hashOut?.textContent || "",
      };
      pinBtn.textContent = `Pinned: ${pinnedComparison.storageClassId}`;
      updateBuilder();
    });

    copyYamlBtn?.addEventListener("click", async () => {
      if (!yamlOut?.textContent) return;
      try {
        await navigator.clipboard.writeText(yamlOut.textContent);
        const prev = copyYamlBtn.textContent;
        copyYamlBtn.textContent = "Copied YAML!";
        setTimeout(() => { copyYamlBtn.textContent = prev; }, 1500);
      } catch (_err) {
        // Optional clipboard
      }
    });

    downloadYamlBtn?.addEventListener("click", () => {
      if (!yamlOut?.textContent) return;
      const pid = (fields.policyId?.value || "custom-policy").trim().replace(/[^a-zA-Z0-9._-]/g, "-") || "custom-policy";
      const blob = new Blob([yamlOut.textContent + "\n"], { type: "text/yaml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${pid}.yaml`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    animToggle?.addEventListener("click", () => {
      const paused = canvas?.classList.toggle("is-paused");
      animToggle.textContent = paused ? "Resume Flow Animation" : "Pause Flow Animation";
      animToggle.setAttribute("aria-pressed", String(!paused));
    });

    updateBuilder();
  }

  // AWS-Grade Full-Width Single-Operation API Reference Workbench (208 individual operations)
  const awsWorkbench = document.querySelector("[data-aws-api-workbench]");
  const apiCatalog = Array.isArray(window.MAGRATHEA_API_CATALOG) ? window.MAGRATHEA_API_CATALOG : [];
  if (awsWorkbench && apiCatalog.length) {
    const searchInput = awsWorkbench.querySelector("[data-aws-api-search]");
    const groupSelect = awsWorkbench.querySelector("[data-aws-api-group]");
    const opSelect = awsWorkbench.querySelector("[data-aws-api-select]");
    const dirToggle = awsWorkbench.querySelector("[data-aws-api-dir-toggle]");
    const dirPanel = awsWorkbench.querySelector("[data-aws-api-directory]");
    const prevBtn = awsWorkbench.querySelector("[data-aws-api-prev]");
    const nextBtn = awsWorkbench.querySelector("[data-aws-api-next]");
    const countBadge = awsWorkbench.querySelector("[data-aws-api-count]");
    const opListEl = awsWorkbench.querySelector("[data-aws-api-list]");
    const detailEl = awsWorkbench.querySelector("[data-aws-api-detail]");

    let activeOpName = apiCatalog[0].name;
    let currentFiltered = [...apiCatalog];

    const setDirectoryOpen = (open) => {
      if (!dirPanel || !dirToggle) return;
      dirPanel.hidden = !open;
      dirToggle.setAttribute("aria-expanded", String(open));
      dirToggle.textContent = open ? "Hide Action Directory" : `Browse All Actions (${currentFiltered.length})`;
    };

    dirToggle?.addEventListener("click", () => {
      setDirectoryOpen(Boolean(dirPanel?.hidden));
    });

    const escapeHtml = (str) =>
      String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const methodBadgeClass = (method) => {
      const verb = String(method || "GET").split(/[ /]/)[0].toLowerCase();
      if (["get", "put", "post", "delete", "head"].includes(verb)) {
        return `api-method api-method--${verb}`;
      }
      return "api-method api-method--other";
    };

    const renderDetail = (op, pushHash = false) => {
      if (!op || !detailEl) return;
      activeOpName = op.name;
      if (pushHash) {
        history.replaceState(null, "", `#api-${op.name}`);
      }
      if (opSelect && opSelect.value !== op.name) {
        opSelect.value = op.name;
      }

      opListEl?.querySelectorAll("[data-op-btn]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-op-btn") === op.name);
      });

      const idx = currentFiltered.findIndex((o) => o.name === op.name);
      if (prevBtn) prevBtn.disabled = idx <= 0;
      if (nextBtn) nextBtn.disabled = idx < 0 || idx >= currentFiltered.length - 1;

      const paramsRows = (op.requestParams || [])
        .map(
          ([pName, pLoc, pType, pReq, pDesc]) =>
            `<tr><td><code>${escapeHtml(pName)}</code></td><td>${escapeHtml(pLoc)}</td><td><code>${escapeHtml(pType)}</code></td><td><strong>${escapeHtml(pReq)}</strong></td><td>${escapeHtml(pDesc)}</td></tr>`,
        )
        .join("");

      const bodySection =
        op.requestBody && op.requestBody.length
          ? `<div class="doc-table-wrap"><table class="doc-table"><thead><tr><th>Element / Field</th><th>Type</th><th>Required</th><th>Description &amp; Constraints</th></tr></thead><tbody>${op.requestBody
              .map(
                ([el, tp, rq, ds]) =>
                  `<tr><td><code>${escapeHtml(el)}</code></td><td><code>${escapeHtml(tp)}</code></td><td><strong>${escapeHtml(rq)}</strong></td><td>${escapeHtml(ds)}</td></tr>`,
              )
              .join("")}</tbody></table></div>`
          : `<p class="aws-api-empty">This operation does not take a request body.</p>`;

      const respRows = (op.responseElements || [])
        .map(
          ([rEl, rLoc, rType, rDesc]) =>
            `<tr><td><code>${escapeHtml(rEl)}</code></td><td>${escapeHtml(rLoc)}</td><td><code>${escapeHtml(rType)}</code></td><td>${escapeHtml(rDesc)}</td></tr>`,
        )
        .join("");

      const errRows = (op.errors || [])
        .map(
          ([eCode, eHttp, eDesc]) =>
            `<tr><td><code>${escapeHtml(eCode)}</code></td><td><code>${escapeHtml(eHttp)}</code></td><td>${escapeHtml(eDesc)}</td></tr>`,
        )
        .join("");

      const statusTone = op.status === "config-only" ? "badge" : "badge badge--active";

      detailEl.innerHTML = `
        <div class="aws-api-title-row">
          <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;min-width:0;">
            <span class="${methodBadgeClass(op.method)}">${escapeHtml(op.method)}</span>
            <h3>${escapeHtml(op.name)}</h3>
          </div>
          <span class="${statusTone}">${escapeHtml(op.status)}</span>
        </div>

        <div class="aws-api-uri-banner">
          ${escapeHtml(op.method)} ${escapeHtml(op.uri)}
        </div>

        <div class="aws-api-meta-strip">
          <div><span>Service Plane</span><code>${escapeHtml(op.service)}</code></div>
          <div><span>Category</span><code>${escapeHtml(op.groupTitle.replace(/^11\.\d+\s+/, ""))}</code></div>
          <div><span>Required Permission / Scope</span><code>${escapeHtml(op.iam)}</code></div>
        </div>

        <p>${escapeHtml(op.description)}</p>
        <div class="doc-callout doc-callout--note">
          <strong>Authorization &amp; Access Evaluation:</strong> ${escapeHtml(op.authNotes)}
        </div>

        <section class="aws-api-sec">
          <div class="aws-api-sec-head">
            <h4>Request Syntax</h4>
            <button type="button" class="copy-btn" data-inline-copy="${escapeHtml(op.requestSyntax)}">Copy Syntax</button>
          </div>
          <pre class="code-block"><code>${escapeHtml(op.requestSyntax)}</code></pre>
        </section>

        <section class="aws-api-sec">
          <h4>URI, Query &amp; Header Request Parameters</h4>
          ${
            paramsRows
              ? `<div class="doc-table-wrap"><table class="doc-table"><thead><tr><th>Parameter</th><th>Location</th><th>Type</th><th>Required</th><th>Description</th></tr></thead><tbody>${paramsRows}</tbody></table></div>`
              : `<p class="aws-api-empty">No additional URI or header parameters.</p>`
          }
        </section>

        <section class="aws-api-sec">
          <h4>Request Body Elements</h4>
          ${bodySection}
        </section>

        <section class="aws-api-sec">
          <div class="aws-api-sec-head">
            <h4>Response Syntax</h4>
            <button type="button" class="copy-btn" data-inline-copy="${escapeHtml(op.responseSyntax)}">Copy Response</button>
          </div>
          <pre class="code-block"><code>${escapeHtml(op.responseSyntax)}</code></pre>
        </section>

        <section class="aws-api-sec">
          <h4>Response Headers &amp; Elements</h4>
          ${
            respRows
              ? `<div class="doc-table-wrap"><table class="doc-table"><thead><tr><th>Element / Header</th><th>Location</th><th>Type</th><th>Description</th></tr></thead><tbody>${respRows}</tbody></table></div>`
              : `<p class="aws-api-empty">Standard HTTP status and correlation headers only (no response payload).</p>`
          }
        </section>

        <section class="aws-api-sec">
          <h4>Errors</h4>
          ${
            errRows
              ? `<div class="doc-table-wrap"><table class="doc-table"><thead><tr><th>Error Code</th><th>HTTP Status</th><th>Failure Condition &amp; Fail-Closed Semantics</th></tr></thead><tbody>${errRows}</tbody></table></div>`
              : `<p class="aws-api-empty">Standard HTTP authentication and transport errors.</p>`
          }
        </section>

        <section class="aws-api-sec">
          <div class="aws-api-sec-head">
            <h4>Examples (CLI &amp; Wire HTTP)</h4>
            <button type="button" class="copy-btn" data-inline-copy="${escapeHtml(op.cliExample)}">Copy CLI Command</button>
          </div>
          <pre class="code-block"><code>${escapeHtml(op.cliExample)}</code></pre>
        </section>
      `;

      detailEl.querySelectorAll("[data-inline-copy]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const val = btn.getAttribute("data-inline-copy") || "";
          try {
            await navigator.clipboard.writeText(val);
            const orig = btn.textContent;
            btn.textContent = "Copied!";
            setTimeout(() => {
              btn.textContent = orig;
            }, 1400);
          } catch (_e) {
            // Optional clipboard
          }
        });
      });
    };

    const renderList = (autoExpandOnQuery = false) => {
      const q = (searchInput?.value || "").trim().toLowerCase();
      const grp = groupSelect?.value || "all";
      currentFiltered = apiCatalog.filter((op) => {
        if (grp !== "all" && op.group !== grp) return false;
        if (!q) return true;
        const hay = `${op.name} ${op.uri} ${op.method} ${op.iam} ${op.summary} ${op.service}`.toLowerCase();
        return hay.includes(q);
      });

      if (countBadge) {
        countBadge.textContent = `${currentFiltered.length} / ${apiCatalog.length}`;
      }
      if (dirToggle && dirPanel?.hidden) {
        dirToggle.textContent = `Browse All Actions (${currentFiltered.length})`;
      }
      if (autoExpandOnQuery && q) {
        setDirectoryOpen(true);
      }

      if (opSelect) {
        let optGroup = "";
        const opts = [];
        currentFiltered.forEach((op) => {
          if (op.groupTitle !== optGroup) {
            if (optGroup) opts.push("</optgroup>");
            optGroup = op.groupTitle;
            opts.push(`<optgroup label="${escapeHtml(optGroup)}">`);
          }
          const sel = op.name === activeOpName ? " selected" : "";
          opts.push(`<option value="${escapeHtml(op.name)}"${sel}>[${escapeHtml(op.method.split(/[ /]/)[0])}] ${escapeHtml(op.name)}</option>`);
        });
        if (optGroup) opts.push("</optgroup>");
        opSelect.innerHTML = opts.join("") || `<option value="">No matching actions</option>`;
      }

      if (opListEl) {
        let currentGroup = "";
        const html = [];
        currentFiltered.forEach((op) => {
          if (op.groupTitle !== currentGroup) {
            currentGroup = op.groupTitle;
            html.push(`<li class="aws-api-group-label">${escapeHtml(currentGroup.replace(/^11\.\d+\s+/, ""))}</li>`);
          }
          const activeCls = op.name === activeOpName ? " is-active" : "";
          const shortVerb = op.method.split(/[ /]/)[0];
          html.push(
            `<li><button type="button" class="aws-api-item-btn${activeCls}" data-op-btn="${escapeHtml(op.name)}"><span class="aws-api-item-name">${escapeHtml(op.name)}</span><span class="${methodBadgeClass(op.method)}">${escapeHtml(shortVerb)}</span></button></li>`,
          );
        });

        opListEl.innerHTML = html.join("") || `<li class="aws-api-empty" style="padding:0.5rem;">No operations match filter.</li>`;
        opListEl.querySelectorAll("[data-op-btn]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const found = apiCatalog.find((o) => o.name === btn.getAttribute("data-op-btn"));
            if (found) {
              setDirectoryOpen(false);
              renderDetail(found, true);
            }
          });
        });
      }

      if (currentFiltered.length && !currentFiltered.some((o) => o.name === activeOpName)) {
        renderDetail(currentFiltered[0], false);
      } else {
        const cur = currentFiltered.find((o) => o.name === activeOpName);
        if (cur) renderDetail(cur, false);
      }
    };

    searchInput?.addEventListener("input", () => renderList(true));
    groupSelect?.addEventListener("change", () => renderList(false));
    opSelect?.addEventListener("change", () => {
      const found = apiCatalog.find((o) => o.name === opSelect.value);
      if (found) renderDetail(found, true);
    });
    prevBtn?.addEventListener("click", () => {
      const idx = currentFiltered.findIndex((o) => o.name === activeOpName);
      if (idx > 0) renderDetail(currentFiltered[idx - 1], true);
    });
    nextBtn?.addEventListener("click", () => {
      const idx = currentFiltered.findIndex((o) => o.name === activeOpName);
      if (idx >= 0 && idx < currentFiltered.length - 1) renderDetail(currentFiltered[idx + 1], true);
    });

    window.addEventListener("magrathea:select-api-op", (ev) => {
      const target = apiCatalog.find((o) => o.name.toLowerCase() === String(ev.detail || "").toLowerCase());
      if (target) {
        if (groupSelect) groupSelect.value = "all";
        if (searchInput) searchInput.value = "";
        activeOpName = target.name;
        setDirectoryOpen(false);
        renderList(false);
        renderDetail(target, false);
      }
    });

    window.addEventListener("magrathea:select-api-group", (ev) => {
      const grpId = String(ev.detail || "");
      const firstInGrp = apiCatalog.find((o) => o.group === grpId);
      if (groupSelect && firstInGrp) {
        groupSelect.value = grpId;
        if (searchInput) searchInput.value = "";
        activeOpName = firstInGrp.name;
        renderList(false);
        renderDetail(firstInGrp, false);
      }
    });

    const initialHash = (window.location.hash || "").replace(/^#/, "");
    if (initialHash.startsWith("api-group-")) {
      const grpId = initialHash.slice("api-group-".length);
      const first = apiCatalog.find((o) => o.group === grpId);
      if (groupSelect && first) {
        groupSelect.value = grpId;
        activeOpName = first.name;
      }
    } else if (initialHash.startsWith("api-") && initialHash !== "api-reference-chapter") {
      const target = apiCatalog.find((o) => o.name.toLowerCase() === initialHash.slice("api-".length).toLowerCase());
      if (target) activeOpName = target.name;
    }

    renderList(false);
    renderDetail(apiCatalog.find((o) => o.name === activeOpName) || apiCatalog[0], false);
  }
})();
