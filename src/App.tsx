import { useEffect, useState } from "react";

type Project = {
  number: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  href?: string;
  action?: string;
  tone: string;
  note: string;
};

const projects: Project[] = [
  {
    number: "01", title: "Type Type", kind: "PRODUCT · FRONTEND ENGINEERING",
    description: "A typing test platform built around fast feedback, reliable state, test coverage, and a foundation for future backend-backed features.",
    tags: ["React", "TypeScript", "Vitest", "Playwright", "CI/CD"],
    href: "https://type-type-delta.vercel.app/", action: "Try the live project", tone: "mint", note: "A little speed, a lot of focus."
  },
  {
    number: "02", title: "Heya", kind: "MOBILE PRODUCT · DESIGN & DEVELOPMENT",
    description: "A sports partner discovery app. I led the technical direction of a four-person team, shaping the architecture and building the experience from onboarding to finding people to play with.",
    tags: ["React Native", "Expo", "Laravel", "MySQL", "Figma"],
    href: "https://www.figma.com/design/1GYwAZCQxcZ9LfoSUeedoC/Heya--Copy-?m=auto&t=d3suW3wOIhRJIf8I-6", action: "Explore the prototype", tone: "peach", note: "Made for finding your people."
  },
  {
    number: "03", title: "Volvo Truck App", kind: "UX/UI · MOBILE REDESIGN",
    description: "A redesign concept for Volvo's truck companion app, focused on making vehicle status, controls, and driver actions easier to scan.",
    tags: ["UX Research", "Mobile UX", "Wireframing", "Design Systems"],
    tone: "blue", note: "Clarity, mile after mile."
  },
  {
    number: "04", title: "Plantree", kind: "PRODUCT DESIGN · E-COMMERCE",
    description: "A clean online nursery interface designed around product discovery, plant-care context, and a simple shopping flow.",
    tags: ["UI Design", "E-commerce", "Product Cards", "Responsive UI"],
    tone: "yellow", note: "A greener kind of shopping."
  },
  {
    number: "05", title: "Movie Watchlist", kind: "WEB APP · FRONTEND",
    description: "A movie discovery app for saving watchlist items and favourites in a lightweight, responsive interface.",
    tags: ["React", "JavaScript", "API Integration", "Responsive UI"],
    href: "https://movie-watchlist-web.netlify.app/", action: "Open the app", tone: "lilac", note: "For the one-more-episode people."
  },
  {
    number: "06", title: "Mumbai Cafe", kind: "UX CASE STUDY",
    description: "A mobile UX case study for a cafe experience, from problem framing through user flows, interface design, and presentation.",
    tags: ["UX Research", "Wireframing", "Figma", "Case Study"],
    tone: "pink", note: "A small pause in a busy city."
  },
  {
    number: "07", title: "Syncrotech Machines", kind: "WEB DESIGN · BUSINESS",
    description: "A website design for a manufacturing business, making industrial products and company information easier to understand.",
    tags: ["Web Design", "Responsive UI", "Content Structure"],
    href: "https://syncrotechm.com/", action: "Visit the website", tone: "cream", note: "Making complex things clearer."
  },
];

const skillGroups = [
  { title: "Frontend", items: ["React", "TypeScript", "JavaScript", "React Native", "Redux Toolkit", "Tailwind", "Vite", "Expo"] },
  { title: "Backend", items: ["Go", "Laravel", "Node.js", "Express", "Ruby on Rails", "REST APIs"] },
  { title: "Data & tools", items: ["PostgreSQL", "MySQL", "Prisma", "Firebase", "Docker", "GitHub Actions"] },
  { title: "Quality", items: ["Vitest", "React Testing Library", "Playwright", "TDD", "CI/CD", "Code Reviews"] },
  { title: "Design", items: ["Figma", "Wireframing", "Prototyping", "Design Systems", "User Research", "Accessibility"] },
  { title: "Ways of working", items: ["Agile / Scrum", "Jira", "Kanban", "Sprint Planning", "AI-assisted Development"] },
];

