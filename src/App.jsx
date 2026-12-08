import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import {
  siExpress,
  siLaravel,
  siMailbox,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenapiinitiative,
  siPrisma,
  siReact,
  siRedis,
} from 'simple-icons'
import portfolioData from './data/portfolio.json'

const { projects, skills, experience } = portfolioData
const currentYear = new Date().getFullYear()
const skillIcons = {
  react: siReact,
  nextjs: siNextdotjs,
  nodejs: siNodedotjs,
  express: siExpress,
  laravel: siLaravel,
  prisma: siPrisma,
  mysql: siMysql,
  mongodb: siMongodb,
  redis: siRedis,
  queue: {
    hex: '77756e',
    path: 'M3 4h18v4H3zM3 10h18v4H3zM3 16h18v4H3z',
  },
  mail: siMailbox,
  api: siOpenapiinitiative,
}

const pageShell =
  'mx-auto w-[calc(100%_-_64px)] max-w-[1080px] max-[720px]:w-[calc(100%_-_40px)] max-[420px]:w-[calc(100%_-_32px)]'
const eyebrowClass =
  'flex items-center gap-2.5 text-[9px] font-semibold tracking-[.16em] text-muted'
const sectionLabelClass =
  'm-0 text-[9px] font-semibold tracking-[.13em] text-muted'
const arrowLinkClass =
  'text-[11px] text-accent no-underline hover:underline hover:underline-offset-4'
const pageClass =
  `${pageShell} min-h-[calc(100vh_-_150px)] py-[74px] pb-[110px] max-[720px]:min-h-[calc(100vh_-_140px)] max-[720px]:py-[55px] max-[720px]:pb-[80px]`

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]

