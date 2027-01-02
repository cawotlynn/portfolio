import { useEffect, useState } from 'react'

/** Id of the section crossing a line just above mid-screen, or null while the cover or intro is showing. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const update = () => {
      const { scrollHeight, clientHeight } = document.documentElement
      // The last section can be too short to ever reach the line.
      const atBottom = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 4
      const line = clientHeight * 0.45
      const passed = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line)
      setActive((atBottom ? ids.at(-1) : passed.at(-1)) ?? null)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