function Doodle({ kind = "spark" }: { kind?: "spark" | "arrow" | "flower" | "scribble" }) {
  if (kind === "arrow") return <svg className="doodle doodle-arrow" viewBox="0 0 100 70" aria-hidden="true"><path d="M5 54 C27 10 61 10 88 27 M68 9 L89 27 L65 38" /></svg>;
  if (kind === "flower") return <svg className="doodle doodle-flower" viewBox="0 0 90 90" aria-hidden="true"><path d="M45 18 C60 -2 76 18 57 34 C83 30 85 55 59 52 C77 72 56 87 45 61 C34 87 13 72 31 52 C5 55 7 30 33 34 C14 18 30 -2 45 18Z M45 35 C57 35 57 55 45 55 C33 55 33 35 45 35Z" /></svg>;
  if (kind === "scribble") return <svg className="doodle doodle-scribble" viewBox="0 0 130 45" aria-hidden="true"><path d="M4 27 C19 3 24 42 39 18 S57 37 70 15 S91 37 103 12 S119 32 127 8" /></svg>;
  return <svg className="doodle doodle-spark" viewBox="0 0 70 70" aria-hidden="true"><path d="M35 3 L40 27 L64 35 L40 41 L35 66 L29 41 L5 35 L29 27Z" /></svg>;
}

