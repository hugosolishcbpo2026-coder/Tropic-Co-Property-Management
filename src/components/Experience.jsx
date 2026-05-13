import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Wine, Plane, Bed, Anchor } from 'lucide-react'

const moments = [
  {
    icon: Plane,
    time: '13:00',
    title: 'Arrival',
    body: 'Private transfer from tarmac to villa. A chilled bottle of vintage rosé waits beside hand-tied florals.',
  },
  {
    icon: Wine,
    time: '17:30',
    title: 'Golden Hour',
    body: 'Your in-villa sommelier curates an evening tasting on the cliffside terrace, set to the rhythm of the tide.',
  },
  {
    icon: Bed,
    time: '21:45',
    title: 'Turn Down',
    body: 'Silk sheets folded, candles lit, a custom playlist whispering through the dunes. A monogrammed sleep mask on the pillow.',
  },
  {
    icon: Anchor,
    time: '09:00',
    title: 'Sea Breakfast',
    body: 'Tropical fruit, freshly pressed espresso, and a private skipper ready to chart your morning on the water.',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-32 md:py-48 px-6 overflow-hidden bg-gradient-to-b from-abyss-950 via-emerald-900/30 to-abyss-950"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob blob-emerald w-[700px] h-[700px] right-[-200px] top-1/3 opacity-30" />
        <div className="blob blob-coral w-[500px] h-[500px] left-[-100px] bottom-0 opacity-15" />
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
            04 · The Experience
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left — large cinematic image */}
          <div className="lg:col-span-7 lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] md:aspect-[5/6] overflow-hidden rounded-sm grain"
            >
              <motion.div style={{ y: imgY }} className="absolute inset-[-10%]">
                {/* Ocean sunset cinematic */}
                <div className="absolute inset-0 bg-gradient-to-b from-coral-900 via-coral-500/40 to-emerald-900" />
                <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-coral-300/40 via-gold-400/30 to-transparent" />
                {/* Sun */}
                <div
                  className="absolute left-1/2 top-[45%] -translate-x-1/2 w-48 h-48 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, #F4E7B5 0%, #E2BD44 30%, rgba(255,77,31,0.7) 50%, transparent 70%)',
                    boxShadow: '0 0 120px rgba(228,189,68,0.6)',
                  }}
                />
                {/* Sun reflection on water */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-[55%] w-32 h-[35%]"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(244,231,181,0.6), transparent)',
                    filter: 'blur(8px)',
                  }}
                />
                {/* Ocean */}
                <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-emerald-700/70 via-emerald-900 to-abyss-950" />
                {/* Water shimmer lines */}
                <div className="absolute inset-x-0 bottom-0 h-[45%] opacity-40">
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,rgba(244,231,181,0.5)_1px,transparent_4px)]" />
                </div>
                {/* Silhouette palm */}
                <div className="absolute bottom-[30%] right-[10%]">
                  <div className="w-1 h-40 bg-abyss-950 mx-auto" />
                  <div
                    className="absolute -top-2 -left-12 w-28 h-28"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 100%, rgba(3,7,10,0.98) 0%, transparent 55%)',
                    }}
                  />
                </div>
                <div className="absolute bottom-[28%] left-[8%]">
                  <div className="w-1 h-36 bg-abyss-950 mx-auto" />
                  <div
                    className="absolute -top-2 -left-10 w-24 h-24"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 100%, rgba(3,7,10,0.95) 0%, transparent 55%)',
                    }}
                  />
                </div>
                {/* Grain */}
                <div
                  className="absolute inset-0 opacity-30 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
                  }}
                />
              </motion.div>

              {/* Vignette */}
              <div className="absolute inset-0 bg-[radial-gradient(circle,_transparent_40%,_rgba(3,7,10,0.8)_100%)]" />

              {/* Frame & labels */}
              <div className="absolute inset-3 border border-gold-400/30" />
              <div className="absolute top-6 left-6 font-mono text-[9px] tracking-ultra uppercase text-ivory/70">
                Concierge · Diamond Tier
              </div>
              <div className="absolute bottom-6 right-6 font-mono text-[9px] tracking-ultra uppercase text-ivory/70">
                36 hr · Curated
              </div>

              {/* Floating quote card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8, duration: 1.2 }}
                className="absolute -bottom-8 -right-4 md:-right-8 max-w-xs p-6 glass-strong shadow-cinematic"
              >
                <div className="font-display text-2xl text-gold-300 mb-3">“</div>
                <p className="font-display text-lg italic text-ivory leading-snug">
                  We didn’t check in. We arrived home — into someone else’s most beautiful secret.
                </p>
                <div className="mt-4 font-mono text-[10px] tracking-ultra uppercase text-ivory/50">
                  — Architectural Digest
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right — timeline */}
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2 }}
              className="font-display text-5xl md:text-6xl leading-[1.05] text-ivory tracking-tight"
            >
              A day, <span className="italic text-gold-shimmer font-light">scored</span> like
              <br />
              a film.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 1 }}
              className="mt-8 font-sans text-base md:text-lg text-ivory/65 font-light leading-relaxed max-w-md"
            >
              A glimpse at the choreography behind a single Tropic Co. stay — every
              hour intentioned, every silence considered.
            </motion.p>

            <div className="mt-14 space-y-2">
              {moments.map((m, i) => {
                const Icon = m.icon
                return (
                  <motion.div
                    key={m.title}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      delay: 0.6 + i * 0.15,
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative pl-8 py-6 border-b border-ivory/10 hover:bg-ivory/[0.02] transition-colors duration-500"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-8 w-2 h-2 rotate-45 bg-gold-400 group-hover:shadow-gold-glow transition-all" />

                    <div className="flex items-start gap-5">
                      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-gold-400/30 text-gold-300 group-hover:border-gold-300 group-hover:bg-gold-400/5 transition-all duration-500">
                        <Icon size={16} strokeWidth={1.4} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="font-mono text-[10px] tracking-ultra uppercase text-gold-300/80">
                            {m.time}
                          </span>
                          <span className="h-px w-6 bg-gold-400/30" />
                          <h4 className="font-display text-xl text-ivory">
                            {m.title}
                          </h4>
                        </div>
                        <p className="font-sans text-sm text-ivory/60 font-light leading-relaxed">
                          {m.body}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
