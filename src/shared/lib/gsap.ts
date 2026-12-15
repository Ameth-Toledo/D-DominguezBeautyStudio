import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

export { gsap, ScrollTrigger, SplitText, useGSAP }

/** Solo animamos si el usuario no pidió "reducir movimiento" */
export const NO_REDUCED_MOTION = '(prefers-reduced-motion: no-preference)'
