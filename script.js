// ============================================================
// 🚀 PORTFOLIO SCRIPT — Main application logic
// ============================================================
// This file reads data from data.js and builds the page.
// Students should NOT need to edit this file.
// ============================================================

// ============================================================
// 1. HELPER: Get SVG icon by platform name
// ============================================================
// Returns an inline SVG string for social media icons.
// Supports: github, linkedin, twitter, instagram, email,
//           codepen, devto, medium, youtube
function getSocialIcon(iconName) {
  const icons = {
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`,

    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,

    twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,

    instagram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`,

    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,

    codepen: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.144 13.067v-2.134L16.55 12zm1.712 1.324-5.36 3.572V14.89l3.136-2.1zm-13.712 0 2.224 1.49-3.136 2.1V17.89zm5.36 3.572-5.36-3.572 2.224-1.49 3.136 2.1zm.856-4.853L9.224 12l3.136-2.11L15.496 12zM.856 7.063l5.36-3.572V6.89l-3.136 2.1zm13.712 0L12.344 5.57l3.136-2.1V6.89zm-5.36-3.572 5.36 3.572-2.224 1.49-3.136-2.1zM24 7.063v9.874L12 24 0 16.937V7.063L12 0z"/></svg>`,

    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12z"/></svg>`,
  };

  return icons[iconName] || icons.github;
}

