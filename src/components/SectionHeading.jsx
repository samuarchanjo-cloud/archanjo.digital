import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, copy, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <Reveal><p className="eyebrow"><span />{eyebrow}</p></Reveal>
      <Reveal delay={0.06}><h2>{title}</h2></Reveal>
      {copy && <Reveal delay={0.12}><p className="section-copy">{copy}</p></Reveal>}
    </div>
  )
}
