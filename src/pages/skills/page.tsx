import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { portfolioData } from '../../data/portfolio'
import skillIcons from '../../features/skills/skill-icons'
import Eyebrow from '../../shared/components/Eyebrow'
import { pageClass, sectionLabelClass } from '../../shared/styles'

const { skills } = portfolioData

export default function SkillsPage() {
  const carouselRef = useRef<HTMLDivElement>(null)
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

    let frameId = 0
    let previousFrame = 0
    const animate = (timestamp: number) => {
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

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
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

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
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

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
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
                if (!icon) {
                  throw new Error(`Unknown skill icon: ${skill.icon}`)
                }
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
