import { motion } from 'framer-motion'

export default function Logo({ size = 40, withText = true, className = '' }) {
  return (
    <motion.div
      className={`flex items-center gap-3 ${className}`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        whileHover={{ rotate: 12, scale: 1.08 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="drop-shadow-[0_0_18px_rgba(228,189,68,0.45)]"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#F4E7B5" />
            <stop offset="50%" stopColor="#E2BD44" />
            <stop offset="100%" stopColor="#946A17" />
          </linearGradient>
          <linearGradient id="emGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#1FC07F" />
            <stop offset="100%" stopColor="#054028" />
          </linearGradient>
          <linearGradient id="palmGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#7CE4B5" />
            <stop offset="100%" stopColor="#0A7F52" />
          </linearGradient>
        </defs>

        {/* Outer diamond — gold */}
        <path
          d="M32 4 L58 32 L32 60 L6 32 Z"
          fill="url(#goldGrad)"
          opacity="0.95"
        />

        {/* Inner diamond — emerald */}
        <path
          d="M32 14 L48 32 L32 50 L16 32 Z"
          fill="url(#emGrad)"
        />

        {/* Stylized palm fronds */}
        <g stroke="url(#palmGrad)" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.85">
          <path d="M32 22 Q26 26 22 32" />
          <path d="M32 22 Q38 26 42 32" />
          <path d="M32 22 Q28 28 24 36" />
          <path d="M32 22 Q36 28 40 36" />
          <path d="M32 22 L32 42" />
        </g>

        {/* Center sparkle */}
        <circle cx="32" cy="32" r="1.8" fill="#F5F1E8" />
        <circle cx="32" cy="32" r="3.2" fill="none" stroke="#F4E7B5" strokeWidth="0.5" opacity="0.7" />
      </motion.svg>

      {withText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-xl md:text-2xl tracking-wide text-gold-shimmer">
            Tropic Co.
          </span>
          <span className="font-sans text-[9px] md:text-[10px] tracking-ultra text-ivory/60 uppercase mt-1">
            Property Management
          </span>
        </div>
      )}
    </motion.div>
  )
}
