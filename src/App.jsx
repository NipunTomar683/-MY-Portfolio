import { useEffect, useState } from "react";

const gmailUrl =
  "https://mail.google.com/mail/?view=cm&fs=1&to=nipuntomar333%40gmail.com";

function Brand({ footer = false }) {
  return (
    <a className="brand" href="#home" aria-label="Nipun Tomar home">
      <span className="brand-mark" aria-hidden="true">
        <span>N</span><span>T</span>
      </span>
      <span className="brand-name">
        <span>NIPUN TOMAR</span>
        <small>SOFTWARE DEVELOPER</small>
      </span>
    </a>
  );
}

function Loader() {
  return (
    <div className="intro-loader" role="status" aria-label="Loading Nipun Tomar portfolio">
      <div className="loader-scene" aria-hidden="true">
        <div className="loader-orbit loader-orbit-one"></div>
        <div className="loader-orbit loader-orbit-two"></div>
        <div className="loader-core"><span></span></div>
      </div>
      <div className="loader-wordmark"><span>NIPUN TOMAR</span><small>SOFTWARE DEVELOPER</small></div>
      <div className="loader-progress" aria-hidden="true"><span></span></div>
      <p className="loader-caption">LOADING YOUR EXPERIENCE</p>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("nt-theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nt-theme", theme);
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span></span><span></span>
      </button>
      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#work" onClick={closeMenu}>Projects</a>
        <a href="#journey" onClick={closeMenu}>Journey</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <span aria-hidden="true">↗</span></a>
      </nav>
      <button
        className="theme-toggle"
        type="button"
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title="Toggle dark / light mode"
        onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      >
        <svg className="icon-moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        <svg className="icon-sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"></span> AVAILABLE FOR OPPORTUNITIES</div>
        <h1>Building for<br />the <span className="headline-accent">next dimension.</span></h1>
        <p className="hero-intro">
          Hey, I’m <strong>Nipun Tomar</strong> — a Computer Science Engineer turning thoughtful ideas
          into fast, intuitive web and mobile experiences.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#contact">Let’s build something <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-meta">
          <span>BASED IN <strong>GREATER NOIDA, INDIA</strong></span>
          <span className="meta-divider"></span>
          <span>FOCUS <strong>FULL-STACK DEVELOPMENT</strong></span>
        </div>
      </div>
      <div className="hero-art" aria-label="Abstract three-dimensional teal orb artwork" role="img">
        <div className="art-grid"></div>
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="orbit orbit-three"></div>
        <div className="orb-core"><div className="orb-shine"></div></div>
        <div className="orbit-dot"></div>
        <div className="art-label art-label-top"><span>CREATIVE</span><span>ENGINEER</span></div>
        <div className="art-label art-label-bottom"><span className="mini-line"></span> CRAFTING DIGITAL WORLDS</div>
        <div className="floating-chip chip-one">{"{</>"}</div>
        <div className="floating-chip chip-two">JAVA<span>·</span>REACT</div>
        <div className="art-index">01 — 05</div>
      </div>
      <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
    </section>
  );
}

function Ticker() {
  return (
    <div className="ticker" aria-label="Areas of expertise">
      <div className="ticker-track">
        {["FRONTEND ENGINEERING", "JAVA & DSA", "INTERACTIVE UI", "ANDROID DEVELOPMENT"].map((item, index) =>
          <span key={index}>{item}<i>✳</i></span>
        )}
        {["FRONTEND ENGINEERING", "JAVA & DSA", "INTERACTIVE UI", "ANDROID DEVELOPMENT"].map((item, index) =>
          <span key={`copy-${index}`}>{item}<i>✳</i></span>
        )}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="section-wrap about-section" id="about">
      <div className="section-kicker"><span>01</span> / A LITTLE ABOUT ME</div>
      <div className="about-grid">
        <h2>Curiosity in.<br /><span className="muted-heading">Good ideas out.</span></h2>
        <div className="about-copy">
          <p>I’m a developer with a strong foundation in Java, data structures, and modern web technologies. I enjoy taking a product from a blank canvas to a polished, responsive experience that feels just as good as it works.</p>
          <p>From building React interfaces to developing with Spring Boot and Android, I bring analytical problem-solving, a detail-oriented UI mindset, and a genuine appetite for learning to every project.</p>
          <a className="inline-link" href={gmailUrl} target="_blank" rel="noopener noreferrer">A bit more? Say hello <span>↗</span></a>
        </div>
      </div>
      <div className="stats-row">
        <div className="stat"><strong>2025</strong><span>B.TECH GRADUATE</span></div>
        <div className="stat"><strong>05<span className="stat-plus">+</span></strong><span>PROJECTS BUILT</span></div>
        <div className="stat"><strong>03</strong><span>PLATFORMS · WEB / ANDROID / API</span></div>
        <div className="stat"><strong>∞</strong><span>THINGS LEFT TO LEARN</span></div>
      </div>
    </section>
  );
}

