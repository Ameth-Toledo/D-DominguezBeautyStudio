import { useRef, useState, type FormEvent } from 'react'
import { Clock, AtSign, MapPin, MessageCircle, Send } from 'lucide-react'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../../../shared/lib/gsap'
import { useReveal } from '../../../shared/hooks/useReveal'
import { services } from '../data'
import { site } from '../site'

const field =
  'w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none transition focus:border-primary focus:bg-white/15'

function Contact() {
  const root = useRef<HTMLElement>(null)
  const [missing, setMissing] = useState(false)
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, () => {
        // Brillo de fondo que se mueve con el scroll
        gsap.to('.contact-glow', {
          yPercent: 40,
          xPercent: -20,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: root },
  )

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!site.whatsapp) {
      setMissing(true)
      return
    }
    const data = new FormData(event.currentTarget)
    const lines = [
      `Hola, soy ${data.get('name')}. Me gustaría agendar una cita.`,
      `Servicio: ${data.get('service')}`,
      data.get('date') ? `Fecha preferida: ${data.get('date')}` : '',
      data.get('message') ? `Mensaje: ${data.get('message')}` : '',
    ].filter(Boolean)
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
  }

  const info = [
    site.instagram && { icon: AtSign, label: `@${site.instagram}`, href: `https://instagram.com/${site.instagram}` },
    site.address && { icon: MapPin, label: site.address },
    site.hours && { icon: Clock, label: site.hours },
  ].filter(Boolean) as { icon: typeof Clock; label: string; href?: string }[]

  return (
    <section id="contacto" ref={root} className="relative isolate overflow-hidden bg-plum px-6 py-28 text-white sm:px-12 sm:py-40">
      <div aria-hidden="true" className="contact-glow pointer-events-none absolute -top-40 -right-40 -z-10 h-[40rem] w-[40rem] rounded-full bg-secondary/50 blur-[120px]" />

      <div className="mx-auto max-w-6xl">
        <p data-fade className="text-xs font-medium tracking-[0.25em] text-primary uppercase">Contacto</p>
        <h2 data-split className="mt-4 text-[clamp(3rem,10vw,9rem)] leading-[0.88] font-bold tracking-tighter uppercase">
          Agenda <span className="font-serif font-semibold text-primary normal-case italic">tu</span> cita
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p data-fade className="max-w-sm text-lg leading-relaxed text-white/80">
              Cuéntanos qué te gustaría hacerte y te respondemos por WhatsApp para confirmar tu cita.
            </p>
            {info.length > 0 && (
              <ul data-stagger className="mt-10 space-y-5">
                {info.map(({ icon: Icon, label, href }) => (
                  <li key={label} className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{label}</a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <form
            data-fade
            onSubmit={onSubmit}
            className="space-y-4 rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" required placeholder="Tu nombre" aria-label="Tu nombre" className={field} />
              <input name="date" type="date" aria-label="Fecha preferida" className={`${field} scheme-dark`} />
            </div>
            <select name="service" required defaultValue="" aria-label="Servicio" className={field}>
              <option value="" disabled className="text-black">Elige un servicio</option>
              {services.map((service) => (
                <option key={service.id} value={service.title} className="text-black">{service.title}</option>
              ))}
            </select>
            <textarea name="message" rows={4} placeholder="Cuéntanos qué te gustaría (opcional)" aria-label="Mensaje" className={field} />

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-secondary transition hover:scale-[1.02] hover:shadow-xl hover:shadow-secondary/40"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Enviar por WhatsApp
              <Send size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>

            {missing && (
              <p role="alert" className="rounded-lg bg-black/30 p-3 text-xs text-primary">
                Falta configurar el número de WhatsApp en <code>src/features/home/site.ts</code>.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
