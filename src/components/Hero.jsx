import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              #c9a84c 0px,
              #c9a84c 1px,
              transparent 1px,
              transparent 60px
            )`,
          }}
        />
      </div>

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, #c9a84c 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-6 flex justify-center"
        >
          <img
            src="/images/profile.jpg"
            alt="Sora"
            className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-2 border-gold"
            style={{ boxShadow: '0 0 20px rgba(201,168,76,0.4)' }}
          />
        </motion.div>

        {/* Japanese subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm tracking-[0.3em] text-gold mb-6 font-noto"
        >
          仲間を増やして、祭りを作る
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[7rem] md:text-[10rem] font-bold leading-none tracking-tight glow-text"
          style={{ color: '#f5f0e8' }}
        >
          SORA
        </motion.h1>

        {/* Gold line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-24 h-[2px] bg-gold mx-auto my-6"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-cream/80 mb-4 max-w-2xl mx-auto leading-relaxed"
        >
          Jumping in with curiosity,
          <br />
          uniting people with humor.
        </motion.p>

        {/* Role tags */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-sm tracking-widest text-gold/70 mb-10"
        >
          Japanese Culture Creator &nbsp;|&nbsp; Festival Builder &nbsp;|&nbsp; Yosakoi Dancer
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="https://www.threads.com/@sora.matsuri.jp"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-300 tracking-widest text-sm glow-gold"
          >
            THREADS
          </a>
          <a
            href="https://www.instagram.com/sora.matsuri.jp"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-gold text-navy font-semibold hover:bg-gold/80 transition-all duration-300 tracking-widest text-sm"
          >
            INSTAGRAM
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest text-cream/30">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-[1px] h-8 bg-gradient-to-b from-gold/50 to-transparent"
        />
      </motion.div>
    </section>
  )
}
