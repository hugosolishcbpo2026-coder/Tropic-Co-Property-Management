import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import Logo from './Logo'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let raf
    const start = performance.now()
    const duration = 2200

    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3)
      setProgress(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setTimeout(() => {
          setDone(true)
          onComplete?.()
        }, 350)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-abyss-950 overflow-hidden"
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 1.1, ease: [0.77, 0, 0.175, 1] },
          }}
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-abyss-900 via-emerald-900/30 to-abyss-950" />
          <div className="blob blob-emerald w-[600px] h-[600px] left-[-100px] top-[-100px] opacity-50" />
          <div className="blob blob-gold w-[400px] h-[400px] right-[-50px] bottom-[-50px] opacity-30" />

          {/* Centered logo and loading bar */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo size={72} withText />

            <div className="flex flex-col items-center gap-4 w-[280px] md:w-[360px]">
              <div className="w-full h-[2px] bg-ivory/10 overflow-hidden">
                <motion.div
                  className="h-full loader-bar"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: 'linear', duration: 0.1 }}
                />
              </div>
              <div className="flex justify-between w-full font-mono text-[10px] tracking-ultra text-ivory/50 uppercase">
                <span>Curating Paradise</span>
                <span>{progress.toString().padStart(3, '0')}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
