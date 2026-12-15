import { useRef } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../../../shared/lib/gsap'
import { useReveal } from '../../../shared/hooks/useReveal'
import { services } from '../data'

function Services() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, () => {
        // Cada tarjeta se queda fija; al llegar la siguiente, se achica y se oscurece un poco
        const cards = gsap.utils.toArray<HTMLElement>('.service-card', root.current)
        cards.forEach((card, i) => {
          const next = cards[i + 1]
          if (!next) return
          const scrollTrigger = { trigger: next, start: 'top 85%', end: 'top 18%', scrub: true }
          gsap.to(card.querySelector('.service-inner'), { scale: 0.94, ease: 'none', scrollTrigger })
          gsap.to(card.querySelector('.service-shade'), { opacity: 0.5, ease: 'none', scrollTrigger })
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="servicios" ref={root} aria-label="Servicios" className="bg-[#150510] px-4 pt-28 pb-[18vh] text-white sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 grid gap-6 px-2 sm:mb-24 md:grid-cols-2 md:items-end">
          <div>
            <p data-fade className="text-xs font-medium tracking-[0.25em] text-primary uppercase">Servicios</p>
            <h2 data-split className="mt-4 text-5xl leading-[0.95] font-bold tracking-tighter sm:text-7xl">
              Todo para que brilles
            </h2>
          </div>
          <p data-fade className="max-w-md text-lg text-white/70 md:justify-self-end">
            Elige lo que necesitas y lo ajustamos a tu cabello, tu estilo y tu ocasión.
          </p>
        </div>

        <div>
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div key={service.id} className="service-card sticky mb-6 sm:mb-10" style={{ top: `${6 + i}rem` }}>
                <article className={`service-inner relative origin-top overflow-hidden rounded-3xl shadow-2xl shadow-black/50 ${service.tone}`}>
                  <div className="grid md:grid-cols-5">
                    <div className="flex flex-col justify-between gap-10 p-7 sm:p-12 md:col-span-3">
                      <div className="flex items-center justify-between text-xs font-medium tracking-[0.25em] uppercase opacity-70">
                        <span>Servicio {service.number}</span>
                        <span>{service.number} / 0{services.length}</span>
                      </div>

                      <div>
                        <h3 className="text-5xl leading-[0.9] font-bold tracking-tighter sm:text-7xl">{service.title}</h3>
                        <p className="mt-5 max-w-md text-base leading-relaxed opacity-85 sm:text-lg">{service.text}</p>
                      </div>

                      <div className="flex flex-wrap items-end justify-between gap-6">
                        <ul className="space-y-2">
                          {service.points.map((point) => (
                            <li key={point} className="flex items-center gap-3 text-sm font-medium">
                              <Check size={16} className={service.accent} aria-hidden="true" />
                              {point}
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#contacto"
                          className="group flex items-center gap-2 rounded-full border border-current/30 px-5 py-2.5 text-sm font-medium transition-[background-color,color] hover:bg-current/10"
                        >
                          Agendar
                          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <div className="relative min-h-52 md:col-span-2 md:min-h-[26rem]">
                      <img src={service.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
                      <span className="absolute right-5 bottom-5 grid h-14 w-14 place-items-center rounded-2xl border border-white/40 bg-white/15 text-white backdrop-blur-xl">
                        <Icon size={24} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div aria-hidden="true" className="service-shade pointer-events-none absolute inset-0 bg-black opacity-0" />
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
