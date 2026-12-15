import { useRef, useState } from 'react'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../lib/gsap'
import { useMediaQuery } from '../hooks/useMediaQuery'

// Dos versiones del video: vertical (celular) y horizontal (escritorio)
const VIDEOS = {
  mobile: { src: '/assets/hero-mobile.mp4', poster: '/assets/hero-mobile-poster.webp' },
  desktop: { src: '/assets/hero-desktop.mp4', poster: '/assets/hero-desktop-poster.webp' },
}

function Hero() {
  const [videoFailed, setVideoFailed] = useState(false)
  const isPortrait = useMediaQuery('(orientation: portrait)')
  const video = isPortrait ? VIDEOS.mobile : VIDEOS.desktop
  const root = useRef<HTMLElement>(null)

  // Al bajar, el contenido se aleja y el video se acerca
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, () => {
        const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('.hero-content', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger })
        gsap.to('.hero-video', { scale: 1.25, ease: 'none', scrollTrigger })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-primary px-6 pt-14 text-center">
      {/* Video de fondo (si falla la carga, se queda el fondo de color) */}
      {!videoFailed && (
        <video
          className="hero-video absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden"
          key={video.src}
          src={video.src}
          poster={video.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
        />
      )}

      {/* Degradado para que el texto se lea sobre cualquier video */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-black/30 via-black/20 to-black/50" />

      <div className="hero-content max-w-4xl">
        <p className="animate-rise mb-6 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[11px] font-medium tracking-[0.25em] text-white/90 uppercase backdrop-blur-md motion-reduce:animate-none">
          Beauty Studio
        </p>
        <h1 className="animate-rise text-5xl leading-[1.05] font-semibold drop-shadow-[0_2px_14px_rgb(0_0_0/0.3)] tracking-tight text-white [animation-delay:150ms] sm:text-7xl lg:text-8xl motion-reduce:animate-none">
          Alaciados que se sienten como{' '}
          <em className="font-serif text-[1.12em] font-semibold text-primary italic">seda.</em>
        </h1>
        <p className="animate-rise mx-auto mt-6 max-w-xl text-base text-white/85 [animation-delay:300ms] sm:text-lg motion-reduce:animate-none">
          Cabello liso, brillante y sano, con un cuidado pensado en cada detalle.
        </p>

        <div className="animate-rise mt-10 flex flex-col items-center justify-center gap-3 [animation-delay:450ms] sm:flex-row motion-reduce:animate-none">
          <a
            href="#contacto"
            className="rounded-full bg-secondary px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-secondary/40 transition hover:scale-105 hover:shadow-secondary/60"
          >
            Agenda tu cita
          </a>
          <a
            href="#servicios"
            className="rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-medium text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.4)] backdrop-blur-md transition hover:bg-white/20"
          >
            Ver servicios
          </a>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#servicios"
        aria-label="Ir a servicios"
        className="absolute bottom-8 left-1/2 flex h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-white/50 pt-2"
      >
        <span className="animate-cue h-2 w-1 rounded-full bg-white motion-reduce:animate-none" />
      </a>
    </section>
  )
}

export default Hero