const projects = [
  {
    featured: true,
    visual: "restaurant",
    title: "Restaurant Website",
    year: "WEB DESIGN",
    description: "A mobile-first restaurant site with a filterable menu, photo gallery, and booking flow that continues on WhatsApp.",
    tags: ["HTML", "CSS", "JAVASCRIPT"],
    link: "https://nipuntomar683.github.io/Sample-Web-design/",
  },
  {
    visual: "shop",
    title: "E-Commerce Experience",
    year: "REACT APP",
    description: "A scalable storefront with dynamic product filters, persistent cart state, and a clear, responsive checkout journey.",
    tags: ["REACT", "TAILWIND", "CONTEXT API"],
  },
  {
    visual: "pdf",
    title: "Image to PDF Converter",
    year: "ANDROID APP",
    description: "A practical Android app that turns selected images into PDF documents and opens the generated files.",
    tags: ["JAVA", "ANDROID", "GRADLE"],
  },
  {
    visual: "portfolio",
    title: "Interactive Portfolio",
    year: "CREATIVE CODE",
    description: "An expressive developer portfolio exploring motion, parallax, responsive grids, and custom hover interactions.",
    tags: ["HTML", "CSS", "JAVASCRIPT"],
  },
  {
    wide: true,
    visual: "ui",
    title: "Web UI Explorations",
    year: "DESIGN & BUILD",
    description: "Lightweight, pixel-conscious landing pages and UI recreations built with semantic markup and responsive layouts.",
    tags: ["HTML5", "CSS GRID", "RESPONSIVE UI"],
  },
];

function ProjectVisual({ type }) {
  if (type === "restaurant") return (
    <div className="project-visual restaurant-visual">
      <div className="visual-noise"></div><div className="restaurant-stamp">GOOD<br />FOOD<br /><span>GOOD MOOD</span></div>
      <div className="restaurant-plate"><span>✳</span></div>
      <div className="visual-caption">RESTAURANT WEBSITE TEMPLATE <span>01 / 05</span></div><div className="project-arrow">↗</div>
    </div>
  );
  if (type === "shop") return (
    <div className="project-visual shop-visual">
      <div className="shop-window"><div className="shop-top"><span>STUDIO / GOODS</span><span>☰</span></div>
        <div className="shop-product"><div className="product-shape"><span></span></div><div className="product-copy"><small>OBJECT NO. 08</small><b>Less, but<br />better.</b><span>VIEW OBJECT ↗</span></div></div>
        <div className="shop-bottom"><span>CURATED GOODS</span><span>01 — 04</span></div>
      </div><div className="visual-caption">E-COMMERCE FRONTEND <span>02 / 05</span></div><div className="project-arrow">↗</div>
    </div>
  );
  if (type === "pdf") return (
    <div className="project-visual pdf-visual"><div className="phone-frame"><div className="phone-camera"></div>
      <div className="phone-app-icon">PDF<span>↗</span></div><div className="phone-line"></div><div className="phone-line short"></div><div className="phone-button">CONVERT TO PDF</div></div>
      <div className="pdf-floating">IMG <span>→</span> PDF</div><div className="visual-caption">IMAGE TO PDF CONVERTER <span>03 / 05</span></div><div className="project-arrow">↗</div>
    </div>
  );
  if (type === "portfolio") return (
    <div className="project-visual portfolio-visual"><div className="portfolio-window"><div className="portfolio-window-bar"><i></i><i></i><i></i><span>nipun.design</span></div>
      <div className="portfolio-window-content"><span className="window-kicker">DESIGN / CODE / REPEAT</span><b>Ideas into<br /><em>interfaces.</em></b><span className="window-link">EXPLORE WORK ↘</span></div></div>
      <div className="visual-caption">INTERACTIVE PORTFOLIO <span>04 / 05</span></div><div className="project-arrow">↗</div>
    </div>
  );
  return (
    <div className="project-visual ui-visual"><div className="ui-cards">
      <div className="ui-tile ui-tile-large"><span>EXPLORE<br />WHAT’S<br /><b>POSSIBLE.</b></span><i>↗</i></div>
      <div className="ui-tile ui-tile-small"><span className="tile-spark">✳</span><span>CREATIVE<br />STUDIO</span></div>
      <div className="ui-tile ui-tile-mid"><div></div><span>DESIGN<br />SYSTEM 01</span></div>
    </div><div className="visual-caption">RESPONSIVE WEB UI &amp; CLONES <span>05 / 05</span></div><div className="project-arrow">↗</div></div>
  );
}

