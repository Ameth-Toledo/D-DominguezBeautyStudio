import { useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { gsap, NO_REDUCED_MOTION, ScrollTrigger, useGSAP } from '../lib/gsap'
import { createHairLock } from '../lib/hairLock'

const lines = [['Alaciados'], ['que', 'se', 'sienten'], ['como']]

function Hero() {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useGSAP(
    () => {
      const section = root.current
      const el = canvas.current
      if (!section || !el) return

      const hair = createHairLock(el)
      const state = { reveal: 0, lean: 0, leanTarget: 0 }
      let last = -1
      let slowFrames = 0
      let lowered = false
      let active = true
      const observer = new ResizeObserver(() => {
        hair.resize()
        hair.draw(gsap.ticker.time, state.reveal, state.lean)
      })
      observer.observe(el)

      const mm = gsap.matchMedia()

      mm.add(NO_REDUCED_MOTION, () => {
        // El mechón cae desde arriba
        gsap.to(state, { reveal: 1, duration: 2.6, ease: 'power2.inOut', delay: 0.3 })

        const tick = (time: number) => {
          // 30 cuadros por segundo bastan para un movimiento tan lento y cuidan la batería
          if (!active || time - last < 1 / 30) return
          last = time
          state.lean += (state.leanTarget - state.lean) * 0.05
          const start = performance.now()
          hair.draw(time, state.reveal, state.lean)
          // Si dibujar tarda demasiado, baja la calidad una sola vez
          if (!lowered && performance.now() - start > 22 && ++slowFrames > 20) {
            hair.lowerQuality()
            lowered = true
          }
        }
        gsap.ticker.add(tick)

        // El mechón se inclina muy suavemente hacia el cursor
        const onMove = (event: PointerEvent) => {
          const rect = section.getBoundingClientRect()
          state.leanTarget = ((event.clientX - rect.left) / rect.width) * 2 - 1
        }
        section.addEventListener('pointermove', onMove)

        // Solo se dibuja mientras el hero está en pantalla
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            active = self.isActive
          },
        })

        const intro = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.2 })
        intro
          .from('.hero-word', { yPercent: 120, duration: 1.2, stagger: 0.09 })
          .from('.hero-sub', { y: 24, opacity: 0, duration: 0.9 }, '-=0.7')
          .from('.hero-btn', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, '-=0.6')

        // Al bajar, el contenido se aleja
        gsap.to('.hero-content', {
          yPercent: -14,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
        })

        return () => {
          gsap.ticker.remove(tick)
          section.removeEventListener('pointermove', onMove)
          trigger.kill()
        }
      })

      // Sin animaciones: una imagen fija
      mm.add('(prefers-reduced-motion: reduce)', () => {
        state.reveal = 1
        hair.draw(0, 1, 0)
      })

      return () => observer.disconnect()
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative isolate flex min-h-svh items-start overflow-hidden bg-primary px-6 pt-32 pb-24 sm:px-12 lg:items-center lg:pb-16">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-[radial-gradient(70%_70%_at_78%_35%,rgb(251_232_236),transparent),radial-gradient(50%_50%_at_0%_100%,rgb(163_49_111/0.25),transparent)]"
      />
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full" />

      <div className="hero-content mx-auto w-full max-w-6xl">
        <div className="max-w-4xl text-left">
          <h1
            aria-label="Alaciados que se sienten como seda."
            className="text-[2.55rem] leading-[1.02] min-[360px]:text-[3.1rem] font-semibold tracking-tight text-plum sm:text-8xl lg:text-[5.5rem] xl:text-[6.6rem]"
          >
            {lines.map((line, i) => (
              <span key={i} className="block">
                {line.map((word) => (
                  <span key={word}>
                    <span aria-hidden="true" className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                      <span className="hero-word inline-block">{word}</span>
                    </span>{' '}
                  </span>
                ))}
                {i === lines.length - 1 && (
                  <span aria-hidden="true" className="-mb-[0.14em] inline-block overflow-hidden pr-[0.08em] pb-[0.2em] align-bottom">
                    <em className="hero-word animate-shimmer inline-block bg-linear-to-r from-secondary via-[#d9609d] to-secondary bg-[length:200%_100%] bg-clip-text font-serif text-[1.22em] leading-[0.9] font-semibold text-transparent italic motion-reduce:animate-none">
                      seda.
                    </em>
                  </span>
                )}
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-7 max-w-md text-xl font-medium text-plum/90 sm:text-2xl">
            Cabello liso, brillante y sano.
          </p>

          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row">
            <a
              href="#contacto"
              className="hero-btn group inline-flex h-14 items-center gap-5 rounded-full bg-secondary pr-2 pl-8 text-base font-medium text-white shadow-xl shadow-secondary/40 transition-[scale,box-shadow] hover:scale-[1.03] hover:shadow-secondary/60"
            >
              Agenda tu cita
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-secondary">
                <ArrowRight size={18} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" aria-hidden="true" />
              </span>
            </a>
            <a href="#servicios" className="hero-btn group inline-flex h-14 items-center gap-2 px-3 text-base font-medium text-plum">
              <span className="relative">
                Ver servicios
                <span className="absolute inset-x-0 -bottom-1 h-px origin-left bg-plum/50 transition-transform duration-300 group-hover:scale-x-0" />
              </span>
              <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
