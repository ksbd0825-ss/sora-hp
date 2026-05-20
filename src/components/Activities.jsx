import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const activities = [
  {
    tag: 'FESTIVAL',
    title: 'Building Festivals',
    description: 'Creating Japanese festivals around the world with local communities.',
    link: null,
  },
  {
    tag: 'DANCE',
    title: 'Yosakoi Performance',
    description: 'Traditional Japanese dance performed worldwide. Movement breaks every language barrier.',
    link: null,
  },
  {
    tag: 'CONTENT',
    title: 'Culture Content Creator',
    description: 'Sharing Japanese language & humor on Instagram & Threads.',
    link: null,
  },
  {
    tag: 'COMING SOON',
    title: 'OMATURI TALK',
    description: 'Online small-group sessions where we talk Japanese culture like it\'s a festival. Every session is a festival.',
    link: '/omaturi',
    highlight: true,
  },
]

export default function Activities() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-14"
      >
        <p className="text-xs tracking-[0.3em] text-gold mb-3 font-noto">活動内容</p>
        <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">What I Do</h2>
        <div className="section-divider" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activities.map((act, i) => {
          const inner = (
            <motion.div
              key={act.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative border p-7 transition-all duration-300 group h-full ${
                act.highlight
                  ? 'border-gold/50 hover:border-gold bg-gold/5'
                  : 'border-gold/20 hover:border-gold/50'
              }`}
            >
              <span className={`text-[10px] tracking-widest px-2 py-1 border mb-4 inline-block ${
                act.highlight
                  ? 'border-gold text-gold'
                  : 'border-gold/30 text-gold/50'
              }`}>
                {act.tag}
              </span>
              <h3 className="text-cream font-semibold text-lg mb-3 group-hover:text-gold transition-colors duration-300">
                {act.title}
              </h3>
              <p className="text-cream/50 text-sm leading-relaxed">{act.description}</p>
              {act.link && (
                <p className="text-gold text-xs tracking-widest mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  VIEW DETAILS →
                </p>
              )}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold group-hover:w-full transition-all duration-500" />
            </motion.div>
          )

          return act.link ? (
            <Link key={act.title} to={act.link} className="block">
              {inner}
            </Link>
          ) : (
            <div key={act.title}>{inner}</div>
          )
        })}
      </div>

      {/* MATSURI BUILDER — full width */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative mt-6 border border-gold/30 p-8 group hover:border-gold/60 transition-all duration-300 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: 'radial-gradient(ellipse at left, rgba(201,168,76,0.05) 0%, transparent 70%)' }}
        />

        <span className="absolute top-4 right-4 text-[10px] tracking-widest border border-crimson text-crimson px-2 py-1">
          COMING SOON
        </span>

        <div className="relative z-10 md:flex md:items-start md:gap-10">
          <div className="mb-6 md:mb-0 md:flex-1">
            <span className="text-[10px] tracking-widest border border-gold/30 text-gold/60 px-2 py-1 mb-4 inline-block">
              1-ON-1
            </span>
            <h3 className="text-cream font-semibold text-xl mb-3 group-hover:text-gold transition-colors duration-300">
              MATSURI BUILDER
            </h3>
            <p className="text-cream/50 text-sm leading-relaxed max-w-lg">
              A fully private 1-on-1 program. We design your own online festival from scratch —
              concept, content, slides, and a live debut in front of real NAKAMA.
              Built together, in Japanese.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:w-56 flex-shrink-0">
            {[
              { label: 'OMATURI TALK', desc: 'Small group · $15 / session' },
              { label: 'OMATURI TALK FES', desc: 'Workshop · $20 / session' },
              { label: 'MATSURI BUILDER', desc: '1on1 package · $300〜' },
            ].map((tier) => (
              <div key={tier.label} className="border border-gold/20 px-4 py-3">
                <p className="text-gold text-xs font-semibold tracking-widest mb-1">{tier.label}</p>
                <p className="text-cream/40 text-xs">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold group-hover:w-full transition-all duration-500" />
      </motion.div>
    </section>
  )
}
