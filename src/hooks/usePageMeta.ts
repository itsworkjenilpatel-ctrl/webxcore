import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const BASE_URL = import.meta.env.VITE_BASE_URL ?? 'https://your-domain.vercel.app'
const SUFFIX = 'Synora Dev'

const META_MAP: Record<string, { title: string; description: string }> = {
  '/': {
    title: `Synora 乂 Development | Coding Service`,
    description:
      'A free, high-performance library of Discord bot source code and web templates. Empowering the community with premium resources, absolutely free.',
  },
  '/projects': {
    title: `Projects | ${SUFFIX}`,
    description:
      'Explore bots, panel themes, web tools, and developer utilities crafted by the Synora 乂 Development team.',
  },
  '/documents': {
    title: `Documents | ${SUFFIX}`,
    description:
      'Community rules, terms of service, and bot usage guidelines for Synora 乂 Development.',
  },
  '/admin': {
    title: `Admin | ${SUFFIX}`,
    description: 'Synora 乂 Development admin panel.',
  },
  '/our-team': {
    title: `Our Team | ${SUFFIX}`,
    description: 'Meet the developers and staff behind Synora 乂 Development.',
  },
}

const FALLBACK = {
  title: `404 Not Found | ${SUFFIX}`,
  description: "The page you're looking for doesn't exist.",
}

function setMeta(selector: string, value: string) {
  const el = document.querySelector<HTMLMetaElement>(selector)
  if (el) el.content = value
}

function setLink(rel: string, value: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = value
}

export function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = META_MAP[pathname] ?? FALLBACK
    const fullUrl = `${BASE_URL}${pathname}`

    document.title = meta.title

    setMeta('meta[name="description"]', meta.description)
    setMeta('meta[property="og:title"]', meta.title)
    setMeta('meta[property="og:description"]', meta.description)
    setMeta('meta[property="og:url"]', fullUrl)
    setMeta('meta[name="twitter:title"]', meta.title)
    setMeta('meta[name="twitter:description"]', meta.description)
    setLink('canonical', fullUrl)
  }, [pathname])
}
