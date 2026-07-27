import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { services } from '../data/siteData'

export default function Services() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="servicos" className="services-section section-pad">
      <div className="shell">
        <SectionHeading eyebrow="O que construímos" title={<>Do conceito ao <em>clique.</em></>} copy="Presença digital completa, com força visual e uma rota clara até a conversão." />
        <div className="service-list">
          {services.map(([title, description], index) => (
            <motion.article key={title} className="service-row" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .6 }} transition={{ duration: .55, delay: (index % 4) * .04 }}>
              <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
