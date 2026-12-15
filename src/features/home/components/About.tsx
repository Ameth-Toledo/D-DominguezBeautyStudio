import { useRef } from 'react'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../../../shared/lib/gsap'
import { useReveal } from '../../../shared/hooks/useReveal'
import { values } from '../data'

const ring = 'CUÍDATE • RESALTA • BRILLA • CUÍDATE • RESALTA • BRILLA • '

function About() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, () => {
        // El logo flota y el anillo de texto gira con el scroll
        gsap.to('.about-logo', {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
        gsap.to('.about-ring', {
          rotate: 180,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="nosotros" ref={root} className="overflow-hidden bg-primary px-6 py-28 text-plum sm:px-12 sm:py-40">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div data-fade className="relative mx-auto aspect-square w-full max-w-md">
          <svg viewBox="0 0 200 200" aria-hidden="true" className="about-ring absolute -inset-[12%] h-[124%] w-[124%] animate-spin-slow motion-reduce:animate-none">
            <defs>
              <path id="circle" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
            </defs>
            <text className="fill-secondary text-[11px] font-semibold tracking-[0.3em]">
              <textPath href="#circle">{ring}</textPath>
            </text>
          </svg>
          <img
            src="/assets/logo.webp"
            alt="D' Domínguez Beauty Studio"
            className="about-logo relative h-full w-full rounded-full object-cover shadow-2xl shadow-secondary/30"
          />
        </div>

        <div>
          <p data-fade className="text-xs font-medium tracking-[0.25em] text-secondary uppercase">Nosotros</p>
          <h2 data-split className="mt-4 text-5xl leading-[0.95] font-bold tracking-tighter sm:text-7xl">
            Cuidarte es tu mejor forma de brillar
          </h2>
          <p data-fade className="mt-8 max-w-lg text-lg leading-relaxed text-plum/80">
            En D' Domínguez Beauty Studio combinamos técnica, buenos productos y un trato cercano para que salgas
            sintiéndote tan bien como te ves.
          </p>

          <ul data-stagger className="mt-10 divide-y divide-plum/15 border-y border-plum/15">
            {values.map((value) => (
              <li key={value.word} className="flex items-baseline gap-6 py-5">
                <span className="w-28 shrink-0 font-serif text-3xl font-semibold text-secondary italic">{value.word}</span>
                <span className="text-plum/75">{value.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
