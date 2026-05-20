import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const benefits = [
  {
    number: '01',
    title: 'Small group. Real conversation.',
    desc: '3 to 4 people max. Every participant actually speaks — no one gets left behind. It feels like a gathering, not a class.',
  },
  {
    number: '02',
    title: 'Language level doesn\'t matter.',
    desc: 'AI live-translation captions run throughout the session. Whether your Japanese is beginner or advanced, you\'re in.',
  },
  {
    number: '03',
    title: 'Every session is different.',
    desc: 'Each OMATURI has its own theme — summer festival, yosakoi, Japanese humor, izakaya culture. You never see the same session twice.',
  },
  {
    number: '04',
    title: 'You leave with something.',
    desc: 'After each session, a full summary of what was discussed — phrases, stories, moments — lands in your inbox. A souvenir from the festival.',
  },
]

const tiers = [
  {
    tag: 'TALK',
    name: 'OMATURI TALK',
    price: '$15',
    unit: '/ session',
    detail: '3–4 people · 60 min · Monthly × 2',
    desc: 'The core experience. Small group, themed conversation, Japanese culture explored through real stories.',
  },
  {
    tag: 'WORKSHOP',
    name: 'OMATURI TALK FES',
    price: '$20',
    unit: '/ session',
    detail: '5–6 people · 90 min · When Builder is ready',
    desc: 'A bigger festival. Workshops, culture battles, and a special guest who built something with Sora.',
    highlight: true,
  },
  {
    tag: '1-ON-1',
    name: 'MATSURI BUILDER',
    price: '$300〜',
    unit: '/ package',
    detail: '1on1 · 4 sessions · Debut at FES',
    desc: 'Build your own online festival from scratch with Sora. Concept, content, slides — and a live debut in front of real NAKAMA.',
  },
]

const timeline = [
  { time: '0:00', label: 'Opening', desc: 'Sora shares what\'s happening where he is right now. Icebreaker, no script.' },
  { time: '0:10', label: 'Today\'s Theme', desc: 'The festival theme is announced. One Japanese phrase introduced — something you\'ll actually use.' },
  { time: '0:20', label: 'Festival Talk', desc: 'Everyone joins. Sora asks, you answer, others respond. It flows like a real conversation.' },
  { time: '0:50', label: 'One Word Closing', desc: 'Each person shares the one thing that stuck with them tonight. Then the festival ends.' },
  { time: 'After', label: 'Your Summary Arrives', desc: 'A full recap of today\'s phrases, stories, and moments — sent to your inbox.' },
]

const faqs = [
  {
    q: 'What level of Japanese do I need?',
    a: 'None required. Sessions are conducted mainly in English, with Japanese woven in naturally. Live captions handle the rest. If you know zero Japanese, you\'re still welcome.',
  },
  {
    q: 'Is it a lesson or a conversation?',
    a: 'Neither. It\'s a festival. Sora doesn\'t teach — he facilitates. You\'re not a student, you\'re a participant. The difference matters.',
  },
  {
    q: 'How do I pay?',
    a: 'PayPal or Wise. You\'ll receive payment details after booking. No subscription, no commitment — just a ticket.',
  },
  {
    q: 'Can I join just once?',
    a: 'Yes. Every session is self-contained. That said, most people come back — because it\'s fun, not because they have to.',
  },
]

