import { useLayoutEffect, useState } from 'react'
import { useLeaf } from './effects/useLeaf'
import About from './sections/About'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import Journey from './sections/Journey'
import Menu from './sections/Menu'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import './sections/depth.css'
import './night.css'

export default function App() {
  useLeaf()
  // La herramienta elegida en el tablero, para iluminar los proyectos donde se usó.
  const [tool, setTool] = useState('')
  // Al abrir o recargar con #proyectos, el navegador busca la sección antes de que exista: se la mostramos nosotros.
  useLayoutEffect(() => {
    delete document.documentElement.dataset.wait
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Menu />
      <main>
        <Hero />
        <About />
        <Skills onShow={setTool} />
        <Projects tool={tool} onClear={() => setTool('')} />
        <Journey />
        <Contact />
      </main>
    </>
  )
}
