import { Nav } from './components/Nav'
import { Loader } from './components/Loader'
import { CursorGlow } from './components/CursorGlow'
import { Marquee } from './components/Marquee'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Journey } from './sections/Journey'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { usePauseOffscreen } from './hooks/usePauseOffscreen'

export default function App() {
  usePauseOffscreen()
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Loader />
      <CursorGlow />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Marquee />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
