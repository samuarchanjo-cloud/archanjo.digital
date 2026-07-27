import { motion, useReducedMotion } from 'framer-motion'
import { whatsappUrl } from '../data/siteData'

export default function FinalCTA() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="contato" className="final-cta section-pad">
      <div className="cta-halo" aria-hidden="true"><span>A</span></div>
      <motion.div className="shell cta-content" initial={reduceMotion ? false : { opacity: 0, scale: .97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .9 }}>
        <p className="eyebrow"><span />Pronto para começar?</p>
        <h2>Seu próximo site pode ser <em>impossível de ignorar.</em></h2>
        <p>Transforme sua marca em uma experiência digital que chama atenção antes mesmo da primeira palavra.</p>
        <div className="cta-actions">
          <a className="button button--light" href={whatsappUrl} target="_blank" rel="noreferrer">Começar meu projeto <span>↗</span></a>
          <a className="button button--outline" href={whatsappUrl} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>
        </div>
      </motion.div>
    </section>
  )
}