// ============================================================
// 2. HELPER: Get skill abbreviation for icon
// ============================================================
// Creates a short 2-letter abbreviation from a skill name.
function getSkillAbbreviation(skillName) {
  const words = skillName.split(/[\s\/&]+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return skillName.substring(0, 2).toUpperCase();
}

// Logos come from the Devicon and Simple Icons libraries.
// "color" marks single-colour logos; "invert" marks black logos that need
// flipping to white in dark mode.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons";
const SIMPLE = "https://cdn.jsdelivr.net/npm/simple-icons@16/icons";
const skillLogos = {
  "Python": { src: `${DEVICON}/python/python-original.svg` },
  "TypeScript": { src: `${DEVICON}/typescript/typescript-original.svg` },
  "JavaScript": { src: `${DEVICON}/javascript/javascript-original.svg` },
  "HTML & CSS": { src: `${DEVICON}/html5/html5-original.svg` },
  "OpenCV": { src: `${DEVICON}/opencv/opencv-original.svg` },
  "NumPy": { src: `${DEVICON}/numpy/numpy-original.svg` },
  "React": { src: `${DEVICON}/react/react-original.svg` },
  "Next.js": { src: `${DEVICON}/nextjs/nextjs-original.svg`, invert: true },
  "Tailwind CSS": { src: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  "Flask": { src: `${DEVICON}/flask/flask-original.svg`, invert: true },
  "Prisma": { src: `${DEVICON}/prisma/prisma-original.svg`, invert: true },
  "PostgreSQL": { src: `${DEVICON}/postgresql/postgresql-original.svg` },
  "Supabase": { src: `${DEVICON}/supabase/supabase-original.svg` },
  "Google Cloud": { src: `${DEVICON}/googlecloud/googlecloud-original.svg` },
  "Git": { src: `${DEVICON}/git/git-original.svg` },
  "GitHub Actions": { src: `${DEVICON}/githubactions/githubactions-original.svg` },
  "Docker": { src: `${DEVICON}/docker/docker-original.svg` },
  "pytest": { src: `${DEVICON}/pytest/pytest-original.svg` },
  "MediaPipe": { src: `${SIMPLE}/mediapipe.svg`, color: "#0097a7" },
  "SciPy": { src: `${SIMPLE}/scipy.svg`, color: "#5b8fe0" },
  "CrewAI": { src: `${SIMPLE}/crewai.svg`, color: "#ff5a50" },
  "Zod": { src: `${SIMPLE}/zod.svg`, color: "#408aff" },
  "Neon": { src: `${SIMPLE}/neon.svg`, color: "#22b880" },
};

const lineIcon = (paths) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const DATABASE_PATHS = `<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>`;
const categoryIcons = {
  code: lineIcon(`<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>`),
  eye: lineIcon(`<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`),
  layers: lineIcon(`<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>`),
  database: lineIcon(DATABASE_PATHS),
  wrench: lineIcon(`<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>`),
};

function getSkillLogo(name) {
  if (name === "SQL") return `<span class="skill-logo skill-logo-line">${lineIcon(DATABASE_PATHS)}</span>`;
  const logo = skillLogos[name];
  if (!logo) return `<span class="skill-logo skill-initials">${getSkillAbbreviation(name)}</span>`;
  if (logo.color) return `<span class="skill-logo skill-logo-flat" style="--logo:url('${logo.src}');--logo-color:${logo.color}"></span>`;
  return `<img class="skill-logo${logo.invert ? " skill-logo-invert" : ""}" src="${logo.src}" alt="" width="40" height="40" />`;
}

function buildSkills(groups) {
  const grid = document.getElementById("skillsGrid");
  grid.classList.add("reveal-stagger");
  grid.innerHTML = groups.map((group, n) => `
    <div class="skill-panel">
      <h3 class="skill-heading">
        <button type="button" aria-expanded="false" aria-controls="skills-${n}">
          <span class="skill-badge">${categoryIcons[group.icon] || categoryIcons.code}</span>
          <span>${group.category}</span>
        </button>
      </h3>
      <ul class="skill-tiles" id="skills-${n}">
        ${group.items.map((name, i) => `<li style="--i:${i}">${getSkillLogo(name)}<span>${name}</span></li>`).join("")}
      </ul>
    </div>`).join("");

  const panels = [...grid.querySelectorAll(".skill-panel")];
  const open = (target) => panels.forEach((p) => {
    p.classList.toggle("open", p === target);
    p.querySelector("button").setAttribute("aria-expanded", String(p === target));
  });

  // Side by side: hover opens. Stacked (narrow screens) or touch: tap opens.
  const sideBySide = window.matchMedia("(min-width: 860px)");
  const isHover = (e) => e.pointerType === "mouse" && sideBySide.matches;
  let lastPointer = "";
  panels.forEach((panel) => {
    panel.addEventListener("pointerenter", (e) => { if (isHover(e)) open(panel); });
    panel.addEventListener("pointerdown", (e) => { lastPointer = e.pointerType; });
    panel.addEventListener("click", (e) => {
      const byKeyboard = e.detail === 0;
      if (!byKeyboard && lastPointer === "mouse" && sideBySide.matches) return;
      open(panel.classList.contains("open") ? null : panel);
    });
  });
  grid.addEventListener("pointerleave", (e) => { if (isHover(e)) open(null); });
  sideBySide.addEventListener("change", () => open(null));
}

// ============================================================
// 3. POPULATE PAGE — Fill HTML with data from data.js
// ============================================================
function populatePage() {
  const data = portfolioData;

  // --- Apply accent color from theme settings ---
  if (data.theme && data.theme.accentColor) {
    document.documentElement.style.setProperty("--accent", data.theme.accentColor);
    document.documentElement.style.setProperty(
      "--accent-glow",
      data.theme.accentColor + "26"
    );
  }
  if (data.theme && data.theme.accentColorDark) {
    document.documentElement.style.setProperty("--accent-dark", data.theme.accentColorDark);
  }

  // --- Update page title ---
  document.title = `${data.name} — Portfolio`;

  // --- Nav Logo ---
  document.querySelector(".nav-logo-text").textContent = data.firstName || data.name;

  // --- Hero Section ---
  document.getElementById("heroName").textContent = data.name;
  // Each word is wrapped so the opening animation can bring them in one by one
  document.getElementById("heroTagline").innerHTML = data.tagline
    .split(" ")
    .map((word, i) => `<span class="tagline-word" style="--i:${i}">${word}</span>`)
    .join(" ");
  const resumeBtn = document.getElementById("resumeBtn");
  if (data.resumeLink && data.resumeLink !== "#") resumeBtn.href = data.resumeLink;
  else resumeBtn.remove();

  // --- About Section ---
  document.getElementById("aboutDescription").textContent = data.about.description;

  // Build highlight cards
  const highlightsContainer = document.getElementById("aboutHighlights");
  data.about.highlights.forEach((item) => {
    const card = document.createElement("div");
    card.className = "highlight-card reveal-up";
    card.innerHTML = `
      <p class="highlight-label">${item.label}</p>
      <p class="highlight-value">${item.value}</p>
    `;
    highlightsContainer.appendChild(card);
  });

  // --- Marquee (scrolling skills) ---
  const marqueeContent = document.getElementById("marqueeContent");
  // We duplicate the list twice so it loops seamlessly
  const skillNames = data.skills.flatMap((s) => s.items);
  const marqueeHTML = [...skillNames, ...skillNames]
    .map(
      (name) =>
        `<span class="marquee-item">${name}</span><span class="marquee-dot"></span>`
    )
    .join("");
  marqueeContent.innerHTML = marqueeHTML;

  // --- Skills Section (panels that expand on hover or tap) ---
  buildSkills(data.skills);

  // --- Projects Section ---
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.classList.add("reveal-stagger");
  data.projects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-header">
        <div class="project-folder-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <div class="project-links">
          ${
            project.liveLink && project.liveLink !== "#"
              ? `<a href="${project.liveLink}" target="_blank" class="project-link" aria-label="Live demo">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                     <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                   </svg>
                 </a>`
              : ""
          }
          ${
            project.codeLink && project.codeLink !== "#"
              ? `<a href="${project.codeLink}" target="_blank" class="project-link" aria-label="Source code">
                   ${getSocialIcon("github")}
                 </a>`
              : ""
          }
        </div>
      </div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-description">${project.description}</p>
      <div class="project-tags">
        ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
      </div>
    `;
    projectsGrid.appendChild(card);
  });

  // --- Experience timeline ---
  const fillTimeline = (id, entries) => {
    const timeline = document.getElementById(id);
    entries.forEach((entry) => {
      const item = document.createElement("div");
      item.className = "education-item reveal-up";
      const title = entry.link
        ? `<a href="${entry.link}" target="_blank" rel="noopener">${entry.title} ↗</a>`
        : entry.title;
      item.innerHTML = `
        <p class="education-duration">${entry.duration}</p>
        <h3 class="education-degree">${title}</h3>
        <p class="education-institution">${entry.place}</p>
        ${entry.description ? `<p class="education-description">${entry.description}</p>` : ""}
        ${entry.points ? `<ul class="education-points">${entry.points.map((p) => `<li>${p}</li>`).join("")}</ul>` : ""}
      `;
      timeline.appendChild(item);
    });
  };
  fillTimeline("experienceTimeline", data.experience);

  // --- Contact Section ---
  const emailEl = document.getElementById("contactEmail");
  emailEl.href = `mailto:${data.contact.email}`;
  emailEl.querySelector(".contact-email-text").textContent = data.contact.email;

  const copyBtn = document.getElementById("copyEmail");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(data.contact.email);
      copyBtn.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(emailEl.querySelector(".contact-email-text"));
      copyBtn.textContent = "Press Ctrl+C";
    }
    setTimeout(() => (copyBtn.textContent = "Copy email"), 2000);
  });

  // Logo links: social profiles, then the resume
  const fileIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5"/></svg>`;
  const logoLink = (href, attrs, icon, name) =>
    `<a class="contact-logo" href="${href}" ${attrs} aria-label="${name}" title="${name}">${icon}</a>`;
  document.getElementById("socialLinks").innerHTML =
    data.contact.socialLinks
      .map((l) => logoLink(l.url, 'target="_blank" rel="noopener"', getSocialIcon(l.icon), l.platform))
      .join("") +
    (data.resumeLink && data.resumeLink !== "#" ? logoLink(data.resumeLink, "download", fileIcon, "Download resume") : "");

  // --- Footer ---
  document.getElementById("footerName").textContent = data.name;
  document.getElementById("footerYear").textContent = `© ${new Date().getFullYear()}`;

  // --- Build Mobile Nav ---
  const mobileNavLinks = document.getElementById("mobileNavLinks");
  const sections = ["about", "skills", "experience", "projects", "contact"];
  sections.forEach((section) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#${section}`;
    a.textContent = section.charAt(0).toUpperCase() + section.slice(1);
    a.addEventListener("click", () => closeMobileMenu());
    li.appendChild(a);
    mobileNavLinks.appendChild(li);
  });
}

// ============================================================
// MESSAGE FORM: sends to formEndpoint, or opens an email draft
// ============================================================
function initContactForm() {
  const { email, formEndpoint } = portfolioData.contact;
  const form = document.getElementById("contactForm");
  const send = document.getElementById("cfSend");
  const status = document.getElementById("cfStatus");
  const fields = [...form.querySelectorAll("input, textarea")];

  const problem = (field) => {
    if (!field.value.trim()) return { name: "Enter your name.", email: "Enter your email.", message: "Write a message." }[field.name];
    if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) return "Enter a full email, like name@example.com.";
    return "";
  };
  const check = (field) => {
    const text = problem(field);
    const note = document.getElementById(`${field.id}Error`);
    note.textContent = text;
    field.setAttribute("aria-invalid", String(!!text));
    if (text) field.setAttribute("aria-describedby", note.id);
    else field.removeAttribute("aria-describedby");
    return !text;
  };
  fields.forEach((f) => f.addEventListener("input", () => {
    if (f.getAttribute("aria-invalid") === "true") check(f);
  }));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (send.disabled) return;
    status.textContent = "";
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { bad[0].focus(); return; }
    const values = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));

    if (!formEndpoint) {
      const subject = encodeURIComponent(`Message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      status.textContent = `Press send in your email app to finish. If nothing opened, write to ${email}.`;
      return;
    }

    send.disabled = true;
    send.textContent = "Sending";
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = "Message sent. I'll reply by email.";
    } catch {
      status.textContent = `Your message wasn't sent. Try again, or write to ${email}.`;
    }
    send.disabled = false;
    send.textContent = "Send message";
  });
}

