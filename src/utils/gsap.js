import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const gsapDefaults = {
  ease: 'power3.out',
  duration: 1.2,
}

export const cinematicEase = 'cubic-bezier(0.16, 1, 0.3, 1)'

export { gsap, ScrollTrigger }
