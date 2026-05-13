import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, MapPin, Moon } from 'lucide-react'

// Cinematic property card with layered gradient "imagery" (no external images needed)
const properties = [
  {
    name: 'Villa Marisol',
    location: 'Cabo San Lucas · MX',
    type: 'Oceanfront Estate',
    nightly: '$4,850',
    sleeps: 14,
    palette: 'sunset',
    tag: 'Signature',
  },
  {
    name: 'Casa del Cielo',
    location: 'Tulum · MX',
    type: 'Jungle Sanctuary',
    nightly: '$3,200',
    sleeps: 10,
    palette: 'jungle',
    tag: 'New',
  },
  {
    name: 'The Reef House',
    location: 'Sayulita · MX',
    type: 'Beachfront Villa',
    nightly: '$2,950',
    sleeps: 8,
    palette: 'turquoise',
  },
  {
    name: 'Palmera Privée',
    location: 'Scottsdale · AZ',
    type: 'Desert Modernist',
    nightly: '$3,700',
    sleeps: 12,
    palette: 'gold',
    tag: 'Featured',
  },
  {
    name: 'Cielo Azul',
    location: 'Punta Mita · MX',
    type: 'Cliffside Retreat',
    nightly: '$5,400',
    sleeps: 16,
    palette: 'ocean',
  },
  {
    name: 'Casa Solaria',
    location: 'Phoenix · AZ',
    type: 'Sky Sanctuary',
    nightly: '$2,400',
    sleeps: 6,
    palette: 'ember',
  },
]

const palettes = {
  sunset: {
    bg: 'from-coral-900 via-coral-500/40 to-gold-400/30',
    sky: 'from-coral-300/70 via-gold-300/40 to-transparent',
    ocean: 'from-coral-800/60 to-emerald-900/80',
  },
  jungle: {
    bg: 'from-emerald-900 via-emerald-700/40 to-emerald-400/20',
    sky: 'from-emerald-200/40 via-gold-300/20 to-transparent',
    ocean: 'from-emerald-700/70 to-abyss-900/80',
  },
  turquoise: {
    bg: 'from-emerald-800 via-emerald-500/30 to-gold-300/10',
    sky: 'from-emerald-100/40 via-coral-200/10 to-transparent',
    ocean: 'from-emerald-500/60 to-emerald-900/80',
  },
  gold: {
    bg: 'from-gold-900 via-gold-600/30 to-coral-400/15',
    sky: 'from-gold-200/60 via-coral-300/20 to-transparent',
    ocean: 'from-gold-700/60 to-abyss-900/80',
  },
  ocean: {
    bg: 'from-abyss-900 via-emerald-800/40 to-emerald-400/20',
    sky: 'from-emerald-300/40 via-gold-200/20 to-transparent',
    ocean: 'from-emerald-600/60 to-abyss-900/80',
  },
  ember: {
    bg: 'from-coral-900 via-abyss-800 to-gold-400/15',
    sky: 'from-coral-400/40 via-gold-400/20 to-transparent',
    ocean: 'from-coral-700/40 to-abyss-900/80',
  },
}

