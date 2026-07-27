import { whatsappUrl } from '../data/siteData'

export default function WhatsAppButton() {
  return (
    <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com a Archanjo Digital no WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a9.8 9.8 0 0 0-8.4 14.9L2.2 22l5.2-1.4A9.9 9.9 0 1 0 12 2Zm5.7 14.1c-.2.6-1.2 1.2-1.7 1.3-.5.1-1.1.2-1.8 0-.4-.1-1-.3-1.7-.6-3-1.3-5-4.4-5.1-4.6-.2-.2-1.2-1.6-1.2-3.1 0-1.5.8-2.3 1.1-2.6.3-.3.6-.4.9-.4h.6c.2 0 .4-.1.7.5l.8 2c.1.2.1.4 0 .6l-.4.7-.5.6c-.2.2-.4.4-.2.7.2.3.8 1.3 1.8 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.2.5.2.7-.1l.9-1.1c.2-.3.4-.3.7-.2l2 .9c.3.1.5.2.6.4.1.1.1.7-.1 1.3Z" /></svg>
      <span>WhatsApp</span>
    </a>
  )
}
