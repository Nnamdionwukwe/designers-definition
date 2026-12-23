import { CONTACT } from '../data/services'

export default function FloatingWhatsApp() {
  const message = encodeURIComponent("Hello Abuja Service Hub, I need help with a service in Abuja.")
  return (
    <a 
      href={`https://wa.me/${CONTACT.whatsapp}?text=${message}`}
      className="floating-wa"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  )
}
