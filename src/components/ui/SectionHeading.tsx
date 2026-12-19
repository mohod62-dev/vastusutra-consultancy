interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  as?: 'h1' | 'h2'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  as: HeadingTag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${
            light ? 'text-sandstone' : 'text-earth'
          }`}
        >
          <span className="h-px w-6 bg-gold inline-block" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <HeadingTag
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] ${
          light ? 'text-ivory' : 'text-charcoal'
        }`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? 'text-ivory/80' : 'text-charcoal-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
