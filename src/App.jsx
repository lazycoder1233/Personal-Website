import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Code2,
  Github, Linkedin, Mail, Menu, Moon, Sun, X, ExternalLink,
  GraduationCap, Layers3, Sparkles, Terminal, Braces, Monitor,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'ALGORITHMS · SEARCH',
    role: 'FRONTEND & BACKEND DEVELOPER',
    title: 'AI Pathfinding Benchmark',
    description: 'A benchmark project comparing classic pathfinding approaches through custom implementations, test scenarios, and performance evaluation.',
    stack: ['Python', 'BFS', 'DFS', 'UCS', 'A*'],
    note: 'Algorithm implementation & evaluation',
    link: 'https://github.com/lazycoder1233/GR6_W1L_170_Project',
  },
  {
    number: '02',
    category: 'LANGUAGE TOOLS · WEB',
    role: 'BACKEND DEVELOPER',
    title: 'Web-Based LOLCODE Interpreter',
    description: 'A browser-based interpreter project exploring the stages of language processing, including lexical analysis, parsing, and semantic analysis.',
    stack: ['JavaScript', 'Parsing', 'HTML', 'CSS'],
    note: 'Compiler concepts in a web interface',
    link: 'https://github.com/Terwel-Jade/lolcode-web-interpreter/tree/master',
  },
  {
    number: '03',
    category: 'MOBILE APP · FOOD SHARING',
    role: 'FRONTEND & BACKEND DEVELOPER',
    title: 'ELPAN — Elbi Food Sharing',
    description: 'A mobile food-sharing application concept for the Elbi community, built to support sharing food and connecting people through a community-focused platform.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
    note: 'Community-focused mobile application',
    link: 'https://github.com/CMSC-23/project-elpan',
  },
  {
    number: '04',
    category: 'FULL-STACK · E-COMMERCE',
    role: 'FRONTEND DEVELOPER',
    title: 'Farm-to-Table Platform',
    description: 'An e-commerce concept designed to connect agricultural producers and buyers through product browsing, carts, orders, and account features.',
    stack: ['React', 'TypeScript', 'Express', 'MongoDB'],
    note: 'User-focused web application',
    link: 'https://github.com/CMSC-100-2S-AY25-26/project-team-404-s',
  },
]