function PropertyImage({ palette }) {
  const p = palettes[palette]
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${p.bg}`} />
      <div className={`absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b ${p.sky}`} />
      {/* Sun */}
      <div
        className="absolute right-[18%] top-[15%] w-24 h-24 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, #F4E7B5 0%, rgba(228,189,68,0.5) 40%, transparent 70%)',
        }}
      />
      {/* Mountains/cliffs */}
      <div
        className="absolute inset-x-0 bottom-[40%] h-[20%] bg-abyss-900/40"
        style={{
          clipPath: 'polygon(0 100%, 0 70%, 15% 50%, 30% 65%, 45% 40%, 60% 55%, 75% 30%, 90% 60%, 100% 50%, 100% 100%)',
        }}
      />
      {/* Ocean */}
      <div className={`absolute inset-x-0 bottom-[25%] h-[15%] bg-gradient-to-b ${p.ocean}`} />
      <div className="absolute inset-x-0 bottom-[25%] h-[15%] opacity-25">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,rgba(244,231,181,0.6)_2px,transparent_5px)]" />
      </div>
      {/* Beach/foreground */}
      <div className="absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-b from-sand/70 via-sand/50 to-abyss-800" />
      {/* Villa silhouette */}
      <div className="absolute left-[15%] right-[15%] bottom-[20%] h-[20%]">
        <div className="absolute inset-0 bg-abyss-900/70" style={{ clipPath: 'polygon(0 100%, 0 50%, 8% 35%, 25% 28%, 35% 12%, 65% 12%, 75% 28%, 92% 35%, 100% 50%, 100% 100%)' }} />
        {/* Window lights */}
        {[20, 35, 50, 65, 80].map((l) => (
          <div
            key={l}
            className="absolute bottom-[18%] w-2 h-3 bg-gold-300"
            style={{ left: `${l}%`, boxShadow: '0 0 10px rgba(228,189,68,0.8)' }}
          />
        ))}
      </div>
      {/* Palms */}
      {[8, 92].map((left, i) => (
        <div key={i} className="absolute bottom-[18%]" style={{ left: `${left}%` }}>
          <div className="w-[3px] h-28 bg-abyss-900/80 mx-auto" />
          <div
            className="absolute top-0 -left-10 w-24 h-24"
            style={{
              background:
                'radial-gradient(ellipse at 50% 100%, rgba(5,64,40,0.95) 0%, transparent 55%)',
            }}
          />
        </div>
      ))}
      {/* Atmospheric haze */}
      <div className="absolute inset-0 bg-gradient-to-t from-abyss-950 via-transparent to-transparent opacity-60" />
      {/* Grain */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}

function PropertyCard({ p, i }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 1.2,
        delay: (i % 3) * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative overflow-hidden rounded-sm cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.div
          className="absolute inset-0 img-cinematic"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <PropertyImage palette={p.palette} />
        </motion.div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-abyss-950 via-abyss-950/30 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-700" />

        {/* Frame */}
        <div className="absolute inset-3 border border-ivory/10 group-hover:border-gold-400/40 transition-colors duration-700 pointer-events-none" />

        {/* Tag */}
        {p.tag && (
          <div className="absolute top-6 left-6 px-3 py-1 glass-gold">
            <span className="font-mono text-[9px] tracking-ultra uppercase text-gold-200">
              {p.tag}
            </span>
          </div>
        )}

        {/* Number */}
        <div className="absolute top-6 right-6 font-mono text-[10px] tracking-ultra uppercase text-ivory/60">
          {String(i + 1).padStart(2, '0')}
        </div>

        {/* Hover arrow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full glass-strong flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 scale-75 group-hover:scale-100">
          <ArrowUpRight size={22} className="text-gold-300" />
        </div>

        {/* Content */}
        <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
          <div className="flex items-center gap-2 text-ivory/70 font-mono text-[10px] tracking-ultra uppercase mb-3">
            <MapPin size={11} />
            <span>{p.location}</span>
          </div>
          <h3 className="font-display text-3xl md:text-4xl text-ivory leading-tight">
            {p.name}
          </h3>
          <div className="mt-2 font-sans text-sm text-gold-300/80 italic font-light">
            {p.type}
          </div>

          <div className="mt-6 pt-5 border-t border-ivory/10 flex items-center justify-between">
            <div>
              <div className="font-display text-2xl text-gold-shimmer">
                {p.nightly}
              </div>
              <div className="font-mono text-[9px] tracking-ultra uppercase text-ivory/50 mt-0.5">
                Per Night
              </div>
            </div>
            <div className="text-right flex items-center gap-2 text-ivory/70">
              <Moon size={14} />
              <span className="font-mono text-xs">Sleeps {p.sleeps}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Properties() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="properties"
      ref={ref}
      className="relative py-32 md:py-48 px-6 overflow-hidden bg-abyss-950"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob blob-gold w-[500px] h-[500px] left-1/4 top-0 opacity-15" />
        <div className="blob blob-coral w-[400px] h-[400px] right-0 bottom-1/4 opacity-15" />
      </div>

      {/* Massive number */}
      <div className="absolute left-0 top-20 font-display text-[40vw] md:text-[20vw] leading-none text-ivory/[0.02] select-none pointer-events-none">
        03
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="w-12 h-px bg-gradient-to-r from-transparent to-gold-400" />
          <span className="font-mono text-[10px] tracking-ultra uppercase text-gold-300/80">
            03 · The Collection
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2 }}
            className="font-display text-5xl md:text-7xl leading-[1.02] text-ivory tracking-tight max-w-3xl"
          >
            Featured
            <br />
            <span className="italic text-emerald-shimmer font-light">
              private residences
            </span>
            .
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 1 }}
            className="flex items-center gap-4"
          >
            <button className="btn-luxe">View All Villas</button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p, i) => (
            <PropertyCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
