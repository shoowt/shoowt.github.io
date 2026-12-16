(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.33-1.76c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.55 2.55 0 0 0 3.49 1 2.56 2.56 0 0 1 .76-1.6c-2.67-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.24-3.22 4.3 4.3 0 0 1 .12-3.18s1.01-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23a4.3 4.3 0 0 1 .12 3.18 4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.8 5.62-5.48 5.92a2.86 2.86 0 0 1 .82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/></svg>`,
    layout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`
  };

  let activeCategory = "all";
  let toastTimeout = null;
  let lastFocusedEl = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Profile Hydration
     ------------------------------------------------------------------------ */
  function hydrateProfile() {
    const { profile } = data;
    document.getElementById("heroAvailability").textContent = profile.availability;
    document.getElementById("heroName").textContent = profile.name;
    document.getElementById("heroRole").textContent = profile.role;
    document.getElementById("heroBio").textContent = profile.bio;
    document.getElementById("cardName").textContent = profile.name;
    document.getElementById("cardMeta").textContent = `@${profile.handle} • ${profile.location}`;
    document.getElementById("profileAvatar").src = profile.avatarUrl;
    document.getElementById("heroGithubBtn").href = profile.links.github;
    document.getElementById("heroLinkedinBtn").href = profile.links.linkedin;
    document.getElementById("contactEmailText").textContent = profile.links.email;
    document.getElementById("currentYear").textContent = new Date().getFullYear();

    const statsEl = document.getElementById("heroStats");
    statsEl.innerHTML = profile.stats
      .map(
        (stat) => `
        <div class="stat-item">
          <span class="stat-value">${escapeHtml(stat.value)}</span>
          <span class="stat-label">${escapeHtml(stat.label)}</span>
        </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Interactive Terminal
     ------------------------------------------------------------------------ */
  function initTerminal() {
    const outputEl = document.getElementById("terminalOutput");
    const formEl = document.getElementById("terminalForm");
    const inputEl = document.getElementById("terminalInput");

    const commands = {
      help: () =>
        `Comandos disponíveis:\n<strong>whoami</strong>    — resumo do perfil\n<strong>stack</strong>     — principais tecnologias\n<strong>projetos</strong>  — projetos públicos em destaque\n<strong>contato</strong>   — canais diretos\n<strong>clear</strong>     — limpar terminal`,
      whoami: () =>
        `<strong>${escapeHtml(data.profile.name)}</strong> (@${escapeHtml(data.profile.handle)})\n${escapeHtml(data.profile.location)}\nEngenharia de Software (Univassouras) & ADS (UNINTER)\nFoco: Full-Stack, Back-End & Segurança Cibernética.`,
      stack: () =>
        `<strong>Back-End:</strong> Python, Java, Node.js, PostgreSQL, Supabase\n<strong>Front-End/Mobile:</strong> TypeScript, React, Next.js, Kotlin\n<strong>Segurança:</strong> Kali Linux, AES-256-GCM, Redes & CLI`,
      projetos: () =>
        data.projects
          .map((p) => `• <strong>${escapeHtml(p.title)}</strong> — ${escapeHtml(p.categoryLabel)}`)
          .join("\n"),
      contato: () =>
        `<strong>Email:</strong> ${escapeHtml(data.profile.links.email)}\n<strong>GitHub:</strong> github.com/${escapeHtml(data.profile.handle)}\n<strong>LinkedIn:</strong> linkedin.com/in/marcosspires`
    };

    function appendEntry(cmd, htmlOutput) {
      const entry = document.createElement("div");
      entry.className = "term-line";
      entry.innerHTML = `<div><span class="term-prompt">shoowt@rj:~$</span><span class="term-cmd">${escapeHtml(cmd)}</span></div><div class="term-out">${htmlOutput}</div>`;
      outputEl.appendChild(entry);
      outputEl.scrollTop = outputEl.scrollHeight;
    }

    function runCommand(rawCmd) {
      const cmd = rawCmd.trim().toLowerCase();
      if (!cmd) return;
      if (cmd === "clear") {
        outputEl.innerHTML = "";
        return;
      }
      if (commands[cmd]) {
        appendEntry(cmd, commands[cmd]());
      } else {
        appendEntry(
          cmd,
          `Comando não reconhecido: <strong>${escapeHtml(cmd)}</strong>. Digite <strong>help</strong> para listar opções.`
        );
      }
    }

    // Initial welcome state
    runCommand("whoami");
    runCommand("stack");

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(inputEl.value);
      inputEl.value = "";
    });

    document.querySelectorAll(".term-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        runCommand(chip.dataset.cmd || "");
        inputEl.focus();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Projects Filter & Grid
     ------------------------------------------------------------------------ */
  function renderFilters() {
    const container = document.getElementById("projectFilters");
    container.innerHTML = data.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? data.projects.length
            : data.projects.filter((p) => p.category === cat.id).length;
        const isActive = cat.id === activeCategory;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="filter-btn ${isActive ? "active" : ""}"
            data-category="${escapeHtml(cat.id)}"
          >
            ${escapeHtml(cat.label)}<span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category || "all";
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    const filtered =
      activeCategory === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    const standardProjects = filtered.filter(
      (p) => !(p.featured && activeCategory === "all")
    );
    const tailWideIds = new Set();
    if (standardProjects.length === 1) {
      tailWideIds.add(standardProjects[0].id);
    } else if (standardProjects.length % 3 === 2) {
      tailWideIds.add(standardProjects[standardProjects.length - 1].id);
      tailWideIds.add(standardProjects[standardProjects.length - 2].id);
    }

    grid.innerHTML = filtered
      .map((project) => {
        const isFeatured = project.featured && activeCategory === "all";
        const isWide = !isFeatured && tailWideIds.has(project.id);
        const highlightsHtml = isFeatured
          ? `<ul class="project-highlights-mini">${project.highlights
              .slice(0, 2)
              .map((h) => `<li>${escapeHtml(h)}</li>`)
              .join("")}</ul>`
          : "";

        const liveBtn = project.liveUrl
          ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
               Demo ${ICONS.external}
             </a>`
          : "";

        return `
          <article class="project-card ${isFeatured ? "featured" : ""} ${isWide ? "span-6" : ""}" style="--card-accent: ${escapeHtml(project.accent)}">
            <div class="project-top">
              <span class="project-cat">${escapeHtml(project.categoryLabel)}</span>
              <div class="project-badges">
                ${isFeatured ? '<span class="featured-badge">Destaque</span>' : ""}
                <span class="project-year">${escapeHtml(project.year)}</span>
              </div>
            </div>

            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
            <p class="project-summary">${escapeHtml(project.summary)}</p>

            ${highlightsHtml}

            <div class="project-tech">
              ${project.tech.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
            </div>

            <div class="project-footer">
              <div class="project-links">
                <a class="btn btn-secondary btn-sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
                  ${ICONS.github} Código
                </a>
                ${liveBtn}
              </div>
              <button class="btn btn-ghost btn-sm" type="button" data-project-id="${escapeHtml(project.id)}">
                Detalhes
              </button>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = data.projects.find((p) => p.id === btn.dataset.projectId);
        if (proj) openProjectModal(proj);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project Modal
     ------------------------------------------------------------------------ */
  function openProjectModal(project) {
    lastFocusedEl = document.activeElement;
    const modal = document.getElementById("projectModal");

    document.getElementById("modalKicker").textContent = `${project.categoryLabel} • ${project.visualTag}`;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalSubtitle").textContent = project.subtitle;
    document.getElementById("modalSummary").textContent = project.summary;

    document.getElementById("modalHighlights").innerHTML = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("modalTech").innerHTML = project.tech
      .map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`)
      .join("");

    const liveAction = project.liveUrl
      ? `<a class="btn btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
           Abrir demonstração ${ICONS.external}
         </a>`
      : "";

    document.getElementById("modalActions").innerHTML = `
      ${liveAction}
      <a class="btn btn-secondary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
        ${ICONS.github} Ver repositório no GitHub
      </a>`;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("modalCloseBtn").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initModalEvents() {
    const modal = document.getElementById("projectModal");
    document.getElementById("modalCloseBtn").addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  /* ------------------------------------------------------------------------
     About, Skills, Timeline & Contact
     ------------------------------------------------------------------------ */
  function renderAboutAndSkills() {
    const aboutEl = document.getElementById("aboutPanel");
    aboutEl.innerHTML = `
      ${data.profile.aboutParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
      <div class="about-tags">
        <span class="about-tag">📍 ${escapeHtml(data.profile.location)}</span>
        <span class="about-tag">🎓 Engenharia de Software &amp; ADS</span>
        <span class="about-tag">🛡️ Cybersecurity &amp; Back-End</span>
      </div>`;

    const skillsEl = document.getElementById("skillsGrid");
    skillsEl.innerHTML = data.skills
      .map(
        (group) => `
        <div class="skill-card reveal">
          <div class="skill-head">
            <div class="skill-icon">${ICONS[group.icon] || ICONS.terminal}</div>
            <h3 class="skill-title">${escapeHtml(group.group)}</h3>
          </div>
          <div class="skill-list">
            ${group.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function renderTimeline() {
    const list = document.getElementById("timelineList");
    list.innerHTML = data.timeline
      .map(
        (item) => `
        <article class="timeline-item reveal">
          <div class="timeline-top">
            <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
            <span class="timeline-period">${escapeHtml(item.period)}</span>
          </div>
          <div class="timeline-org">${escapeHtml(item.organization)}</div>
          <p class="timeline-desc">${escapeHtml(item.description)}</p>
        </article>`
      )
      .join("");
  }

  function renderContact() {
    const { links } = data.profile;
    const channels = [
      {
        label: "GitHub",
        sub: "@shoowt",
        href: links.github,
        icon: ICONS.github
      },
      {
        label: "LinkedIn",
        sub: "/in/marcosspires",
        href: links.linkedin,
        icon: ICONS.linkedin
      },
      {
        label: "E-mail",
        sub: "Enviar mensagem",
        href: `mailto:${links.email}`,
        icon: ICONS.mail
      },
      {
        label: "WhatsApp",
        sub: "Conversa direta",
        href: links.whatsapp,
        icon: ICONS.phone
      }
    ];

    document.getElementById("contactLinksGrid").innerHTML = channels
      .map(
        (ch) => `
        <a class="contact-link-card" href="${escapeHtml(ch.href)}" ${ch.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
          <div class="contact-link-icon">${ch.icon}</div>
          <div>
            <div class="contact-link-label">${escapeHtml(ch.label)}</div>
            <div class="contact-link-sub">${escapeHtml(ch.sub)}</div>
          </div>
        </a>`
      )
      .join("");

    document.getElementById("copyEmailBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(links.email);
        showToast("E-mail copiado para a área de transferência!");
      } catch {
        const temp = document.createElement("textarea");
        temp.value = links.email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
        showToast("E-mail copiado!");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Header Scroll, Active Section & Mobile Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");

    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle("scrolled", y > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progress.style.width = `${pct}%`;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    // Scroll spy
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links .nav-link");
    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  hydrateProfile();
  initTerminal();
  renderFilters();
  renderProjects();
  renderAboutAndSkills();
  renderTimeline();
  renderContact();
  initModalEvents();
  initNavigation();
  initReveal();
})();
