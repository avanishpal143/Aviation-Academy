import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './index.css'
import App from './App.tsx'
import AppDesign2 from './AppDesign2.tsx'

/* ─── Design Selector Showcase Homepage ─────────────────── */
function DesignSelector() {
  const [hovering, setHovering] = useState<1 | 2 | null>(null)
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; color: string; dur: number }[]>([])

  // Generate decorative background particles on mount
  useEffect(() => {
    const p = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      color: i % 3 === 0 ? '#C9A14A' : i % 3 === 1 ? '#0EA5E9' : '#e2e8f0',
      dur: Math.random() * 8 + 6,
    }))
    setParticles(p)
  }, [])

  const d1Features = [
    'Luxury editorial typography',
    'Cormorant Garamond serif font',
    'Interactive Eligibility Checker',
    'GSAP Salary Calculator',
    'Boeing Mock Cabin + 5 hotspots',
    'Premium Grooming accordion',
    'Scrolling airline marquee',
    'Luxury WhatsApp concierge',
  ]

  const d2Features = [
    'Airport terminal hero photo',
    'Live departure board animation',
    'Takeoff contrail + 6 waypoints',
    '5-step Career Assessment quiz',
    '3D stacked skill card carousel',
    'Interview Readiness test + score',
    'Animated stat counters on scroll',
    'Student Transformation slider',
  ]

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-6 py-20"
      style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1b35 40%, #081220 100%)' }}
    >
      {/* Ambient background particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full opacity-30"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              background: p.color,
            }}
            animate={{ y: [0, -40, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: p.id * 0.15 }}
          />
        ))}

        {/* Large blurred orbs */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,161,74,0.07) 0%, transparent 70%)', top: '-10%', left: '-10%' }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.07) 0%, transparent 70%)', bottom: '-15%', right: '-10%' }}
        />
      </div>

      {/* Header */}
      <motion.div
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* Brand badge */}
        <div className="inline-flex items-center gap-2.5 border border-white/10 bg-white/5 px-5 py-2 rounded-full mb-8 backdrop-blur-sm">
          <svg viewBox="0 0 16 16" className="w-4 h-4 fill-current text-sky-400">
            <path d="M 2 8 L 6 5 L 10 7 L 14 3 L 14 4 L 10 8 L 6 6 L 2 9 Z" />
          </svg>
          <span className="text-[11px] font-bold tracking-[0.25em] text-white/50 uppercase">Aviation Academy</span>
          <span className="text-[11px] font-bold tracking-[0.25em] text-sky-400 uppercase">Design Showcase</span>
        </div>

        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight tracking-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Choose Your
          <br />
          <span className="relative inline-block">
            <span
              className="relative z-10"
              style={{ background: 'linear-gradient(90deg, #C9A14A, #0EA5E9, #C9A14A)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200%' }}
            >
              Design Experience
            </span>
          </span>
        </h1>

        <p className="text-white/40 mt-5 text-lg font-light max-w-xl mx-auto leading-relaxed">
          Two completely different homepage concepts — one luxury editorial, one modern tech center. Both are fully interactive.
        </p>
      </motion.div>

      {/* Design Cards */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl w-full">

        {/* ─── Card: Design 1 ─── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          onHoverStart={() => setHovering(1)}
          onHoverEnd={() => setHovering(null)}
          className="relative group"
        >
          <Link to="/design1" className="block">
            <motion.div
              animate={{ scale: hovering === 1 ? 1.02 : 1, y: hovering === 1 ? -4 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="rounded-3xl overflow-hidden border"
              style={{
                borderColor: hovering === 1 ? 'rgba(201,161,74,0.5)' : 'rgba(255,255,255,0.06)',
                background: 'linear-gradient(160deg, rgba(23,60,114,0.95) 0%, rgba(15,42,82,0.98) 100%)',
                boxShadow: hovering === 1 ? '0 30px 80px rgba(201,161,74,0.15), 0 0 0 1px rgba(201,161,74,0.2)' : '0 10px 40px rgba(0,0,0,0.4)',
              }}
            >
              {/* Visual preview area */}
              <div className="relative h-52 overflow-hidden px-8 pt-8 pb-0 flex items-end justify-center"
                style={{ background: 'linear-gradient(180deg, rgba(23,60,114,0.3) 0%, rgba(23,60,114,0.0) 100%)' }}>

                {/* Mock UI preview */}
                <div className="w-full max-w-sm space-y-3 mb-0">
                  {/* Mock nav */}
                  <div className="flex items-center justify-between px-4 py-2.5 rounded-xl backdrop-blur-sm" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(201,161,74,0.15)' }}>
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full" style={{ background: 'rgba(201,161,74,0.3)' }} />
                      <div className="h-2 w-16 rounded" style={{ background: 'rgba(255,255,255,0.15)' }} />
                    </div>
                    <div className="h-2 w-20 rounded" style={{ background: 'rgba(201,161,74,0.4)' }} />
                  </div>

                  {/* Mock hero headline */}
                  <div className="px-4 pt-2 space-y-2">
                    <div className="h-3 w-28 rounded" style={{ background: 'rgba(201,161,74,0.3)' }} />
                    <div className="h-6 w-48 rounded-lg" style={{ background: 'rgba(255,255,255,0.12)' }} />
                    <div className="h-5 w-36 rounded-lg" style={{ background: 'rgba(201,161,74,0.5)' }} />
                    <div className="h-2.5 w-full rounded" style={{ background: 'rgba(255,255,255,0.06)' }} />
                    <div className="flex gap-2 pt-1">
                      <div className="h-7 w-28 rounded-full" style={{ background: 'linear-gradient(135deg, rgba(201,161,74,0.8), rgba(180,140,40,0.6))' }} />
                      <div className="h-7 w-28 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.15)', background: 'transparent' }} />
                    </div>
                  </div>
                </div>

                {/* Fade to card body */}
                <div className="absolute inset-x-0 bottom-0 h-12" style={{ background: 'linear-gradient(to top, rgba(15,42,82,0.98), transparent)' }} />
              </div>

              {/* Card body */}
              <div className="px-8 pb-8 pt-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {['Luxury', 'Editorial', 'Navy & Gold', 'Serif Font'].map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full" style={{ background: 'rgba(201,161,74,0.12)', color: '#C9A14A', border: '1px solid rgba(201,161,74,0.2)' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-2xl font-black text-white mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Design 1
                </h2>
                <p className="font-light text-base mb-1" style={{ color: '#C9A14A', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '1.1rem' }}>
                  Aero Luxe Prep Academy
                </p>
                <p className="text-white/40 text-sm mb-6 font-light">
                  Inspired by Emirates, Qatar Airways & Singapore Airlines. Luxury editorial design with gold accents.
                </p>

                {/* Feature list */}
                <div className="space-y-2 mb-8">
                  {d1Features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(201,161,74,0.15)' }}>
                        <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" fill="#C9A14A">
                          <path d="M2 5 L4.5 7.5 L8 3" stroke="#C9A14A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                        </svg>
                      </div>
                      <span className="text-white/60 text-xs font-medium">{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.div
                  animate={{ scale: hovering === 1 ? 1.02 : 1 }}
                  className="w-full font-black text-sm uppercase tracking-widest py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all cursor-pointer"
                  style={{
                    background: hovering === 1 ? 'linear-gradient(135deg, #C9A14A, #E6C687)' : 'linear-gradient(135deg, rgba(201,161,74,0.25), rgba(201,161,74,0.15))',
                    color: hovering === 1 ? '#0a0f1e' : '#C9A14A',
                    border: '1px solid rgba(201,161,74,0.35)',
                  }}
                >
                  <span>Open Design 1</span>
                  <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* ─── Card: Design 2 ─── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
          onHoverStart={() => setHovering(2)}
          onHoverEnd={() => setHovering(null)}
          className="relative group"
        >
          <Link to="/design2" className="block">
            <motion.div
              animate={{ scale: hovering === 2 ? 1.02 : 1, y: hovering === 2 ? -4 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="rounded-3xl overflow-hidden border"
              style={{
                borderColor: hovering === 2 ? 'rgba(14,165,233,0.5)' : 'rgba(255,255,255,0.06)',
                background: 'linear-gradient(160deg, rgba(15,23,42,0.98) 0%, rgba(8,18,40,0.98) 100%)',
                boxShadow: hovering === 2 ? '0 30px 80px rgba(14,165,233,0.12), 0 0 0 1px rgba(14,165,233,0.2)' : '0 10px 40px rgba(0,0,0,0.4)',
              }}
            >
              {/* Visual preview area */}
              <div className="relative h-52 overflow-hidden px-8 pt-8 pb-0 flex items-end justify-center"
                style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.08) 0%, transparent 100%)' }}>

                {/* Mock departure board UI */}
                <div className="w-full max-w-sm space-y-2 mb-0">
                  <div className="rounded-xl overflow-hidden" style={{ background: 'rgba(10,20,50,0.9)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    {/* Board header */}
                    <div className="px-4 py-2 flex items-center gap-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(14,165,233,0.08)' }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                      <div className="h-1.5 w-24 rounded" style={{ background: 'rgba(14,165,233,0.4)' }} />
                    </div>
                    {/* Board rows */}
                    {[
                      { gate: 'A01', color: 'rgba(14,165,233,0.15)', statusColor: '#4ade80' },
                      { gate: 'B14', color: 'transparent', statusColor: '#0ea5e9' },
                      { gate: 'C07', color: 'transparent', statusColor: '#0ea5e9' },
                    ].map(row => (
                      <div key={row.gate} className="px-4 py-2.5 grid grid-cols-4 gap-2" style={{ background: row.color, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <div className="h-2 w-8 rounded font-mono" style={{ background: '#F97316', opacity: 0.8 }} />
                        <div className="h-2 w-16 rounded col-span-2" style={{ background: 'rgba(255,255,255,0.25)' }} />
                        <div className="h-2 w-10 rounded" style={{ background: row.statusColor, opacity: 0.6 }} />
                      </div>
                    ))}
                  </div>

                  {/* Mock contrail path */}
                  <div className="px-3 py-3">
                    <svg viewBox="0 0 200 30" className="w-full h-8">
                      <path d="M 5 25 Q 60 15 100 10 Q 150 5 195 2" stroke="rgba(14,165,233,0.4)" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
                      {[20, 55, 90, 130, 165, 193].map((x, idx) => (
                        <circle key={idx} cx={x} cy={25 - idx * 3.5} r="3" fill="#0ea5e9" opacity="0.8" />
                      ))}
                      <text x="190" y="4" fill="#F97316" fontSize="8">✈</text>
                    </svg>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-12" style={{ background: 'linear-gradient(to top, rgba(8,18,40,0.98), transparent)' }} />
              </div>

              {/* Card body */}
              <div className="px-8 pb-8 pt-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {['Modern', 'Airport', 'Sky Blue', 'Orange Accent'].map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full" style={{ background: 'rgba(14,165,233,0.1)', color: '#0EA5E9', border: '1px solid rgba(14,165,233,0.2)' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-2xl font-black text-white mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Design 2
                </h2>
                <p className="font-black text-base mb-1" style={{ color: '#0EA5E9', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}>
                  SkyTrack Aviation Academy
                </p>
                <p className="text-white/40 text-sm mb-6 font-light">
                  Inspired by CAE, Airbus Training, Apple & Linear. Modern tech-center with dark sleek aesthetic.
                </p>

                {/* Feature list */}
                <div className="space-y-2 mb-8">
                  {d2Features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(14,165,233,0.12)' }}>
                        <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" fill="#0EA5E9">
                          <path d="M2 5 L4.5 7.5 L8 3" stroke="#0EA5E9" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                        </svg>
                      </div>
                      <span className="text-white/60 text-xs font-medium">{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.div
                  animate={{ scale: hovering === 2 ? 1.02 : 1 }}
                  className="w-full font-black text-sm uppercase tracking-widest py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all cursor-pointer"
                  style={{
                    background: hovering === 2 ? 'linear-gradient(135deg, #0EA5E9, #38BDF8)' : 'linear-gradient(135deg, rgba(14,165,233,0.2), rgba(14,165,233,0.12))',
                    color: hovering === 2 ? '#0a0f1e' : '#0EA5E9',
                    border: '1px solid rgba(14,165,233,0.3)',
                  }}
                >
                  <span>Open Design 2</span>
                  <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          </Link>
        </motion.div>
      </div>

      {/* Bottom badge */}
      <motion.div
        className="relative z-10 mt-14 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        <p className="text-white/20 text-xs font-light tracking-widest uppercase">
          React · Vite · TailwindCSS v4 · Framer Motion · GSAP · TypeScript
        </p>
        <div className="flex items-center justify-center gap-3 mt-3">
          <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(201,161,74,0.3))' }} />
          <span className="text-white/15 text-[10px] tracking-widest">PREMIUM AVIATION DESIGNS</span>
          <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(14,165,233,0.3))' }} />
        </div>
      </motion.div>
    </div>
  )
}

/* ─── App Root ───────────────────────────────────────────── */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DesignSelector />} />
        <Route path="/design1" element={<App />} />
        <Route path="/design2" element={<AppDesign2 />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
