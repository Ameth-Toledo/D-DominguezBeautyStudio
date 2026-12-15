import { useRef, useState, type FormEvent } from 'react'
import { CalendarDays, ChevronDown, Clock, MapPin, Send, Sparkles, User } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../../../shared/lib/gsap'
import { useReveal } from '../../../shared/hooks/useReveal'
import { services } from '../data'
import { site } from '../site'

const label = 'mb-2 block text-[11px] font-medium tracking-[0.2em] text-white/60 uppercase'
const control =
  'h-14 w-full rounded-xl border border-white/15 bg-white/[0.07] pr-4 pl-12 text-[15px] text-white placeholder:text-white/40 outline-none transition-[border-color,background-color,box-shadow] focus:border-primary focus:bg-white/[0.12] focus:ring-4 focus:ring-primary/15'

type Info = { icon: IconType | typeof Clock; title: string; text: string; href?: string; brand?: string }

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

  const phone = site.whatsapp.replace(/\D/g, '')

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!phone) {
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
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
  }

  const info = [
    phone && {
      icon: FaWhatsapp,
      title: 'WhatsApp',
      text: site.whatsappLabel || `+${phone}`,
      href: `https://wa.me/${phone}`,
      brand: 'text-[#25D366]',
    },
    site.instagram && {
      icon: FaInstagram,
      title: 'Instagram',
      text: `@${site.instagram}`,
      href: `https://www.instagram.com/${site.instagram}`,
      brand: 'text-[#ff5f9e]',
    },
    site.address && { icon: MapPin, title: 'Ubicación', text: site.address },
    site.hours && { icon: Clock, title: 'Horario', text: site.hours },
  ].filter(Boolean) as Info[]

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
              <ul data-stagger className="mt-10 space-y-3">
                {info.map(({ icon: Icon, title, text, href, brand }) => {
                  const content = (
                    <>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10">
                        <Icon size={22} className={brand ?? 'text-primary'} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium tracking-[0.2em] text-white/50 uppercase">{title}</span>
                        <span className="block truncate text-base font-medium">{text}</span>
                      </span>
                    </>
                  )
                  const box = 'flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-3 pr-5'
                  return (
                    <li key={title}>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className={`${box} transition-colors hover:border-white/25 hover:bg-white/10`}>
                          {content}
                        </a>
                      ) : (
                        <div className={box}>{content}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <form
            data-fade
            onSubmit={onSubmit}
            className="space-y-5 rounded-3xl border border-white/15 bg-white/[0.06] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className={label}>Tu nombre</label>
                <div className="relative">
                  <User size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-white/50" aria-hidden="true" />
                  <input id="c-name" name="name" required autoComplete="name" placeholder="Ej. María López" className={control} />
                </div>
              </div>
              <div>
                <label htmlFor="c-date" className={label}>Fecha preferida</label>
                <div className="relative">
                  <CalendarDays size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-white/50" aria-hidden="true" />
                  <input id="c-date" name="date" type="date" min={new Date().toISOString().slice(0, 10)} className={`${control} scheme-dark`} />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="c-service" className={label}>Servicio</label>
              <div className="relative">
                <Sparkles size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-white/50" aria-hidden="true" />
                <select id="c-service" name="service" required defaultValue="" className={`${control} appearance-none pr-12`}>
                  <option value="" disabled className="text-black">Elige un servicio</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.title} className="text-black">{service.title}</option>
                  ))}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-white/50" aria-hidden="true" />
              </div>
            </div>

            <div>
              <label htmlFor="c-message" className={label}>Mensaje <span className="tracking-normal normal-case">(opcional)</span></label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                placeholder="Cuéntanos qué te gustaría o si tienes alguna duda"
                className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.07] p-4 text-[15px] text-white placeholder:text-white/40 outline-none transition-[border-color,background-color,box-shadow] focus:border-primary focus:bg-white/[0.12] focus:ring-4 focus:ring-primary/15"
              />
            </div>

            <button
              type="submit"
              className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-white text-[15px] font-semibold text-plum shadow-lg shadow-black/20 transition-[scale,box-shadow] hover:scale-[1.02] hover:shadow-xl hover:shadow-secondary/40"
            >
              <FaWhatsapp size={22} className="text-[#25D366]" aria-hidden="true" />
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
