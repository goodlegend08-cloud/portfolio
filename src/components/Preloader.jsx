import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader({ onReady }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => {
      setLoading(false)
      onReady?.()
    }, reduced ? 300 : 1200)
    return () => {
      clearTimeout(t)
    }
  }, [onReady])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="preloader"
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
          <motion.div
            className="preloader-inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ y: -30, opacity: 0, transition: { duration: 0.4 } }}
            transition={{ duration: 0.6 }}
          >
            <div className="terminal-loader">
              <div className="terminal-header">
                <div className="terminal-title">Status</div>
                <div className="terminal-controls">
                  <div className="control close" />
                  <div className="control minimize" />
                  <div className="control maximize" />
                </div>
              </div>
              <div className="text">Loading...</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
