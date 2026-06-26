import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import {
  Plane,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  X,
  ArrowRight,
  Star,
  Shield,
  Heart,
  Users,
  Mic,
  Scissors,
  BookOpen,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  ChevronLeft,
  Play
} from 'lucide-react'

/* ─── Types ─────────────────────────────────────────────── */
interface AssessmentAnswer { q: number; choice: string }

/* ─── Departure Board Component ─────────────────────────── */
const destinations = ['Cabin Crew', 'Ground Staff', 'Airport Operations', 'Customer Service', 'Air Hostess', 'Cargo Handler']

function DepartureBoard() {
  const [current, setCurrent] = useState(0)
  const [flipping, setFlipping] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setFlipping(true)
      setTimeout(() => {
        setCurrent(p => (p + 1) % destinations.length)
        setFlipping(false)
      }, 300)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  const flights = [
    { gate: 'A01', dest: destinations[current], time: '06:30', status: 'BOARDING' },
    { gate: 'B14', dest: 'Ground Staff', time: '08:15', status: 'ON TIME' },
    { gate: 'C07', dest: 'Airport Ops', time: '09:45', status: 'ON TIME' },
    { gate: 'D22', dest: 'Cargo Ops', time: '11:00', status: 'SCHEDULED' },
  ]

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl" style={{ background: 'rgba(10,20,50,0.92)', backdropFilter: 'blur(16px)' }}>
      {/* Board Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10" style={{ background: 'rgba(14,165,233,0.15)' }}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold tracking-[0.2em] text-sky-300 uppercase">SkyTrack Academy — Departures</span>
        </div>
        <span className="text-[10px] text-white/40 font-mono tabular-nums">
          {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-4 px-5 py-2 border-b border-white/5">
        {['GATE', 'DESTINATION', 'TIME', 'STATUS'].map(h => (
          <span key={h} className="text-[9px] font-bold tracking-[0.15em] text-white/30 uppercase">{h}</span>
        ))}
      </div>

      {/* Flight rows */}
      {flights.map((f, i) => (
        <div
          key={f.gate}
          className={`grid grid-cols-4 px-5 py-3 border-b border-white/5 transition-all duration-300 ${i === 0 ? 'bg-sky-500/10' : 'hover:bg-white/3'}`}
        >
          <span className="text-xs font-bold text-orange-400 font-mono">{f.gate}</span>
          <span className={`text-xs font-semibold transition-all duration-300 ${i === 0 ? (flipping ? 'opacity-0 blur-sm' : 'text-white opacity-100') : 'text-white/70'}`}>
            {i === 0 ? destinations[current] : f.dest}
          </span>
          <span className="text-xs text-white/50 font-mono tabular-nums">{f.time}</span>
          <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded w-fit ${
            f.status === 'BOARDING'
              ? 'bg-emerald-500/20 text-emerald-400'
              : f.status === 'ON TIME'
              ? 'bg-sky-500/20 text-sky-400'
              : 'bg-white/10 text-white/40'
          }`}>{f.status}</span>
        </div>
      ))}
    </div>
  )
}

/* ─── Contrail Waypoint SVG ─────────────────────────────── */
function ContrailPath({ visible }: { visible: boolean }) {
  const waypoints = [
    { x: 15, y: 85, label: 'Admission', icon: '📋' },
    { x: 30, y: 68, label: 'Training', icon: '📚' },
    { x: 48, y: 52, label: 'Grooming', icon: '✂️' },
    { x: 66, y: 38, label: 'Interview', icon: '🎙️' },
    { x: 82, y: 25, label: 'Placement', icon: '🏆' },
    { x: 94, y: 14, label: 'Career', icon: '✈️' },
  ]

  return (
    <div className="relative w-full h-40 mt-8">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Dashed contrail path */}
        <motion.path
          d="M 10 90 Q 35 70 50 55 Q 65 40 90 10"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="0.8"
          strokeDasharray="3 2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: visible ? 1 : 0 }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
        />
        {/* Solid glow contrail */}
        <motion.path
          d="M 10 90 Q 35 70 50 55 Q 65 40 90 10"
          fill="none"
          stroke="rgba(14,165,233,0.6)"
          strokeWidth="0.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: visible ? 1 : 0 }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
          style={{ filter: 'blur(1px)' }}
        />
      </svg>

      {/* Waypoint dots */}
      {waypoints.map((wp, i) => (
        <motion.div
          key={wp.label}
          className="absolute flex flex-col items-center"
          style={{ left: `${wp.x}%`, top: `${wp.y}%`, transform: 'translate(-50%, -50%)' }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0 }}
          transition={{ duration: 0.4, delay: 0.5 + i * 0.28, type: 'spring', stiffness: 200 }}
        >
          <div className="w-7 h-7 rounded-full bg-sky-500 border-2 border-white flex items-center justify-center text-xs shadow-lg shadow-sky-500/50">
            <span className="text-[10px]">{wp.icon}</span>
          </div>
          <span className="text-[9px] font-bold text-white/80 mt-1 whitespace-nowrap tracking-wider">{wp.label}</span>
        </motion.div>
      ))}

      {/* Animated plane at start */}
      <motion.div
        className="absolute"
        style={{ left: '10%', top: '90%', transform: 'translate(-50%, -50%) rotate(-35deg)' }}
        animate={visible ? { left: '94%', top: '14%' } : {}}
        transition={{ duration: 2.5, ease: 'easeInOut', delay: 0.2 }}
      >
        <Plane className="w-5 h-5 text-orange-400 drop-shadow-lg" style={{ filter: 'drop-shadow(0 0 6px rgba(251,146,60,0.8))' }} />
      </motion.div>
    </div>
  )
}

/* ─── Stat Counter ─────────────────────────────────────── */
function StatCounter({ target, suffix, label }: { target: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const obj = { value: 0 }
        gsap.to(obj, {
          value: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => setCount(Math.round(obj.value))
        })
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-black text-sky-400 tabular-nums">
        {count.toLocaleString('en-IN')}{suffix}
      </div>
      <div className="text-sm text-slate-400 mt-1 font-medium">{label}</div>
    </div>
  )
}

/* ─── Scroll Reveal Wrapper ─────────────────────────────── */
function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  )
}

/* ─── Main Component ────────────────────────────────────── */
export default function AppDesign2() {
  const [chatOpen, setChatOpen] = useState(false)
  const [heroVisible, setHeroVisible] = useState(false)
  const [navScrolled, setNavScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [activeSkill, setActiveSkill] = useState(0)
  const [, setGalleryIndex] = useState(0)
  const [transformStage, setTransformStage] = useState<'before' | 'during' | 'after'>('before')

  // Assessment quiz state
  const [assessStep, setAssessStep] = useState(0)
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([])
  const [assessResult, setAssessResult] = useState<null | { score: number; tier: string; desc: string }>(null)

  // Interview readiness quiz state
  const [interviewQ, setInterviewQ] = useState(0)
  const [interviewScore, setInterviewScore] = useState(0)
  const [interviewDone, setInterviewDone] = useState(false)

  const heroRef = useRef<HTMLDivElement>(null)
  const sunRef = useRef<HTMLDivElement>(null)

  // Scroll-based nav styling
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Hero mount animation
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 400)
    return () => clearTimeout(t)
  }, [])

  // Subtle sun ray rotation
  useEffect(() => {
    if (sunRef.current) {
      gsap.to(sunRef.current, { rotation: 360, duration: 80, ease: 'none', repeat: -1 })
    }
  }, [])

  /* ── Assessment Logic ── */
  const assessQuestions = [
    { q: 'What is your highest education qualification?', opts: ['Below 10th', '10+2 / HSC', 'Graduate', 'Post Graduate'] },
    { q: 'How would you rate your English communication?', opts: ['Very Basic', 'Conversational', 'Fluent', 'Native-level'] },
    { q: 'What is your current physical fitness level?', opts: ['Not active', 'Occasionally active', 'Regularly active', 'Very fit'] },
    { q: 'Do you hold a valid passport?', opts: ['No, not applied', 'Applied / pending', 'Yes, valid 1-3 yrs', 'Yes, valid 5+ yrs'] },
    { q: 'How confident are you in group discussions?', opts: ['Very nervous', 'Somewhat nervous', 'Comfortable', 'Very confident'] },
  ]

  const handleAssessAnswer = (choice: string) => {
    const newAnswers = [...answers, { q: assessStep, choice }]
    setAnswers(newAnswers)
    if (assessStep < assessQuestions.length - 1) {
      setAssessStep(p => p + 1)
    } else {
      const total = newAnswers.reduce((acc, a) => acc + assessQuestions[a.q].opts.indexOf(a.choice), 0)
      const max = assessQuestions.length * 3
      const pct = Math.round((total / max) * 100)
      let tier = '', desc = ''
      if (pct >= 75) { tier = 'International Fast-Track'; desc = 'You are an elite candidate ready for direct international airline assessment prep.' }
      else if (pct >= 50) { tier = 'Domestic Ready'; desc = 'Strong foundation! Focus on advanced communication and interview training for domestic placements.' }
      else if (pct >= 25) { tier = 'Grooming Required'; desc = 'Great potential. Our 6-month program will systematically bridge your skill gaps.' }
      else { tier = 'Foundation Program'; desc = 'Everyone starts somewhere. Our foundation track will build you from ground up.' }
      setAssessResult({ score: pct, tier, desc })
    }
  }

  /* ── Interview Readiness ── */
  const interviewQuestions = [
    { q: 'Tell me about yourself.', opts: ['I don\'t know how', 'Basic introduction only', 'Structured 2-min answer', 'Polished, confident answer'], correct: 3 },
    { q: 'Why do you want to be cabin crew?', opts: ['I love travelling', 'I want a good salary', 'Passion + career goals', 'Inspiring personal story'], correct: 3 },
    { q: 'How do you handle a rude passenger?', opts: ['Argue back', 'Ignore them', 'Report to senior', 'De-escalate calmly'], correct: 3 },
    { q: 'Can you work flexible shifts including nights?', opts: ['No, I prefer day shifts', 'Maybe occasionally', 'Yes, with scheduling', 'Yes, I\'m fully flexible'], correct: 3 },
  ]

  const handleInterviewAnswer = (optIndex: number) => {
    const correct = interviewQuestions[interviewQ].correct === optIndex
    if (correct) setInterviewScore(p => p + 1)
    if (interviewQ < interviewQuestions.length - 1) {
      setInterviewQ(p => p + 1)
    } else {
      setInterviewDone(true)
    }
  }

  /* ── Data ── */
  const skills = [
    { icon: Scissors, title: 'Professional Grooming', color: 'from-pink-500 to-rose-600', desc: 'Airline-standard makeup, hair styling, uniform deportment, and physical presentation for 5-star carriers.' },
    { icon: Mic, title: 'Communication & Voice', color: 'from-sky-500 to-blue-600', desc: 'English fluency, voice modulation, accent neutralization, PA announcement training, and vocabulary building.' },
    { icon: Shield, title: 'Aircraft Safety Training', color: 'from-slate-600 to-slate-800', desc: 'Emergency procedures, evacuation protocols, fire suppression, decompression response, and door operations.' },
    { icon: Heart, title: 'Aviation First Aid', color: 'from-red-500 to-rose-700', desc: 'CPR certification, AED usage, medical onboard emergencies, childbirth protocols, and oxygen administration.' },
    { icon: Users, title: 'Passenger Handling', color: 'from-violet-500 to-purple-700', desc: 'Conflict resolution, special needs handling, VIP service, food allergies, and behavioral de-escalation.' },
    { icon: BookOpen, title: 'Airline Interview Prep', color: 'from-amber-500 to-orange-600', desc: 'Mock interviews, GD rounds, situational questions, body language coaching, and panel confidence drills.' },
  ]

  const trainingGallery = [
    { label: 'State-of-Art Classrooms', desc: 'Smart boards, digital curriculum, 32-seat air-conditioned rooms', bg: 'from-sky-900 to-blue-950' },
    { label: 'Mock Aircraft Cabin', desc: 'Full-size Boeing 737 cabin replica for practical training', bg: 'from-slate-800 to-slate-900' },
    { label: 'Grooming & Styling Suite', desc: 'Professional salon chairs, vanity mirrors, makeup labs', bg: 'from-rose-900 to-pink-950' },
    { label: 'Communication Lab', desc: 'Soundproofed recording rooms, accent trainers, listening stations', bg: 'from-indigo-900 to-violet-950' },
    { label: 'Interview Simulation Room', desc: 'Camera-equipped mock interview panels with feedback screens', bg: 'from-emerald-900 to-teal-950' },
    { label: 'Library & Resource Center', desc: 'Airline handbooks, digital courses, exam preparation materials', bg: 'from-amber-900 to-orange-950' },
  ]

  const trainers = [
    { img: '/trainer1.png', name: 'Capt. Marcus Evans', role: 'Chief Safety Instructor', exp: '18 Years | Ex-IndiGo / Air India', badge: '12,000+ Flight Hours' },
    { img: '/trainer2.png', name: 'Ms. Shruti Mehta', role: 'Cabin Crew & Grooming Head', exp: '12 Years | Ex-Emirates Trainer', badge: '1,500 Students Placed' },
    { img: null, name: 'Mr. Arun Sharma', role: 'Communication & Interview Lead', exp: '10 Years | Corporate Trainer', badge: 'IELTS Certified Expert' },
  ]

  const faqs = [
    { q: 'What is the minimum age requirement to enroll?', a: 'The minimum age is 17 years. For international airline preparation, candidates must be 18-27 years old during the application stage.' },
    { q: 'Is a passport required before joining?', a: 'No passport is needed to join the academy. However, we guide all students in applying for their passport early during the training period.' },
    { q: 'What is the course duration?', a: 'Our flagship Cabin Crew Preparation Program is 6 months. Specialized tracks like grooming or interview coaching can be 4-8 weeks.' },
    { q: 'Do you guarantee placement?', a: 'We provide direct placement assistance with 96% of our graduates placed within 3 months of completing the course. We hold on-campus recruitment drives.' },
    { q: 'Is accommodation available for outstation students?', a: 'Yes, we have tie-ups with affordable hostels and PGs near our campuses in Mumbai, Delhi, and Bangalore.' },
  ]

  const recruitSteps = [
    { step: '01', title: 'Online Application', desc: 'Airline posts opening. Candidates apply via career portal with photo, CV, and documentation.' },
    { step: '02', title: 'CV Screening', desc: 'HR team filters candidates based on age, height, education, and visual appearance parameters.' },
    { step: '03', title: 'Open Day Assessment', desc: 'Group discussion, walk assessment, body language review, and initial English screening round.' },
    { step: '04', title: 'Final Panel Interview', desc: 'Face-to-face interview with cabin crew managers, situational questions, and service demonstrations.' },
    { step: '05', title: 'Medical Clearance', desc: 'Comprehensive medical fitness test, vision test, weight-height BMI assessment, and background check.' },
    { step: '06', title: 'Wings & Joining', desc: 'Offer letter, training commencement, uniform allocation, and base posting at the airline.' },
  ]

  const scoreColor = (score: number) => score >= 75 ? 'text-emerald-400' : score >= 50 ? 'text-sky-400' : score >= 25 ? 'text-amber-400' : 'text-red-400'
  const readinessPercent = interviewDone ? Math.round((interviewScore / interviewQuestions.length) * 100) : 0

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans overflow-x-hidden" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* ═══════════════════════ NAV ═══════════════════════ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navScrolled ? 'bg-white/95 backdrop-blur-lg shadow-sm border-b border-slate-100' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/design2" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center shadow-md shadow-sky-500/30">
              <Plane className="w-4 h-4 text-white transform -rotate-45" />
            </div>
            <span className={`font-black text-xl tracking-tight ${navScrolled ? 'text-slate-900' : 'text-white'}`}>
              Sky<span className="text-sky-400">Track</span>
            </span>
          </a>

          <div className={`hidden md:flex items-center gap-8 text-[11px] font-semibold uppercase tracking-widest ${navScrolled ? 'text-slate-600' : 'text-white/80'}`}>
            <a href="#assessment" className="hover:text-sky-500 transition-colors">Assessment</a>
            <a href="#skills" className="hover:text-sky-500 transition-colors">Skills</a>
            <a href="#trainers" className="hover:text-sky-500 transition-colors">Trainers</a>
            <a href="#placement" className="hover:text-sky-500 transition-colors">Placement</a>
            <a href="#faq" className="hover:text-sky-500 transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-3">
            <a href="/design1" className={`text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${navScrolled ? 'text-slate-400 hover:text-slate-700' : 'text-white/50 hover:text-white'}`}>
              ← Design 1
            </a>
            <a href="#cta" className="bg-orange-500 hover:bg-orange-600 text-white text-[11px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md shadow-orange-500/25 transition-all hover:scale-105">
              Apply Now
            </a>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">

        {/* Terminal background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/airport_terminal.png"
            alt="Airport Terminal"
            className="w-full h-full object-cover"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-950/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-900/30" />

          {/* Sunlight ray effect */}
          <div
            ref={sunRef}
            className="absolute top-0 right-1/3 w-[600px] h-[600px] pointer-events-none opacity-10"
            style={{ background: 'conic-gradient(from 0deg, transparent 0deg, rgba(255,200,50,0.4) 10deg, transparent 20deg, transparent 180deg, rgba(255,200,50,0.3) 190deg, transparent 200deg)' }}
          />
        </div>

        {/* Floating boarding passes */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute hidden lg:flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2.5 pointer-events-none"
            style={{
              top: `${15 + i * 20}%`,
              right: `${8 + (i % 2) * 5}%`,
              zIndex: 1
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
          >
            <Plane className="w-3 h-3 text-sky-400 -rotate-45" />
            <span className="text-[10px] font-mono text-white/60">BOM → {['DXB', 'SIN', 'DOH', 'LHR'][i]}</span>
          </motion.div>
        ))}

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full pt-28">

          {/* Left */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: heroVisible ? 1 : 0, y: heroVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 bg-sky-500/15 border border-sky-500/25 px-4 py-1.5 rounded-full mb-6">
                <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.2em] text-sky-300 uppercase">India's #1 Aviation Training Center</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.0] tracking-tight">
                Your Journey
                <br />
                <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                  to the Sky
                </span>
                <br />
                Starts Here.
              </h1>
            </motion.div>

            <motion.p
              className="text-slate-300 text-lg font-light leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: heroVisible ? 1 : 0, y: heroVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Professional aviation training with real-world simulator drills, mock cabin sessions, and direct airline placement partnerships.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: heroVisible ? 1 : 0, y: heroVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <a href="#cta" className="group bg-orange-500 hover:bg-orange-400 text-white font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-xl shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2 transition-all hover:scale-105 hover:shadow-orange-500/50">
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#assessment" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all">
                <Play className="w-4 h-4" />
                <span>Free Assessment</span>
              </a>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: heroVisible ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {[
                { val: '96%', label: 'Placement Rate' },
                { val: '2,100+', label: 'Alumni Hired' },
                { val: '6 Mo', label: 'Program Length' },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-2xl font-black text-sky-400">{s.val}</div>
                  <div className="text-[11px] text-slate-400 font-medium mt-0.5 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Departure Board */}
          <motion.div
            className="lg:col-span-6 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: heroVisible ? 1 : 0, x: heroVisible ? 0 : 30 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <DepartureBoard />

            {/* Contrail animation */}
            <ContrailPath visible={heroVisible} />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 text-white/30" />
        </motion.div>
      </section>

      {/* ═══════════════ SECTION 2: Career Assessment ══════════════ */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden" id="assessment">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.08),transparent_60%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 px-4 py-1.5 rounded-full mb-5">
              <BarChart3 className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-sky-400 uppercase">Career Intelligence</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight tracking-tight">Interactive Career Assessment</h2>
            <p className="text-slate-400 mt-4 text-base font-light leading-relaxed">Answer 5 quick questions. Get your personalized aviation career roadmap instantly.</p>
          </Reveal>

          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              {!assessResult ? (
                <motion.div
                  key={`q-${assessStep}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 md:p-12"
                >
                  {/* Progress */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Question {assessStep + 1} / {assessQuestions.length}</span>
                    <div className="flex gap-1.5">
                      {assessQuestions.map((_, i) => (
                        <div key={i} className={`h-1 w-8 rounded-full transition-all duration-500 ${i <= assessStep ? 'bg-sky-500' : 'bg-slate-700'}`} />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-8 leading-snug">{assessQuestions[assessStep].q}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {assessQuestions[assessStep].opts.map((opt, i) => (
                      <button
                        key={opt}
                        onClick={() => handleAssessAnswer(opt)}
                        className="group text-left p-5 rounded-2xl border border-slate-700 bg-slate-800/50 hover:border-sky-500 hover:bg-sky-500/10 transition-all duration-200"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full border-2 border-slate-600 group-hover:border-sky-400 flex items-center justify-center text-[10px] font-mono text-slate-500 group-hover:text-sky-400 transition-colors shrink-0">
                            {String.fromCharCode(65 + i)}
                          </span>
                          <span className="text-sm text-slate-300 group-hover:text-white transition-colors font-medium">{opt}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 md:p-12 text-center"
                >
                  {/* Score ring */}
                  <div className="relative w-36 h-36 mx-auto mb-8">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="8" />
                      <motion.circle
                        cx="50" cy="50" r="42" fill="none"
                        stroke={assessResult.score >= 75 ? '#10b981' : assessResult.score >= 50 ? '#0ea5e9' : '#f59e0b'}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 42}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - assessResult.score / 100) }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className={`text-3xl font-black ${scoreColor(assessResult.score)}`}>{assessResult.score}%</span>
                      <span className="text-[10px] text-slate-500 font-semibold">READINESS</span>
                    </div>
                  </div>

                  <span className="inline-block bg-sky-500/15 text-sky-400 text-[11px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-3">Your Track</span>
                  <h3 className="text-2xl font-black text-white mb-3">{assessResult.tier}</h3>
                  <p className="text-slate-400 max-w-md mx-auto text-sm font-light leading-relaxed">{assessResult.desc}</p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                    <button onClick={() => { setAssessStep(0); setAnswers([]); setAssessResult(null) }} className="text-sm font-bold text-slate-500 hover:text-white transition-colors py-3 px-6">
                      Retake Assessment
                    </button>
                    <a href="#cta" className="bg-orange-500 hover:bg-orange-400 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all hover:scale-105">
                      Get Personalized Counseling →
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 3: Cabin Crew Skills ══════════════ */}
      <section className="py-24 bg-white" id="skills">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="max-w-2xl mb-16">
            <span className="text-[11px] font-bold tracking-[0.2em] text-orange-500 uppercase">Curriculum Framework</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mt-3 leading-tight">Cabin Crew Skill Modules</h2>
            <p className="text-slate-500 mt-4 text-base leading-relaxed font-light">Six industry-validated competencies that define the world's finest cabin crew professionals.</p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Skill cards stack */}
            <div className="lg:col-span-5 relative h-[380px]">
              {skills.map((skill, i) => {
                const isActive = i === activeSkill
                const offset = i - activeSkill
                return (
                  <motion.div
                    key={skill.title}
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${skill.color} p-8 cursor-pointer shadow-2xl`}
                    animate={{
                      y: isActive ? 0 : offset < 0 ? offset * 12 : offset * 12,
                      scale: isActive ? 1 : 1 - Math.abs(offset) * 0.04,
                      zIndex: skills.length - Math.abs(offset),
                      opacity: Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.15,
                    }}
                    transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                    onClick={() => setActiveSkill(i)}
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                          <skill.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-black text-white leading-tight">{skill.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest">
                        <span>{i + 1} / {skills.length}</span>
                        <div className="flex-1 h-px bg-white/20" />
                        <span>Click to explore</span>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-7 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35 }}
                  className="bg-slate-50 rounded-3xl p-8 border border-slate-100"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skills[activeSkill].color} flex items-center justify-center mb-5 shadow-lg`}>
                    {(() => { const Icon = skills[activeSkill].icon; return <Icon className="w-7 h-7 text-white" /> })()}
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3">{skills[activeSkill].title}</h3>
                  <p className="text-slate-600 leading-relaxed font-light">{skills[activeSkill].desc}</p>

                  <div className="grid grid-cols-3 gap-4 mt-8">
                    {['Practical Sessions', 'Certified Trainers', 'Industry Standards'].map(tag => (
                      <div key={tag} className="bg-white rounded-xl p-3.5 border border-slate-100 text-center">
                        <CheckCircle2 className="w-4 h-4 text-sky-500 mx-auto mb-1.5" />
                        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wide">{tag}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dot navigation */}
              <div className="flex gap-2 pl-2">
                {skills.map((_, i) => (
                  <button key={i} onClick={() => setActiveSkill(i)} className={`h-2 rounded-full transition-all duration-300 ${i === activeSkill ? 'bg-sky-500 w-8' : 'bg-slate-200 w-2 hover:bg-slate-300'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 4: Training Environment Gallery ══════════ */}
      <section className="py-24 bg-slate-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[0.2em] text-sky-400 uppercase">Campus Infrastructure</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 leading-tight">World-Class Training Facilities</h2>
          </Reveal>
        </div>

        {/* Horizontal scroll gallery */}
        <div className="relative">
          <div className="flex gap-5 overflow-x-auto hide-scrollbar px-6 pb-4" style={{ scrollSnapType: 'x mandatory' }}>
            {trainingGallery.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.1} className="shrink-0" >
                <motion.div
                  className={`w-[300px] h-[380px] rounded-3xl bg-gradient-to-br ${item.bg} flex flex-col justify-between p-7 border border-white/5 relative overflow-hidden cursor-pointer group`}
                  style={{ scrollSnapAlign: 'start' }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Decorative circle */}
                  <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-white/5 group-hover:bg-white/8 transition-colors" />
                  <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-white/3" />

                  <span className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-lg">
                    {['🖥️', '✈️', '💄', '🎙️', '📸', '📚'][i]}
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-white leading-tight mb-2">{item.label}</h3>
                    <p className="text-white/50 text-xs font-light leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* Navigation arrows */}
          <div className="flex gap-3 justify-end px-6 mt-6">
            <button onClick={() => setGalleryIndex(p => Math.max(0, p - 1))} className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:border-sky-500 hover:text-sky-400 transition-all">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => setGalleryIndex(p => Math.min(trainingGallery.length - 1, p + 1))} className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:border-sky-500 hover:text-sky-400 transition-all">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 5: Trainers ══════════════ */}
      <section className="py-24 bg-white" id="trainers">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-[0.2em] text-orange-500 uppercase">Expert Faculty</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mt-3 leading-tight">Meet Your Trainers</h2>
            <p className="text-slate-500 mt-4 text-base font-light">Industry veterans from Emirates, IndiGo, and international training academies.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainers.map((trainer, i) => (
              <Reveal key={trainer.name} delay={i * 0.15}>
                <motion.div
                  className="group bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Photo area */}
                  <div className="h-56 bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                    {trainer.img ? (
                      <img src={trainer.img} alt={trainer.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-sky-500/10 flex items-center justify-center">
                          <span className="text-4xl font-black text-sky-500">{trainer.name.charAt(0)}</span>
                        </div>
                      </div>
                    )}
                    {/* Badge */}
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-1.5 shadow-lg">
                      <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wide">{trainer.badge}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-black text-slate-900">{trainer.name}</h3>
                    <p className="text-sky-600 text-xs font-bold uppercase tracking-wide mt-1">{trainer.role}</p>
                    <p className="text-slate-400 text-xs mt-2 font-light">{trainer.exp}</p>

                    <div className="flex gap-1 mt-4">
                      {[...Array(5)].map((_, si) => (
                        <Star key={si} className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                      ))}
                      <span className="text-[10px] text-slate-400 ml-2 font-medium">5.0 Rating</span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 6: Student Transformation ══════════════ */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-[0.2em] text-sky-500 uppercase">Real Transformations</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mt-3 leading-tight">Student Journey</h2>
          </Reveal>

          {/* Stage toggle */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-white rounded-2xl border border-slate-200 p-1.5 shadow-sm gap-1">
              {(['before', 'during', 'after'] as const).map(stage => (
                <button
                  key={stage}
                  onClick={() => setTransformStage(stage)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                    transformStage === stage
                      ? stage === 'before' ? 'bg-slate-800 text-white shadow-md'
                        : stage === 'during' ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                        : 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {stage === 'before' ? '01 Before' : stage === 'during' ? '02 Training' : '03 Placed'}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={transformStage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {transformStage === 'before' && [
                { icon: AlertCircle, color: 'text-red-400', label: 'No Industry Knowledge', desc: 'Fresh graduate with no aviation exposure or professional training' },
                { icon: AlertCircle, color: 'text-amber-400', label: 'Communication Gaps', desc: 'Basic English, limited vocabulary, nervous in group discussions' },
                { icon: AlertCircle, color: 'text-orange-400', label: 'No Interview Skills', desc: 'Never faced a panel interview, unsure how to present themselves' },
              ].map(item => (
                <div key={item.label} className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm">
                  <item.icon className={`w-8 h-8 ${item.color} mb-4`} />
                  <h4 className="font-black text-slate-900 text-base mb-2">{item.label}</h4>
                  <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}

              {transformStage === 'during' && [
                { icon: '🏫', label: 'Week 1-8: Foundation', desc: 'Aviation basics, airline industry overview, customer service fundamentals, English intensification.' },
                { icon: '✈️', label: 'Week 9-16: Technical', desc: 'Mock cabin drills, safety procedures, first aid certification, food and beverage service training.' },
                { icon: '🎤', label: 'Week 17-24: Placement', desc: 'Mock GDs, panel interview simulations, resume building, airline-specific preparation sessions.' },
              ].map(item => (
                <div key={item.label} className="bg-white rounded-3xl p-7 border border-sky-100 shadow-sm border-t-4 border-t-sky-500">
                  <span className="text-3xl mb-4 block">{item.icon}</span>
                  <h4 className="font-black text-slate-900 text-base mb-2">{item.label}</h4>
                  <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}

              {transformStage === 'after' && [
                { icon: CheckCircle2, color: 'text-emerald-500', label: 'Flying with Emirates', desc: 'Priya, 23 — Placed as Junior Cabin Crew at Emirates. Dubai base. ₹1.8L/month CTC.' },
                { icon: CheckCircle2, color: 'text-emerald-500', label: 'IndiGo Cabin Crew', desc: 'Rahul, 25 — Selected in IndiGo batch. Domestic sector. ₹65,000/month. Flying since 2024.' },
                { icon: CheckCircle2, color: 'text-emerald-500', label: 'Qatar Airways Placed', desc: 'Sneha, 22 — Direct placement via campus drive. Doha base. Full accommodation package.' },
              ].map(item => (
                <div key={item.label} className="bg-white rounded-3xl p-7 border border-emerald-100 shadow-sm border-t-4 border-t-emerald-500">
                  <item.icon className={`w-8 h-8 ${item.color} mb-4`} />
                  <h4 className="font-black text-slate-900 text-base mb-2">{item.label}</h4>
                  <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════════ SECTION 7: Recruitment Process ══════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-[0.2em] text-orange-500 uppercase">Process Intelligence</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mt-3 leading-tight">Airline Recruitment Process</h2>
            <p className="text-slate-500 mt-4 text-base font-light">We train you for every single step of this process. Nothing is left unprepared.</p>
          </Reveal>

          <div className="relative">
            {/* Connector line */}
            <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/50 via-sky-500/20 to-transparent hidden sm:block" />

            <div className="space-y-10">
              {recruitSteps.map((step, i) => (
                <Reveal key={step.step} delay={i * 0.1}>
                  <div className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                    {/* Step badge */}
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-xl shadow-sky-500/20 relative z-10 mx-auto sm:mx-0">
                      <span className="text-white font-black text-sm">{step.step}</span>
                    </div>

                    {/* Content card */}
                    <div className={`flex-1 sm:max-w-[calc(50%-3rem)] ${i % 2 === 1 ? 'sm:text-right' : ''}`}>
                      <motion.div
                        className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-sky-200 hover:shadow-lg transition-all duration-300 cursor-default"
                        whileHover={{ scale: 1.01 }}
                      >
                        <h4 className="font-black text-slate-900 text-base mb-1.5">{step.title}</h4>
                        <p className="text-slate-500 text-sm font-light leading-relaxed">{step.desc}</p>
                        <div className="mt-3 inline-flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">We Prepare You For This</span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className="hidden sm:block flex-1 sm:max-w-[calc(50%-3rem)]" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 8: Interview Readiness Test ══════════════ */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-[0.2em] text-orange-400 uppercase">Quick Test</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 leading-tight">Interview Readiness Test</h2>
            <p className="text-slate-400 mt-4 text-base font-light">4 questions. Instant score. Find your interview confidence level right now.</p>
          </Reveal>

          <div className="max-w-2xl mx-auto">
            {/* Progress bar */}
            {!interviewDone && (
              <div className="mb-8">
                <div className="flex justify-between text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                  <span>Question {interviewQ + 1} / {interviewQuestions.length}</span>
                  <span>{Math.round((interviewQ / interviewQuestions.length) * 100)}% Done</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full"
                    animate={{ width: `${(interviewQ / interviewQuestions.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {!interviewDone ? (
                <motion.div
                  key={`iq-${interviewQ}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
                >
                  <h3 className="text-xl font-black text-white mb-8">"{interviewQuestions[interviewQ].q}"</h3>
                  <div className="space-y-3">
                    {interviewQuestions[interviewQ].opts.map((opt, i) => (
                      <button
                        key={opt}
                        onClick={() => handleInterviewAnswer(i)}
                        className="w-full text-left px-5 py-4 rounded-xl border border-slate-700 text-slate-300 hover:border-sky-500 hover:bg-sky-500/10 hover:text-white transition-all text-sm font-medium"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center"
                >
                  <div className="text-6xl font-black mb-3">
                    <span className={readinessPercent >= 75 ? 'text-emerald-400' : readinessPercent >= 50 ? 'text-sky-400' : 'text-amber-400'}>
                      {readinessPercent}%
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">
                    {readinessPercent >= 75 ? 'Interview Ready! 🎉' : readinessPercent >= 50 ? 'Approaching Ready 📈' : 'Needs Practice 💪'}
                  </h3>
                  <p className="text-slate-400 text-sm mb-8 font-light">
                    {readinessPercent >= 75
                      ? 'You understand what interviewers want. Refine with our mock panel sessions.'
                      : 'A few targeted sessions will get you interview-ready. Our coaches can help.'}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button onClick={() => { setInterviewQ(0); setInterviewScore(0); setInterviewDone(false) }} className="text-sm font-bold text-slate-500 hover:text-white transition-colors py-3 px-6">
                      Retake Test
                    </button>
                    <a href="#cta" className="bg-orange-500 hover:bg-orange-400 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all hover:scale-105">
                      Book Mock Interview Session
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 9: Placement Statistics ══════════════ */}
      <section className="py-24 bg-sky-600 text-white relative overflow-hidden" id="placement">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-300 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black leading-tight">By the Numbers</h2>
            <p className="text-sky-200 mt-3 text-base font-light">Real outcomes from real students, tracked since 2018.</p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <StatCounter target={2100} suffix="+" label="Students Placed" />
            <StatCounter target={96} suffix="%" label="Placement Rate" />
            <StatCounter target={38} label="Airline Partners" />
            <StatCounter target={18} label="Countries Flying" />
          </div>

          <Reveal className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { pct: '68%', label: 'International Airlines', sub: 'Emirates, Qatar, Singapore, Etihad' },
              { pct: '28%', label: 'Domestic Carriers', sub: 'IndiGo, Vistara, Air India, Akasa' },
              { pct: '4%', label: 'Airport & Ground Ops', sub: 'DIAL, MIAL, GMR, AAI' },
            ].map(p => (
              <div key={p.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15 hover:bg-white/15 transition-all">
                <div className="text-4xl font-black text-white mb-1">{p.pct}</div>
                <div className="font-bold text-white text-sm">{p.label}</div>
                <div className="text-sky-200 text-xs mt-1 font-light">{p.sub}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ SECTION 10: Airline Partners ══════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="text-[11px] font-bold tracking-[0.2em] text-slate-400 uppercase">Placement Network</span>
            <h2 className="text-3xl font-black text-slate-900 mt-3">Our Airline Partners</h2>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {['Emirates', 'Qatar Airways', 'Singapore Air', 'IndiGo', 'Air India', 'Vistara', 'Akasa Air', 'SpiceJet', 'Etihad', 'Flydubai', 'Air Arabia', 'GoFirst'].map(airline => (
                <motion.div
                  key={airline}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center hover:border-sky-200 hover:bg-sky-50/50 hover:shadow-md transition-all duration-300 cursor-default group"
                  whileHover={{ scale: 1.03, y: -2 }}
                >
                  <div className="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center mx-auto mb-2.5 group-hover:bg-sky-500/20 transition-colors">
                    <Plane className="w-4 h-4 text-sky-500 -rotate-45" />
                  </div>
                  <span className="text-[10px] font-black text-slate-700 uppercase tracking-wide">{airline}</span>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ SECTION 11: FAQ ══════════════ */}
      <section className="py-24 bg-slate-50" id="faq">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="text-[11px] font-bold tracking-[0.2em] text-sky-500 uppercase">Common Questions</span>
            <h2 className="text-4xl font-black text-slate-900 mt-3">Frequently Asked</h2>
          </Reveal>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <Reveal key={faq.q} delay={i * 0.07}>
                <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden hover:border-sky-200 transition-all">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-7 py-5 flex items-center justify-between text-left gap-4"
                  >
                    <span className="font-bold text-slate-900 text-sm leading-snug">{faq.q}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-colors ${openFaq === i ? 'text-sky-500' : 'text-slate-400'}`} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-7 pb-5 border-t border-slate-50">
                          <p className="text-slate-500 text-sm leading-relaxed font-light pt-4">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 12: Final CTA ══════════════ */}
      <section className="py-24 bg-slate-950 relative overflow-hidden" id="cta">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <Reveal className="lg:col-span-6 text-left space-y-6">
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-4 py-1.5 rounded-full">
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.2em] text-orange-400 uppercase">Admissions Open 2025</span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
                Become the Next<br />
                <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                  Cabin Crew Professional.
                </span>
              </h2>

              <p className="text-slate-400 text-base font-light leading-relaxed max-w-lg">
                Join 2,100+ students who transformed their lives with SkyTrack. Book a free career counseling session and get your personalized roadmap.
              </p>

              <div className="space-y-3.5">
                {[
                  'Free physical & communication assessment',
                  'Personalized 6-month training roadmap',
                  'Dedicated placement coordinator assigned',
                  'EMI options available — No cost barrier'
                ].map(pt => (
                  <div key={pt} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                    <span className="text-slate-300 text-sm">{pt}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a href="tel:+919876543210" className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-sm px-6 py-3.5 rounded-xl transition-all">
                  <Phone className="w-4 h-4" />
                  <span>+91 98765 43210</span>
                </a>
                <a href="mailto:admissions@skytrack.in" className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-sm px-6 py-3.5 rounded-xl transition-all">
                  <Mail className="w-4 h-4" />
                  <span>admissions@skytrack.in</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-8 shadow-2xl">
                <h3 className="text-xl font-black text-slate-900 mb-6">Book Free Career Counseling</h3>
                <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">First Name</label>
                      <input type="text" placeholder="Priya" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Last Name</label>
                      <input type="text" placeholder="Sharma" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Mobile Number</label>
                    <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Course Interest</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all">
                      <option>Cabin Crew Preparation</option>
                      <option>Air Hostess (International)</option>
                      <option>Ground Staff Training</option>
                      <option>Airport Customer Service</option>
                      <option>Interview Coaching Only</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Preferred Campus</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Mumbai', 'Delhi', 'Bangalore'].map(city => (
                        <button key={city} type="button" className="py-2.5 px-4 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-600 transition-all first:border-sky-400 first:bg-sky-50 first:text-sky-600">
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-black text-sm uppercase tracking-widest py-4 rounded-xl shadow-xl shadow-sky-500/25 transition-all hover:scale-[1.02] mt-2">
                    Confirm Free Counseling Session
                  </button>
                  <p className="text-[10px] text-slate-400 text-center font-light">No payment required. We'll call you within 2 hours.</p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ FOOTER ══════════════════════════════ */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center">
              <Plane className="w-4 h-4 text-white transform -rotate-45" />
            </div>
            <span className="font-black text-white text-lg">Sky<span className="text-sky-400">Track</span> <span className="font-light text-slate-500 text-sm">Aviation Academy</span></span>
          </div>
          <p className="text-slate-600">© 2026 SkyTrack Aviation Academy. All Rights Reserved.</p>
          <div className="flex gap-6 font-light">
            <a href="#" className="hover:text-sky-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-sky-400 transition-colors">Terms</a>
            <a href="/design1" className="hover:text-sky-400 transition-colors">View Design 1</a>
          </div>
        </div>
      </footer>

      {/* ═══════════════ WhatsApp Sticky Widget ══════════════ */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-5 w-80 text-left"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white font-black text-sm">ST</div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">SkyTrack Admissions</h4>
                    <span className="text-[10px] text-slate-400">Online · Replies in minutes</span>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="text-slate-300 hover:text-slate-600 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-slate-50 rounded-xl p-3.5 mb-4 border border-slate-100">
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  👋 Hello! Ready to start your aviation career? Ask us about courses, fees, placement records, or campus visits!
                </p>
              </div>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20SkyTrack%20Cabin%20Crew%20program"
                target="_blank" rel="noreferrer"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md shadow-emerald-500/20"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl shadow-emerald-500/30 flex items-center justify-center transition-all hover:scale-110 active:scale-95"
        >
          {chatOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>

    </div>
  )
}