function Tape({ className = "" }: { className?: string }) {
  return <span className={`tape ${className}`} aria-hidden="true" />;
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [year] = useState(() => new Date().getFullYear());

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="paper-grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand-mark" href="#top" aria-label="Deepanshu home">d<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About <sup>01</sup></a>
          <a href="#work" onClick={closeMenu}>Selected work <sup>02</sup></a>
          <a href="#experience" onClick={closeMenu}>Experience <sup>03</sup></a>
          <a href="#contact" onClick={closeMenu}>Contact <sup>04</sup></a>
          <a className="nav-resume" href="https://www.deepanshu.space/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="tiny-star">✳</span> A little corner of the internet, by Deepanshu</div>
            <h1>Ideas become<br /><span className="headline-script">things</span> <span className="headline-serif">that</span><br />people <span className="underline-word">love.</span></h1>
            <p className="hero-intro">Hey, I'm <strong>Deepanshu</strong> — a developer with a designer's eye. I build thoughtful digital products across web and mobile, with equal love for the details and the bigger picture.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <span>↘</span></a>
              <a className="text-link" href="mailto:c7deepanshu@gmail.com">Let's talk <span>↗</span></a>
            </div>
            <div className="hero-footnote"><span className="hand-arrow">↳</span> Currently collecting ideas & turning them into interfaces.</div>
          </div>
          <div className="hero-art" aria-label="Decorative scrapbook illustration">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="hero-note note-back"><span className="note-pin">✳</span><small>THINGS I LIKE</small><strong>Good ideas<br />& good details.</strong><Doodle kind="scribble" /></div>
            <div className="hero-photo">
              <div className="photo-sun" />
              <div className="photo-hill hill-one" /><div className="photo-hill hill-two" />
              <div className="photo-caption">somewhere between<br />logic & imagination</div>
            </div>
            <Tape className="hero-tape" />
            <div className="hero-sticker"><Doodle kind="spark" /><span>curious<br />by default</span></div>
            <div className="hero-hand-note">made with<br />intention <span>♡</span></div>
            <Doodle kind="arrow" />
          </div>
          <div className="hero-bottom"><span>SCROLL A LITTLE</span><span className="scroll-line" /><span>01 / 04</span></div>
        </section>

        <section id="about" className="about-section section-wrap section-space">
          <SectionLabel number="01">A NOTE ABOUT ME</SectionLabel>
          <div className="about-grid">
            <div className="about-heading reveal"><p className="overline">THE PERSON BEHIND THE PIXELS</p><h2>Curious mind.<br /><em>Builder's hands.</em></h2><Doodle kind="flower" /></div>
            <div className="about-copy reveal">
              <p className="large-copy">I'm Deepanshu. I design and build thoughtful digital products across web and mobile.</p>
              <p>My work sits at the intersection of full-stack engineering, product thinking, and UX/UI design — with a focus on reliable systems that feel clear and useful from the user's point of view.</p>
              <p>I enjoy turning messy ideas into clear flows, reusable interfaces, maintainable APIs, and polished experiences that teams can keep improving.</p>
              <div className="about-signature">Deepanshu <span>↗</span></div>
            </div>
          </div>
          <div className="impact-strip reveal">
            <div><span className="impact-number">01</span><p>Improved SaaS data fetching by moving from Redux Saga to RTK Query at AppTweak.</p></div>
            <div><span className="impact-number">02</span><p>Built React and React Native interfaces connected to real backend workflows.</p></div>
            <div><span className="impact-number">03</span><p>Delivered tested full-stack work with TDD, Playwright, CI/CD, and code reviews.</p></div>
          </div>
        </section>

        <section id="work" className="work-section section-wrap section-space">
          <SectionLabel number="02">BITS & PIECES I'VE MADE</SectionLabel>
          <div className="section-heading-row reveal"><div><p className="overline">A FEW FAVOURITES</p><h2>Selected <em>work.</em></h2></div><p className="heading-aside">A mix of shipped code, product experiments<br />and design explorations. Each one taught me something.</p></div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card project-${project.tone} reveal`} key={project.number} style={{ ["--delay" as string]: `${index * 75}ms` }}>
                <div className="project-visual">
                  <div className="visual-paper">
                    <span className="visual-index">{project.number} / PROJECT</span>
                    {project.number === "01" ? <div className="typing-visual"><span className="typing-top">TYPE TYPE <b>⌁</b></span><div className="typing-big">the quick<br /><i>brown fox</i><span className="typing-caret" /></div><div className="typing-stats"><span>WPM <b>084</b></span><span>ACCURACY <b>98%</b></span><span>TIME <b>30s</b></span></div></div> :
                    project.number === "02" ? <div className="phone-pair"><div className="phone phone-back"><span>heya</span><i>Find your<br />next game.</i><b>Explore activities</b></div><div className="phone phone-front"><span>heya ✳</span><div className="phone-avatar">☺</div><strong>Who's up<br />for a game?</strong><small>Find people to play with.</small><b>Find players →</b></div></div> :
                    project.number === "03" ? <div className="truck-visual"><div className="truck-sun" /><div className="truck-cab" /><div className="truck-trailer" /><div className="truck-wheel wheel-a" /><div className="truck-wheel wheel-b" /><span>VOLVO / ON THE ROAD</span></div> :
                    project.number === "04" ? <div className="plant-visual"><div className="plant-pot pot-a"><i /><i /><i /></div><div className="plant-pot pot-b"><i /><i /><i /></div><span>grow at your own pace.</span></div> :
                    project.number === "05" ? <div className="movie-visual"><div className="movie-poster poster-a">THE<br />NIGHT<br /><i>IS</i><br />YOUNG</div><div className="movie-poster poster-b">A<br /><i>GOOD</i><br />STORY</div><div className="movie-poster poster-c">ONE<br />MORE<br />FILM</div></div> :
                    project.number === "06" ? <div className="cafe-visual"><div className="coffee-cup"><i /></div><span>slow mornings<br />& strong coffee</span></div> :
                    <div className="machine-visual"><div className="machine-shape"><i /><i /><i /></div><span>SYNCROTECH<br />MACHINES</span></div>}
                  </div>
                  <span className="paper-clip">⌁</span>
                </div>
                <div className="project-meta"><span>{project.kind}</span><span>{project.number}</span></div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-footer"><span className="hand-note">{project.note}</span>{project.href && <a href={project.href} target="_blank" rel="noreferrer">{project.action} <b>↗</b></a>}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section section-wrap section-space">
          <SectionLabel number="03">TOOLS ON MY DESK</SectionLabel>
          <div className="section-heading-row reveal"><div><p className="overline">A GROWING TOOLBOX</p><h2>Good tools.<br /><em>Better thinking.</em></h2></div><p className="heading-aside">The tools change. The curiosity stays.<br />Here's what I like to work with.</p></div>
          <div className="skills-board reveal">
            <Tape className="skills-tape" />
            {skillGroups.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}
            <div className="skills-margin-note">always<br />learning <span>✳</span></div>
          </div>
        </section>

        <section id="experience" className="experience-section section-wrap section-space">
          <SectionLabel number="04">PAGES FROM THE JOURNEY</SectionLabel>
          <div className="section-heading-row reveal"><div><p className="overline">WHERE I'VE BEEN</p><h2>Little steps,<br /><em>big lessons.</em></h2></div><p className="heading-aside">A few chapters that shaped the way<br />I think, design and build.</p></div>
          <div className="timeline">
            <article className="timeline-entry reveal"><div className="timeline-date">OCT — DEC 2025</div><div className="timeline-marker">✳</div><div className="timeline-card"><Tape /><span className="timeline-type">INTERNSHIP · BRUSSELS, BELGIUM</span><h3>AppTweak</h3><h4>Full Stack Software Engineer Intern</h4><p>Contributed to a SaaS product for mobile app analytics, working across product-facing React improvements and Ruby on Rails backend features.</p><ul><li>Refactored data fetching from Redux Saga to RTK Query.</li><li>Built and improved React components within an established design system.</li><li>Worked with pull requests, code reviews, CI/CD and cross-functional squads.</li></ul><div className="tag-list"><span>React</span><span>Ruby on Rails</span><span>RTK Query</span><span>Storybook</span><span>Jira</span></div></div></article>
            <article className="timeline-entry reveal"><div className="timeline-date">JAN 2020 — JUL 2021</div><div className="timeline-marker">✳</div><div className="timeline-card timeline-card-small"><span className="timeline-type">PROFESSIONAL EXPERIENCE</span><h3>Lionbridge</h3><h4>Internet Accessor</h4><p>Worked on internet content evaluation, developing a careful eye for relevance, quality, and detail.</p></div></article>
          </div>
        </section>

        <section className="education-section section-wrap">
          <div className="education-paper reveal"><Tape className="education-tape" /><div className="education-title"><span className="overline">A COUPLE OF THINGS I STUDIED</span><h2>Learning is<br /><em>part of the work.</em></h2></div><div className="education-item"><span>2022 — 2026</span><h3>International Digital Experience Design</h3><p>Thomas More University of Applied Sciences · Mechelen, Belgium</p><small>Research · UX/UI · Frontend & backend development · Product thinking · Agile project management</small></div><div className="education-item"><span>2018 — 2021</span><h3>Diploma in Computer Science</h3><p>Sage University · Indore, India</p><small>Programming fundamentals · Data structures · Algorithms · Databases · Software engineering</small></div><Doodle kind="flower" /></div>
        </section>

        <section id="contact" className="contact-section section-wrap section-space">
          <div className="contact-paper reveal"><Tape className="contact-tape" /><div className="contact-left"><span className="overline">THE LAST PAGE (FOR NOW)</span><h2>Have a good<br />idea? <em>Let's make it.</em></h2><p>Have a product idea, a role in mind, or just want to talk about building useful things? My inbox is open.</p><a className="button button-dark" href="mailto:c7deepanshu@gmail.com">Write me a note <span>↗</span></a></div><div className="contact-right"><Doodle kind="scribble" /><div className="contact-stamp">LET'S<br />MAKE<br />SOMETHING<br /><span>GOOD ✳</span></div><div className="contact-details"><a href="mailto:c7deepanshu@gmail.com">c7deepanshu@gmail.com ↗</a><a href="https://github.com/deepanshuc7" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/deepanshuc7/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a></div></div></div>
          <footer className="footer"><a className="brand-mark" href="#top">d<span>.</span></a><span>Made with curiosity, coffee & a little bit of chaos.</span><span>© {year} DEEPANSHU CHAUDHARY</span><a href="#top">BACK TO TOP ↑</a></footer>
        </section>
      </main>
    </div>
  );
}

export default App;
