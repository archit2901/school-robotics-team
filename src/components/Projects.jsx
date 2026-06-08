import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section from './Section'
import Reveal from './Reveal'
import { projects } from '../data/content'

function ProjectModal({ project, onClose }) {
  // Close on Escape key for accessibility.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-brand-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ type: 'spring', damping: 26, stiffness: 280 }}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-soft-lg sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={project.image}
          alt={project.title}
          className="h-52 w-full object-cover sm:h-60"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-700 shadow-soft hover:bg-white"
        >
          ✕
        </button>
        <div className="p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-brand-800">
            {project.title}
          </h3>
          <p className="mt-3 text-brand-600">{project.longDescription}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <Section
      id="projects"
      eyebrow="Our Work"
      title="Projects we are proud of"
      subtitle="From competition robots to community tools — here is what our members have designed and built."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.1}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-brand-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg">
              <div className="overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-bold text-brand-800">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-brand-600">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.slice(0, 3).map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActive(p)}
                  className="mt-5 inline-flex items-center gap-1 self-start text-sm font-semibold text-accent-500 hover:text-accent-600"
                >
                  Read more
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <ProjectModal project={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </Section>
  )
}