function Work() {
  return (
    <section className="section-wrap work-section" id="work">
      <div className="section-heading"><div><div className="section-kicker"><span>02</span> / SELECTED WORK</div><h2>Made with <span className="headline-accent">intention.</span></h2></div><p>A few things I’ve designed, built, and learned from along the way.</p></div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className={`project-card tilt-card ${project.featured ? "project-featured" : ""} ${project.wide ? "project-wide" : ""}`} key={project.title}>
            <ProjectVisual type={project.visual} />
            <div className="project-info">
              <div className="project-title-line"><h3>{project.title}</h3><span className="project-year">{project.year}</span></div>
              <p>{project.description}</p>
              <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">VISIT LIVE SITE <span>↗</span></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    ["01", "LANGUAGES", "Java · Python · C++ · JavaScript"],
    ["02", "FRONTEND", "React.js · Tailwind CSS · HTML5 · CSS3"],
    ["03", "BACKEND & MOBILE", "Spring Boot · REST APIs · Node.js · Android"],
    ["04", "SYSTEM DESIGN", "APIs · Databases · Scalability · Architecture"],
    ["05", "TOOLS & DATABASES", "Git · GitHub · MySQL · Maven · Gradle"],
  ];
  return (
    <section className="skills-section">
      <div className="section-wrap skills-wrap">
        <div className="section-kicker"><span>03</span> / THE TOOLKIT</div>
        <div className="skills-heading"><h2>Tools of<br /><span className="muted-heading">the trade.</span></h2><p>Always learning. Always building.<br />Here’s what I bring to the table.</p></div>
        <div className="skills-grid">{skills.map(([number, title, content]) => (
          <div className="skill-group" key={title}><span className="skill-number">{number}</span><h3>{title}</h3><p>{content}</p></div>
        ))}</div>
      </div>
    </section>
  );
}

function Journey() {
  const items = [
    ["2021 — 2025", "B.Tech, Computer Science Engineering", "Galgotias University · Greater Noida", "CGPA 7.8 / 10"],
    ["TRAINING", "Web Development Internship", "Internship Studio", "Hands-on web development training"],
    ["TRAINING", "Android Developer Virtual Internship", "EduSkills", "Android development fundamentals"],
  ];
  return (
    <section className="section-wrap journey-section" id="journey">
      <div className="section-kicker"><span>04</span> / THE JOURNEY SO FAR</div>
      <div className="journey-grid"><h2>Learning by<br /><span className="muted-heading">doing.</span></h2>
        <div className="timeline">{items.map(([date, title, place, detail]) => (
          <div className="timeline-item" key={title}><span className="timeline-date">{date}</span><div><h3>{title}</h3><p>{place}</p><span className="timeline-detail">{detail}</span></div></div>
        ))}</div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-orb" aria-hidden="true"></div>
      <div className="section-wrap contact-wrap">
        <div className="section-kicker"><span>05</span> / HAVE A GOOD ONE IN MIND?</div>
        <h2>Let’s make<br />it <span className="headline-accent">happen.</span></h2>
        <a className="contact-email" href={gmailUrl} target="_blank" rel="noopener noreferrer">nipuntomar333@gmail.com <span>↗</span></a>
        <a className="whatsapp-link" href="https://wa.me/919012176165?text=Hi%20Nipun%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect." target="_blank" rel="noopener noreferrer">CONTACT ME ON WHATSAPP <span aria-hidden="true">↗</span></a>
        <div className="contact-bottom"><p>Open to opportunities, collaborations,<br />and conversations about good ideas.</p>
          <div className="social-links"><a href="https://github.com/NipunTomar683" target="_blank" rel="noreferrer">GITHUB <span>↗</span></a><a href="https://linkedin.com/in/nipun-tomar-28a372288" target="_blank" rel="noreferrer">LINKEDIN <span>↗</span></a><a href="tel:+919012176165">PHONE <span>↗</span></a></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer"><Brand /><span>DESIGNED &amp; BUILT WITH CURIOSITY · {new Date().getFullYear()}</span><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
  );
}

export default function App() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealItems = document.querySelectorAll(".section-kicker, .about-grid, .stats-row, .section-heading, .project-card, .skills-heading, .skill-group, .timeline-item, .contact-wrap > *");
    revealItems.forEach((element) => element.classList.add("reveal"));

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }), { threshold: 0.12 })
      : null;
    revealItems.forEach((element) => observer ? observer.observe(element) : element.classList.add("is-visible"));

    const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canTilt && !reducedMotion) {
      document.querySelectorAll(".tilt-card").forEach((card) => {
        const move = (event) => {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 3}deg) rotateY(${(x - 0.5) * 4}deg)`;
        };
        const leave = () => { card.style.transform = ""; };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
      });

      const glow = document.createElement("div");
      glow.style.cssText = "position:fixed;pointer-events:none;z-index:9000;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(14,165,233,.07) 0%,rgba(6,182,212,.04) 40%,transparent 70%);transform:translate(-50%,-50%);transition:left .10s linear,top .10s linear;will-change:left,top;";
      document.body.appendChild(glow);
      const cursor = (event) => { glow.style.left = `${event.clientX}px`; glow.style.top = `${event.clientY}px`; };
      document.addEventListener("mousemove", cursor);

      return () => {
        glow.remove();
        document.removeEventListener("mousemove", cursor);
        if (observer) observer.disconnect();
      };
    }
    return () => { if (observer) observer.disconnect(); };
  }, []);

  return (
    <>
      <Loader />
      <div className="page-grain" aria-hidden="true"></div>
      <Header />
      <main><Hero /><Ticker /><About /><Work /><Skills /><Journey /><Contact /></main>
      <Footer />
    </>
  );
}
