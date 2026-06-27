import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function IconBot(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="8" width="16" height="11" rx="2.5" />
      <path d="M12 8V4.5" />
      <circle cx="12" cy="3.2" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="13.2" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13.2" r="1.3" fill="currentColor" stroke="none" />
      <path d="M9.5 16.5h5" />
      <path d="M2 12.5h2" />
      <path d="M20 12.5h2" />
    </svg>
  )
}

export function IconTool(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.7 6.3a4 4 0 0 0-5.6 5.6L4 17l3 3 5.1-5.1a4 4 0 0 0 5.6-5.6l-2.3 2.3-2-2 2.3-2.3z" />
    </svg>
  )
}

export function IconCustomBot(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="8" width="16" height="11" rx="2.5" />
      <path d="M12 8V4.5" />
      <circle cx="12" cy="3.2" r="1.1" fill="currentColor" stroke="none" />
      <path d="M9.2 13.2v1.6" />
      <path d="M14.8 13.2v1.6" />
      <path d="M9.5 16.5h5" />
      <path d="M17.5 4.5l1.4 1.4M17.5 5.9L18.9 4.5" />
    </svg>
  )
}

export function IconDevServices(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <polyline points="8 9 4 12.5 8 16" />
      <polyline points="16 9 20 12.5 16 16" />
      <path d="M13 6.5l-2 12" />
    </svg>
  )
}

export function IconSupport(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.4" />
      <path d="M6.1 6.1l3 3M17.9 6.1l-3 3M6.1 17.9l3-3M17.9 17.9l-3-3" />
    </svg>
  )
}

export function IconDiscord(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" width={22} height={22} {...props}>
      <path d="M19.3 5.34A17.7 17.7 0 0 0 14.95 4c-.2.36-.43.86-.6 1.25a16.5 16.5 0 0 0-4.7 0A8.9 8.9 0 0 0 9.05 4 17.6 17.6 0 0 0 4.7 5.34C2.4 8.74 1.77 12.05 2.04 15.3a17.9 17.9 0 0 0 5.39 2.72c.44-.6.82-1.24 1.15-1.92a11.4 11.4 0 0 1-1.82-.88c.15-.11.3-.23.44-.35a12.6 12.6 0 0 0 10.6 0c.15.12.3.24.44.35-.58.34-1.19.64-1.83.88.33.68.71 1.32 1.15 1.92a17.9 17.9 0 0 0 5.39-2.72c.33-3.76-.56-7.04-2.65-9.96zM9.68 13.4c-.8 0-1.46-.75-1.46-1.67 0-.92.64-1.67 1.46-1.67.83 0 1.48.76 1.46 1.67 0 .92-.63 1.67-1.46 1.67zm4.65 0c-.8 0-1.46-.75-1.46-1.67 0-.92.64-1.67 1.46-1.67.83 0 1.48.76 1.46 1.67 0 .92-.62 1.67-1.46 1.67z"/>
    </svg>
  )
}

export function IconYoutube(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" width={22} height={22} {...props}>
      <path d="M21.6 7.6a2.5 2.5 0 0 0-1.76-1.77C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.84.43A2.5 2.5 0 0 0 2.4 7.6 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.4 2.5 2.5 0 0 0 1.76 1.77c1.64.43 7.84.43 7.84.43s6.2 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.4zM10 14.7V9.3L14.8 12 10 14.7z"/>
    </svg>
  )
}

export function IconMenu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  )
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  )
}

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconUsers(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M16 12.6c2 .3 3.6 1.9 3.6 4" />
    </svg>
  )
}

export function IconCrown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 17l-1.4-8.6L7 12l5-6 5 6 4.4-3.6L19.5 17z" />
      <path d="M4 17h15.5" />
    </svg>
  )
}

export function IconShield(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5l7 2.6v5.4c0 4.6-3 7.5-7 8.9-4-1.4-7-4.3-7-8.9V6.1z" />
      <path d="M9.2 12.1l1.9 1.9 3.7-4" />
    </svg>
  )
}

export function IconTerminal(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M7 9.5l3 2.7-3 2.7" />
      <path d="M12.5 15h4.5" />
    </svg>
  )
}

export function IconLayers(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5l8.5 4.4L12 12.3 3.5 7.9z" />
      <path d="M3.5 12.3L12 16.7l8.5-4.4" />
      <path d="M3.5 16.7L12 21.1l8.5-4.4" />
    </svg>
  )
}

export function IconExternal(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17L17 7" />
      <path d="M9 7h8v8" />
    </svg>
  )
}
