import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { pageShell } from '../styles'

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]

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

interface SiteLayoutProps {
  children: ReactNode
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}
