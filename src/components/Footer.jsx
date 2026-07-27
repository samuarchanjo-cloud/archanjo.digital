import Logo from './Logo'
import { navItems, services, whatsappUrl } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand"><Logo /><p>Presença digital para marcas<br />que nasceram para ser vistas.</p></div>
        <div><h3>Navegue</h3>{navItems.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
        <div><h3>Serviços</h3>{services.slice(0, 4).map(([name]) => <a href="#servicos" key={name}>{name}</a>)}</div>
        <div><h3>Contato</h3><a href={whatsappUrl} target="_blank" rel="noreferrer">+55 21 93618–6681</a><a href={whatsappUrl} target="_blank" rel="noreferrer">Atendimento via WhatsApp</a></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Archanjo Digital.</span><span>Rio de Janeiro · Brasil</span><a href="#inicio">Voltar ao topo ↑</a></div>
    </footer>
  )
}
