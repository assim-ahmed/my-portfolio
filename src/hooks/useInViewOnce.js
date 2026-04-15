import { useEffect, useRef, useState } from 'react'

export function useInViewOnce(options) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { root: null, threshold: 0.18, rootMargin: '0px 0px -8% 0px', ...options }
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [inView, options])

  return { ref, inView }
}

