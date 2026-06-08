import { team, navLinks, contact } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="container-x py-12">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row sm:items-start">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <p className="flex items-center justify-center gap-2 font-display text-xl font-extrabold text-white sm:justify-start">
              <span aria-hidden="true">🦅</span> {team.name}
              <span className="text-accent-400">{team.number}</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-brand-300">
              {team.tagline} — {team.school}, {team.location}.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-brand-200 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <ul className="flex gap-4 text-sm">
            {contact.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-200 transition-colors hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-brand-800 pt-6 text-center text-xs text-brand-400">
          <p>
            © {new Date().getFullYear()} {team.name} Robotics. Built with React,
            Vite & Tailwind CSS. Go Hawks! 🦅
          </p>
        </div>
      </div>
    </footer>
  )
}
