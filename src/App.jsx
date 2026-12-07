import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import portfolioData from './data/portfolio.json'

const { projects, skills } = portfolioData

const pageShell =
  'mx-auto w-[calc(100%_-_64px)] max-w-[1080px] max-[720px]:w-[calc(100%_-_40px)] max-[420px]:w-[calc(100%_-_32px)]'
const eyebrowClass =
  'flex items-center gap-2.5 text-[9px] font-semibold tracking-[.16em] text-muted'
const sectionIndexClass =
  'm-0 text-[9px] font-semibold tracking-[.13em] text-muted'
const arrowLinkClass =
  'text-[11px] text-ink no-underline hover:underline hover:underline-offset-4'
const pageClass =
  `${pageShell} min-h-[calc(100vh_-_150px)] py-[74px] pb-[110px] max-[720px]:min-h-[calc(100vh_-_140px)] max-[720px]:py-[55px] max-[720px]:pb-[80px]`

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

function Eyebrow({ children }) {
  return (
    <p className={eyebrowClass}>
      <span className="h-px w-[25px] bg-ink" />
      {children}
    </p>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="border-b border-line">
      <div
        className={`${pageShell} flex min-h-[76px] items-center justify-between gap-[30px] max-[720px]:min-h-[68px] max-[720px]:flex-wrap max-[720px]:gap-x-5 max-[720px]:gap-y-2 max-[720px]:py-[13px] max-[420px]:gap-[11px]`}
      >
        <Link
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-[10px] font-bold tracking-[.13em] text-ink no-underline max-[420px]:text-[9px]"
          to="/"
          aria-label="Toe Thiha Kyaw home"
        >
          <span className="grid size-[25px] place-items-center border border-ink font-display text-base font-normal tracking-normal max-[420px]:size-[22px]">
            T
          </span>
          <span>TOE THIHA KYAW</span>
        </Link>
        <button
          className="hidden size-11 items-center justify-center border-0 bg-transparent text-muted transition-colors hover:text-ink max-[720px]:inline-flex"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <svg
            className="size-6 fill-none stroke-current stroke-[1.5]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
        <nav
          className={`flex items-center gap-[clamp(18px,3.2vw,42px)] ${
            menuOpen
              ? 'max-[720px]:flex max-[720px]:w-full max-[720px]:flex-col max-[720px]:items-stretch max-[720px]:gap-0 max-[720px]:border-t max-[720px]:border-line max-[720px]:pt-2'
              : 'max-[720px]:hidden'
          }`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `border-b py-2 text-base font-medium transition-colors max-[720px]:py-[11px] ${
                  isActive
                    ? 'border-ink text-ink'
                    : 'border-transparent text-muted hover:text-ink'
                }`
              }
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
    <footer className="border-t border-line">
      <div
        className={`${pageShell} flex min-h-[72px] items-center justify-between gap-5 text-[11px] text-muted max-[720px]:w-[calc(100%_-_40px)] max-[420px]:w-[calc(100%_-_32px)] max-[420px]:flex-col max-[420px]:items-start max-[420px]:justify-center max-[420px]:gap-2 max-[420px]:py-[15px]`}
      >
        <span>
          Toe Thiha Kyaw <span className="mx-1.5 text-[#aaa]">/</span> Full Stack
          Developer
        </span>
        <a
          className="text-ink no-underline hover:underline hover:underline-offset-4"
          href="mailto:toeethihakyaw@gmail.com"
        >
          toeethihakyaw@gmail.com ↗
        </a>
      </div>
    </footer>
  )
}

