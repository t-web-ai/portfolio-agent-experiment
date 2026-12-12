import portfolioData from '../../data/portfolio.json'
import ExperienceDateRange from '../../features/experience/ExperienceDateRange.jsx'
import Eyebrow from '../../shared/components/Eyebrow.jsx'
import { pageClass } from '../../shared/styles.js'

const { experience } = portfolioData

export default function ExperiencePage() {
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
