"use client";

import { useEffect, useSyncExternalStore } from "react";

const careerStartDate = new Date(2022, 4, 1);

function getExperienceDuration(from: Date, to = new Date()) {
  const totalMonths = Math.max(
    0,
    (to.getFullYear() - from.getFullYear()) * 12 +
      (to.getMonth() - from.getMonth()),
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  }

  return parts.length > 0 ? parts.join(" and ") : "less than 1 month";
}

function subscribeToDateChange(onStoreChange: () => void) {
  const intervalId = window.setInterval(onStoreChange, 60 * 60 * 1000);

  return () => window.clearInterval(intervalId);
}

function getClientExperienceDuration() {
  return getExperienceDuration(careerStartDate);
}

function getServerExperienceDuration() {
  return "over 4 years";
}

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Tailwind CSS",
  "Bootstrap",
  "Git",
  "Vercel",
  "Docker",
  "Nginx",
  "Apache",
  "CI/CD",
  "Domain & SSL",
];

const projects = [
  {
    title: "Logistics & Parcel Management System",
    meta: "ZTO Express Laos collaboration",
    detail:
      "Built a parcel and branch operation platform with a Chinese engineering team. The system expanded to a second branch and later led to a commissioned mobile application.",
    tags: ["Logistics", "Operations", "Web + Mobile"],
    links: [
      { label: "tt-tradingsole", href: "https://uat.tt-tradingsole.com/" },
      { label: "cls-express", href: "https://uat.cls-express.com/" },
    ],
    note: "",
  },
  {
    title: "Fillfin",
    meta: "Luxury fashion marketplace",
    detail:
      "Centralized marketplace platform for buying and selling second-hand luxury fashion items, designed around trust, inventory, and responsive shopping flows.",
    tags: ["Marketplace", "E-commerce", "Responsive UI"],
    links: [{ label: "fillfin.com", href: "https://fillfin.com/" }],
  },
  {
    title: "OPD Patient Dashboard",
    meta: "Maharaj Nakorn Chiang Mai Hospital",
    detail:
      "Freelance work for Ottimo Systems to build an efficient outpatient department dashboard for hospital operation visibility.",
    tags: ["Dashboard", "Healthcare", "NDA"],
  },
  {
    title: "DMMS System",
    meta: "Provincial Electricity Authority",
    detail:
      "Developed a Distribution Material Management System for PEA, supporting large-scale requirements, complex workflows, and high-pressure delivery.",
    tags: ["Enterprise", "PEA", "NDA"],
  },
  {
    title: "Manufacturing Information Systems",
    meta: "Factory CMS and private defense manufacturing",
    detail:
      "Built secure internal systems for production management, content operations, and private manufacturing workflows under NDA environments.",
    tags: ["CMS", "Manufacturing", "Secure Systems"],
  },
  {
    title: "E-commerce Template Project",
    meta: "Next.js performance template",
    detail:
      "High-performance commerce template with an integrated admin dashboard, built-in SEO structure, and responsive layouts for desktop and mobile.",
    tags: ["Next.js", "SEO", "Admin Dashboard"],
  },
];

const experience = [
  {
    company: "ELECTRONIC SHELL CO., LTD.",
    duration: "September 2026 - Present",
    role: "Project Manager & Full-stack Developer",
    bullets: [
      "Coordinate project delivery and collaborate with cross-functional teams.",
      "Develop internal business applications with Vue 3, Nuxt, and PostgreSQL.",
    ],
  },
  {
    company: "THE ISLAND DIGITAL SOLUTIONS CO., LTD.",
    duration: "July 2025 - August 2026 | Remote (WFH)",
    role: "Web Developer (Next.js)",
    bullets: [
      "Analyze business requirements and convert them into functional specifications.",
      "Coordinate with developers across teams to share knowledge and align delivery.",
    ],
  },
  {
    company: "TENSORBRICK TECHNOLOGY CO., LTD.",
    duration: "January 2023 - June 2025 | Remote (WFH)",
    role: "React Developer",
    bullets: [
      "Implemented business applications across multiple systems.",
      "Collaborated with software teams to create maintainable organization-level programs.",
      "Used code libraries and reusable patterns to simplify development.",
      "Built, tested, and refined programming changes across delivery phases.",
    ],
  },
  {
    company: "WYNNSOFT SOLUTION CO., LTD.",
    duration: "May 2022 - November 2022",
    role: "React Developer",
    bullets: [
      "Worked with senior developers on complex multi-step software projects.",
      "Wrote and debugged code to ensure product behavior matched requirements.",
    ],
  },
];

const ventures = [
  "Program Meow - professional web and mobile application development service",
  "PM Marketing - digital marketing-related system integration",
  "Smart Parking - parking reservation system",
];

