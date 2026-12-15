import { useRef } from 'react'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../../../shared/lib/gsap'
import { useReveal } from '../../../shared/hooks/useReveal'
import { steps } from '../data'

function Process() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  // La línea que une los pasos se dibuja con el scroll
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.from('.process-line', {
          scaleX: 0,
          transformOrigin: 'left center',
          ease: 'none',
          scrollTrigger: { trigger: '.process-grid', start: 'top 75%', end: 'bottom 70%', scrub: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="proceso" ref={root} className="bg-cream px-6 py-28 text-plum sm:px-12 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <p data-fade className="text-xs font-medium tracking-[0.25em] text-secondary uppercase">Tu visita</p>
        <h2 data-split className="mt-4 max-w-3xl text-5xl leading-[0.95] font-bold tracking-tighter sm:text-7xl">
          Así es tu cita
        </h2>

        <div className="process-grid relative mt-20">
          <div className="absolute top-7 right-0 left-0 hidden h-px bg-plum/10 lg:block">
            <div className="process-line h-full w-full bg-secondary" />
          </div>

          <ol data-stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.number} className="relative">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full bg-secondary text-sm font-semibold text-white shadow-lg shadow-secondary/30">
                  {step.number}
                </span>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 max-w-xs text-neutral-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Process
