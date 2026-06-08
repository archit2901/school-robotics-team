import Section from './Section'
import Reveal from './Reveal'
import { teamGroups, mentors } from '../data/content'

function MemberCard({ member }) {
  return (
    <div className="group h-full overflow-hidden rounded-3xl bg-white text-center shadow-soft ring-1 ring-brand-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg">
      <div className="overflow-hidden">
        <img
          src={member.image}
          alt={`Portrait of ${member.name}`}
          loading="lazy"
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h4 className="font-display text-lg font-bold text-brand-800">
          {member.name}
        </h4>
        <p className="text-sm font-semibold text-accent-500">{member.role}</p>
        <p className="mt-2 text-sm italic text-brand-500">
          “{member.oneLiner}”
        </p>
      </div>
    </div>
  )
}

export default function Team() {
  return (
    <Section
      id="team"
      eyebrow="Meet the Team"
      title="The people behind the robots"
      subtitle="A crew of students and mentors split across four sub-teams — all working toward the same goal."
      className="bg-white"
    >
      <div className="space-y-16">
        {teamGroups.map((group, gi) => (
          <div key={group.name}>
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <h3 className="font-display text-2xl font-bold text-brand-700">
                  {group.name}
                </h3>
                <span className="h-px flex-1 bg-brand-100" />
                <span className="text-sm font-medium text-brand-400">
                  {group.members.length} members
                </span>
              </div>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.members.map((m, i) => (
                <Reveal key={m.name} delay={(i % 3) * 0.08}>
                  <MemberCard member={m} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}

        {/* Mentors / Coaches */}
        <div>
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <h3 className="font-display text-2xl font-bold text-brand-700">
                Mentors & Coaches
              </h3>
              <span className="h-px flex-1 bg-brand-100" />
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:max-w-2xl">
            {mentors.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <MemberCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
