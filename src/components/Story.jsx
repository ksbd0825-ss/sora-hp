import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const stats = [
  { number: '100+', label: 'Attendees at ARAWA FES' },
  { number: '4+', label: 'Countries visited' },
  { number: '8+', label: 'Years of Yosakoi' },
]

export default function Story() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-14"
      >
        <p className="text-xs tracking-[0.3em] text-gold mb-3 font-noto">ストーリー</p>
        <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">My Story</h2>
        <div className="section-divider" />
      </motion.div>

      {/* ARAWA FES Video */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-14 relative"
      >
        <video
          src="/arawa-fes.mov"
          autoPlay
          muted
          loop
          playsInline
          className="w-full max-h-[480px] object-cover border border-gold/20"
        />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-navy to-transparent" />
        <div className="absolute top-4 left-4 bg-navy/70 border border-gold/40 px-3 py-1 text-xs tracking-widest text-gold">
          ARAWA FES · TASMANIA 2026
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
        {/* Left: Story narrative */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-5"
        >
          <p className="text-cream/70 leading-relaxed">
            My English wasn't confident. I had no budget. No guarantee anyone would come.
          </p>
          <p className="text-cream/70 leading-relaxed">
            But I built a Japanese festival in Tasmania anyway.
            A taiko team appeared out of nowhere. Local farms joined in. And somehow — people came.
          </p>
          <p className="text-cream/70 leading-relaxed">
            I watched Tasmanians dancing to yosakoi for the first time.
            Different language. Didn't matter.
          </p>
          <p className="text-cream/70 leading-relaxed">
            Every festival I've built has proven the same thing:
            when you jump in, people find you.
            When people find you, something is created.
          </p>
          <p className="text-cream/70 leading-relaxed">
            I want more of that. More connections. More people who share the same energy.
            So I'm building a place where that can happen — online, across borders, every session.
          </p>
        </motion.div>

        {/* Right: Stats + NAKAMA box */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-6"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="border-l-2 border-gold pl-6">
              <div className="text-4xl font-bold text-gold glow-text">{stat.number}</div>
              <div className="text-cream/50 text-sm mt-1">{stat.label}</div>
            </div>
          ))}

          <div className="border border-gold/20 p-5 mt-4">
            <p className="text-xs tracking-widest text-gold mb-3">NAKAMA とは</p>
            <p className="text-cream/60 text-sm leading-relaxed">
              NAKAMA (仲間) means companions, people who share the same journey.
              Those who help build festivals. Those who cross language barriers to connect.
              That's who we are.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Motto + CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border border-gold/20 p-10 text-center"
      >
        <p className="text-xs tracking-[0.3em] text-gold mb-6 font-noto">モットー</p>
        <blockquote className="text-xl md:text-2xl font-semibold text-cream leading-relaxed mb-1">
          "Jump in, and you'll find your people.
        </blockquote>
        <blockquote className="text-xl md:text-2xl font-semibold text-cream leading-relaxed mb-1">
          Find your people, and anything is possible.
        </blockquote>
        <blockquote className="text-xl md:text-2xl font-semibold text-gold leading-relaxed mb-6">
          A festival is where it all begins."
        </blockquote>
        <p className="text-cream/30 text-sm mb-8 font-noto">
          飛び込んでみれば仲間ができる、仲間ができれば夢は叶う。祭りはそのきっかけになる。
        </p>
        <Link
          to="/omaturi"
          className="inline-block px-10 py-4 border border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-300 tracking-widest text-sm glow-gold"
        >
          JOIN OMATURI TALK
        </Link>
      </motion.div>
    </section>
  )
}
