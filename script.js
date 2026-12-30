(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  // Brand SVG Icons for Facebook, WhatsApp, Instagram, LinkedIn, GitHub
  const SOCIAL_ICONS = {
    Facebook: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z"/></svg>`,
    WhatsApp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.39 1.3-1.93 1.38-.49.07-1.12.1-1.8-.11-.42-.13-.95-.31-1.64-.61-2.89-1.25-4.78-4.16-4.92-4.35-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>`,
    Instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    LinkedIn: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>`,
    GitHub: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.87 8.33 6.84 9.68.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2z"/></svg>`,
    YouTube: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>`,
    Discord: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`
  };

  const HOBBY_ICONS = {
    gamepad: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="11" x2="10" y2="11"></line><line x1="8" y1="9" x2="8" y2="13"></line><line x1="15" y1="12" x2="15.01" y2="12"></line><line x1="18" y1="10" x2="18.01" y2="10"></line><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"></path></svg>`,
    tv: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>`,
    moon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    phone: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`
  };

  function el(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    const toast = el("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  // 1. Populate Content from SITE_CONFIG
  function populateContent() {
    document.title = `${cfg.fullName} — Personal Portfolio`;

    el("canvasLabel").textContent = cfg.heroSpecs.canvasLabel;
    el("heroDisplayWord").textContent = cfg.heroDisplayName;
    if (cfg.heroAliasTag && el("heroAliasText")) {
      el("heroAliasText").textContent = cfg.heroAliasTag;
    }
    if (cfg.heroBio && el("heroBioText")) {
      el("heroBioText").textContent = cfg.heroBio;
    }
    if (el("heroAvailability")) el("heroAvailability").textContent = cfg.availability;
    if (el("heroFullName")) el("heroFullName").textContent = cfg.fullName;
    if (el("heroHeadline")) el("heroHeadline").textContent = cfg.headline;
    el("heroLocation").textContent = cfg.location;
    el("footerName").textContent = cfg.fullName;

    const portrait = el("heroPortrait");
    portrait.src = cfg.portraitSrc;
    portrait.alt = `${cfg.fullName} portrait`;

    // Palette Swatches (if present)
    const paletteEl = el("heroPalette");
    if (paletteEl) {
      paletteEl.innerHTML = "";
      cfg.heroSpecs.paletteColors.forEach((hex) => {
        const sw = document.createElement("span");
        sw.className = "swatch";
        sw.style.background = hex;
        sw.title = hex;
        paletteEl.appendChild(sw);
      });
    }

    // Hero quick connect
    const heroEmail = el("heroEmailLink");
    heroEmail.textContent = cfg.contact.email;
    heroEmail.href = `mailto:${cfg.contact.email}`;

    const pillsWrap = el("heroSocialPills");
    pillsWrap.innerHTML = "";
    cfg.socials.forEach((s) => {
      const a = document.createElement("a");
      a.className = "mini-social-btn";
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = `${s.name} (${s.handle})`;
      a.innerHTML = SOCIAL_ICONS[s.name] || s.name.slice(0, 2);
      pillsWrap.appendChild(a);
    });

    // About / Who I Am
    el("aboutEyebrow").textContent = cfg.about.eyebrow;
    el("aboutTitle").textContent = cfg.about.title;
    const bioWrap = el("aboutBio");
    bioWrap.innerHTML = "";
    cfg.about.bio.forEach((para) => {
      const p = document.createElement("p");
      p.textContent = para;
      bioWrap.appendChild(p);
    });

    const factsGrid = el("factsGrid");
    factsGrid.innerHTML = "";
    cfg.about.quickFacts.forEach((f) => {
      const item = document.createElement("div");
      item.className = "fact-item";
      item.innerHTML = `<div class="fact-label mono">${escapeHtml(f.label)}</div><div class="fact-value">${escapeHtml(f.value)}</div>`;
      factsGrid.appendChild(item);
    });

    // What I'm Doing
    el("doingEyebrow").textContent = cfg.doing.eyebrow;
    el("doingTitle").textContent = cfg.doing.title;
    const doingGrid = el("doingGrid");
    doingGrid.innerHTML = "";
    cfg.doing.cards.forEach((c) => {
      const card = document.createElement("article");
      card.className = "doing-card";
      card.innerHTML = `
        <div class="doing-accent-bar" style="background:${escapeHtml(c.accent)}"></div>
        <div class="doing-tag mono">${escapeHtml(c.tag)}</div>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.description)}</p>
      `;
      doingGrid.appendChild(card);
    });

    // Educational Records
    el("eduEyebrow").textContent = cfg.education.eyebrow;
    el("eduTitle").textContent = cfg.education.title;
    const eduWrap = el("educationTimeline");
    eduWrap.innerHTML = "";
    cfg.education.records.forEach((rec) => {
      const row = document.createElement("article");
      row.className = "edu-card";
      row.innerHTML = `
        <div><span class="edu-period mono">${escapeHtml(rec.period)}</span></div>
        <div class="edu-main">
          <h3>${escapeHtml(rec.degree)}</h3>
          <div class="edu-inst">${escapeHtml(rec.institution)} · ${escapeHtml(rec.location)}</div>
          <p class="edu-highlights">${escapeHtml(rec.highlights)}</p>
        </div>
        <div class="edu-grade mono">${escapeHtml(rec.grade)}</div>
      `;
      eduWrap.appendChild(row);
    });

    // Hobbies
    if (cfg.hobbies && el("hobbiesGrid")) {
      el("hobbiesEyebrow").textContent = cfg.hobbies.eyebrow;
      el("hobbiesTitle").textContent = cfg.hobbies.title;
      const hobbiesGrid = el("hobbiesGrid");
      hobbiesGrid.innerHTML = "";
      cfg.hobbies.items.forEach((h) => {
        const card = document.createElement("article");
        card.className = "hobby-card";
        card.style.setProperty("--hobby-accent", h.accent);
        card.innerHTML = `
          <div class="hobby-icon-box">${HOBBY_ICONS[h.icon] || ""}</div>
          <div class="hobby-tag mono">${escapeHtml(h.tag)}</div>
          <h3>${escapeHtml(h.title)}</h3>
          <p>${escapeHtml(h.description)}</p>
        `;
        hobbiesGrid.appendChild(card);
      });
    }

    // Social Handles
    const socialsGrid = el("socialsGrid");
    socialsGrid.innerHTML = "";
    cfg.socials.forEach((s) => {
      const a = document.createElement("a");
      a.className = "social-card";
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.setProperty("--social-color", s.color);
      a.innerHTML = `
        <div class="social-top">
          <span class="social-icon-wrap">${SOCIAL_ICONS[s.name] || ""}</span>
          <span class="social-arrow">↗</span>
        </div>
        <div>
          <h3 class="social-name">${escapeHtml(s.name)}</h3>
          <div class="social-handle mono">${escapeHtml(s.handle)}</div>
          <div class="social-note">${escapeHtml(s.note)}</div>
        </div>
      `;
      socialsGrid.appendChild(a);
    });

    // Contact & Mail
    el("contactEyebrow").textContent = cfg.contact.eyebrow;
    el("contactTitle").textContent = cfg.contact.title;
    el("contactSubtitle").textContent = cfg.contact.subtitle;
    const contactEmail = el("contactEmailLink");
    contactEmail.textContent = cfg.contact.email;
    contactEmail.href = `mailto:${cfg.contact.email}`;
    el("contactPhoneText").textContent = cfg.contact.phone;
    el("contactAddressText").textContent = cfg.contact.address;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 2. Twenty-Cursor "Agentic Build" Live Choreography
  const AGENT_CURSORS = [
    { label: "@layout", color: "#E85032", start: [8, 12], mid: [34, 24], end: [9, 17] },
    { label: "@type", color: "#F59E0B", start: [88, 10], mid: [54, 18], end: [82, 16] },
    { label: "@cutout", color: "#C80064", start: [52, 92], mid: [50, 62], end: [11, 51] },
    { label: "@grid", color: "#11468F", start: [12, 82], mid: [26, 52], end: [26, 74] },
    { label: "@palette", color: "#0F9D58", start: [90, 78], mid: [20, 70], end: [16, 78] },
    { label: "@motion", color: "#8B5CF6", start: [76, 14], mid: [66, 36], end: [72, 48] },
    { label: "@align", color: "#EC4899", start: [18, 30], mid: [48, 32], end: [50, 14] },
    { label: "@spacing", color: "#06B6D4", start: [92, 40], mid: [78, 62], end: [82, 72] },
    { label: "@identity", color: "#2563EB", start: [6, 60], mid: [14, 68], end: [18, 64] },
    { label: "@connect", color: "#10B981", start: [94, 58], mid: [82, 68], end: [84, 62] },
    { label: "@vector", color: "#EF4444", start: [30, 8], mid: [44, 28], end: [38, 26] },
    { label: "@layers", color: "#6366F1", start: [65, 8], mid: [60, 26], end: [62, 24] },
    { label: "@edu", color: "#D97706", start: [40, 94], mid: [44, 78], end: [46, 86] },
    { label: "@social", color: "#1877F2", start: [74, 90], mid: [80, 82], end: [86, 84] },
    { label: "@mail", color: "#E11D48", start: [84, 24], mid: [76, 58], end: [76, 68] },
    { label: "@shadow", color: "#4B5563", start: [46, 14], mid: [48, 55], end: [49, 76] },
    { label: "@tokens", color: "#0D9488", start: [22, 48], mid: [28, 62], end: [22, 58] },
    { label: "@scale", color: "#7C3AED", start: [68, 42], mid: [56, 38], end: [58, 36] },
    { label: "@polish", color: "#EA580C", start: [36, 70], mid: [44, 42], end: [42, 52] },
    { label: "@export", color: "#141416", start: [90, 90], mid: [66, 84], end: [58, 90] }
  ];

  let activeTimers = [];
  let cursorAnimFrame = null;

  function clearBuildTimers() {
    activeTimers.forEach((t) => clearTimeout(t));
    activeTimers = [];
    if (cursorAnimFrame) {
      cancelAnimationFrame(cursorAnimFrame);
      cursorAnimFrame = null;
    }
  }

  function createCursorNode(spec) {
    const node = document.createElement("div");
    node.className = "agent-cursor";
    node.innerHTML = `
      <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
        <path d="M1.5 1.5L14 7.6L8.2 9.7L5.8 15.8L1.5 1.5Z" fill="${spec.color}" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
      </svg>
      <div class="agent-cursor-tag" style="background:${spec.color}">${spec.label}</div>
    `;
    return node;
  }

  function cubicBezier(p0, p1, p2, t) {
    const u = 1 - t;
    return u * u * p0 + 2 * u * t * p1 + t * t * p2;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function runAgenticBuild() {
    clearBuildTimers();

    const frame = el("heroFrame");
    const layer = el("cursorsLayer");
    const badgeText = el("buildBadgeText");
    const items = frame.querySelectorAll(".build-item");

    // Reset state
    frame.classList.remove("phase-1", "build-done");
    frame.classList.add("is-building");
    items.forEach((item) => item.classList.remove("is-visible"));
    if (badgeText) badgeText.textContent = "20 cursors building live…";

    layer.innerHTML = "";
    const rect = frame.getBoundingClientRect();
    const width = rect.width || 1100;
    const height = rect.height || 720;

    // Create 20 cursor DOM nodes
    const cursors = AGENT_CURSORS.map((spec, idx) => {
      const node = createCursorNode(spec);
      layer.appendChild(node);
      return {
        spec,
        node,
        delay: (idx % 5) * 75,
        duration: 2150 + (idx % 4) * 160,
        keepIdle: idx < 3
      };
    });

    // Choreography phases
    activeTimers.push(setTimeout(() => frame.classList.add("phase-1"), 90));

    activeTimers.push(
      setTimeout(() => {
        frame.querySelectorAll('.build-item[data-phase="2"]').forEach((n) => n.classList.add("is-visible"));
      }, 480)
    );

    activeTimers.push(
      setTimeout(() => {
        frame.querySelectorAll('.build-item[data-phase="3"]').forEach((n) => n.classList.add("is-visible"));
      }, 980)
    );

    activeTimers.push(
      setTimeout(() => {
        frame.querySelectorAll('.build-item[data-phase="4"]').forEach((n) => n.classList.add("is-visible"));
      }, 1380)
    );

    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      let anyRunning = false;

      cursors.forEach((c) => {
        const local = elapsed - c.delay;
        if (local < 0) {
          anyRunning = true;
          const x = (c.spec.start[0] / 100) * width;
          const y = (c.spec.start[1] / 100) * height;
          c.node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          c.node.style.opacity = "0";
          return;
        }

        const rawT = Math.min(1, local / c.duration);
        const t = easeOutCubic(rawT);

        const x = (cubicBezier(c.spec.start[0], c.spec.mid[0], c.spec.end[0], t) / 100) * width;
        const y = (cubicBezier(c.spec.start[1], c.spec.mid[1], c.spec.end[1], t) / 100) * height;

        c.node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        c.node.style.opacity = rawT < 0.92 ? "1" : c.keepIdle ? "0.88" : String(Math.max(0, 1 - (rawT - 0.92) / 0.08));

        if (rawT < 1) anyRunning = true;
      });

      if (anyRunning) {
        cursorAnimFrame = requestAnimationFrame(tick);
      } else {
        // Build complete: retire non-idle cursors cleanly
        cursors.forEach((c) => {
          if (!c.keepIdle) {
            c.node.style.opacity = "0";
          }
        });
        frame.classList.remove("is-building");
        frame.classList.add("build-done");
        if (badgeText) badgeText.textContent = "Shared design file · Live";
        startIdleCursorDrift(cursors.filter((c) => c.keepIdle), width, height);
      }
    }

    cursorAnimFrame = requestAnimationFrame(tick);
  }

  function startIdleCursorDrift(idleCursors, width, height) {
    // Skip continuous 60fps transform loop on mobile/narrow viewports to prevent iOS Safari memory/scroll crashes
    if (window.innerWidth <= 820) return;
    const baseTime = performance.now();
    function drift(now) {
      if (el("heroFrame").classList.contains("is-building")) return;
      if (document.hidden || window.scrollY > window.innerHeight) {
        cursorAnimFrame = requestAnimationFrame(drift);
        return;
      }
      const t = (now - baseTime) / 1000;
      idleCursors.forEach((c, i) => {
        const baseX = (c.spec.end[0] / 100) * width;
        const baseY = (c.spec.end[1] / 100) * height;
        const dx = Math.sin(t * (0.9 + i * 0.25) + i * 2) * 14;
        const dy = Math.cos(t * (0.8 + i * 0.2) + i) * 10;
        c.node.style.transform = `translate3d(${baseX + dx}px, ${baseY + dy}px, 0)`;
      });
      cursorAnimFrame = requestAnimationFrame(drift);
    }
    cursorAnimFrame = requestAnimationFrame(drift);
  }

  // 3. Interactive Blueprint Mode, Coordinates & Interactions
  function initInteractions() {
    const heroFrame = el("heroFrame");
    const coordReadout = el("coordReadout");

    heroFrame.addEventListener("mousemove", (e) => {
      const r = heroFrame.getBoundingClientRect();
      const x = Math.max(0, Math.round(e.clientX - r.left)).toString().padStart(4, "0");
      const y = Math.max(0, Math.round(e.clientY - r.top)).toString().padStart(4, "0");
      coordReadout.innerHTML = `X: ${x} &nbsp; Y: ${y}`;
    });

    const toggleBtn = el("toggleBlueprintBtn");
    toggleBtn.addEventListener("click", () => {
      const active = document.body.classList.toggle("blueprint-mode");
      toggleBtn.setAttribute("aria-pressed", String(active));
      showToast(active ? "Blueprint wireframe ON" : "Blueprint wireframe OFF");
    });

    initThemeToggle();

    el("replayBuildBtn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      runAgenticBuild();
    });

    // Copy buttons
    el("copyEmailBtn").addEventListener("click", () => copyText(cfg.contact.email, "Email copied!"));
    el("copyPhoneBtn").addEventListener("click", () => copyText(cfg.contact.phone, "Phone number copied!"));

    // Contact form: compose mailto or copy draft
    el("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = el("senderName").value.trim();
      const email = el("senderEmail").value.trim();
      const message = el("senderMessage").value.trim();
      const subject = encodeURIComponent(`Hello from ${name} (${email})`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${cfg.contact.email}?subject=${subject}&body=${body}`;
      showToast("Opening your mail app…");
    });

    el("copyDraftBtn").addEventListener("click", () => {
      const name = el("senderName").value.trim() || "Visitor";
      const email = el("senderEmail").value.trim() || "no-reply";
      const message = el("senderMessage").value.trim() || "(empty message)";
      copyText(`To: ${cfg.contact.email}\nFrom: ${name} <${email}>\n\n${message}`, "Message draft copied!");
    });

    // Scroll reveal for below-the-fold sections
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal-section").forEach((sec) => observer.observe(sec));

    initLiquidNav();
  }

  function initThemeToggle() {
    const btn = el("themeToggleBtn");
    const icon = el("themeIcon");
    const label = el("themeLabel");
    if (!btn) return;

    const SUN_SVG = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;
    const MOON_SVG = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;

    function applyTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.setAttribute("data-theme", theme);
      btn.setAttribute("aria-pressed", String(isDark));
      if (label) label.textContent = isDark ? "Light" : "Dark";
      if (icon) icon.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    }

    const saved = localStorage.getItem("portfolio-theme") || "light";
    applyTheme(saved);

    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("portfolio-theme", next);
      applyTheme(next);
      showToast(next === "dark" ? "Dark theme enabled" : "Light theme enabled");
    });
  }

  function initLiquidNav() {
    const nav = el("topbarNav");
    const pill = el("navLiquidGlass");
    if (!nav || !pill) return;

    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const sections = links
      .map((a) => ({ link: a, target: document.querySelector(a.getAttribute("href")) }))
      .filter((item) => item.target);

    let activeLink = null;
    let clickLockUntil = 0;
    let stretchTimer = null;

    function positionPill(link, animateStretch = true) {
      if (!link) {
        pill.classList.remove("is-visible");
        links.forEach((l) => l.classList.remove("is-active"));
        activeLink = null;
        return;
      }

      const changed = activeLink !== link;
      activeLink = link;
      links.forEach((l) => l.classList.toggle("is-active", l === link));

      const x = link.offsetLeft;
      const w = link.offsetWidth;
      pill.style.width = `${w}px`;
      pill.classList.add("is-visible");

      if (changed && animateStretch) {
        clearTimeout(stretchTimer);
        pill.style.transform = `translate3d(${x}px, 0, 0) scaleX(1.08) scaleY(0.92)`;
        stretchTimer = setTimeout(() => {
          pill.style.transform = `translate3d(${x}px, 0, 0) scaleX(1) scaleY(1)`;
        }, 170);
      } else {
        pill.style.transform = `translate3d(${x}px, 0, 0) scaleX(1) scaleY(1)`;
      }
    }

    function updateFromScroll() {
      if (performance.now() < clickLockUntil) return;

      const scrollPos = window.scrollY;
      const nearBottom = window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 48;
      if (nearBottom && sections.length) {
        positionPill(sections[sections.length - 1].link);
        return;
      }

      const triggerY = scrollPos + 240;
      let current = null;
      for (const item of sections) {
        if (triggerY >= item.target.offsetTop) {
          current = item.link;
        }
      }
      positionPill(current);
    }

    links.forEach((link) => {
      link.addEventListener("click", () => {
        clickLockUntil = performance.now() + 750;
        positionPill(link, true);
      });
    });

    let scrollRaf = null;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = null;
          updateFromScroll();
        });
      },
      { passive: true }
    );

    window.addEventListener("resize", () => {
      if (activeLink) positionPill(activeLink, false);
    });

    updateFromScroll();
  }

  function copyText(value, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(() => showToast(successMsg));
    } else {
      const tmp = document.createElement("textarea");
      tmp.value = value;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
      showToast(successMsg);
    }
  }

  // Boot
  populateContent();
  initInteractions();
  runAgenticBuild();
})();
