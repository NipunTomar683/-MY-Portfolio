/* ============================================================
   Nipun Tomar — Portfolio Script
   Professional Edition · Dark / Light Mode
   ============================================================ */

// ---- Utilities ----
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// ---- Year ----
$("#current-year").textContent = new Date().getFullYear();

// ============================================================
// THEME SWITCHER
// Priority: localStorage → system preference → dark (default)
// ============================================================
const html         = document.documentElement;
const themeBtn     = $("#theme-toggle");
const STORAGE_KEY  = "nt-theme";
const SYSTEM_DARK  = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEY, theme);
  themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );
}

// Determine initial theme
const savedTheme = localStorage.getItem(STORAGE_KEY);
if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
} else {
  // respect OS setting on first visit; fall back to dark
  applyTheme(SYSTEM_DARK.matches ? "dark" : "light");
}

// Toggle on click
themeBtn.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Sync if OS preference changes while page is open (and user hasn't overridden)
SYSTEM_DARK.addEventListener("change", (e) => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    applyTheme(e.matches ? "dark" : "light");
  }
});

// ============================================================
// MOBILE NAV
// ============================================================
const menuToggle = $(".menu-toggle");
const mainNav    = $(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("is-open", !isOpen);
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    mainNav.classList.remove("is-open");
  });
});

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealItems = $$(
  ".section-kicker, .about-grid, .stats-row, .section-heading, .project-card, .skills-heading, .skill-group, .timeline-item, .contact-wrap > *"
);
revealItems.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => revealObs.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

// ============================================================
// 3-D TILT ON PROJECT CARDS
// ============================================================
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canTilt       = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canTilt && !reducedMotion) {
  $$(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const b = card.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width;
      const y = (e.clientY - b.top)  / b.height;
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 3}deg) rotateY(${(x - 0.5) * 4}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

// ============================================================
// CURSOR GLOW  (desktop only, respects reduced-motion)
// ============================================================
if (canTilt && !reducedMotion) {
  const glow = document.createElement("div");
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9000;
    width: 420px; height: 420px; border-radius: 50%;
    background: radial-gradient(circle, rgba(14,165,233,.07) 0%, rgba(6,182,212,.04) 40%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left .10s linear, top .10s linear;
    will-change: left, top;
  `;
  document.body.appendChild(glow);

  document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top  = e.clientY + "px";
  });
}

// ============================================================
// CLICK SPARKLE
// ============================================================
const SPARK_COLORS = ["#0ea5e9", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"];

if (!reducedMotion) {
  // Inject keyframes once
  const st = document.createElement("style");
  st.id = "spark-style";
  st.textContent = `
    @keyframes spark {
      0%   { opacity: 1; transform: translate(-50%,-50%) translate(0,0) scale(1.2); }
      100% { opacity: 0; transform: translate(-50%,-50%) translate(var(--dx),var(--dy)) scale(0); }
    }`;
  document.head.appendChild(st);

  document.addEventListener("click", (e) => {
    // Don't sparkle on the toggle button itself to avoid z-index conflicts
    if (e.target.closest(".theme-toggle")) return;
    for (let i = 0; i < 7; i++) {
      const dot   = document.createElement("span");
      const angle = (Math.PI * 2 * i) / 7;
      const dist  = 28 + Math.random() * 22;
      const color = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
      dot.style.cssText = `
        position:fixed; pointer-events:none; z-index:9999;
        width:6px; height:6px; border-radius:50%;
        background:${color};
        left:${e.clientX}px; top:${e.clientY}px;
        animation: spark .55s ease-out forwards;
        --dx: ${(Math.cos(angle) * dist).toFixed(1)}px;
        --dy: ${(Math.sin(angle) * dist).toFixed(1)}px;
      `;
      document.body.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove());
    }
  });
}

// ============================================================
// ACTIVE NAV HIGHLIGHT ON SCROLL
// ============================================================
const sections = $$("section[id]");
const navLinks  = $$(".main-nav a[href^='#']");

if ("IntersectionObserver" in window) {
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => {
          const isActive = a.getAttribute("href") === "#" + entry.target.id;
          a.style.color  = isActive ? "var(--blue)" : "";
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach((s) => navObs.observe(s));
}
