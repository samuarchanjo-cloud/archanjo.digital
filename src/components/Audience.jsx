import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import { audiences } from '../data/siteData'

export default function Audience() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="audience-section section-pad">
      <div className="shell audience-layout">
        <div>
          <Reveal><p className="eyebrow"><span />Para quem é</p></Reveal>
          <Reveal delay={.08}><h2>Para marcas que cansaram de <em>parecer iguais.</em></h2></Reveal>
        </div>
        <div className="audience-list">
          {audiences.map((audience, index) => (
            <motion.div key={audience} initial={reduceMotion ? false : { opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .035 }}>
              <span>{String(index + 1).padStart(2, '0')}</span>{audience}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
