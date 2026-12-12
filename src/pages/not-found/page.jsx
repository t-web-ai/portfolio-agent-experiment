import { Link } from 'react-router-dom'
import Eyebrow from '../../shared/components/Eyebrow.jsx'
import { pageClass } from '../../shared/styles.js'

export default function NotFoundPage() {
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
