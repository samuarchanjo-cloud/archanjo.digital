import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionHeading from './SectionHeading'
import { processSteps } from '../data/siteData'

export default function Process() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] })
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 20 })
  const scaleY = useTransform(progress, [0, 1], [0, 1])
  return (
    <section id="processo" ref={ref} className="process-section section-pad">
      <div className="shell process-layout">
        <div className="process-intro">
          <SectionHeading eyebrow="Como funciona" title={<>Uma ideia.<br />Seis <em>movimentos.</em></>} copy="Do primeiro papo à publicação, você acompanha decisões claras e entregas visíveis." />
          <p className="process-note">Processo direto.<br />Sem linguagem complicada.<br />Sem etapas invisíveis.</p>
        </div>
        <div className="process-steps">
          <div className="process-line"><motion.span style={reduceMotion ? { scaleY: 1 } : { scaleY }} /></div>
          {processSteps.map(([number, title], index) => (
            <motion.div className="process-step" key={title} initial={reduceMotion ? false : { opacity: .25 }} whileInView={{ opacity: 1 }} viewport={{ amount: .7 }}>
              <span>{number}</span><h3>{title}</h3><small>{index === 5 ? 'Pronto para o mundo' : 'Construção colaborativa'}</small>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