const skills = [
  { title: 'FRONTEND', items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'] },
  { title: 'PROGRAMMING', items: ['Java', 'Python', 'C', 'C++', 'Rust'] },
  { title: 'TOOLS & DATABASES', items: ['Git', 'GitHub', 'MongoDB', 'MySQL', 'VS Code'] },
]

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') === 'dark')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
  }, [dark])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="topline"><span>PORTFOLIO / 2026</span><span>BASED IN THE PHILIPPINES <i className="status-dot" /></span></div>
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">BB.</span>
          <span className="brand-name">BENEDICT BORJA<small>COMPUTER SCIENCE</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme" title="Toggle theme">
            {dark ? <Sun size={17} /> : <Moon size={17} />}
            <span>{dark ? 'Light' : 'Dark'}</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> HELLO, I'M BENEDICT <span className="eyebrow-star">✳</span></div>
            <h1>Curious mind.<br /><em>Thoughtful</em> code.</h1>
            <p className="hero-intro">I'm a Computer Science student interested in building useful, intuitive, and well-crafted digital experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-meta">
              <span><i className="status-dot" /> OPEN TO IT INTERNSHIP OPPORTUNITIES</span>
              <span>01 / 06</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-top"><span>PROFILE / 001</span><span>BB—26</span></div>
              <img src={`${import.meta.env.BASE_URL}profile.webp`} alt="Portrait of Benedict Borja" className="portrait" />
              <div className="portrait-caption"><span>BENEDICT R. BORJA</span><span>DEVELOPER IN PROGRESS ↗</span></div>
            </div>
            <div className="floating-note"><Sparkles size={15} /><span>Learning by<br />building.</span></div>
            <div className="visual-index">FIG. 01 — A WORK IN PROGRESS</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span className="mono-label">A LITTLE ABOUT MY APPROACH</span>
            <p>I enjoy turning ideas into practical projects, learning how systems work, and paying attention to the details that make technology easier to use.</p>
            <span className="strip-symbol">✳</span>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading">
            <span className="section-number">01 — ABOUT</span>
            <h2>More than just<br /><em>writing code.</em></h2>
          </div>
          <div className="about-grid">
            <div className="about-aside"><span className="vertical-label">THE PERSON BEHIND THE SCREEN</span><div className="aside-rule" /></div>
            <div className="about-main">
              <p className="large-copy">I'm Benedict, a BS Computer Science student at the University of the Philippines Los Baños.</p>
              <p className="body-copy">I'm interested in frontend development, UI/UX, and web technologies. I like exploring how a good interface and thoughtful engineering can work together to solve real problems.</p>
              <p className="body-copy">Through academic and personal projects, I've been building my skills in programming, problem-solving, and developing software. I'm looking forward to learning from a professional team and contributing wherever I can.</p>
              <a className="underlined-link" href="#contact">Let's connect <ArrowUpRight size={16} /></a>
            </div>
            <div className="about-stamp"><Code2 size={27} /><span>DESIGN<br />THINKING<br />×<br />ENGINEERING</span></div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-heading skills-heading">
              <span className="section-number">02 — TOOLKIT</span>
              <h2>Things I work <em>with.</em></h2>
              <p className="heading-note">A growing toolkit shaped by coursework, experiments, and projects.</p>
            </div>
            <div className="skills-grid">
              {skills.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-top"><span>0{index + 1}</span>{index === 0 ? <Monitor /> : index === 1 ? <Terminal /> : <Layers3 />}</div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
            <p className="skills-footnote"><Sparkles size={14} /> Skills listed reflect tools and technologies I've studied or used in projects; I'm continuously learning.</p>
          </div>
        </section>

        <section className="content-section section-wrap projects-section" id="projects">
          <div className="section-heading project-heading">
            <span className="section-number">03 — SELECTED WORK</span>
            <h2>Ideas made <em>real.</em></h2>
            <p className="heading-note">A selection of academic and development projects that reflect what I've been learning.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <span className="project-role">ROLE: {project.role}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <span className="project-note">{project.note}</span>
                </div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}><ArrowUpRight size={22} /></a>
              </article>
            ))}
          </div>
          <p className="project-disclaimer">Project descriptions are summaries. Add or update repository links and screenshots before publishing.</p>
        </section>

        <section className="education-section" id="education">
          <div className="section-wrap education-inner">
            <div className="section-heading">
              <span className="section-number">04 — EDUCATION</span>
              <h2>Where I'm<br /><em>learning.</em></h2>
            </div>
            <div className="education-card">
              <div className="education-icon"><GraduationCap size={27} /></div>
              <div><span className="project-category">UNIVERSITY</span><h3>University of the Philippines Los Baños</h3><p>Bachelor of Science in Computer Science</p></div>
              <span className="education-date">CURRENT STUDIES</span>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <span className="section-number">05 — CONTACT</span>
          <div className="contact-layout">
            <div><h2>Have an opportunity?<br /><em>Let's talk.</em></h2><p className="contact-copy">I'm open to connecting with teams, mentors, and organizations looking for an enthusiastic IT intern.</p></div>
            <div className="contact-details">
              <a href="mailto:brborja1@up.edu.ph"><span>EMAIL</span><strong>brborja1@up.edu.ph</strong><ArrowUpRight size={17} /></a>
              <a href="https://github.com/lazycoder1233" target="_blank" rel="noreferrer"><span>GITHUB</span><strong>github.com/lazycoder1233</strong><ArrowUpRight size={17} /></a>
              <a href="https://www.linkedin.com/in/benedict-borja-792b9a3ab/" target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>Benedict Borja</strong><ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-wrap">
          <div className="footer-top">
            <a className="brand footer-brand" href="#home"><span className="brand-mark">BB.</span><span className="brand-name">BENEDICT BORJA<small>MADE WITH CURIOSITY.</small></span></a>
            <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={15} /></a>
          </div>
          <div className="ai-declaration">
            <div className="ai-label"><Braces size={16} /> DECLARATION OF AI USE</div>
            <p>AI tools, including ChatGPT, were used as assistance during the planning and development of this portfolio, particularly for brainstorming, content refinement, and coding guidance. The suggestions and generated outputs were reviewed and adapted by the author. The author takes responsibility for the final content, design, and implementation of this website.</p>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} BENEDICT R. BORJA</span><span>DESIGNED & DEVELOPED WITH INTENTION.</span><span>PHILIPPINES ↗</span></div>
        </div>
      </footer>
    </div>
  )
}

export default App