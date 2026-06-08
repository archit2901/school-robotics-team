import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Competitions from './components/Competitions'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      {/* Skip link for keyboard / screen-reader users */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-soft"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        {/* Section order matches the brief. ids are the navbar anchor targets. */}
        <Hero />
        <About />
        <Projects />
        <Achievements />
        <Competitions />
        <Team />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
