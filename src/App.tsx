import { useLeaf } from './effects/useLeaf'
import About from './sections/About'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import Journey from './sections/Journey'
import Menu from './sections/Menu'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import './sections/depth.css'

export default function App() {
  useLeaf()
  return (
    <>
      <Menu />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
    </>
  )
}
