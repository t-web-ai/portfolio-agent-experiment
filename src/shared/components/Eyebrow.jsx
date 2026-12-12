const eyebrowClass =
  'flex items-center gap-2.5 text-[9px] font-semibold tracking-[.16em] text-muted'

export default function Eyebrow({ children }) {
  return (
    <p className={eyebrowClass}>
      <span className="h-px w-[25px] bg-accent" />
      {children}
    </p>
  )
}