function Home() {
  return (
    <main>
      <section
        className={`${pageShell} grid min-h-[620px] grid-cols-[1.15fr_.85fr] items-center gap-[68px] py-[92px] max-[720px]:min-h-0 max-[720px]:grid-cols-1 max-[720px]:gap-[43px] max-[720px]:py-[69px] max-[720px]:pb-[54px]`}
      >
        <div className="max-w-[650px]">
          <Eyebrow>
            PORTFOLIO <span className="ml-[5px] text-[#77756e]">2026</span>
          </Eyebrow>
          <h1 className="mb-[17px] mt-[31px] font-display text-[clamp(72px,10vw,128px)] font-normal leading-[.86] tracking-[-.075em] max-[720px]:text-[clamp(62px,14vw,104px)]">
            Toe Thiha
            <br />
            Kyaw<span className="text-[#77756e]">.</span>
          </h1>
          <p className="mt-[27px] font-display text-[22px] italic">
            Full Stack Developer
          </p>
          <p className="mt-[19px] max-w-[420px] text-[15px] leading-[1.85] text-muted">
            I build thoughtful web experiences, from the first interface people
            see to the backend systems that make it work.
          </p>
          <div className="mt-[30px] flex items-center gap-6 max-[420px]:gap-[18px]">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-[22px] bg-ink px-[18px] text-xs text-white no-underline transition-colors hover:bg-[#ddd] hover:text-ink"
              to="/projects"
            >
              Explore my work <span className="text-[15px]" aria-hidden="true">↗</span>
            </Link>
            <Link className={arrowLinkClass} to="/contact">
              Get in touch
            </Link>
          </div>
        </div>
        <aside
          className="relative flex min-h-[390px] items-center justify-center overflow-hidden bg-[#191918] max-[720px]:min-h-[300px]"
          aria-label="Portfolio introduction"
        >
          <div className="absolute left-[18px] top-[18px] text-[9px] tracking-[.1em] text-[#c3c1ba]">
            TTK <span className="text-[#77756e]">—</span> 01
          </div>
          <div
            className="font-display text-[clamp(120px,19vw,225px)] leading-none tracking-[-.13em] text-paper max-[720px]:text-[170px]"
            aria-hidden="true"
          >
            T<span className="text-[#8c8a83]">K</span>
          </div>
          <div className="absolute bottom-[17px] left-[18px] right-[18px] flex justify-between text-[8px] tracking-[.12em] text-[#c3c1ba]">
            <span>CURIOUS BY NATURE</span>
            <span>BUILT FOR THE WEB</span>
          </div>
        </aside>
      </section>

      <section className="border-y border-line bg-panel">
        <div
          className={`${pageShell} grid min-h-[205px] grid-cols-[.7fr_1.5fr_auto] items-center gap-[38px] max-[720px]:min-h-0 max-[720px]:grid-cols-[1fr_auto] max-[720px]:gap-5 max-[720px]:py-[30px]`}
        >
          <p className={sectionIndexClass}>
            01 <span className="px-[5px] text-[#999]">/</span> A LITTLE ABOUT ME
          </p>
          <p className="m-0 max-w-[570px] font-display text-[clamp(17px,2vw,22px)] leading-[1.6] max-[720px]:col-span-full max-[720px]:row-start-2">
            I’m a developer who enjoys connecting clean interfaces with
            dependable functionality. My work spans social platforms,
            e-commerce, business tools, and full-stack applications.
          </p>
          <Link
            className={`${arrowLinkClass} justify-self-end whitespace-nowrap max-[720px]:col-start-2 max-[720px]:row-start-1`}
            to="/about"
          >
            More about me <span className="ml-2">↗</span>
          </Link>
        </div>
      </section>

      <section className={`${pageShell} py-[83px] pb-24 max-[720px]:py-[58px] max-[720px]:pb-[70px]`}>
        <div className="mb-[21px] flex items-center justify-between">
          <p className={sectionIndexClass}>
            02 <span className="px-[5px] text-[#999]">/</span> SELECTED WORK
          </p>
          <Link className={arrowLinkClass} to="/projects">
            All projects <span className="ml-2">↗</span>
          </Link>
        </div>
        <div className="border-t border-line">
          {projects.slice(0, 3).map((project, index) => (
            <Link
              className="grid min-h-[82px] grid-cols-[56px_1.1fr_1fr_22px] items-center gap-[14px] border-b border-line text-ink no-underline transition-[padding] hover:px-2 max-[720px]:grid-cols-[34px_1fr_20px] max-[720px]:gap-2.5 max-[720px]:py-[13px]"
              to="/projects"
              key={project.name}
            >
              <span className="text-[10px] tracking-[.08em] text-[#777]">
                0{index + 1}
              </span>
              <span className="font-display text-xl max-[720px]:text-lg">
                {project.name}
              </span>
              <span className="text-[11px] text-muted max-[720px]:col-start-2 max-[720px]:row-start-2">
                {project.category}
              </span>
              <span className="col-start-4 justify-self-end text-sm text-[#777] max-[720px]:col-start-3 max-[720px]:row-span-2 max-[720px]:row-start-1" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main className={pageClass}>
      <Eyebrow>ABOUT</Eyebrow>
      <div className="mt-[34px] grid grid-cols-[1.2fr_.8fr] items-end gap-[50px] border-b border-line pb-[52px] max-[720px]:grid-cols-1 max-[720px]:gap-6 max-[720px]:pb-[35px]">
        <h1 className="m-0 font-display text-[clamp(54px,8vw,93px)] font-normal leading-[.94] tracking-[-.065em] max-[720px]:text-[clamp(54px,12vw,82px)]">
          A developer
          <br />
          who builds <span className="text-[#77756e] italic">with purpose.</span>
        </h1>
        <p className="mb-1 mt-0 max-w-[360px] text-sm leading-[1.8] text-muted">
          I’m Toe Thiha Kyaw, a Full Stack Developer focused on making useful,
          well-crafted web applications.
        </p>
      </div>

      <section className="grid grid-cols-[.55fr_1.45fr] gap-[50px] border-b border-line py-[37px] max-[720px]:grid-cols-1 max-[720px]:gap-[17px] max-[720px]:py-[25px]">
        <div className="text-[9px] font-semibold tracking-[.13em] text-muted">
          A BIT ABOUT MY WORK
        </div>
        <div className="max-w-[650px] font-display text-base leading-[1.8] text-[#444]">
          <p className="m-0">
            I enjoy working across the stack: shaping intuitive frontends,
            connecting APIs, and building backend features that keep products
            running smoothly. I’ve contributed to projects in social media,
            online retail, point-of-sale, visa services, and email management.
          </p>
          <p className="mb-0 mt-[17px]">
            I value clear communication, practical solutions, and thoughtful
            details. Whether I’m building a feature or improving an existing
            interface, I aim to make the experience better for the people using it.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-[.55fr_1.45fr] gap-[50px] border-b border-line py-[37px] max-[720px]:grid-cols-1 max-[720px]:gap-[17px] max-[720px]:py-[25px]">
        <div className="text-[9px] font-semibold tracking-[.13em] text-muted">
          TOOLS &amp; TECHNOLOGIES
        </div>
        <ul className="m-0 flex list-none flex-wrap gap-[9px] p-0">
          {skills.map((skill) => (
            <li
              className="border border-line px-[11px] py-2 text-[10px] text-[#444]"
              key={skill}
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

function Projects() {
  return (
    <main className={`${pageClass} pt-[74px]`}>
      <Eyebrow>SELECTED WORK</Eyebrow>
      <div className="mb-[10px] mt-[34px] grid grid-cols-[1.2fr_.8fr] items-end gap-[50px] border-b border-line pb-[52px] max-[720px]:grid-cols-1 max-[720px]:gap-6 max-[720px]:pb-[35px]">
        <h1 className="m-0 font-display text-[clamp(54px,8vw,93px)] font-normal leading-[.94] tracking-[-.065em] max-[720px]:text-[clamp(54px,12vw,82px)]">
          Things I’ve
          <br />
          helped <span className="text-[#77756e] italic">build.</span>
        </h1>
        <p className="mb-1 mt-0 max-w-[360px] text-sm leading-[1.8] text-muted">
          A selection of projects across full-stack development, frontend
          engineering, and product maintenance.
        </p>
      </div>
      <div className="border-t border-line">
        {projects.map((project, index) => (
          <article
            className="grid grid-cols-[.7fr_1.3fr] gap-[35px] border-b border-line py-[27px] pb-[31px] max-[720px]:grid-cols-1 max-[720px]:gap-[19px] max-[720px]:py-[22px] max-[720px]:pb-[26px]"
            key={project.name}
          >
            <div className="flex items-start justify-between gap-[15px] max-[720px]:justify-start">
              <span className="text-[10px] tracking-[.08em] text-[#777]">
                0{index + 1}
              </span>
              <span className="text-xs text-muted">{project.category}</span>
            </div>
            <div>
              <h2 className="-mt-[5px] mb-2 font-display text-[32px] font-normal tracking-[-.03em] max-[720px]:text-[26px]">
                {project.name}
              </h2>
              <p className="m-0 max-w-[580px] text-[15px] leading-[1.75] text-muted">
                {project.description}
              </p>
              <ul className="mb-0 mt-4 flex list-none flex-wrap gap-[7px] p-0">
                {project.technologies.map((technology) => (
                  <li
                    className="border border-line px-[9px] py-1.5 text-[11px] text-[#444]"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              {project.links && (
                <div
                  className="mt-5 flex flex-wrap gap-x-[18px] gap-y-2"
                  aria-label={`${project.name} links`}
                >
                  {project.links.map((link) => (
                    <a
                      className="text-xs text-ink underline decoration-[#aaa] underline-offset-4 hover:decoration-ink"
                      href={link.href}
                      key={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} <span className="ml-[3px] text-muted" aria-hidden="true">↗</span>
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
    <main className={`${pageClass} flex flex-col`}>
      <Eyebrow>CONTACT</Eyebrow>
      <div className="m-auto max-w-[760px] py-[90px] pb-[130px] max-[720px]:my-auto max-[720px]:py-20">
        <h1 className="m-0 font-display text-[clamp(64px,10vw,120px)] font-normal leading-[.94] tracking-[-.065em]">
          Have a good
          <br />
          <span className="text-[#77756e] italic">one in mind?</span>
        </h1>
        <p className="mb-0 mt-[25px] max-w-[420px] text-sm leading-[1.8] text-muted">
          I’m open to conversations about development opportunities and
          interesting projects. Feel free to reach out.
        </p>
        <a
          className="mt-[41px] inline-flex items-center gap-[14px] border-b border-ink pb-2 font-display text-[clamp(20px,4vw,30px)] text-ink no-underline"
          href="mailto:toeethihakyaw@gmail.com"
        >
          toeethihakyaw@gmail.com <span className="font-sans text-base" aria-hidden="true">↗</span>
        </a>
        <div className="mt-[26px] flex gap-[25px]">
          <a
            className="text-[11px] text-muted no-underline hover:text-ink hover:underline hover:underline-offset-4"
            href="https://github.com/t-web-ai"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span className="ml-1" aria-hidden="true">↗</span>
          </a>
          <a
            className="text-[11px] text-muted no-underline hover:text-ink hover:underline hover:underline-offset-4"
            href="tel:09777910521"
          >
            09777910521 <span className="ml-1" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </main>
  )
}

function NotFound() {
  return (
    <main className={pageClass}>
      <Eyebrow>404</Eyebrow>
      <h1 className="mb-0 mt-[35px] font-display text-[clamp(54px,8vw,93px)] font-normal leading-[.94] tracking-[-.065em]">
        This page
        <br />
        <span className="text-[#77756e] italic">isn’t here.</span>
      </h1>
      <Link
        className="mt-8 inline-flex min-h-12 items-center justify-center gap-[22px] bg-ink px-[18px] text-xs text-white no-underline transition-colors hover:bg-[#ddd] hover:text-ink"
        to="/"
      >
        Back to home <span className="text-[15px]" aria-hidden="true">↗</span>
      </Link>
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