export default function OmaturiPage() {
  return (
    <div className="min-h-screen bg-navy text-cream">

      {/* Back link */}
      <div className="px-6 pt-8">
        <Link
          to="/"
          className="text-xs tracking-widest text-gold/60 hover:text-gold transition-colors duration-200"
        >
          ← BACK TO SORA.MATSURI.JP
        </Link>
      </div>

      {/* Hero */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs tracking-[0.3em] text-gold mb-4 font-noto">お祭り × 話す</p>
          <h1 className="text-5xl md:text-7xl font-bold text-cream mb-4 glow-text">OMATURI TALK</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto my-6" />
          <p className="text-xl md:text-2xl text-cream/70 mb-4 italic">
            "Every session is a festival."
          </p>
          <p className="text-cream/50 text-sm max-w-md mx-auto leading-relaxed">
            An online gathering where Japanese culture comes alive —
            through stories, laughter, and real conversation.
            No textbooks. No tests. Just people.
          </p>
        </motion.div>
      </section>

      {/* Why OMATURI TALK */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] text-gold mb-3">WHY OMATURI TALK</p>
          <h2 className="text-2xl md:text-3xl font-bold text-cream">What makes it different</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-gold/20 p-6 hover:border-gold/40 transition-all duration-300"
            >
              <p className="text-gold/40 text-xs tracking-widest mb-3">{b.number}</p>
              <h3 className="text-cream font-semibold text-base mb-3">{b.title}</h3>
              <p className="text-cream/50 text-sm leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] text-gold mb-3">THREE WAYS IN</p>
          <h2 className="text-2xl md:text-3xl font-bold text-cream">Choose your festival</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`border p-6 flex flex-col ${
                tier.highlight
                  ? 'border-gold bg-gold/5'
                  : 'border-gold/20'
              }`}
            >
              <span className="text-[10px] tracking-widest border border-gold/30 text-gold/60 px-2 py-1 mb-4 inline-block self-start">
                {tier.tag}
              </span>
              <h3 className="text-cream font-semibold text-sm mb-2">{tier.name}</h3>
              <div className="mb-2">
                <span className="text-3xl font-bold text-gold">{tier.price}</span>
                <span className="text-cream/40 text-xs ml-1">{tier.unit}</span>
              </div>
              <p className="text-cream/30 text-[10px] tracking-widest mb-4">{tier.detail}</p>
              <p className="text-cream/50 text-xs leading-relaxed mt-auto">{tier.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Session Timeline */}
      <section className="py-16 px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] text-gold mb-3">HOW IT FLOWS</p>
          <h2 className="text-2xl md:text-3xl font-bold text-cream">A 60-minute festival</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="space-y-0">
          {timeline.map((step, i) => (
            <motion.div
              key={step.time}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-6 items-start"
            >
              <div className="flex flex-col items-center flex-shrink-0 w-14">
                <div className="text-gold text-xs font-semibold tracking-widest pt-6">{step.time}</div>
                {i < timeline.length - 1 && (
                  <div className="w-[1px] bg-gold/20 flex-1 min-h-10 mt-2" />
                )}
              </div>
              <div className="border-l border-gold/10 pl-6 py-6">
                <p className="text-cream text-sm font-semibold mb-1">{step.label}</p>
                <p className="text-cream/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] text-gold mb-3">FAQ</p>
          <h2 className="text-2xl md:text-3xl font-bold text-cream">Common questions</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-gold/15 p-6"
            >
              <p className="text-cream text-sm font-semibold mb-3">{faq.q}</p>
              <p className="text-cream/50 text-sm leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 px-6 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs tracking-[0.3em] text-gold mb-4 font-noto">参加する</p>
          <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">Ready to join the festival?</h2>
          <div className="w-12 h-[2px] bg-gold mx-auto mb-8" />
          <p className="text-cream/50 text-sm mb-10 leading-relaxed">
            4 seats per session. When they're gone, they're gone.
          </p>

          <a
            href="https://calendly.com/ksbd0825/omaturi-talk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 bg-gold text-navy font-semibold hover:bg-gold/80 transition-all duration-300 tracking-widest text-sm mb-6"
          >
            BOOK YOUR SPOT
          </a>

          <p className="text-cream/30 text-xs mt-6 leading-relaxed">
            Not sure yet?{' '}
            <a
              href="https://www.instagram.com/sora.matsuri.jp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/60 hover:text-gold transition-colors duration-200 underline underline-offset-4"
            >
              DM me on Instagram
            </a>
            {' '}or{' '}
            <a
              href="https://www.threads.com/@sora.matsuri.jp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/60 hover:text-gold transition-colors duration-200 underline underline-offset-4"
            >
              Threads
            </a>
            {' '}first. No pressure.
          </p>
        </motion.div>
      </section>

      {/* Testimonials placeholder */}
      <section className="py-12 px-6 max-w-3xl mx-auto">
        <div className="border border-gold/10 p-8 text-center">
          <p className="text-xs tracking-[0.3em] text-gold/40 mb-3">VOICES FROM THE FESTIVAL</p>
          <p className="text-cream/20 text-sm italic">
            Stories from past NAKAMA — coming after the first session.
          </p>
        </div>
      </section>

      {/* Footer */}
      <div className="py-12 px-6 border-t border-gold/10 text-center">
        <Link
          to="/"
          className="text-xs tracking-widest text-gold/50 hover:text-gold transition-colors duration-200"
        >
          ← BACK TO SORA.MATSURI.JP
        </Link>
        <p className="text-cream/15 text-xs mt-4">© 2026 Sora · OMATURI TALK · 仲間を増やして、祭りを作る</p>
      </div>

    </div>
  )
}
