import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function HashScroll() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const id = decodeURIComponent(location.hash.slice(1))
    const scrollToHash = () => {
      const target = document.getElementById(id)
      if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    scrollToHash()
    const timer = window.setTimeout(scrollToHash, 80)
    return () => window.clearTimeout(timer)
  }, [location.hash, location.key, location.pathname])

  return null
}
