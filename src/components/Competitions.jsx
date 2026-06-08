import Section from './Section'
import Reveal from './Reveal'
import { competitions } from '../data/content'

export default function Competitions() {
  return (
    <Section
      id="competitions"
      eyebrow="Where We've Competed"
      title="Competitions & participations"
      subtitle="Every event teaches us something new. Here is where the RoboHawks have shown up."
    >
      <div className="mx-auto max-w-3xl space-y-4">
        {competitions.map((c, i) => (
          <Reveal key={`${c.date}-${c.name}`} delay={(i % 3) * 0.06}>
            <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-brand-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft-lg sm:flex-row sm:items-center sm:gap-6">
              {/* Date pill */}
              <div className="flex-shrink-0">
                <span className="inline-block rounded-xl bg-brand-500 px-4 py-2 text-sm font-bold text-white">
                  {c.date}
                </span>
              </div>
              {/* Name + location */}
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-brand-800">
                  {c.name}
                </h3>
                <p className="text-sm text-brand-500">📍 {c.location}</p>
              </div>
              {/* Result */}
              <div className="sm:text-right">
                <span className="text-sm font-semibold text-accent-600">
                  {c.result}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