// ============================================================
// 4. PRELOADER — Hide after page loads
// ============================================================
function initPreloader() {
  const root = document.documentElement;
  const preloader = document.getElementById("preloader");
  const started = performance.now();
  let opened = false;

  const openPage = () => {
    if (opened) return;
    opened = true;
    preloader.classList.add("done");
    // The hero details start appearing while the screen is still opening.
    setTimeout(() => root.classList.add("intro-done"), 350);
    setTimeout(() => preloader.remove(), 1200);
  };

  // Let the letters finish, but never keep a visitor on a slow connection waiting.
  const lettersDone = 1500;
  window.addEventListener("load", () => {
    setTimeout(openPage, Math.max(0, lettersDone - (performance.now() - started)));
  });
  setTimeout(openPage, 2600);

  // Click, scroll or press a key to skip.
  ["pointerdown", "wheel", "keydown"].forEach((name) => window.addEventListener(name, openPage, { once: true, passive: true }));
}

// ============================================================
// 5. CUSTOM CURSOR (desktop only)
// ============================================================
function initCustomCursor() {
  // Skip on touch devices
  if (window.matchMedia("(hover: none)").matches) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  // Track mouse position
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  // Smooth follow for the ring
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll("a, button, .project-card, .skill-panel, .highlight-card");
  hoverTargets.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      dot.classList.add("hovering");
      ring.classList.add("hovering");
    });
    el.addEventListener("mouseleave", () => {
      dot.classList.remove("hovering");
      ring.classList.remove("hovering");
    });
  });
}

