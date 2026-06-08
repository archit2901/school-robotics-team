import Section from './Section'
import Reveal from './Reveal'
import Stats from './Stats'
import { about } from '../data/content'

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Us"
      title="Engineering minds, building futures"
      subtitle={about.mission}
      className="bg-white"
    >
      {/* Mission paragraphs */}
      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
        {about.paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <p className="text-brand-600 leading-relaxed">{p}</p>
          </Reveal>
        ))}
      </div>

      {/* What we do — highlight cards */}
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {about.highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.08}>
            <div className="group h-full rounded-3xl bg-brand-50/70 p-6 ring-1 ring-brand-100 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-soft ring-1 ring-brand-100">
                <span aria-hidden="true">{h.icon}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-brand-800">
                {h.title}
              </h3>
              <p className="mt-2 text-sm text-brand-600">{h.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Animated stat counters */}
      <Stats />
    </Section>
  )
}