function Eyebrow({ children }) {
  return (
    <p className={eyebrowClass}>
      <span className="h-px w-[25px] bg-accent" />
      {children}
    </p>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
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
          className="hidden size-11 items-center justify-center border-0 bg-transparent text-muted transition-colors hover:text-accent max-[720px]:inline-flex"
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
                `border-b py-2 text-base font-medium transition-colors max-[720px]:self-start max-[720px]:py-[11px] ${
                  isActive
                    ? 'border-accent text-accent'
                    : 'border-transparent text-muted hover:text-accent'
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
          className="text-accent no-underline hover:underline hover:underline-offset-4"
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
            PORTFOLIO{' '}
            <span className="ml-[5px] text-accent">
              {currentYear}
            </span>
          </Eyebrow>
          <h1 className="mb-[17px] mt-[31px] font-display text-[clamp(72px,10vw,128px)] font-normal leading-[.86] tracking-[-.075em] max-[720px]:text-[clamp(62px,14vw,104px)]">
            Toe Thiha
            <br />
            Kyaw<span className="text-accent">.</span>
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
              className="inline-flex min-h-12 items-center justify-center gap-[22px] bg-accent px-[18px] text-xs text-white no-underline transition-colors hover:bg-[#405b76]"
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
          className="relative flex min-h-[390px] items-center justify-center overflow-hidden bg-ink max-[720px]:min-h-[300px]"
          aria-label="Portrait of Toe Thiha Kyaw"
        >
          <img
            className="absolute inset-0 size-full object-cover object-[center_28%]"
            src="/profile.jpg"
            alt="Toe Thiha Kyaw"
          />
          <div className="absolute left-[18px] top-[18px] z-10 text-[9px] tracking-[.1em] text-[#c3c1ba]">
            TTK
          </div>
          <div className="absolute bottom-[17px] left-[18px] right-[18px] z-10 flex justify-between text-[8px] tracking-[.12em] text-[#c3c1ba]">
            <span>CURIOUS BY NATURE</span>
            <span>BUILT FOR THE WEB</span>
          </div>
        </aside>
      </section>

      <section className="border-y border-line bg-panel">
        <div
          className={`${pageShell} grid min-h-[205px] grid-cols-[.7fr_1.5fr_auto] items-center gap-[38px] max-[720px]:min-h-0 max-[720px]:grid-cols-[1fr_auto] max-[720px]:gap-5 max-[720px]:py-[30px]`}
        >
          <p className={sectionLabelClass}>A LITTLE ABOUT ME</p>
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
          <p className={sectionLabelClass}>SELECTED WORK</p>
          <Link className={arrowLinkClass} to="/projects">
            All projects <span className="ml-2">↗</span>
          </Link>
        </div>
        <div className="border-t border-line">
          {projects.slice(0, 3).map((project) => (
            <Link
              className="grid min-h-[82px] grid-cols-[1.1fr_1fr_22px] items-center gap-[14px] border-b border-line text-ink no-underline transition-[padding] hover:px-2 max-[720px]:grid-cols-[1fr_20px] max-[720px]:gap-2.5 max-[720px]:py-[13px]"
              to="/projects"
              key={project.name}
            >
              <span className="font-display text-xl max-[720px]:text-lg">
                {project.name}
              </span>
              <span className="text-[11px] text-muted max-[720px]:col-start-1 max-[720px]:row-start-2">
                {project.category}
              </span>
              <span className="col-start-3 justify-self-end text-sm text-[#777] max-[720px]:col-start-2 max-[720px]:row-span-2 max-[720px]:row-start-1" aria-hidden="true">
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
          who builds <span className="text-accent italic">with purpose.</span>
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

    </main>
  )
}

function ExperienceDateRange({ period }) {
  const [start, end] = period.split(' – ')
  const getDateParts = (value = '') => {
    const monthYear = value.match(/^([A-Za-z]+) (\d{4})$/)
    if (monthYear) {
      return { year: monthYear[2], month: monthYear[1] }
    }

    if (/^\d{4}$/.test(value)) {
      return { year: value, month: '' }
    }

    return { year: '', month: value.toUpperCase() }
  }
  const startDate = getDateParts(start)
  const endDate = getDateParts(end)
  const sameYear = startDate.year && startDate.year === endDate.year
  const primary = endDate.month === 'PRESENT'
    ? startDate.year
    : sameYear
      ? startDate.year
      : `${startDate.year} — ${endDate.year}`
  const secondary = sameYear || endDate.month === 'PRESENT'
    ? [startDate.month, endDate.month].filter(Boolean).join(' — ')
    : ''

  return (
    <div className="max-w-[190px] pt-1">
      <span className="sr-only">{period}</span>
      <p
        className="m-0 font-display text-[28px] leading-none tracking-[-.05em] text-accent max-[720px]:text-[24px]"
        aria-hidden="true"
      >
        {primary}
      </p>
      {secondary && (
        <p
          className="mb-0 mt-2 text-[9px] font-semibold uppercase tracking-[.12em] text-muted"
          aria-hidden="true"
        >
          {secondary}
        </p>
      )}
    </div>
  )
}

function Experience() {
  return (
    <main className={pageClass}>
      <Eyebrow>EXPERIENCE</Eyebrow>
      <div className="mb-[10px] mt-[34px] grid grid-cols-[1.2fr_.8fr] items-end gap-[50px] border-b border-line pb-[52px] max-[720px]:grid-cols-1 max-[720px]:gap-6 max-[720px]:pb-[35px]">
        <h1 className="m-0 font-display text-[clamp(54px,8vw,93px)] font-normal leading-[.94] tracking-[-.065em] max-[720px]:text-[clamp(54px,12vw,82px)]">
          Where I’ve
          <br />
          built <span className="text-accent italic">experience.</span>
        </h1>
        <p className="mb-1 mt-0 max-w-[360px] text-sm leading-[1.8] text-muted">
          My path from school projects to professional full-stack development.
        </p>
      </div>
      <section className="mt-8 border-t border-line" aria-label="Career history">
        {[...experience].reverse().map((item) => (
          <article
            className="grid grid-cols-[minmax(180px,.55fr)_minmax(0,1.45fr)] gap-10 border-b border-line py-8 max-[720px]:grid-cols-1 max-[720px]:gap-3 max-[720px]:py-6"
            key={`${item.role}-${item.period}`}
          >
            <ExperienceDateRange period={item.period} />
            <div>
              <p className="mb-2 mt-0 text-[9px] font-semibold tracking-[.14em] text-muted">
                {item.organization}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h2 className="m-0 font-display text-[28px] font-normal leading-tight tracking-[-.035em] max-[720px]:text-[24px]">
                  {item.role}
                </h2>
                {item.period.endsWith('Present') && (
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold tracking-[.12em] text-accent">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    CURRENT
                  </span>
                )}
              </div>
              <p className="mb-0 mt-4 max-w-[600px] text-sm leading-[1.75] text-muted">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

function Skills() {
  const carouselRef = useRef(null)
  const loopWidthRef = useRef(0)
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 })
  const isDraggingRef = useRef(false)
  const isHoveredRef = useRef(false)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const updateLoopWidth = () => {
      loopWidthRef.current =
        carousel.firstElementChild?.getBoundingClientRect().width ?? 0
    }
    const normalizePosition = () => {
      updateLoopWidth()
      const loopWidth = loopWidthRef.current
      if (loopWidth > 0) {
        carousel.scrollLeft =
          ((carousel.scrollLeft % loopWidth) + loopWidth) % loopWidth
      }
    }

    updateLoopWidth()
    carousel.scrollLeft = loopWidthRef.current

    let frameId
    let previousFrame = 0
    const animate = (timestamp) => {
      if (previousFrame && !isDraggingRef.current && !isHoveredRef.current) {
        const elapsed = Math.min(timestamp - previousFrame, 50)
        const loopWidth = loopWidthRef.current
        const nextPosition = carousel.scrollLeft - elapsed * 0.035
        carousel.scrollLeft =
          loopWidth > 0 && nextPosition <= 0
            ? nextPosition + loopWidth
            : nextPosition
      }

      previousFrame = timestamp
      frameId = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', normalizePosition)
    frameId = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', normalizePosition)
    }
  }, [])

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const carousel = carouselRef.current
    if (!carousel) return

    isDraggingRef.current = true
    dragStartRef.current = {
      x: event.clientX,
      scrollLeft: carousel.scrollLeft,
    }
    setIsDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    if (!isDraggingRef.current) return
    const carousel = carouselRef.current
    if (!carousel) return

    const loopWidth = loopWidthRef.current
    if (loopWidth === 0) return
    const position =
      dragStartRef.current.scrollLeft -
      (event.clientX - dragStartRef.current.x)
    carousel.scrollLeft = ((position % loopWidth) + loopWidth) % loopWidth
  }

  const handlePointerUp = (event) => {
    isDraggingRef.current = false
    setIsDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <main className={pageClass}>
      <Eyebrow>SKILLS</Eyebrow>
      <div className="mb-[10px] mt-[34px] grid grid-cols-[1.2fr_.8fr] items-end gap-[50px] border-b border-line pb-[52px] max-[720px]:grid-cols-1 max-[720px]:gap-6 max-[720px]:pb-[35px]">
        <h1 className="m-0 font-display text-[clamp(54px,8vw,93px)] font-normal leading-[.94] tracking-[-.065em] max-[720px]:text-[clamp(54px,12vw,82px)]">
          Tools I work
          <br />
          <span className="text-accent italic">with.</span>
        </h1>
        <p className="mb-1 mt-0 max-w-[360px] text-sm leading-[1.8] text-muted">
          Technologies and tools I’ve used across frontend, backend, and
          full-stack projects.
        </p>
      </div>
      <section className="pt-[34px]">
        <p className={`${sectionLabelClass} mb-5`}>TECHNOLOGIES</p>
        <div
          ref={carouselRef}
          aria-label="Technology skills. Drag to browse."
          className={`flex touch-pan-y overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } select-none`}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') {
              isHoveredRef.current = true
            }
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') {
              isHoveredRef.current = false
            }
          }}
          onPointerCancel={handlePointerUp}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          role="region"
          tabIndex={0}
        >
          {[0, 1].map((copy) => (
            <ul
              aria-hidden={copy === 1}
              aria-label={copy === 0 ? 'Technology skills' : undefined}
              className="m-0 flex shrink-0 list-none gap-3 pr-3 p-0"
              key={copy}
            >
              {skills.map((skill) => {
                const icon = skillIcons[skill.icon]
                return (
                  <li
                    className="flex w-[176px] flex-none flex-col justify-between gap-8 border border-line bg-panel p-5 transition-colors hover:border-accent max-[520px]:w-[154px] max-[520px]:gap-6 max-[520px]:p-4"
                    key={`${skill.name}-${copy}`}
                  >
                    <span
                      className="grid size-12 place-items-center border border-line bg-paper"
                      style={{ color: `#${icon.hex}` }}
                    >
                      <svg
                        aria-hidden="true"
                        className="size-7"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d={icon.path} />
                      </svg>
                    </span>
                    <div>
                      <p className="mb-1 mt-0 text-[9px] font-semibold tracking-[.12em] text-muted">
                        {skill.category}
                      </p>
                      <h2 className="m-0 font-display text-lg font-normal">
                        {skill.name}
                      </h2>
                    </div>
                  </li>
                )
              })}
            </ul>
          ))}
        </div>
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
          helped <span className="text-accent italic">build.</span>
        </h1>
        <p className="mb-1 mt-0 max-w-[360px] text-sm leading-[1.8] text-muted">
          A selection of projects across full-stack development, frontend
          engineering, and product maintenance.
        </p>
      </div>
      <div className="border-t border-line">
        {projects.map((project) => (
          <article
            className="grid grid-cols-[.7fr_1.3fr] gap-[35px] border-b border-line py-[27px] pb-[31px] max-[720px]:grid-cols-1 max-[720px]:gap-[19px] max-[720px]:py-[22px] max-[720px]:pb-[26px]"
            key={project.name}
          >
            <div>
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
                      className="text-xs text-accent underline decoration-[#aaa] underline-offset-4 hover:decoration-accent"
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
          <span className="text-accent italic">one in mind?</span>
        </h1>
        <p className="mb-0 mt-[25px] max-w-[420px] text-sm leading-[1.8] text-muted">
          I’m open to conversations about development opportunities and
          interesting projects. Feel free to reach out.
        </p>
        <a
          className="mt-[41px] inline-flex items-center gap-[14px] border-b border-accent pb-2 font-display text-[clamp(20px,4vw,30px)] text-accent no-underline"
          href="mailto:toeethihakyaw@gmail.com"
        >
          toeethihakyaw@gmail.com <span className="font-sans text-base" aria-hidden="true">↗</span>
        </a>
        <div className="mt-[26px] flex gap-[25px]">
          <a
            className="text-[11px] text-muted no-underline hover:text-accent hover:underline hover:underline-offset-4"
            href="https://github.com/t-web-ai"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span className="ml-1" aria-hidden="true">↗</span>
          </a>
          <a
            className="text-[11px] text-muted no-underline hover:text-accent hover:underline hover:underline-offset-4"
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
        <span className="text-accent italic">isn’t here.</span>
      </h1>
      <Link
        className="mt-8 inline-flex min-h-12 items-center justify-center gap-[22px] bg-accent px-[18px] text-xs text-white no-underline transition-colors hover:bg-[#405b76]"
        to="/"
      >
        Back to home <span className="text-[15px]" aria-hidden="true">↗</span>
      </Link>
    </main>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
