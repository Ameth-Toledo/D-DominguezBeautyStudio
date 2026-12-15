import { useRef } from 'react'
import { Check } from 'lucide-react'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../../../shared/lib/gsap'
import { services } from '../data'

function Services() {
  const stackRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const stack = stackRef.current
      if (!stack) return
      const mm = gsap.matchMedia()

      mm.add(NO_REDUCED_MOTION, () => {
        stack.classList.add('stack-on')
        const panels = gsap.utils.toArray<HTMLElement>('.service-panel', stack)

        // Cada panel entra desde abajo, inclinado, y tapa al anterior
        gsap.set(panels.slice(1), { yPercent: 100, rotate: 6, transformOrigin: '0% 100%' })

        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: stack,
            start: 'top top',
            end: () => `+=${(panels.length - 1) * window.innerHeight}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })

        panels.slice(1).forEach((panel, i) => {
          timeline.to(panel, { yPercent: 0, rotate: 0, duration: 1 }, i)
          timeline.to(panels[i], { scale: 0.92, filter: 'brightness(0.55)', duration: 1 }, i)
          timeline.from(panel.querySelectorAll('[data-in]'), { y: 60, opacity: 0, stagger: 0.08, duration: 0.6 }, i + 0.45)
        })

        return () => stack.classList.remove('stack-on')
      })
    },
    { scope: stackRef },
  )

  return (
    <section id="servicios" aria-label="Servicios">
      <div ref={stackRef}>
        {services.map((service) => {
          const Icon = service.icon
          return (
            <article
              key={service.id}
              className={`service-panel relative flex flex-col justify-between overflow-hidden px-6 pt-28 pb-10 sm:px-12 ${service.tone}`}
            >
              <Icon
                aria-hidden="true"
                strokeWidth={0.5}
                className="pointer-events-none absolute -right-[6vw] top-1/4 h-[42vw] max-h-[34rem] w-[42vw] max-w-[34rem] opacity-[0.07]"
              />

              <div data-in className="flex items-center justify-between text-xs font-medium tracking-[0.25em] uppercase opacity-70">
                <span>{service.number} — Servicio</span>
                <span>{service.number} / 04</span>
              </div>

              <h3
                data-in
                className="text-[clamp(2.6rem,11.5vw,12rem)] leading-[0.85] font-bold tracking-tighter uppercase"
              >
                {service.title}
              </h3>

              <div data-in className="grid items-end gap-8 md:grid-cols-2">
                <p className="max-w-md text-lg leading-relaxed opacity-90">{service.text}</p>
                <ul className="space-y-3">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 border-b border-current/15 pb-3 text-sm font-medium">
                      <Check size={18} className={service.accent} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Services
