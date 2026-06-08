import { motion } from 'framer-motion'
import { team } from '../data/content'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Soft animated background blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50 via-white to-brand-50" />
        <div className="absolute -left-24 top-10 h-72 w-72 animate-blob-drift rounded-full bg-brand-200/50 blur-3xl" />
        <div className="absolute right-0 top-32 h-80 w-80 animate-blob-drift rounded-full bg-accent-200/40 blur-3xl [animation-delay:-6s]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 animate-blob-drift rounded-full bg-brand-300/30 blur-3xl [animation-delay:-12s]" />
      </div>

      <div className="container-x grid items-center gap-12 pt-24 lg:grid-cols-2 lg:pt-20">
        {/* Left: copy */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-soft ring-1 ring-brand-100"
          >
            <span aria-hidden="true">🤖</span> Team {team.number} · Est. {team.established}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-5xl font-extrabold leading-tight text-brand-900 sm:text-6xl lg:text-7xl"
          >
            We are the{' '}
            <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
              {team.name}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-xl font-display text-xl font-semibold text-accent-500 lg:mx-0"
          >
            {team.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-5 max-w-xl text-lg text-brand-600 lg:mx-0"
          >
            {team.heroBlurb}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start"
          >
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              See Our Projects →
            </a>
            <a href="#contact" className="btn-secondary w-full sm:w-auto">
              Join the Team
            </a>
          </motion.div>
        </div>

        {/* Right: floating robot image card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="animate-float overflow-hidden rounded-3xl bg-white p-3 shadow-soft-lg ring-1 ring-brand-100">
            {/* Replace this image with a photo of your robot or team */}
            <img
              src="https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=900&q=80"
              alt="A competition robot built by the team"
              className="h-72 w-full rounded-2xl object-cover sm:h-96"
              loading="eager"
            />
          </div>
          {/* Floating accent badge */}
          <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-soft ring-1 ring-brand-100">
            <p className="text-2xl font-extrabold text-accent-500">8+ yrs</p>
            <p className="text-xs font-medium text-brand-600">of robotics</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-brand-400 sm:block"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="block text-2xl"
        >
          ↓
        </motion.span>
      </a>
    </section>
  )
}
