(() => {
  const THEME_STORAGE_KEY = "color-scheme";
  const THEME_META_COLORS = {
    light: "#F6F3EC",
    dark: "#151412"
  };

  const announcer = document.getElementById("live-announcer");
  let announceTimer;

  function announce(message) {
    if (!announcer) return;
    window.clearTimeout(announceTimer);
    announcer.textContent = "";
    announceTimer = window.setTimeout(() => {
      announcer.textContent = message;
    }, 30);
  }

  /* Theme toggle */
  const themeToggle = document.getElementById("theme-toggle");
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function getCurrentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist = true) {
    const next = theme === "dark" ? "dark" : "light";
    if (next === "dark") {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }

    if (colorSchemeMeta) colorSchemeMeta.content = next;
    if (themeColorMeta) themeColorMeta.content = THEME_META_COLORS[next];

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (err) {
        // Ignore storage errors (e.g., private browsing or blocked storage)
      }
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
      announce(`Switched to ${next} theme`);
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === THEME_STORAGE_KEY) {
      applyTheme(event.newValue === "dark" ? "dark" : "light", false);
    }
  });

  /* Mobile navigation drawer */
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  function closeMobileNav() {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileNav();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMobileNav();
        menuToggle.focus();
      }
    });

    const desktopMedia = window.matchMedia("(min-width: 47.5625rem)");
    desktopMedia.addEventListener("change", (event) => {
      if (event.matches) closeMobileNav();
    });
  }

  /* Project category filtering */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll(".project-card[data-category]"));

  const FILTER_LABELS = {
    all: "",
    systems: "Systems ",
    ai: "AI / ML ",
    games: "Games "
  };

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn === button));
        });

        projectCards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter;
          card.hidden = !matches;
          if (matches) visibleCount += 1;
        });

        const label = FILTER_LABELS[filter] ?? "";
        const noun = visibleCount === 1 ? "project" : "projects";
        announce(`Showing ${visibleCount} ${label}${noun}`);
      });
    });
  }

  /* Top-layer exit animation detection (per Modern Web Guidance) */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText =
      "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeTopLayer(dialogElement) {
    if (!dialogElement.open) return;

    if (!supportsTopLayerExit()) {
      dialogElement.setAttribute("data-closing", "");
      const animations = dialogElement.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((anim) => anim.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 2000))
        ]);
      }
      if (!dialogElement.hasAttribute("data-closing")) return;
      dialogElement.removeAttribute("data-closing");
    }

    dialogElement.close();
  }

  /* Native detail <dialog> controller */
  const dialog = document.getElementById("detail-dialog");
  const dialogClose = document.getElementById("dialog-close");
  const dialogMeta = document.getElementById("dialog-meta");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogOverview = document.getElementById("dialog-overview");
  const dialogFigure = document.getElementById("dialog-figure");
  const dialogPicture = document.getElementById("dialog-picture");
  const dialogFigcaption = document.getElementById("dialog-figcaption");
  const dialogHighlights = document.getElementById("dialog-highlights");
  const dialogStack = document.getElementById("dialog-stack");
  const dialogLinks = document.getElementById("dialog-links");
  const dialogNote = document.getElementById("dialog-note");

  let lastTrigger = null;

  function renderDialogContent(item) {
    dialogMeta.textContent = item.meta;
    dialogTitle.textContent = item.title;
    dialogOverview.textContent = item.overview;

    dialogPicture.replaceChildren();
    if (item.image) {
      const source = document.createElement("source");
      source.srcset = item.image.webp;
      source.type = "image/webp";

      const img = document.createElement("img");
      img.src = item.image.fallback;
      img.alt = item.image.alt;
      img.width = item.image.width;
      img.height = item.image.height;
      img.loading = "lazy";

      dialogPicture.append(source, img);
      dialogFigcaption.textContent = item.image.caption;
      dialogFigure.hidden = false;
    } else {
      dialogFigcaption.textContent = "";
      dialogFigure.hidden = true;
    }

    dialogHighlights.replaceChildren(
      ...item.highlights.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );

    dialogStack.replaceChildren(
      ...item.stack.map((tech) => {
        const li = document.createElement("li");
        li.textContent = tech;
        return li;
      })
    );

    dialogLinks.replaceChildren(
      ...(item.links || []).map((link, index) => {
        const anchor = document.createElement("a");
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.className = index === 0 ? "btn btn-primary" : "btn btn-secondary";
        anchor.textContent = link.label;
        return anchor;
      })
    );

    if (item.note) {
      dialogNote.textContent = item.note;
      dialogNote.hidden = false;
    } else {
      dialogNote.textContent = "";
      dialogNote.hidden = true;
    }
  }

  if (dialog) {
    document.querySelectorAll(".detail-trigger[data-item-id]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const itemId = trigger.dataset.itemId;
        const item = window.PORTFOLIO_ITEMS?.[itemId];
        if (!item) return;

        lastTrigger = trigger;
        renderDialogContent(item);
        dialog.removeAttribute("data-closing");
        dialog.showModal();
        dialog.scrollTop = 0;
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener("click", () => {
        closeTopLayer(dialog);
      });
    }

    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    // Safari fallback for declarative closedby="any" light-dismiss
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;

        if (!isInside) {
          closeTopLayer(dialog);
        }
      });
    }

    dialog.addEventListener("close", () => {
      dialog.removeAttribute("data-closing");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
        lastTrigger = null;
      }
    });
  }

  /* Copy email button */
  const copyEmailBtn = document.getElementById("copy-email");
  if (copyEmailBtn) {
    const defaultLabel = copyEmailBtn.textContent.trim();
    let resetTimer;

    async function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      const copied = document.execCommand("copy");
      temp.remove();
      if (!copied) throw new Error("Copy failed");
    }

    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email;
      if (!email) return;

      window.clearTimeout(resetTimer);
      try {
        await copyText(email);
        copyEmailBtn.textContent = "Copied!";
        announce("Email address copied to clipboard");
      } catch (err) {
        copyEmailBtn.textContent = email;
        announce(`Could not copy automatically. Email address is ${email}`);
      }

      resetTimer = window.setTimeout(() => {
        copyEmailBtn.textContent = defaultLabel;
      }, 2200);
    });
  }
})();
