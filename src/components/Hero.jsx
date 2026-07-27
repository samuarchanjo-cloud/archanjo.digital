import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import SoundToggle from './SoundToggle'
import { whatsappUrl } from '../data/siteData'

export default function Hero() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const hasAudio = true
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '9%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0])

  useEffect(() => {
    const element = sectionRef.current
    const video = videoRef.current
    if (!element || !video) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !video.muted) {
        video.muted = true
        setMuted(true)
      }
    }, { threshold: 0.15 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const toggleSound = async () => {
    const video = videoRef.current
    if (!video || !hasAudio) return
    const next = !muted
    video.muted = next
    setMuted(next)
    if (!next) {
      try { await video.play() } catch { video.muted = true; setMuted(true) }
    }
  }

  return (
    <section id="inicio" ref={sectionRef} className="hero" aria-labelledby="hero-title">
      <motion.div className="hero-media" style={reduceMotion ? {} : { y: videoY }}>
        <video ref={videoRef} autoPlay loop muted playsInline preload="metadata" poster="/hero-poster.jpg">
          <source src="/hero-film.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <div className="hero-vignette" />
      <motion.div className="shell hero-content" style={reduceMotion ? {} : { y: contentY, opacity: contentOpacity }}>
        <motion.p className="hero-kicker" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 0.6 }}>Direção visual <span>×</span> Desenvolvimento</motion.p>
        <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 1.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          Sua marca não precisa<br />de apenas <em>um site.</em>
        </motion.h1>
        <motion.div className="hero-bottom" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.75 }}>
          <div>
            <p className="hero-lead">Ela precisa de uma presença <strong>impossível de ignorar.</strong></p>
            <p className="hero-copy">Criamos landing pages, vitrines virtuais, catálogos digitais e experiências visuais para marcas que querem sair do comum.</p>
          </div>
          <div className="hero-actions">
            <a className="button button--primary" href="#projetos">Conhecer projetos <span>↘</span></a>
            <a className="button button--ghost" href={whatsappUrl} target="_blank" rel="noreferrer">Falar no WhatsApp <span>↗</span></a>
          </div>
        </motion.div>
      </motion.div>
      <div className="hero-controls">
        <SoundToggle muted={muted} onToggle={toggleSound} disabled={!hasAudio} />
        <a className="scroll-cue" href="#impacto"><span />Scroll para descobrir</a>
      </div>
    </section>
  )
}
