import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { differentials } from '../data/siteData'

export default function Differentials() {
  return (
    <section className="differentials-section section-pad">
      <div className="shell">
        <SectionHeading eyebrow="Por que Archanjo" title={<>Design que chama.<br /><em>Estrutura que segura.</em></>} />
        <div className="differential-grid">
          {differentials.map(([title, text], index) => (
            <Reveal className="differential-item" delay={(index % 3) * .07} key={title}>
              <span>0{index + 1}</span><h3>{title}</h3><p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
