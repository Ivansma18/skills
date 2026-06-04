import type { ReactNode } from 'react'

type SectionHeadingProps = {
  kicker: string
  title: string
  titleId?: string
  action?: ReactNode
  className?: string
}

export function SectionHeading({
  kicker,
  title,
  titleId,
  action,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <div>
        <p className="kicker">{kicker}</p>
        <h2 id={titleId}>{title}</h2>
      </div>
      {action}
    </div>
  )
}
