import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import portfolioData from './data/portfolio.json'
import './App.css'

const { projects, skills } = portfolioData

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label="Toe Thiha Kyaw home">
          <span className="wordmark-mark" aria-hidden="true">T</span>
          <span>TOE THIHA KYAW</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
        <nav
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>Toe Thiha Kyaw <span className="footer-separator">/</span> Full Stack Developer</span>
        <a href="mailto:toeethihakyaw@gmail.com">toeethihakyaw@gmail.com ↗</a>
      </div>
    </footer>
  )
}

function Home() {
  return (
    <main>
      <section className="home-hero page-shell">
        <div className="hero-main">
          <p className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO <span>2026</span></p>
          <h1>
            Toe Thiha
            <br />
            Kyaw<span className="heading-period">.</span>
          </h1>
          <p className="hero-role">Full Stack Developer</p>
          <p className="hero-intro">
            I build thoughtful web experiences, from the first interface people
            see to the backend systems that make it work.
          </p>
          <div className="hero-links">
            <Link className="button button-dark" to="/projects">
              Explore my work <span aria-hidden="true">↗</span>
            </Link>
            <Link className="plain-link" to="/contact">Get in touch</Link>
          </div>
        </div>
        <aside className="hero-aside" aria-label="Portfolio introduction">
          <div className="aside-index">TTK <span>—</span> 01</div>
          <div className="aside-monogram" aria-hidden="true">T<span>K</span></div>
          <div className="aside-caption">
            <span>CURIOUS BY NATURE</span>
            <span>BUILT FOR THE WEB</span>
          </div>
        </aside>
      </section>

      <section className="home-summary">
        <div className="page-shell summary-inner">
          <p className="section-index">01 <span>/</span> A LITTLE ABOUT ME</p>
          <p className="summary-copy">
            I’m a developer who enjoys connecting clean interfaces with
            dependable functionality. My work spans social platforms,
            e-commerce, business tools, and full-stack applications.
          </p>
          <Link className="arrow-link" to="/about">More about me <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="featured-work page-shell">
        <div className="section-heading">
          <p className="section-index">02 <span>/</span> SELECTED WORK</p>
          <Link className="arrow-link" to="/projects">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="featured-list">
          {projects.slice(0, 3).map((project, index) => (
            <Link className="featured-row" to="/projects" key={project.name}>
              <span className="project-index">0{index + 1}</span>
              <span className="featured-name">{project.name}</span>
              <span className="featured-category">{project.category}</span>
              <span className="row-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main className="page-shell inner-page">
      <p className="eyebrow"><span className="eyebrow-line" /> ABOUT</p>
      <div className="page-title-row">
        <h1 className="page-title">A developer<br />who builds <span>with purpose.</span></h1>
        <p className="page-lede">
          I’m Toe Thiha Kyaw, a Full Stack Developer focused on making useful,
          well-crafted web applications.
        </p>
      </div>

      <section className="about-details">
        <div className="detail-label">A BIT ABOUT MY WORK</div>
        <div className="detail-copy">
          <p>
            I enjoy working across the stack: shaping intuitive frontends,
            connecting APIs, and building backend features that keep products
            running smoothly. I’ve contributed to projects in social media,
            online retail, point-of-sale, visa services, and email management.
          </p>
          <p>
            I value clear communication, practical solutions, and thoughtful
            details. Whether I’m building a feature or improving an existing
            interface, I aim to make the experience better for the people using it.
          </p>
        </div>
      </section>

      <section className="skills-section">
        <div className="detail-label">TOOLS & TECHNOLOGIES</div>
        <ul className="skill-list">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>
    </main>
  )
}

function Projects() {
  return (
    <main className="page-shell inner-page projects-page">
      <p className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK</p>
      <div className="page-title-row">
        <h1 className="page-title">Things I’ve<br />helped <span>build.</span></h1>
        <p className="page-lede">
          A selection of projects across full-stack development, frontend
          engineering, and product maintenance.
        </p>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-card" key={project.name}>
            <div className="project-card-top">
              <span className="project-index">0{index + 1}</span>
              <span className="project-category">{project.category}</span>
            </div>
            <div className="project-card-content">
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <ul className="technology-list">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              {project.links && (
                <div className="project-links" aria-label={`${project.name} links`}>
                  {project.links.map((link) => (
                    <a
                      href={link.href}
                      key={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

function Contact() {
  return (
    <main className="page-shell inner-page contact-page">
      <p className="eyebrow"><span className="eyebrow-line" /> CONTACT</p>
      <div className="contact-content">
        <h1 className="page-title">Have a good<br /><span>one in mind?</span></h1>
        <p className="page-lede">
          I’m open to conversations about development opportunities and
          interesting projects. Feel free to reach out.
        </p>
        <a className="contact-email" href="mailto:toeethihakyaw@gmail.com">
          toeethihakyaw@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <div className="contact-links">
          <a href="https://github.com/t-web-ai" target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="tel:09777910521">
            09777910521 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </main>
  )
}

function NotFound() {
  return (
    <main className="page-shell inner-page not-found">
      <p className="eyebrow"><span className="eyebrow-line" /> 404</p>
      <h1 className="page-title">This page<br /><span>isn’t here.</span></h1>
      <Link className="button button-dark" to="/">Back to home <span aria-hidden="true">↗</span></Link>
    </main>
  )
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