export default function Home() {
  const experienceDuration = useSyncExternalStore(
    subscribeToDateChange,
    getClientExperienceDuration,
    getServerExperienceDuration,
  );

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const highlights = [
    { value: experienceDuration, label: "Professional experience" },
    { value: "Full-stack", label: "React, Next.js, Node.js" },
    { value: "Enterprise", label: "PEA, logistics, CMS, OPD" },
  ];

  return (
    <main>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Aekarach portfolio home">
          <span>AJ</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow animate-in">Full-stack Developer</p>
          <h1 className="animate-in delay-1">Aekarach Jomkhamsing</h1>
          <p className="hero-copy animate-in delay-2">
            React and Next.js developer with {experienceDuration} of
            experience building logistics, marketplace, hospital,
            manufacturing, and enterprise systems.
          </p>
          <div className="hero-actions animate-in delay-3">
            <a className="button primary" href="#work">
              View Projects
            </a>
            <a className="button secondary" href="mailto:aekarach.jomkhamsing@gmail.com">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span>React</span>
          <span>Next.js</span>
          <span>NestJS</span>
          <span>CI/CD</span>
        </div>
      </section>

      <section className="metrics" aria-label="Career highlights">
        {highlights.map((item) => (
          <div className="metric" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="section intro">
        <div className="section-kicker" data-reveal>
          Profile
        </div>
        <div className="intro-grid">
          <div className="profile-mark" data-reveal>
            <span>AJ</span>
          </div>
          <div data-reveal>
            <h2>Developer for business systems that need to hold up in real work.</h2>
            <p>
              I graduated from Rajamangala University of Technology Isan with a
              Bachelor&apos;s degree in Computer Engineering. My core strength is
              React, supported by Next.js, Node.js, NestJS, deployment workflows,
              server setup, and practical production delivery.
            </p>
            <p>
              I am adaptable, eager to learn new tools, and comfortable working
              with complex requirements, cross-functional teams, and high-pressure
              enterprise environments.
            </p>
          </div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Selected Work</p>
          <h2>Projects with operational weight.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" data-reveal key={project.title}>
              <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
              <p className="project-meta">{project.meta}</p>
              <h3>{project.title}</h3>
              <p>{project.detail}</p>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {project.links ? (
                <div className="project-links">
                  {project.links.map((link) => (
                    <a href={link.href} key={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : null}
              {project.note ? <p className="project-note">{project.note}</p> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Experience</p>
          <h2>Career timeline.</h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" data-reveal key={item.company}>
              <div className="timeline-dot" aria-hidden="true" />
              <div>
                <p className="project-meta">{item.duration}</p>
                <h3>{item.role}</h3>
                <strong>{item.company}</strong>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skill-section" id="skills">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Technical Stack</p>
          <h2>Tools I use to ship.</h2>
        </div>
        <div className="skills-wrap" data-reveal>
          {skills.map((skill) => (
            <span className="skill-pill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
        <div className="capability-grid">
          <div data-reveal>
            <h3>Frontend</h3>
            <p>React, Next.js, TypeScript, responsive layouts, SEO-aware pages, and production UI implementation.</p>
          </div>
          <div data-reveal>
            <h3>Backend</h3>
            <p>Node.js, NestJS, API integration, business workflows, authentication-aware interfaces, and dashboard systems.</p>
          </div>
          <div data-reveal>
            <h3>Deployment</h3>
            <p>Git workflows, Vercel, basic Docker, Thai hosting setup, domain and SSL configuration, Nginx and Apache basics.</p>
          </div>
        </div>
      </section>

      <section className="section education-section">
        <div className="split-block">
          <div data-reveal>
            <p className="section-kicker">Education</p>
            <h2>Computer Engineering foundation.</h2>
          </div>
          <div className="education-copy" data-reveal>
            <strong>Rajamangala University of Technology Isan Khon Kaen Campus</strong>
            <p>Bachelor&apos;s Degree in Computer Engineering, 2018-2022</p>
          </div>
        </div>
        <div className="ventures" data-reveal>
          {ventures.map((venture) => (
            <span key={venture}>{venture}</span>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner" data-reveal>
          <p className="section-kicker">Available for Full-stack Developer roles</p>
          <h2>Let&apos;s build software that feels dependable from the first click.</h2>
          <div className="contact-actions">
            <a className="button primary" href="mailto:aekarach.jomkhamsing@gmail.com">
              aekarach.jomkhamsing@gmail.com
            </a>
            <a className="button secondary" href="tel:+66917866850">
              +66 91-786-6850
            </a>
            <a className="button ghost" href="https://github.com/aekarach-jo" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
