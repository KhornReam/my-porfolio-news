import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Headers from './components/Headers'
import About from './components/About'
import Experiences from './components/Experiences'
import Project from './components/Project'
import Contacts from './components/Contacts'
import InstallApp from './components/InstallApp'
import './App.css'

function App() {
  useEffect(() => {
    const root = document.documentElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return undefined

    let frame = 0
    let pointerX = 0
    let pointerY = 0

    const updateDepth = () => {
      frame = 0
      root.style.setProperty('--depth-pointer-x', `${pointerX}px`)
      root.style.setProperty('--depth-pointer-y', `${pointerY}px`)
      root.style.setProperty('--depth-scroll-y', `${-Math.min(window.scrollY * 0.012, 24)}px`)
    }

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateDepth)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') return
      pointerX = ((event.clientX / window.innerWidth) - 0.5) * 18
      pointerY = ((event.clientY / window.innerHeight) - 0.5) * 12
      scheduleUpdate()
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    scheduleUpdate()

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', scheduleUpdate)
      if (frame) window.cancelAnimationFrame(frame)
      root.style.removeProperty('--depth-pointer-x')
      root.style.removeProperty('--depth-pointer-y')
      root.style.removeProperty('--depth-scroll-y')
    }
  }, [])

  return (
    <>
      <Navbar />
      <InstallApp />
      <Headers />
      <About />
      <Experiences />
      <Project />
      <Contacts />
      <Footer/>
    </>
  )
}

export default App
