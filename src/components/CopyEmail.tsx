import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useState } from 'react'

type Status = 'idle' | 'copied' | 'failed'

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2200)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className="btn btn-primary">
        Copy Email
      </button>
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center">
        <AnimatePresence>
          {status !== 'idle' && (
            <m.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="rounded-sm bg-ink px-4 py-2.5 text-sm text-paper shadow-card"
            >
              {status === 'copied' ? 'Copied!' : "Couldn't copy. Select the address instead."}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
