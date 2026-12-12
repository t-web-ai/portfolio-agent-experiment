import { Link } from 'react-router-dom'
import type { PortfolioProject } from '../../../data/portfolio'

interface FeaturedProjectListProps {
  projects: PortfolioProject[]
}

export default function FeaturedProjectList({
  projects,
}: FeaturedProjectListProps) {
  return (
    <div className="border-t border-line">
      {projects.map((project) => (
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
          <span
            className="col-start-3 justify-self-end text-sm text-[#777] max-[720px]:col-start-2 max-[720px]:row-span-2 max-[720px]:row-start-1"
            aria-hidden="true"
          >
            ↗
          </span>
        </Link>
      ))}
    </div>
  )
}
