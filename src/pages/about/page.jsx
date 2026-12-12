import Eyebrow from '../../shared/components/Eyebrow.jsx'
import { pageClass } from '../../shared/styles.js'

export default function AboutPage() {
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
