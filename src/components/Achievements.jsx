import Section from './Section'
import Reveal from './Reveal'
import { achievements } from '../data/content'

export default function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements & Awards"
      title="A track record we are proud of"
      subtitle="Highlights from our seasons on (and off) the competition field."
      className="bg-white"
    >
      <div className="relative mx-auto max-w-3xl">
        {/* Vertical timeline line */}
        <div
          aria-hidden="true"
          className="absolute left-4 top-2 h-full w-0.5 bg-brand-100 sm:left-1/2 sm:-translate-x-1/2"
        />

        <ul className="space-y-8">
          {achievements.map((a, i) => (
            <Reveal key={`${a.year}-${a.title}`} delay={(i % 2) * 0.05}>
              <li
                className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
                  i % 2 === 0
                    ? 'sm:ml-auto sm:pl-12'
                    : 'sm:mr-auto sm:pr-12 sm:text-right'
                }`}
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white shadow-soft left-0 sm:left-auto ${
                    i % 2 === 0 ? 'sm:-left-4' : 'sm:-right-4'
                  }`}
                >
                  🏆
                </span>
                <div className="rounded-2xl bg-brand-50/70 p-5 ring-1 ring-brand-100">
                  <span className="text-sm font-bold text-accent-500">
                    {a.year}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-brand-800">
                    {a.title}
                  </h3>
                  <p className="mt-1 text-sm text-brand-600">{a.detail}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