// ============================================================
// 6. STICKY NAVBAR + ACTIVE SECTION HIGHLIGHT
// ============================================================
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section, .hero");

  // Add scrolled class for backdrop blur
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Highlight current section in nav
  const observerOptions = {
    root: null,
    rootMargin: "-30% 0px -70% 0px",
    threshold: 0,
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("data-section") === sectionId
          );
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => navObserver.observe(section));
}

// ============================================================
// 7. MOBILE MENU — Toggle & close
// ============================================================
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    mobileMenu.classList.toggle("active");
    // Prevent body scroll when menu is open
    document.body.style.overflow = mobileMenu.classList.contains("active")
      ? "hidden"
      : "";
  });
}

function closeMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  hamburger.classList.remove("active");
  mobileMenu.classList.remove("active");
  document.body.style.overflow = "";
}

// ============================================================
// 8. SCROLL REVEAL — Intersection Observer animations
// ============================================================
function initScrollReveal() {
  // Elements with .reveal-up or .reveal-stagger
  const revealElements = document.querySelectorAll(".reveal-up, .reveal-stagger");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Once revealed, stop observing (one-time animation)
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -80px 0px",
      threshold: 0.1,
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

// ============================================================
// 9. DARK MODE TOGGLE
// ============================================================
function initDarkMode() {
  const toggle = document.getElementById("themeToggle");

  // Check saved preference
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  const root = document.documentElement;
  const showOnButton = (theme) => toggle.setAttribute("aria-checked", String(theme === "dark"));
  showOnButton(root.getAttribute("data-theme"));

  let current = null;
  toggle.addEventListener("click", () => {
    if (current) current.skipTransition(); // a quick second click takes over at once
    const next = toggle.getAttribute("aria-checked") === "true" ? "light" : "dark";
    const apply = () => {
      root.setAttribute("data-theme", next);
      showOnButton(next);
    };
    try { localStorage.setItem("portfolio-theme", next); } catch {}
    if (!document.startViewTransition) { apply(); return; }

    // The new theme comes out of the middle of the button and grows, with a
    // slanted edge, until the far corner is covered.
    const box = toggle.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.max(x, innerWidth - x) + Math.max(y, innerHeight - y);
    root.style.setProperty("--from-x", `${x}px`);
    root.style.setProperty("--from-y", `${y}px`);
    root.style.setProperty("--reach", `${reach}px`);

    root.classList.add("theme-sliding");
    const transition = document.startViewTransition(apply);
    current = transition;
    transition.ready.catch(() => {}); // rejected when skipped, which is fine
    transition.finished.finally(() => {
      if (current !== transition) return;
      current = null;
      root.classList.remove("theme-sliding");
    });
  });
}

// ============================================================
// 10. SMOOTH SCROLL — Handles anchor link clicks
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const navHeight = document.getElementById("navbar").offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPosition, behavior: "smooth" });
      }
    });
  });
}

// ============================================================
// 11. PARALLAX — Subtle movement on the hero background
// ============================================================
function initParallax() {
  const shapes = document.querySelectorAll(".hero-image");

  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    shapes.forEach((shape, i) => {
      const speed = (i + 1) * 14;
      shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
  });
}

// ============================================================
// 🏁 INITIALIZE EVERYTHING
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  // Step 1: Populate content from data.js
  populatePage();
  initContactForm();

  // Step 2: Initialize all interactive features
  initPreloader();
  initCustomCursor();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initDarkMode();
  initSmoothScroll();
  initParallax();
});
