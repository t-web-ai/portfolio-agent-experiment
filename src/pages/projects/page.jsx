import portfolioData from '../../data/portfolio.json'
import Eyebrow from '../../shared/components/Eyebrow.jsx'
import { pageClass } from '../../shared/styles.js'

const { projects } = portfolioData

export default function ProjectsPage() {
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
                      {link.label}{' '}
                      <span className="ml-[3px] text-muted" aria-hidden="true">↗</span>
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
