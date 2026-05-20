import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { locations } from '../data/locations'

export default function GlobeSection() {
  const globeRef = useRef(null)
  const containerRef = useRef(null)
  const [Globe, setGlobe] = useState(null)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    import('react-globe.gl').then((mod) => {
      setGlobe(() => mod.default)
    })
  }, [])

  const points = locations.map((loc) => ({
    ...loc,
    size: 0.6,
    color: '#c9a84c',
  }))

  const rings = locations.map((loc) => ({
    lat: loc.lat,
    lng: loc.lng,
    maxR: 3,
    propagationSpeed: 2,
    repeatPeriod: 1000,
    color: () => `rgba(201, 168, 76, ${Math.random() * 0.5 + 0.2})`,
  }))

  return (
    <section className="relative py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-12"
      >
        <p className="text-xs tracking-[0.3em] text-gold mb-3 font-noto">世界の足跡</p>
        <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">
          Where I've Been
        </h2>
        <div className="section-divider" />
        <p className="text-cream/50 text-sm max-w-md mx-auto">
          Click on a glowing pin to see what happened there.
        </p>
      </motion.div>

      <div ref={containerRef} className="relative flex justify-center items-center">
        {Globe && (
          <Globe
            ref={globeRef}
            width={Math.min(typeof window !== 'undefined' ? window.innerWidth * 0.9 : 800, 700)}
            height={500}
            backgroundColor="rgba(0,0,0,0)"
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
            pointsData={points}
            pointLat="lat"
            pointLng="lng"
            pointColor="color"
            pointRadius="size"
            pointAltitude={0.02}
            pointLabel={(d) => `<div style="color:#c9a84c;font-family:Inter;font-size:13px;background:rgba(13,13,20,0.9);padding:6px 10px;border:1px solid #c9a84c;border-radius:4px;">${d.label}</div>`}
            onPointClick={(point) => setSelected(point)}
            ringsData={rings}
            ringLat="lat"
            ringLng="lng"
            ringMaxRadius="maxR"
            ringPropagationSpeed="propagationSpeed"
            ringRepeatPeriod="repeatPeriod"
            ringColor="color"
            atmosphereColor="#c9a84c"
            atmosphereAltitude={0.15}
          />
        )}

        {/* Selected location card */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-72 bg-navy/90 border border-gold/40 p-5 backdrop-blur-sm"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 text-cream/40 hover:text-cream text-lg leading-none"
              >
                ×
              </button>
              {selected.image && (
                <img
                  src={selected.image}
                  alt={selected.label}
                  className="w-full h-32 object-cover mb-3 rounded-sm"
                />
              )}
              <p className="text-gold text-xs tracking-widest mb-1">{selected.year}</p>
              <h3 className="text-cream font-semibold text-base mb-2">{selected.label}</h3>
              <p className="text-cream/60 text-sm leading-relaxed">{selected.description}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Location list */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
        {locations.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setSelected(loc)}
            className="border border-gold/20 hover:border-gold/60 p-3 text-left transition-all duration-300 group"
          >
            <div className="w-2 h-2 rounded-full bg-gold mb-2 group-hover:glow-gold" />
            <p className="text-cream text-sm font-medium">{loc.label}</p>
            <p className="text-cream/40 text-xs mt-1">{loc.year}</p>
          </button>
        ))}
      </div>
    </section>
  )
}
