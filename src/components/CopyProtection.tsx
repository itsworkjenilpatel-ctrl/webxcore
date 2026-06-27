import { useEffect, useRef, useState } from 'react'

export default function CopyProtection() {
  const [warning, setWarning] = useState<string | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const showWarning = (message: string) => {
      setWarning(message)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setWarning(null), 2600)
    }

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      showWarning('This website is official — copying this page is disabled.')
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      const isCtrlOrCmd = e.ctrlKey || e.metaKey

      if (isCtrlOrCmd && key === 's') {
        e.preventDefault()
        showWarning('This website is official — saving this page is disabled.')
        return
      }
      if (isCtrlOrCmd && key === 'u') {
        e.preventDefault()
        showWarning('This website is official — viewing source is disabled.')
        return
      }
      if (isCtrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
        e.preventDefault()
        showWarning('This website is official — inspecting this page is disabled.')
        return
      }
      if (key === 'f12') {
        e.preventDefault()
        showWarning('This website is official — inspecting this page is disabled.')
      }
    }

    document.addEventListener('contextmenu', onContextMenu)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('contextmenu', onContextMenu)
      document.removeEventListener('keydown', onKeyDown)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  if (!warning) return null

  return (
    <div className="copy-warning" role="alert">
      <span className="copy-warning-dot" />
      {warning}
    </div>
  )
}
