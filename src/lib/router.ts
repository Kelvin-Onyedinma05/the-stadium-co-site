import { useEffect, useRef, useState } from 'react'

export type Route =
  | { name: 'home'; hash: string }
  | { name: 'shop'; category: string }
  | { name: 'product'; id: string }
  | { name: 'notfound' }

const ROUTE_EVENT = 'stadium-route'

export const parseRoute = (): Route => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/') return { name: 'home', hash: window.location.hash }
  if (path === '/shop') {
    const category = new URLSearchParams(window.location.search).get('c') ?? 'all'
    return { name: 'shop', category }
  }

  const match = path.match(/^\/product\/([a-z0-9-]+)$/i)
  if (match) return { name: 'product', id: match[1].toLowerCase() }

  return { name: 'notfound' }
}

export const navigate = (to: string) => {
  const url = new URL(to, window.location.origin)
  const next = `${url.pathname}${url.search}${url.hash}`
  window.history.pushState({}, '', next)
  window.dispatchEvent(new Event(ROUTE_EVENT))
}

export const useRoute = (): Route => {
  const [route, setRoute] = useState<Route>(parseRoute)
  const lastPath = useRef(window.location.pathname)

  useEffect(() => {
    const update = () => setRoute(parseRoute())
    window.addEventListener('popstate', update)
    window.addEventListener(ROUTE_EVENT, update)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener(ROUTE_EVENT, update)
    }
  }, [])

  useEffect(() => {
    const path = window.location.pathname
    const pathChanged = lastPath.current !== path
    lastPath.current = path

    if (route.name === 'home' && route.hash) {
      const id = route.hash.slice(1)
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return
    }

    if (pathChanged) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  return route
}
