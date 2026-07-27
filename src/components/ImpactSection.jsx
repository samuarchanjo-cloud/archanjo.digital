import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'

export default function ImpactSection() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['-5%', '4%'])
  return (
    <section id="impacto" ref={ref} className="impact-section section-pad">
      <div className="impact-orbit" aria-hidden="true"><span>A</span></div>
      <div className="shell">
        <Reveal><p className="eyebrow"><span />Experiências com identidade</p></Reveal>
        <Reveal delay={0.08}><h2>Não é só sobre<br />estar na internet.</h2></Reveal>
        <motion.p className="impact-accent" style={reduceMotion ? {} : { x }}>É sobre ser lembrado.</motion.p>
        <Reveal className="impact-copy" delay={0.14}>
          <p>O digital virou vitrine, loja, conversa e primeira impressão. Por isso, cada projeto recebe uma linguagem própria — construída para fazer a sua marca ser reconhecida antes mesmo de ser explicada.</p>
          <span>Estratégia / Design / Código</span>
        </Reveal>
      </div>
    </section>
  )
}
