import Eyebrow from '../../shared/components/Eyebrow.jsx'
import { pageClass } from '../../shared/styles.js'

export default function ContactPage() {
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
