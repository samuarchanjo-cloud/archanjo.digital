import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { projects } from '../data/siteData'

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual project-visual--${project.layout}`} style={{ '--accent': project.accent }} aria-hidden="true">
      <div className="visual-grid" />
      <span className="visual-code">{project.code}</span>
      <span className="visual-title">{project.name.split(' ')[0]}</span>
      <div className="visual-object"><i /><i /></div>
      <span className="visual-caption">ARCHANJO® DIGITAL EXPERIENCE</span>
    </div>
  )
}

export default function Projects() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="projetos" className="projects-section section-pad">
      <div className="shell">
        <SectionHeading eyebrow="Projetos em destaque" title={<>Trabalhos com<br /><em>presença.</em></>} copy="Conceitos digitais desenhados para diferentes cenas, públicos e momentos de marca." />
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article className="project-card" key={project.name} initial={reduceMotion ? false : { opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .75, delay: index % 2 * .1, ease: [0.22, 1, 0.36, 1] }}>
              <ProjectVisual project={project} />
              <div className="project-info">
                <div><p>{project.category}</p><h3>{project.name}</h3></div>
                <p className="project-description">{project.description}</p>
                <a href="#contato" aria-label={`Criar um projeto como ${project.name}`}>Ver conceito <span>↗</span></a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
