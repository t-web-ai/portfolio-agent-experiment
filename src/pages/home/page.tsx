import { Link } from 'react-router-dom'
import portfolioData from '../../data/portfolio.json'
import FeaturedProjectList from '../../features/projects/FeaturedProjectList.jsx'
import Eyebrow from '../../shared/components/Eyebrow.jsx'
import { pageShell, sectionLabelClass } from '../../shared/styles.js'

const { projects } = portfolioData
const currentYear = new Date().getFullYear()
const arrowLinkClass =
  'text-[11px] text-accent no-underline hover:underline hover:underline-offset-4'

export default function HomePage() {
  return (
    <main>
      <section
        className={`${pageShell} grid min-h-[620px] grid-cols-[1.15fr_.85fr] items-center gap-[68px] py-[92px] max-[720px]:min-h-0 max-[720px]:grid-cols-1 max-[720px]:gap-[43px] max-[720px]:py-[69px] max-[720px]:pb-[54px]`}
      >
        <div className="max-w-[650px]">
          <Eyebrow>
            PORTFOLIO <span className="ml-[5px] text-accent">{currentYear}</span>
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
        <FeaturedProjectList projects={projects.slice(0, 3)} />
      </section>
    </main>
  )
}
