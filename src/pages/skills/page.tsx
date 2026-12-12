import SkillsCarousel from './components/SkillsCarousel'
import Eyebrow from '../../shared/components/Eyebrow'
import { pageClass } from '../../shared/styles'

export default function SkillsPage() {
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
      <SkillsCarousel />
    </main>
  )
}
