import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const useReveal = (containerRef) => {
  useGSAP(() => {
    const elements = gsap.utils.toArray('[data-reveal]', containerRef.current)
    if (!elements.length) return

    gsap.set(elements, { opacity: 0, y: 55 })

    ScrollTrigger.batch(elements, {
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          overwrite: true,
        }),
      onLeaveBack: (batch) =>
        gsap.set(batch, { opacity: 0, y: 55 }),
      start: 'top 90%',
    })
  }, { scope: containerRef })
}

export default useReveal
