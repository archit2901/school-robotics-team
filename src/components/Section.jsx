import Reveal from './Reveal'

// Standard section shell with an id (for anchor scrolling), heading + subtitle.
export default function Section({ id, eyebrow, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`section-pad ${className}`}>
      <div className="container-x">
        {(eyebrow || title || subtitle) && (
          <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
            {eyebrow && (
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-500">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-bold text-brand-800 sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-4 text-brand-600">{subtitle}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
