import { motion } from 'framer-motion'

export default function Connect() {
  return (
    <section className="py-24 px-6 text-center relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #c9a84c 0%, transparent 70%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <p className="text-xs tracking-[0.3em] text-gold mb-3 font-noto">つながる</p>
        <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">Join the NAKAMA</h2>
        <div className="section-divider" />

        <p className="text-cream/50 text-base leading-relaxed mb-10 max-w-md mx-auto">
          Want to build a festival together?
          Or just curious about Japanese culture?
          Either way — let's connect.
        </p>

        {/* OMATURI TALK tiers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-left">
          {[
            {
              tag: 'TALK',
              name: 'OMATURI TALK',
              desc: 'Small group online sessions. Talk Japanese culture like it\'s a festival.',
              detail: '3–4 people · $15 · 60 min',
            },
            {
              tag: 'WORKSHOP',
              name: 'OMATURI TALK FES',
              desc: 'A bigger festival session. Workshops, culture battles, and real NAKAMA energy.',
              detail: '5–6 people · $20 · 90 min',
            },
            {
              tag: '1-ON-1',
              name: 'MATSURI BUILDER',
              desc: 'Private 1-on-1. We build your own online festival from scratch, together.',
              detail: '1on1 · 4 sessions · $300〜',
            },
          ].map((tier) => (
            <div key={tier.name} className="border border-gold/20 p-5 hover:border-gold/50 transition-all duration-300 group">
              <span className="text-[10px] tracking-widest border border-gold/30 text-gold/60 px-2 py-1 mb-3 inline-block">
                {tier.tag}
              </span>
              <p className="text-gold text-xs tracking-widest mb-2 font-semibold mt-3">{tier.name}</p>
              <p className="text-cream/50 text-xs leading-relaxed mb-3">{tier.desc}</p>
              <p className="text-cream/30 text-[10px] tracking-widest">{tier.detail}</p>
            </div>
          ))}
        </div>

        <p className="text-cream/40 text-sm mb-6">
          DM me on Instagram or Threads to grab your spot — seats are limited.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://www.threads.com/@sora.matsuri.jp"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 border border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-300 tracking-widest text-sm glow-gold"
          >
            THREADS
          </a>
          <a
            href="https://www.instagram.com/sora.matsuri.jp"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-gold text-navy font-semibold hover:bg-gold/80 transition-all duration-300 tracking-widest text-sm"
          >
            INSTAGRAM
          </a>
        </div>

        <p className="text-cream/30 text-xs tracking-widest">
          仲間を増やして、祭りを作る。
        </p>
      </motion.div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-gold/10">
        <p className="text-cream/20 text-xs">© 2026 Sora · sora.matsuri.jp</p>
      </div>
    </section>
  )
}
