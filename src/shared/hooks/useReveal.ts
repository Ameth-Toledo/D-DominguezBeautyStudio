import type { RefObject } from 'react'
import { gsap, NO_REDUCED_MOTION, SplitText, useGSAP } from '../lib/gsap'

/**
 * Animaciones de entrada al hacer scroll, activadas con atributos:
 *  data-split   → el texto sube línea por línea (con máscara)
 *  data-chars   → el texto sube letra por letra
 *  data-fade    → aparece subiendo (data-delay="0.2" para retrasarlo)
 *  data-stagger → sus hijos aparecen uno tras otro
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                stagger: 0.1,
                ease: 'power4.out',
                scrollTrigger: { trigger: el, start: 'top 88%' },
              }),
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-chars]').forEach((el) => {
          SplitText.create(el, {
            type: 'chars',
            mask: 'chars',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.chars, {
                yPercent: 110,
                duration: 1,
                stagger: 0.035,
                ease: 'power4.out',
                scrollTrigger: { trigger: el, start: 'top 92%' },
              }),
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-fade]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: 'top 90%' },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
          gsap.from(el.children, {
            y: 50,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          })
        })
      })
    },
    { scope },
  )
}
