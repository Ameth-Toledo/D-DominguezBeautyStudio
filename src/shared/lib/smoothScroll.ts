import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let instance: Lenis | null = null

export const getLenis = () => instance

/** Scroll suave (Lenis) sincronizado con ScrollTrigger. Devuelve la función de limpieza. */
export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const lenis = new Lenis({ lerp: 0.1 })
  instance = lenis

  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // Los enlaces #ancla se desplazan con el scroll suave
  const onClick = (event: MouseEvent) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link) return
    const href = link.getAttribute('href') ?? '#'
    event.preventDefault()
    if (href === '#') {
      lenis.scrollTo(0)
      return
    }
    const target = document.querySelector<HTMLElement>(href)
    if (target) lenis.scrollTo(target)
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    gsap.ticker.remove(tick)
    lenis.destroy()
    instance = null
  }
}
