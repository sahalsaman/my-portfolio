import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { Cursor, Glow } from './components/fx'
import { About, Contact, Experience, Hero, Loader, Nav, Projects, Skills, TechMarquee } from './components/sections'

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => {
    document.body.classList.toggle('is-loading', loading)
  }, [loading])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, anchors: { offset: -40 } })
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" onDone={done} />}</AnimatePresence>
      <div className="grain" aria-hidden />
      <Glow />
      <Cursor />
      {!loading && (
        <>
          <Nav />
          <main>
            <Hero />
            <TechMarquee />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Contact />
          </main>
        </>
      )}
    </MotionConfig>
  )
}
