import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, NO_REDUCED_MOTION, ScrollTrigger, useGSAP } from '../../../shared/lib/gsap'
import { useReveal } from '../../../shared/hooks/useReveal'
import { steps } from '../data'

// Una imagen por paso, se funden dentro del arco
const images = ['/assets/gallery/g1.webp', '/assets/gallery/g2.webp', '/assets/gallery/g3.webp', '/assets/gallery/g4.webp']

function Process() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  useReveal(root)

  useGSAP(
    () => {
      const stepEls = gsap.utils.toArray<HTMLElement>('.process-step', root.current)
      const mm = gsap.matchMedia()

      mm.add(NO_REDUCED_MOTION, () => {
        // El paso que cruza el centro de la pantalla se vuelve el activo
        stepEls.forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 60%',
            end: 'bottom 60%',
            onToggle: (self) => self.isActive && setActive(i),
          })
        })

        // El arco se abre al entrar
        gsap.from('.process-arch', {
          clipPath: 'inset(35% 20% 0% 20% round 999px 999px 40px 40px)',
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: { trigger: '.process-arch', start: 'top 85%' },
        })
        // Parallax suave de la imagen dentro del arco
        gsap.to('.process-img', {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: root },
  )

  const current = steps[active]

  return (
    <section id="proceso" ref={root} className="relative isolate overflow-x-clip bg-cream px-6 py-28 text-plum sm:px-12 sm:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-primary/50 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <p data-fade className="text-xs font-medium tracking-[0.25em] text-secondary uppercase">Tu visita</p>
        <h2 data-split className="mt-4 text-5xl leading-[0.95] font-bold tracking-tighter sm:text-7xl">
          Así es <span className="font-serif font-medium text-secondary italic">tu</span> cita
        </h2>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-24">
          {/* Arco como la ventana del logo */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="process-arch relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-secondary shadow-2xl shadow-secondary/25 lg:max-w-none">
              {images.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  className={`process-img absolute inset-0 h-[116%] w-full object-cover transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                <p className="font-serif text-7xl leading-none italic">{current.number}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">{current.title}</p>
              </div>
            </div>
          </div>

          {/* Lista de pasos */}
          <div className="flex flex-col justify-center">
            <ol className="divide-y divide-plum/10">
              {steps.map((step, i) => {
                const Icon = step.icon
                const on = i === active
                return (
                  <li
                    key={step.number}
                    data-fade
                    className={`process-step flex gap-5 py-8 transition-opacity duration-500 sm:gap-8 sm:py-10 ${on ? 'opacity-100' : 'opacity-40'}`}
                  >
                    <span
                      className={`font-serif text-5xl leading-none italic transition-colors duration-500 sm:text-6xl ${on ? 'text-secondary' : 'text-plum'}`}
                      aria-hidden="true"
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                        {step.title}
                        <Icon size={20} className="text-secondary" aria-hidden="true" />
                      </h3>
                      <p className="mt-2 max-w-md text-plum/70">{step.text}</p>
                    </div>
                  </li>
                )
              })}
            </ol>

            <a
              data-fade
              href="#contacto"
              className="group mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-secondary/30 transition-[scale,box-shadow] hover:scale-105 hover:shadow-secondary/50"
            >
              Agendar mi cita
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process
