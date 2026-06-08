import Section from './Section'
import Reveal from './Reveal'
import { contact, team } from '../data/content'

export default function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact / Join Us"
      title="Let's build something together"
      subtitle="Whether you want to join the team, partner with us, or just say hi — we'd love to hear from you."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Get in touch card */}
        <Reveal>
          <div className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-soft ring-1 ring-brand-100">
            <h3 className="font-display text-2xl font-bold text-brand-800">
              Get in touch
            </h3>
            <p className="mt-3 text-brand-600">
              New members are always welcome — no experience required, just
              curiosity. Drop us a line and we'll get you to a meeting.
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="btn-primary mt-6 self-start"
            >
              ✉️ {contact.email}
            </a>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-400">
                Follow our journey
              </p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {contact.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700 ring-1 ring-brand-100 transition-colors hover:bg-brand-100"
                    >
                      <span className="font-semibold">{s.label}</span>
                      <span className="text-brand-400">{s.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Sponsor callout card */}
        <Reveal delay={0.1}>
          <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-accent-500 to-accent-700 p-8 text-white shadow-soft-lg">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl"
            />
            <span className="text-4xl" aria-hidden="true">🚀</span>
            <h3 className="mt-4 font-display text-2xl font-bold">
              {contact.sponsor.heading}
            </h3>
            <p className="mt-3 text-accent-50">{contact.sponsor.text}</p>
            <a
              href={`mailto:${contact.email}?subject=Sponsorship%20Inquiry`}
              className="mt-6 inline-flex w-fit items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-accent-600 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg"
            >
              {contact.sponsor.cta} →
            </a>
            <p className="mt-4 text-xs text-accent-100">
              {team.name} · {team.school} · {team.location}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
