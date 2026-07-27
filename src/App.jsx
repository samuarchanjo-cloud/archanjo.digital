import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ImpactSection from './components/ImpactSection'
import Services from './components/Services'
import Projects from './components/Projects'
import Process from './components/Process'
import Differentials from './components/Differentials'
import Audience from './components/Audience'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function Opening() {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div className="opening" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? .1 : .55 }}>
      <motion.div initial={reduceMotion ? false : { opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6 }}>
        <span className="opening-mark">A</span><p>ARCHANJO <b>DIGITAL</b></p>
      </motion.div>
      <motion.span className="opening-line" initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduceMotion ? .1 : 1.05, ease: [0.76, 0, 0.24, 1] }} />
    </motion.div>
  )
}

export default function App() {
  const [opening, setOpening] = useState(() => !new URLSearchParams(window.location.search).has('skipIntro'))
  useEffect(() => {
    const timer = window.setTimeout(() => setOpening(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <AnimatePresence>{opening && <Opening />}</AnimatePresence>
      <Header />
      <main id="conteudo">
        <Hero />
        <ImpactSection />
        <Services />
        <Projects />
        <Process />
        <Differentials />
        <Audience />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
