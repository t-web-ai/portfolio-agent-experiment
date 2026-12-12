function getDateParts(value = '') {
  const monthYear = value.match(/^([A-Za-z]+) (\d{4})$/)
  if (monthYear) {
    return { year: monthYear[2], month: monthYear[1] }
  }

  if (/^\d{4}$/.test(value)) {
    return { year: value, month: '' }
  }

  return { year: '', month: value.toUpperCase() }
}

interface ExperienceDateRangeProps {
  period: string
}

export default function ExperienceDateRange({
  period,
}: ExperienceDateRangeProps) {
  const [start = '', end = ''] = period.split(' – ')
  const startDate = getDateParts(start)
  const endDate = getDateParts(end)
  const sameYear =
    startDate.year !== '' && startDate.year === endDate.year
  const primary =
    endDate.month === 'PRESENT'
      ? startDate.year
      : sameYear
        ? startDate.year
        : `${startDate.year} — ${endDate.year}`
  const secondary =
    sameYear || endDate.month === 'PRESENT'
      ? [startDate.month, endDate.month].filter(Boolean).join(' — ')
      : ''

  return (
    <div className="max-w-[190px] pt-1">
      <span className="sr-only">{period}</span>
      <p
        className="m-0 font-display text-[28px] leading-none tracking-[-.05em] text-accent max-[720px]:text-[24px]"
        aria-hidden="true"
      >
        {primary}
      </p>
      {secondary && (
        <p
          className="mb-0 mt-2 text-[9px] font-semibold uppercase tracking-[.12em] text-muted"
          aria-hidden="true"
        >
          {secondary}
        </p>
      )}
    </div>
  )
}
