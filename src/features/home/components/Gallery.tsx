import { useRef } from 'react'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '../../../shared/lib/gsap'
import { useReveal } from '../../../shared/hooks/useReveal'
import { gallery } from '../data'

function Gallery() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      const section = root.current
      const el = track.current
      if (!section || !el) return
      const mm = gsap.matchMedia()

      mm.add(NO_REDUCED_MOTION, () => {
        section.classList.add('gallery-on')
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth)

        // El carrusel avanza de lado mientras la sección queda fija
        gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })

        return () => section.classList.remove('gallery-on')
      })
    },
    { scope: root },
  )

  return (
    <section id="galeria" ref={root} className="flex min-h-svh flex-col justify-center overflow-hidden bg-plum py-24 text-white">
      <div className="px-6 sm:px-12">
        <p data-fade className="text-xs font-medium tracking-[0.25em] text-primary uppercase">Galería</p>
        <h2 data-split className="mt-4 text-5xl leading-[0.95] font-bold tracking-tighter sm:text-7xl">
          Nuestro trabajo
        </h2>
      </div>

      <div className="gallery-viewport mt-12">
        <div ref={track} className="flex w-max gap-5 px-6 sm:px-12">
          {gallery.map((item, index) => (
            <figure
              key={index}
              className="group relative aspect-4/5 w-[68vw] shrink-0 overflow-hidden rounded-2xl sm:w-[34vw] lg:w-[24vw]"
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-black/60 to-transparent p-5">
                <span className="text-lg font-semibold tracking-tight">{item.label}</span>
                <span className="text-xs tracking-[0.2em] text-white/70">0{index + 1}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
