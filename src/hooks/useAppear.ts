import { useEffect, useRef } from 'react'

export function useAppear<T extends HTMLElement = HTMLDivElement>(delay = 0, rootMargin = '0px') {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    element.style.setProperty('--appear-delay', `${delay}s`)
    element.classList.add('is-observing')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15, rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [delay, rootMargin])

  return ref
}
