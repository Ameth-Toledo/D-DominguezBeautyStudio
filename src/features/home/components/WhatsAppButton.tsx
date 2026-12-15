import { FaWhatsapp } from 'react-icons/fa6'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../../../shared/lib/gsap'
import { site } from '../site'

// Botón flotante. Si aún no hay número en site.ts, lleva al formulario de contacto.
function WhatsAppButton() {
  const phone = site.whatsapp.replace(/\D/g, '')
  const href = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent('Hola, me gustaría agendar una cita.')}`
    : '#contacto'

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(NO_REDUCED_MOTION, () => {
      gsap.from('.whatsapp-fab', { scale: 0, duration: 0.8, delay: 2.4, ease: 'back.out(2)' })
    })
  })

  return (
    <a
      href={href}
      {...(phone ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label="Escríbenos por WhatsApp"
      className="whatsapp-fab fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 ring-2 ring-white/70 transition-[filter] hover:brightness-110"
    >
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/50 motion-reduce:hidden" />
      <FaWhatsapp size={30} className="relative" aria-hidden="true" />
    </a>
  )
}

export default WhatsAppButton
