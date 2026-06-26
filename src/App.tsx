import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import {
  Plane,
  Check,
  Award,
  Sparkles,
  ArrowRight,
  Volume2,
  UserCheck,
  ShieldAlert,
  GraduationCap,
  ChevronDown,
  MessageCircle,
  X,
  User,
  Scissors,
  CheckCircle,
  ArrowUpRight
} from 'lucide-react'

// TS Interface definitions
interface Hotspot {
  id: string
  title: string
  description: string
  x: string // percentage from left
  y: string // percentage from top
  details: string[]
}

function App() {
  // WhatsApp chat bubble modal
  const [isChatOpen, setIsChatOpen] = useState(false)

  // Eligibility Checker State
  const [eligibilityStep, setEligibilityStep] = useState(1)
  const [gender, setGender] = useState<'female' | 'male'>('female')
  const [age, setAge] = useState<number>(20)
  const [height, setHeight] = useState<number>(165)
  const [education, setEducation] = useState<string>('Graduate')
  const [english, setEnglish] = useState<string>('Fluent')
  const [passport, setPassport] = useState<string>('Yes')
  const [eligibilityResult, setEligibilityResult] = useState<any>(null)

  // Salary Calculator State
  const [flightType, setFlightType] = useState<'domestic' | 'international'>('international')
  const [experience, setExperience] = useState<'entry' | 'senior' | 'purser'>('entry')
  const [salaryValue, setSalaryValue] = useState<number>(145000)
  const salaryDisplayRef = useRef<HTMLSpanElement>(null)

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  // Active Grooming topic
  const [activeGrooming, setActiveGrooming] = useState<number>(0)

  // Active Cabin Hotspot state
  const [activeHotspot, setActiveHotspot] = useState<string | null>('hotspot-1')

  // GSAP animations for Hero Section (plane flying, cloud moving, soft particles)
  const planeRef = useRef<HTMLDivElement>(null)
  const cloud1Ref = useRef<HTMLDivElement>(null)
  const cloud2Ref = useRef<HTMLDivElement>(null)
  const cloud3Ref = useRef<HTMLDivElement>(null)
  const particleContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 1. Plane floating and drifting
    if (planeRef.current) {
      gsap.to(planeRef.current, {
        y: -15,
        rotation: 0.5,
        duration: 4,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true
      })
      gsap.to(planeRef.current, {
        x: 10,
        duration: 6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      })
    }

    // 2. Clouds horizontal slow drifting
    if (cloud1Ref.current) {
      gsap.to(cloud1Ref.current, {
        x: 120,
        duration: 35,
        ease: 'none',
        repeat: -1,
        yoyo: true
      })
    }
    if (cloud2Ref.current) {
      gsap.to(cloud2Ref.current, {
        x: -90,
        duration: 40,
        ease: 'none',
        repeat: -1,
        yoyo: true
      })
    }
    if (cloud3Ref.current) {
      gsap.to(cloud3Ref.current, {
        x: 70,
        duration: 28,
        ease: 'none',
        repeat: -1,
        yoyo: true
      })
    }

    // 3. Floating gold and silver micro particles
    if (particleContainerRef.current) {
      const container = particleContainerRef.current
      container.innerHTML = ''
      for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div')
        particle.className = `absolute rounded-full pointer-events-none opacity-40 ${
          i % 2 === 0 ? 'bg-accent' : 'bg-slate-300'
        }`
        const size = Math.random() * 3 + 2
        particle.style.width = `${size}px`
        particle.style.height = `${size}px`
        particle.style.left = `${Math.random() * 100}%`
        particle.style.top = `${Math.random() * 100}%`
        container.appendChild(particle)

        gsap.to(particle, {
          y: `-=${Math.random() * 80 + 40}`,
          x: `+=${Math.random() * 40 - 20}`,
          opacity: 0,
          duration: Math.random() * 6 + 4,
          ease: 'power1.out',
          repeat: -1,
          delay: Math.random() * 5
        })
      }
    }
  }, [])

  // GSAP Counter for Salary Calculator
  useEffect(() => {
    let targetSalary = 0
    if (flightType === 'domestic') {
      if (experience === 'entry') targetSalary = 52000
      else if (experience === 'senior') targetSalary = 78000
      else targetSalary = 110000
    } else {
      if (experience === 'entry') targetSalary = 145000
      else if (experience === 'senior') targetSalary = 215000
      else targetSalary = 310000
    }

    const currentObj = { value: salaryValue }
    gsap.to(currentObj, {
      value: targetSalary,
      duration: 1.2,
      ease: 'power2.out',
      onUpdate: () => {
        setSalaryValue(Math.round(currentObj.value))
      }
    })
  }, [flightType, experience])

  // Eligibility Calculator Core Logic
  const handleCheckEligibility = () => {
    let isEligible = true
    let rating = 'excellent' // excellent | good | groom_recommended | ineligible
    let reasons: string[] = []

    // Age validation (ideal 18 - 27)
    if (age < 18 || age > 27) {
      isEligible = false
      rating = 'ineligible'
      reasons.push(age < 18 ? 'Must be at least 18 years old.' : 'Age is above typical airline requirements (max 27).')
    }

    // Height validation
    // Females min 155 cm, Males min 170 cm
    if (gender === 'female' && height < 155) {
      rating = 'groom_recommended'
      reasons.push('Minimum height for female Cabin Crew is typically 155 cm (5\'1"). Ground staff roles open.')
    } else if (gender === 'male' && height < 170) {
      rating = 'groom_recommended'
      reasons.push('Minimum height for male Cabin Crew is typically 170 cm (5\'7"). Airport customer service roles open.')
    }

    // Education
    if (education === 'High School') {
      rating = rating === 'excellent' ? 'good' : rating
    }

    // English speaking
    if (english === 'Basic') {
      rating = 'groom_recommended'
      reasons.push('Airlines require conversational or fluent English. Intensive language labs recommended.')
    }

    // Passport
    if (passport === 'No') {
      if (rating !== 'ineligible') {
        rating = 'good'
      }
      reasons.push('A valid passport is mandatory prior to joining airline training.')
    }

    // Final mapping
    let title = ''
    let description = ''
    let tier = ''
    let progress = 100

    if (rating === 'excellent') {
      title = 'Elite International Candidate'
      description = 'You meet all premium international airline requirements. You are fully qualified to apply for top-tier airlines like Emirates, Qatar Airways, and Singapore Airlines.'
      tier = 'Tier 1 - Direct Cabin Crew Placement'
      progress = 98
    } else if (rating === 'good') {
      title = 'Domestic & Regional Candidate'
      description = 'You are a strong candidate for domestic airlines like Air India, IndiGo, and Akasa Air. Minor polish in personality and technical interview preparation is recommended.'
      tier = 'Tier 2 - Cabin Crew & Ground Services'
      progress = 80
    } else if (rating === 'groom_recommended') {
      title = 'Academy Grooming Candidate'
      description = 'You show strong potential, but require focused grooming, physical fitness training, or speech modulation. Excellent fit for premium ground crew or airport customer services.'
      tier = 'Tier 3 - Ground Staff & Hospitality Services'
      progress = 62
    } else {
      title = 'Foundation Program Required'
      description = 'You do not meet standard age or educational prerequisites yet. We recommend our foundational preparation course or enrolling in ground service disciplines.'
      tier = 'Preparatory Track'
      progress = 35
    }

    setEligibilityResult({
      isEligible,
      rating,
      title,
      description,
      tier,
      progress,
      reasons: reasons.length > 0 ? reasons : ['Meets all standard aviation industry thresholds!']
    })
    setEligibilityStep(6)
  }

  // Reset Eligibility Checker
  const resetEligibility = () => {
    setEligibilityStep(1)
    setEligibilityResult(null)
  }

  // Mock Cabin Hotspots configuration
  const hotspots: Hotspot[] = [
    {
      id: 'hotspot-1',
      title: 'Passenger Greeting & Boarding',
      description: 'First impressions shape the luxury flight experience. Master the iconic posture, greeting scripts, and premium body language.',
      x: '18%',
      y: '55%',
      details: ['Warm, authentic smile training', 'Royal posture & eye contact protocols', 'First-class greeting vocabulary']
    },
    {
      id: 'hotspot-2',
      title: 'Premium Culinary & Food Service',
      description: 'Learn the sophisticated service routines for premium layovers and business class meals, matching 5-star hospitality benchmarks.',
      x: '48%',
      y: '65%',
      details: ['Silver service & wine presentation', 'Special dietary handling', 'Galley organization & coordination']
    },
    {
      id: 'hotspot-3',
      title: 'Aircraft Safety Demonstration',
      description: 'Safety is the paramount cabin responsibility. Deliver safety commands and equip emergency accessories with absolute poise.',
      x: '32%',
      y: '32%',
      details: ['Emergency equipment handling', 'Oxygen mask & life vest protocols', 'Clear, authoritative signaling']
    },
    {
      id: 'hotspot-4',
      title: 'Emergency Response & First Aid',
      description: 'Train for rapid responses, medical assistance, evacuation drills, and flight deck communication during turbulence.',
      x: '68%',
      y: '45%',
      details: ['Basic life support & CPR training', 'Firefighting at 35,000 feet', 'Evacuation commands and protocols']
    },
    {
      id: 'hotspot-5',
      title: 'PA Announcements & Voice',
      description: 'Command the cabin with elegance. Cultivate a soothing, authoritative voice for passenger notifications and captain updates.',
      x: '82%',
      y: '35%',
      details: ['Voice pitch and speed modulation', 'Emergency briefing clarity', 'Warm hospitality tone management']
    }
  ]

  // Grooming section topics details
  const groomingTopics = [
    {
      title: 'Professional Makeup Artistry',
      subtitle: 'Flawless Editorial Standards',
      desc: 'Master the elite corporate makeup guidelines preferred by international airlines. Includes complexion balancing, luxury skincare rituals, and color coordinating for heavy cabin lighting.',
      points: ['Airline-specific lipstick standards', '16-hour long-wear application protocols', 'Pre-flight skincare prep', 'Professional under-eye correcting']
    },
    {
      title: 'Hair Styling & Precision Buns',
      subtitle: 'Sleek & Impeccable Geometry',
      desc: 'Achieve the iconic, fly-away-free hair presentations required of international cabin crew. Focuses on French twists, low buns, and military-grade sleek styling.',
      points: ['Perfect classic French roll steps', 'Crown volume rules & structure', 'Airline-grade setting techniques', 'Styling for short or textured hair']
    },
    {
      title: 'Uniform Standards & Deportment',
      subtitle: 'Iconic Brand Representation',
      desc: 'The uniform is a symbol of absolute excellence. Learn standard fitting, scarf knot variations, luxury watch selection, and pristine accessory protocols.',
      points: ['Iconic double-loop silk scarf tie', 'Luxury watch and earring dimensions', 'Hosiery standards & heel height metrics', 'Coat and apron decorum']
    },
    {
      title: 'Polished Body Language',
      subtitle: 'Sovereign Presence & Grace',
      desc: 'Exude poise and royalty from terminal entrance to high-altitude cabin service. Cultivate elegant posture, controlled gestures, and a calm, reassuring posture.',
      points: ['The signature cabin stance', 'Controlled open-palm hand gestures', 'Pristine eye contact calibration', 'Calming non-verbal communication']
    },
    {
      title: 'Walking Style & Gate Walk',
      subtitle: 'Aerodynamic Fluidity & Pace',
      desc: 'Walk with the unmistakable grace of an international crew member. Optimize weight distribution, hip-to-shoulder alignment, and steady strides.',
      points: ['High-heel walking poise & stability', 'Paced entry stride for airports', 'Shoulder alignment & core engagement', 'Restoring balance in turbulence']
    },
    {
      title: 'Professional Smile Training',
      subtitle: 'Warmth, Empathy & Sincerity',
      desc: 'A smile is your strongest asset. Practice muscles exercises to maintain a genuine, warm, Duchenne smile that puts passengers instantly at ease.',
      points: ['Duchenne smile muscle calibration', 'Calming facial tension release', 'Sincere visual warmth delivery', 'Restoring empathy under pressure']
    }
  ]

  return (
    <div className="min-h-screen bg-white text-primary selection:bg-accent selection:text-white font-sans overflow-x-hidden relative">
      
      {/* =================================================Navbar================================================= */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-auto max-w-7xl mt-4 rounded-full px-6 py-4 flex items-center justify-between border-hairline transition-all duration-300">
        <a href="#" className="flex items-center space-x-2">
          <div className="bg-primary text-accent p-1.5 rounded-full flex items-center justify-center">
            <Plane className="w-5 h-5 transform -rotate-45" />
          </div>
          <span className="font-editorial text-2xl font-bold tracking-widest text-primary">
            AERO<span className="text-accent">LUXE</span>
          </span>
        </a>
        
        <div className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-widest text-primary/80">
          <a href="#eligibility" className="hover:text-accent transition-colors">Eligibility</a>
          <a href="#salary" className="hover:text-accent transition-colors">Salary</a>
          <a href="#timeline" className="hover:text-accent transition-colors">Journey</a>
          <a href="#grooming" className="hover:text-accent transition-colors">Grooming</a>
          <a href="#cabin" className="hover:text-accent transition-colors">Mock Cabin</a>
          <a href="#stories" className="hover:text-accent transition-colors">Success</a>
          <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
        </div>

        <div>
          <a 
            href="#counseling" 
            className="bg-primary text-white hover:bg-white hover:text-primary border border-primary text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300 shadow-sm shadow-primary/10 inline-flex items-center space-x-1 hover:border-accent"
          >
            <span>Book Assessment</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-28"></div>

      {/* =================================================SECTION 1: Luxury Hero================================================= */}
      <section className="relative min-h-[90vh] flex items-center max-w-7xl mx-auto px-6 py-12" id="home">
        {/* Decorative subtle gradient background circle */}
        <div className="absolute right-10 top-20 w-[450px] h-[450px] bg-sky/35 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute left-10 bottom-10 w-[300px] h-[300px] bg-light-blue rounded-full blur-2xl -z-10 pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Hero Side */}
          <div className="lg:col-span-6 z-10 space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 bg-light-blue border-hairline-gold px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-accent animate-pulse-slow" />
              <span className="text-xs uppercase font-bold tracking-widest text-accent">5-Star Aviation Prep Academy</span>
            </div>
            
            <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-light text-primary leading-[1.05] tracking-tight">
              Become a <br />
              <span className="font-normal italic text-gold-gradient">Cabin Crew</span> <br />
              in Just 6 Months
            </h1>
            
            <p className="text-slate-600 text-lg leading-relaxed max-w-lg font-light">
              Transform your confidence, communication, grooming, and personality into an international airline career. Elevate your presence to walk down elite double-aisle aircraft worldwide.
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <a 
                href="#eligibility" 
                className="bg-gold-gradient text-white font-bold uppercase tracking-widest text-xs py-4 px-8 rounded-full shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-95 transition-all text-center inline-flex items-center justify-center space-x-2"
              >
                <span>Check Eligibility</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#stories" 
                className="bg-white border border-primary/20 text-primary hover:border-accent hover:text-accent font-bold uppercase tracking-widest text-xs py-4 px-8 rounded-full transition-all text-center"
              >
                Watch Student Journey
              </a>
            </div>

            {/* Micro proof badges */}
            <div className="pt-8 border-t border-slate-100 flex items-center space-x-8">
              <div>
                <p className="text-2xl font-editorial font-bold text-primary">96%</p>
                <p className="text-slate-400 text-xxs uppercase tracking-wider font-semibold">Placement Rate</p>
              </div>
              <div className="h-8 w-px bg-slate-200"></div>
              <div>
                <p className="text-2xl font-editorial font-bold text-primary">1,200+</p>
                <p className="text-slate-400 text-xxs uppercase tracking-wider font-semibold">Alumni Flying</p>
              </div>
              <div className="h-8 w-px bg-slate-200"></div>
              <div>
                <p className="text-2xl font-editorial font-bold text-accent">5-Star</p>
                <p className="text-slate-400 text-xxs uppercase tracking-wider font-semibold">Grooming Salon</p>
              </div>
            </div>
          </div>

          {/* Right Hero Side - Dynamic Aircraft & Cloud Animation */}
          <div className="lg:col-span-6 relative h-[500px] flex items-center justify-center overflow-hidden rounded-3xl glass-card-gold p-8 border-hairline-gold">
            {/* Moving cloud elements */}
            <div 
              ref={cloud1Ref} 
              className="absolute pointer-events-none opacity-15 w-[450px] -left-12 top-10"
            >
              <svg viewBox="0 0 200 100" fill="#173C72" className="w-full">
                <path d="M 20 80 Q 20 50 40 50 Q 50 30 70 40 Q 90 20 120 40 Q 150 20 170 50 Q 190 50 180 80 Z" />
              </svg>
            </div>
            
            <div 
              ref={cloud2Ref} 
              className="absolute pointer-events-none opacity-20 w-[400px] -right-16 bottom-20"
            >
              <svg viewBox="0 0 200 100" fill="#C9A14A" className="w-full">
                <path d="M 20 80 Q 20 50 40 50 Q 55 35 75 42 Q 95 25 125 45 Q 155 30 175 60 Q 190 60 180 80 Z" />
              </svg>
            </div>

            <div 
              ref={cloud3Ref} 
              className="absolute pointer-events-none opacity-10 w-[300px] left-1/3 top-1/2"
            >
              <svg viewBox="0 0 200 100" fill="#173C72" className="w-full">
                <path d="M 20 80 Q 20 55 45 55 Q 60 40 80 48 Q 100 30 130 50 Q 160 35 180 65 Q 195 65 185 80 Z" />
              </svg>
            </div>

            {/* Particle Generator space */}
            <div ref={particleContainerRef} className="absolute inset-0 overflow-hidden pointer-events-none"></div>

            {/* Aircraft visual */}
            <div ref={planeRef} className="relative z-10 w-4/5 max-w-[420px] transition-transform duration-100 cursor-grab active:cursor-grabbing">
              <svg viewBox="0 0 600 400" className="w-full h-auto drop-shadow-[0_20px_50px_rgba(23,60,114,0.18)]">
                <defs>
                  <linearGradient id="fuselageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="60%" stopColor="#E2EBF8" />
                    <stop offset="100%" stopColor="#C2D2EB" />
                  </linearGradient>
                  <linearGradient id="wingGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E6C687" />
                    <stop offset="100%" stopColor="#9C772F" />
                  </linearGradient>
                  <linearGradient id="tailNavy" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1C4782" />
                    <stop offset="100%" stopColor="#0B1D38" />
                  </linearGradient>
                </defs>
                
                {/* Jet Stream Trail */}
                <path d="M 50 160 Q 180 185 240 185" stroke="url(#wingGold)" strokeWidth="3" strokeDasharray="6,6" fill="none" opacity="0.6"/>
                <path d="M 30 175 Q 160 195 230 192" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.7"/>

                {/* Back Wing Left */}
                <path d="M 280 190 L 220 220 L 235 225 L 290 192 Z" fill="#9CB2D4" />

                {/* Horizontal Tail Stabilizer */}
                <path d="M 530 145 L 485 155 L 490 160 L 538 150 Z" fill="#9CB2D4" />
                
                {/* Main Fuselage body */}
                <path d="M 250 185 C 290 178, 470 150, 520 150 C 530 150, 545 152, 545 158 C 545 165, 520 182, 470 192 C 410 205, 300 208, 250 200 C 235 197, 230 190, 250 185 Z" fill="url(#fuselageGrad)" />
                
                {/* Cockpit Window */}
                <path d="M 245 186 C 252 184, 258 186, 260 188 L 256 193 C 252 191, 248 190, 245 189 Z" fill="#0A1D38" />
                
                {/* Passenger Cabin Windows (Luxury golden glowing dots) */}
                <circle cx="285" cy="184" r="2.5" fill="#C9A14A" />
                <circle cx="305" cy="181" r="2.5" fill="#C9A14A" />
                <circle cx="325" cy="178" r="2.5" fill="#C9A14A" />
                <circle cx="345" cy="175" r="2.5" fill="#C9A14A" />
                <circle cx="365" cy="172" r="2.5" fill="#C9A14A" />
                <circle cx="385" cy="169" r="2.5" fill="#C9A14A" />
                <circle cx="405" cy="166" r="2.5" fill="#C9A14A" />
                <circle cx="425" cy="163" r="2.5" fill="#C9A14A" />
                <circle cx="445" cy="160" r="2.5" fill="#C9A14A" />
                <circle cx="465" cy="157" r="2.5" fill="#C9A14A" />

                {/* Vertical Tail Fin */}
                <path d="M 500 152 L 535 95 C 540 88, 545 90, 542 98 L 518 162 Z" fill="url(#tailNavy)" />
                {/* Gold emblem on Tail Fin */}
                <path d="M 524 122 L 533 108 L 530 125 Z" fill="url(#wingGold)" />

                {/* Main Wing Front Right */}
                <path d="M 335 180 L 440 250 C 445 254, 452 254, 448 248 L 385 174 Z" fill="url(#tailNavy)" />
                {/* Winglet gold tip */}
                <path d="M 440 250 L 447 254 L 443 246 Z" fill="url(#wingGrad)" />

                {/* Winglet detail */}
                <path d="M 440 250 L 444 242 L 448 248 Z" fill="url(#wingGold)" />

                {/* Jet Engine Right */}
                <path d="M 345 198 C 345 190, 375 190, 375 198 C 375 204, 345 204, 345 198 Z" fill="#E2EBF8" />
                <path d="M 343 194 L 348 194 L 348 202 L 343 202 Z" fill="#9CB2D4" />
                <path d="M 374 195 L 377 195 L 377 201 L 374 201 Z" fill="#0A1D38" />

              </svg>
            </div>

            {/* Overlaid luxury label */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-20">
              <span className="text-[10px] tracking-[0.25em] font-semibold text-primary/60 uppercase">BOEING 787 DREAMLINER CONCEPT</span>
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================SECTION 2: Trusted By (Scrolling Marquee) ================================================= */}
      <section className="bg-light-blue py-10 overflow-hidden border-y border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-6 mb-6 flex justify-between items-center">
          <p className="text-xxs uppercase tracking-[0.3em] font-bold text-accent">Preferred Grooming & Placement Partners</p>
          <span className="text-xs text-slate-400 italic">Connecting our alumni with global skies</span>
        </div>

        {/* Marquee Wrapper Row 1 (Forward) */}
        <div className="flex w-[200%] md:w-[150%] animate-marquee select-none whitespace-nowrap items-center py-2">
          {Array(2).fill([
            { name: 'Emirates', desc: '5-Star International' },
            { name: 'Qatar Airways', desc: 'World Class Excellence' },
            { name: 'Singapore Airlines', desc: 'Impeccable Service' },
            { name: 'Vistara', desc: 'Premium Domestic' },
            { name: 'Air India', desc: 'Legacy Global' },
            { name: 'IndiGo', desc: 'Leading Carrier' },
            { name: 'Akasa Air', desc: 'Modern Domestic' },
            { name: 'SpiceJet', desc: 'Budget Leader' }
          ]).flat().map((airline, idx) => (
            <div 
              key={`airline-1-${idx}`} 
              className="inline-flex items-center space-x-3 px-12 py-3 rounded-full border border-primary/5 bg-white mx-4 hover:border-accent/40 transition-all cursor-default"
            >
              <div className="w-3.5 h-3.5 bg-accent/20 text-accent rounded-full flex items-center justify-center">
                <Plane className="w-2 h-2 transform -rotate-45" />
              </div>
              <span className="font-editorial text-lg font-bold tracking-widest text-primary">{airline.name.toUpperCase()}</span>
              <span className="text-[10px] font-sans text-slate-400 tracking-wider">| {airline.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================SECTION 3: Interactive Eligibility Checker ================================================= */}
      <section className="py-24 max-w-7xl mx-auto px-6 relative" id="eligibility">
        {/* Editorial Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Admissions Assessment</p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-primary leading-tight">
            Interactive Eligibility Checker
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4"></div>
          <p className="text-slate-500 text-sm font-light">
            Measure your physical metrics, speaking skills, and credentials against international airline thresholds to find your path.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Card Container */}
          <div className="glass-card rounded-3xl p-8 md:p-12 border-hairline relative overflow-hidden">
            {/* Visual Gold Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-gradient"></div>
            
            {/* Steps Progress Indicator */}
            {eligibilityStep <= 5 && (
              <div className="mb-10">
                <div className="flex justify-between text-xxs font-bold uppercase tracking-widest text-slate-400 mb-2">
                  <span>Progress Profile</span>
                  <span>Step {eligibilityStep} of 5</span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent transition-all duration-500" 
                    style={{ width: `${(eligibilityStep / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Stepper Wizard Content */}
            <AnimatePresence mode="wait">
              {eligibilityStep === 1 && (
                <motion.div 
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <label className="block text-xs font-bold uppercase tracking-widest text-primary/70">1. Select Gender Profile</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setGender('female')}
                      className={`p-6 rounded-2xl border text-center transition-all ${
                        gender === 'female' 
                          ? 'border-accent bg-light-blue text-primary shadow-sm shadow-accent/10' 
                          : 'border-slate-100 bg-white hover:border-slate-200 text-slate-500'
                      }`}
                    >
                      <User className="w-8 h-8 mx-auto mb-2 text-accent" />
                      <span className="text-sm font-bold uppercase tracking-wider block">Female Profile</span>
                      <span className="text-xxs text-slate-400 block mt-1">Airlines recruit 70-80% female crew</span>
                    </button>
                    <button 
                      onClick={() => setGender('male')}
                      className={`p-6 rounded-2xl border text-center transition-all ${
                        gender === 'male' 
                          ? 'border-accent bg-light-blue text-primary shadow-sm shadow-accent/10' 
                          : 'border-slate-100 bg-white hover:border-slate-200 text-slate-500'
                      }`}
                    >
                      <User className="w-8 h-8 mx-auto mb-2 text-primary" />
                      <span className="text-sm font-bold uppercase tracking-wider block">Male Profile</span>
                      <span className="text-xxs text-slate-400 block mt-1">Increasing demand for male attendants</span>
                    </button>
                  </div>
                  <div className="flex justify-end pt-4">
                    <button 
                      onClick={() => setEligibilityStep(2)}
                      className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-8 py-3 rounded-full hover:bg-accent transition-colors"
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {eligibilityStep === 2 && (
                <motion.div 
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold uppercase tracking-widest text-primary/70">2. Select Your Age ({age} Years)</label>
                    <span className="text-xs text-slate-400 italic">Typical requirement: 18 - 27 yrs</span>
                  </div>
                  
                  <div className="py-6">
                    <input 
                      type="range" 
                      min="16" 
                      max="32" 
                      value={age} 
                      onChange={(e) => setAge(parseInt(e.target.value))}
                      className="w-full accent-accent bg-slate-100 rounded-lg appearance-none cursor-pointer h-2"
                    />
                    <div className="flex justify-between text-xxs font-bold text-slate-400 mt-2 px-1">
                      <span>16 Yrs</span>
                      <span className="text-accent">Ideal Range (18-27)</span>
                      <span>32 Yrs</span>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button 
                      onClick={() => setEligibilityStep(1)}
                      className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-primary py-2"
                    >
                      Back
                    </button>
                    <button 
                      onClick={() => setEligibilityStep(3)}
                      className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-8 py-3 rounded-full hover:bg-accent transition-colors"
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {eligibilityStep === 3 && (
                <motion.div 
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold uppercase tracking-widest text-primary/70">3. Select Your Height ({height} cm)</label>
                    <span className="text-xs text-slate-400 italic">
                      Ideal: Female &gt;155cm | Male &gt;170cm
                    </span>
                  </div>

                  <div className="py-6">
                    <input 
                      type="range" 
                      min="145" 
                      max="195" 
                      value={height} 
                      onChange={(e) => setHeight(parseInt(e.target.value))}
                      className="w-full accent-accent bg-slate-100 rounded-lg appearance-none cursor-pointer h-2"
                    />
                    <div className="flex justify-between text-xxs font-bold text-slate-400 mt-2 px-1">
                      <span>145 cm (4'9")</span>
                      <span className="text-accent">My height: {height} cm ({~~(height/30.48)}'{~~((height%30.48)/2.54)}")</span>
                      <span>195 cm (6'5")</span>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button 
                      onClick={() => setEligibilityStep(2)}
                      className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-primary py-2"
                    >
                      Back
                    </button>
                    <button 
                      onClick={() => setEligibilityStep(4)}
                      className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-8 py-3 rounded-full hover:bg-accent transition-colors"
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {eligibilityStep === 4 && (
                <motion.div 
                  key="step-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <label className="block text-xs font-bold uppercase tracking-widest text-primary/70">4. Education Level</label>
                  
                  <div className="space-y-3">
                    {['Under 10+2 (High School)', '10+2 Completed (Higher Secondary)', 'Graduate', 'Post Graduate'].map((edu) => (
                      <button
                        key={edu}
                        onClick={() => setEducation(edu)}
                        className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                          education === edu 
                            ? 'border-accent bg-light-blue text-primary font-semibold' 
                            : 'border-slate-100 bg-white hover:border-slate-200 text-slate-500'
                        }`}
                      >
                        <span className="text-sm">{edu}</span>
                        {education === edu && <Check className="w-4 h-4 text-accent" />}
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between pt-4">
                    <button 
                      onClick={() => setEligibilityStep(3)}
                      className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-primary py-2"
                    >
                      Back
                    </button>
                    <button 
                      onClick={() => setEligibilityStep(5)}
                      className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-8 py-3 rounded-full hover:bg-accent transition-colors"
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {eligibilityStep === 5 && (
                <motion.div 
                  key="step-5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* English Speaking Level */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-primary/70 mb-3">5A. English Communication Skills</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Fluent', 'Conversational', 'Basic'].map((lvl) => (
                        <button
                          key={lvl}
                          onClick={() => setEnglish(lvl)}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            english === lvl 
                              ? 'border-accent bg-light-blue text-primary font-semibold' 
                              : 'border-slate-100 bg-white hover:border-slate-200 text-slate-500'
                          }`}
                        >
                          <span className="text-xs block">{lvl}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Passport Status */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-primary/70 mb-3">5B. Valid Indian Passport?</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Yes', 'No'].map((status) => (
                        <button
                          key={status}
                          onClick={() => setPassport(status)}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            passport === status 
                              ? 'border-accent bg-light-blue text-primary font-semibold' 
                              : 'border-slate-100 bg-white hover:border-slate-200 text-slate-500'
                          }`}
                        >
                          <span className="text-xs block">{status === 'Yes' ? 'Yes, I hold a passport' : 'No, not yet'}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button 
                      onClick={() => setEligibilityStep(4)}
                      className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-primary py-2"
                    >
                      Back
                    </button>
                    <button 
                      onClick={handleCheckEligibility}
                      className="bg-gold-gradient text-white text-xs font-bold uppercase tracking-widest px-10 py-4 rounded-full shadow-md shadow-accent/20 hover:scale-[1.02] transition-transform"
                    >
                      Check Assessment Results
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 6: Certificate Results Page */}
              {eligibilityStep === 6 && eligibilityResult && (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <div className="border-2 border-dashed border-accent/20 bg-light-blue/50 rounded-2xl p-6 md:p-8 text-center relative overflow-hidden">
                    {/* Background seal effect */}
                    <div className="absolute right-4 top-4 opacity-5 pointer-events-none transform rotate-12">
                      <Award className="w-48 h-48 text-accent" />
                    </div>

                    <div className="inline-flex items-center space-x-1.5 bg-accent/10 border-hairline-gold px-3.5 py-1.5 rounded-full mb-4">
                      <Award className="w-4.5 h-4.5 text-accent" />
                      <span className="text-[10px] uppercase font-bold tracking-widest text-accent">Assessment Record</span>
                    </div>

                    <h3 className="font-editorial text-2xl md:text-3xl font-bold text-primary mb-1">
                      {eligibilityResult.title}
                    </h3>
                    <p className="text-xs uppercase tracking-widest font-bold text-accent mb-6">
                      {eligibilityResult.tier}
                    </p>

                    <div className="max-w-md mx-auto bg-white rounded-xl p-4 border-hairline text-left mb-6 space-y-3">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Candidate Diagnostics</span>
                      {eligibilityResult.reasons.map((reason: string, i: number) => (
                        <div key={i} className="flex items-start space-x-2.5">
                          {eligibilityResult.rating === 'ineligible' ? (
                            <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          ) : (
                            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          )}
                          <p className="text-xs text-slate-600 font-light">{reason}</p>
                        </div>
                      ))}
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed max-w-lg mx-auto font-light">
                      {eligibilityResult.description}
                    </p>

                    {/* Progress score */}
                    <div className="max-w-xs mx-auto mt-6">
                      <div className="flex justify-between text-xxs font-bold text-slate-400 mb-1.5">
                        <span>Academy Compatibility Rating</span>
                        <span>{eligibilityResult.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent rounded-full transition-all duration-1000"
                          style={{ width: `${eligibilityResult.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button 
                      onClick={resetEligibility}
                      className="w-full sm:w-auto text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-primary py-3 px-6"
                    >
                      Re-Evaluate Metrics
                    </button>
                    <a 
                      href="#counseling"
                      className="w-full sm:w-auto bg-primary text-white text-xs font-bold uppercase tracking-widest py-3.5 px-8 rounded-full hover:bg-accent transition-colors text-center shadow-lg shadow-primary/10"
                    >
                      Schedule Advisory Session
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =================================================SECTION 4: Expected Salary Calculator ================================================= */}
      <section className="py-24 bg-light-blue border-y border-slate-100 relative" id="salary">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text details */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Financial Potential</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-primary leading-tight">
              Expected Salary Calculator
            </h2>
            <div className="w-12 h-0.5 bg-accent"></div>
            <p className="text-slate-500 text-sm leading-relaxed font-light">
              Cabin crew careers represent a highly lucrative path with tax-free allowances, layover allowances, medical insurances, and luxury travel passes.
            </p>
            <div className="space-y-3 pt-4">
              {[
                'Tax-free flying pay per operational hour',
                'International layover allowances in foreign currency',
                'Complimentary luxury hotels during transit stops',
                'Concessionary family travel tickets globally'
              ].map((point, index) => (
                <div key={index} className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-accent" />
                  <span className="text-xs text-primary font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right interactive tool */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 md:p-10 border-hairline bg-white shadow-xl shadow-slate-100/50">
              
              {/* Variable Toggles */}
              <div className="space-y-6 mb-8 text-left">
                {/* Flight Profile Select */}
                <div>
                  <span className="block text-xxs uppercase font-bold tracking-widest text-slate-400 mb-2">Flight Sector Profile</span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setFlightType('domestic')}
                      className={`p-4 rounded-xl border text-center transition-all ${
                        flightType === 'domestic'
                          ? 'border-accent bg-light-blue text-primary font-semibold shadow-sm'
                          : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      <span className="text-xs uppercase tracking-wider block">Domestic Sectors</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Vistara, Air India, IndiGo</span>
                    </button>
                    <button
                      onClick={() => setFlightType('international')}
                      className={`p-4 rounded-xl border text-center transition-all ${
                        flightType === 'international'
                          ? 'border-accent bg-light-blue text-primary font-semibold shadow-sm'
                          : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      <span className="text-xs uppercase tracking-wider block">International Sectors</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Emirates, Qatar, Singapore Airlines</span>
                    </button>
                  </div>
                </div>

                {/* Experience Tier Select */}
                <div>
                  <span className="block text-xxs uppercase font-bold tracking-widest text-slate-400 mb-2">Experience & Command Rank</span>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { key: 'entry', label: 'Junior Crew', sub: '0-2 Yrs Exp' },
                      { key: 'senior', label: 'Senior Crew', sub: '2-5 Yrs Exp' },
                      { key: 'purser', label: 'Cabin Purser', sub: '5+ Yrs Exp' }
                    ].map((exp) => (
                      <button
                        key={exp.key}
                        onClick={() => setExperience(exp.key as any)}
                        className={`p-3.5 rounded-xl border text-center transition-all ${
                          experience === exp.key
                            ? 'border-accent bg-light-blue text-primary font-semibold shadow-sm'
                            : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200'
                        }`}
                      >
                        <span className="text-xs block">{exp.label}</span>
                        <span className="text-[9px] text-slate-400 block mt-0.5">{exp.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Counter Display & Breakdown */}
              <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row items-center justify-between">
                <div className="text-left space-y-1.5 mb-6 md:mb-0">
                  <span className="text-xxs uppercase tracking-widest font-bold text-accent block">Estimated Monthly Income</span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-xs text-slate-400 font-bold uppercase">INR</span>
                    <span ref={salaryDisplayRef} className="font-editorial text-4xl sm:text-5xl font-black text-primary tracking-tight">
                      ₹{salaryValue.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-400">/mo</span>
                  </div>
                  <span className="text-[10px] text-slate-400 italic block">
                    Equivalent Annual Package: <strong className="text-slate-600 font-semibold">₹{((salaryValue * 12) / 100000).toFixed(1)} Lakhs p.a.</strong>
                  </span>
                </div>

                <div className="w-full md:w-auto bg-light-blue rounded-xl p-4 border-hairline text-left space-y-2 max-w-xs">
                  <span className="text-[10px] uppercase font-bold text-primary tracking-wider block">Estimated Breakdown</span>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-light">Basic Pay</span>
                    <span className="font-semibold text-primary">₹{~~(salaryValue * 0.45)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-light">Flying Hourly Pay</span>
                    <span className="font-semibold text-primary">₹{~~(salaryValue * 0.35)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-light">Layover Allowance</span>
                    <span className="font-semibold text-primary">₹{~~(salaryValue * 0.20)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================SECTION 5: Career Journey Timeline ================================================= */}
      <section className="py-24 max-w-7xl mx-auto px-6 relative" id="timeline">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Career Blueprint</p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-primary leading-tight">
            Your Premium Career Journey
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4"></div>
          <p className="text-slate-500 text-sm font-light">
            An meticulous training timeline engineered to transform candidates into polished, high-altitude safety and hospitality executives.
          </p>
        </div>

        {/* Timeline Path UI */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-px bg-slate-100 hidden md:block"></div>
          <div className="absolute left-8 top-4 bottom-4 w-px bg-slate-100 md:hidden"></div>

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {[
              {
                step: '01',
                title: 'Selective Admission & Advisory',
                subtitle: 'Profile Auditing',
                desc: 'Every journey begins with structural assessment. We audit your metrics, speaking capabilities, and posture profiles to construct your custom training roadmap.',
                icon: UserCheck
              },
              {
                step: '02',
                title: 'Luxury Grooming & Style',
                subtitle: 'Impeccable Visuals',
                desc: 'Receive signature training in luxury cosmetics, hair artistry, uniform deportment, and high-fashion aesthetics mirroring 5-star carriers like Emirates.',
                icon: Scissors
              },
              {
                step: '03',
                title: 'High-Poise Communication Lab',
                subtitle: 'Elegance in Dialogue',
                desc: 'Master voice pitch, customer handling mechanics, conflict resolution verbal patterns, and soothing flight announcement announcements.',
                icon: Volume2
              },
              {
                step: '04',
                title: 'Mock Cabin Safety & Drills',
                subtitle: 'Technical Command',
                desc: 'Complete mock fuselage drills covering emergency protocols, first aid response, slide exits, oxygen mask safety briefings, and premium dining service.',
                icon: Plane
              },
              {
                step: '05',
                title: 'Airline Interview Mastery',
                subtitle: 'The Select Prep',
                desc: 'Undergo rigorous simulations for corporate airlines. Decode standard questions, panel interview psychology, posture checkpoints, and styling requirements.',
                icon: GraduationCap
              },
              {
                step: '06',
                title: 'The Wings Ceremony',
                subtitle: 'Direct Placement & Fly',
                desc: 'Collect your certifications, attend private academy placement drives, and accept placement letters from leading national and international air carriers.',
                icon: Award
              }
            ].map((node, index) => {
              const IconComp = node.icon
              const isEven = index % 2 === 0
              return (
                <div key={index} className={`relative flex flex-col md:flex-row items-stretch ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  {/* Outer circle dot placement */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 top-4 z-20 w-8 h-8 rounded-full bg-white flex items-center justify-center border border-accent shadow-sm">
                    <span className="text-[10px] font-bold text-accent font-mono">{node.step}</span>
                  </div>

                  {/* Spacer for structural balance */}
                  <div className="w-full md:w-1/2 hidden md:block"></div>

                  {/* Timeline content Card */}
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-8 text-left">
                    <div className="glass-card rounded-2xl p-6 md:p-8 hover:scale-[1.01] hover:border-accent/35 transition-all duration-300">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 bg-light-blue text-accent rounded-lg">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-widest text-accent block">{node.subtitle}</span>
                          <h3 className="font-editorial text-lg font-bold text-primary">{node.title}</h3>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed font-light">
                        {node.desc}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =================================================SECTION 6: Premium Grooming Section (Split layout) ================================================= */}
      <section className="py-24 bg-light-blue border-y border-slate-100 relative" id="grooming">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Image with Luxury Overlay */}
            <div className="lg:col-span-6 relative group overflow-hidden rounded-3xl border-hairline-gold">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent z-10"></div>
              
              <img 
                src="/luxury_grooming.png" 
                alt="Academy Grooming Suite" 
                className="w-full h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Bottom tag */}
              <div className="absolute bottom-8 left-8 right-8 z-20 text-left space-y-2">
                <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-accent block">Elite Styling Suite</span>
                <h3 className="font-editorial text-2xl text-white font-medium">The Signature Elegance Standards</h3>
                <p className="text-white/80 text-xs font-light max-w-sm">
                  Walk down airport corridors with an aura of authority and sophistication. Master cosmetic and deportment excellence.
                </p>
              </div>
            </div>

            {/* Right Column: Dynamic Editorial Details */}
            <div className="lg:col-span-6 text-left space-y-8">
              <div className="space-y-4">
                <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Impeccable Deportment</p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-light text-primary leading-tight">
                  Premium Grooming Suite
                </h2>
                <div className="w-12 h-0.5 bg-accent"></div>
              </div>

              {/* Accordion Tabs */}
              <div className="space-y-3">
                {groomingTopics.map((topic, index) => (
                  <div 
                    key={index}
                    onClick={() => setActiveGrooming(index)}
                    className={`rounded-xl border cursor-pointer transition-all duration-300 ${
                      activeGrooming === index 
                        ? 'border-accent bg-white shadow-md p-6' 
                        : 'border-slate-100 bg-white/50 hover:bg-white p-4'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <span className={`font-mono text-xs font-bold ${activeGrooming === index ? 'text-accent' : 'text-slate-400'}`}>
                          0{index + 1}
                        </span>
                        <h4 className={`text-sm font-bold tracking-wide uppercase ${activeGrooming === index ? 'text-primary' : 'text-slate-500'}`}>
                          {topic.title}
                        </h4>
                      </div>
                      {activeGrooming === index ? (
                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-ping"></div>
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>

                    {activeGrooming === index && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-slate-100 space-y-3"
                      >
                        <p className="text-xs text-slate-500 leading-relaxed font-light">{topic.desc}</p>
                        <div className="grid grid-cols-2 gap-2.5 pt-2">
                          {topic.points.map((pt, i) => (
                            <div key={i} className="flex items-center space-x-2">
                              <span className="w-1 h-1 bg-accent rounded-full"></span>
                              <span className="text-[10px] text-slate-600 font-semibold tracking-wide uppercase">{pt}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =================================================SECTION 7: Communication Lab ================================================= */}
      <section className="py-24 max-w-7xl mx-auto px-6 relative" id="communication">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">High-Alt Dialogue Labs</p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-primary leading-tight">
            English & Communication Lab
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4"></div>
          <p className="text-slate-500 text-sm font-light">
            Learn linguistic strategies and tone modulation techniques to manage premium passenger groups, medical emergencies, and conflict scenarios.
          </p>
        </div>

        {/* Lab features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'International English Speaking',
              desc: 'Acquire precise grammar structure, refined vocabulary templates, and general conversation topics required for global air transport.',
              stats: 'Fluent & Grammatical Speech',
              highlight: 'Global Standards'
            },
            {
              title: 'Voice Pitch & Modulation',
              desc: 'Practice breathing exercises, vocal warm-ups, and pacing commands. Sound calm, comforting, yet authoritative during safety announcements.',
              stats: 'Announcements Projection',
              highlight: 'Acoustic Presence'
            },
            {
              title: 'Premium Customer Handling',
              desc: 'Learn first-class etiquette protocols, food allergies coordination, custom beverage selections, and welcoming greetings for high-profile flyers.',
              stats: 'First-Class Service Rituals',
              highlight: 'VIP Management'
            },
            {
              title: 'Conflict & Drills Resolution',
              desc: 'Master micro-scripts for calming anxious flyers, de-escalating passenger disagreements, and maintaining flight deck decorum in turbulence.',
              stats: 'De-escalation Strategies',
              highlight: 'Tactical Diplomacy'
            },
            {
              title: 'Elevated Confidence Building',
              desc: 'Address stage anxiety, screen tests fear, and panel interview stage fright. Re-train body posture and gestures to appear poised and confident.',
              stats: 'Premium Posture Presence',
              highlight: 'Aura Mastery'
            },
            {
              title: 'Airline Interview Simulator',
              desc: 'Simulate mock group discussion (GD) rounds, general knowledge drills, and personal interview scenarios with immediate video-feedback logs.',
              stats: '100+ Simulated GD Topics',
              highlight: 'Interview Prep'
            }
          ].map((lab, index) => (
            <div 
              key={index} 
              className="glass-card rounded-2xl p-8 border-hairline text-left flex flex-col justify-between hover:border-accent/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-light-blue rounded-bl-full -z-10 group-hover:bg-accent/10 transition-colors"></div>
              
              <div className="space-y-4">
                <span className="text-[9px] uppercase tracking-widest font-bold text-accent block">{lab.highlight}</span>
                <h3 className="font-editorial text-lg font-bold text-primary leading-snug">{lab.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-light">{lab.desc}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xxs font-bold uppercase tracking-wider text-slate-400">
                <span>Objective</span>
                <span className="text-primary font-mono">{lab.stats}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================SECTION 8: Mock Aircraft Cabin (Immersive Section) ================================================= */}
      <section className="py-24 bg-primary text-white relative overflow-hidden" id="cabin">
        {/* Subtle radial light effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,161,74,0.1)_0%,transparent_70%)] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Simulation Suite</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-white leading-tight">
              Interactive Boeing Mock Cabin
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4"></div>
            <p className="text-white/70 text-sm font-light">
              Click the highlighted hotpins inside our mock widebody cabin layout to explore corresponding cabin crew duties.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Interactive visual cabin plan */}
            <div className="lg:col-span-8 relative bg-white/5 rounded-3xl p-6 md:p-10 border border-white/10 flex items-center justify-center select-none overflow-hidden h-[420px]">
              
              {/* Aircraft Cabin Plan Vector Graphic */}
              <svg viewBox="0 0 800 400" className="w-full h-auto max-w-[680px] stroke-white/20 fill-none opacity-85">
                {/* Aircraft contour */}
                <path d="M 50 200 C 50 120, 200 60, 450 60 C 650 60, 750 90, 750 200 C 750 310, 650 340, 450 340 C 200 340, 50 280, 50 200 Z" strokeWidth="2" strokeDasharray="4 4" />
                
                {/* Cockpit area bulkhead */}
                <line x1="200" y1="75" x2="200" y2="325" strokeWidth="1.5" />
                {/* Galley Area bulkhead */}
                <line x1="500" y1="75" x2="500" y2="325" strokeWidth="1.5" />

                {/* Seat Rows visual representations */}
                {/* Row 1 Left */}
                <rect x="230" y="90" width="25" height="25" rx="4" />
                <rect x="230" y="125" width="25" height="25" rx="4" />
                <rect x="230" y="250" width="25" height="25" rx="4" />
                <rect x="230" y="285" width="25" height="25" rx="4" />

                {/* Row 2 */}
                <rect x="270" y="90" width="25" height="25" rx="4" />
                <rect x="270" y="125" width="25" height="25" rx="4" />
                <rect x="270" y="250" width="25" height="25" rx="4" />
                <rect x="270" y="285" width="25" height="25" rx="4" />

                {/* Row 3 */}
                <rect x="310" y="90" width="25" height="25" rx="4" />
                <rect x="310" y="125" width="25" height="25" rx="4" />
                <rect x="310" y="250" width="25" height="25" rx="4" />
                <rect x="310" y="285" width="25" height="25" rx="4" />

                {/* Center seats (Double Aisle Boeing configuration) */}
                <rect x="250" y="175" width="30" height="25" rx="4" />
                <rect x="290" y="175" width="30" height="25" rx="4" />
                <rect x="330" y="175" width="30" height="25" rx="4" />
                
                <rect x="400" y="175" width="30" height="25" rx="4" />
                <rect x="440" y="175" width="30" height="25" rx="4" />
                
                {/* Row 4 */}
                <rect x="420" y="90" width="25" height="25" rx="4" />
                <rect x="420" y="125" width="25" height="25" rx="4" />
                <rect x="420" y="250" width="25" height="25" rx="4" />
                <rect x="420" y="285" width="25" height="25" rx="4" />

                {/* Row 5 */}
                <rect x="460" y="90" width="25" height="25" rx="4" />
                <rect x="460" y="125" width="25" height="25" rx="4" />
                <rect x="460" y="250" width="25" height="25" rx="4" />
                <rect x="460" y="285" width="25" height="25" rx="4" />

                {/* Galley equipment blocks */}
                <path d="M 540 90 L 590 90 L 590 140 L 540 140 Z" />
                <path d="M 540 260 L 590 260 L 590 310 L 540 310 Z" />
              </svg>

              {/* Hotspot buttons absolute placement */}
              {hotspots.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => setActiveHotspot(spot.id)}
                  style={{ left: spot.x, top: spot.y }}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    activeHotspot === spot.id
                      ? 'bg-accent text-white scale-125 ring-4 ring-accent/30 shadow-lg shadow-accent/40 z-30'
                      : 'bg-white text-primary hover:bg-accent hover:text-white ring-2 ring-white/20'
                  }`}
                >
                  <span className="w-2.5 h-2.5 bg-current rounded-full animate-pulse"></span>
                </button>
              ))}
            </div>

            {/* Right side: Explanatory card based on chosen hotspot */}
            <div className="lg:col-span-4 text-left">
              <AnimatePresence mode="wait">
                {activeHotspot ? (
                  <motion.div
                    key={activeHotspot}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white/5 rounded-3xl p-8 border border-white/10 space-y-6"
                  >
                    {/* Hotspot Header */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-accent">Active Training Pin</span>
                      <h3 className="font-editorial text-2xl font-bold text-white leading-tight">
                        {hotspots.find(h => h.id === activeHotspot)?.title}
                      </h3>
                    </div>

                    <p className="text-white/70 text-xs font-light leading-relaxed">
                      {hotspots.find(h => h.id === activeHotspot)?.description}
                    </p>

                    {/* Detail points checkmark list */}
                    <div className="space-y-3 pt-4 border-t border-white/10">
                      {hotspots.find(h => h.id === activeHotspot)?.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <div className="w-4 h-4 bg-accent/20 text-accent rounded-full flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                          <span className="text-xs text-white/95 font-medium">{detail}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA inside */}
                    <div className="pt-2">
                      <a 
                        href="#counseling"
                        className="inline-flex items-center space-x-2 text-xxs uppercase tracking-widest font-bold text-accent hover:text-white transition-colors"
                      >
                        <span>Learn standard procedures</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <div className="bg-white/5 rounded-3xl p-8 border border-white/10 text-center py-16">
                    <Plane className="w-8 h-8 mx-auto text-white/40 mb-3 animate-bounce" />
                    <p className="text-white/60 text-xs font-light">Select any hotspot on the cabin plan to explore cabin procedures.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* =================================================SECTION 9: Student Success Stories ================================================= */}
      <section className="py-24 bg-white relative" id="stories">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Wings of Success</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-primary leading-tight">
              Student Success Journeys
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4"></div>
            <p className="text-slate-500 text-sm font-light">
              Read real logs from our graduates flying with international and premium regional airlines across the globe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Simran Kaur',
                airline: 'Qatar Airways',
                role: 'Cabin Crew',
                quote: 'The grooming regimen at Aero Luxe was life-changing. I went from being a shy college graduate to walking down a Boeing widebody with confidence.',
                batch: 'Class of 2024',
                placement: 'Doha Base'
              },
              {
                name: 'Ryan Dsouza',
                airline: 'Emirates',
                role: 'Cabin Executive',
                quote: 'Mock Cabin drills taught me the exact procedures. When I stood in the Emirates interview, the safety questions felt like second nature.',
                batch: 'Class of 2023',
                placement: 'Dubai Base'
              },
              {
                name: 'Pooja Sharma',
                airline: 'Vistara',
                role: 'Senior Cabin Crew',
                quote: 'Voice modulation and English training labs were vital. I cleared my ground and panel rounds in my very first attempt.',
                batch: 'Class of 2024',
                placement: 'Mumbai Base'
              }
            ].map((story, index) => (
              <div 
                key={index} 
                className="glass-card rounded-2xl p-8 border-hairline text-left flex flex-col justify-between hover:border-accent/40 transition-colors duration-300 relative"
              >
                {/* Elegant quote visual design */}
                <span className="font-editorial text-6xl text-accent/15 absolute top-4 left-6 pointer-events-none">“</span>

                <div className="space-y-6 z-10">
                  <p className="text-slate-600 text-sm leading-relaxed font-light italic">
                    {story.quote}
                  </p>
                  
                  {/* Student details */}
                  <div className="flex items-center space-x-3 pt-6 border-t border-slate-100">
                    <div className="w-10 h-10 bg-primary/5 text-primary rounded-full flex items-center justify-center font-bold font-editorial">
                      {story.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-sm">{story.name}</h4>
                      <p className="text-[10px] text-accent uppercase font-bold tracking-wider">{story.role} @ {story.airline}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-between text-xxs text-slate-400 font-bold uppercase tracking-wider">
                  <span>{story.batch}</span>
                  <span className="text-primary">{story.placement}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================SECTION 10: Placement Gallery (Masonry Grid) ================================================= */}
      <section className="py-24 bg-light-blue border-y border-slate-100 relative" id="gallery">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Visual Placements</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-primary leading-tight">
              Life at the Academy
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4"></div>
            <p className="text-slate-500 text-sm font-light">
              Take a walk through our luxury campus, active aircraft grooming halls, placement ceremonies, and graduation days.
            </p>
          </div>

          {/* Masonry-like Grid layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Large image card */}
            <div className="lg:col-span-2 lg:row-span-2 relative overflow-hidden rounded-2xl border-hairline group h-[420px] lg:h-auto">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-transparent to-transparent z-10"></div>
              <img 
                src="/luxury_cabin_crew.png" 
                alt="Cabin crew graduates" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-6 left-6 z-20 text-left">
                <span className="text-[10px] uppercase font-bold tracking-widest text-accent">Signature Portrait</span>
                <h4 className="font-editorial text-xl text-white font-medium">Graduation & Placement Day</h4>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative overflow-hidden rounded-2xl border-hairline group h-[220px]">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent z-10"></div>
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center p-6 text-center">
                <div className="space-y-2 z-20">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-accent">Active Salon</span>
                  <p className="font-editorial text-lg text-white font-medium">Grooming & Skincare Suite</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative overflow-hidden rounded-2xl border-hairline group h-[220px]">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent z-10"></div>
              <div className="absolute inset-0 bg-navy-gradient flex items-center justify-center p-6 text-center">
                <div className="space-y-2 z-20">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-accent">Sim Lab</span>
                  <p className="font-editorial text-lg text-white font-medium">Linguistic Communication Lab</p>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="relative overflow-hidden rounded-2xl border-hairline group h-[220px]">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent z-10"></div>
              <div className="absolute inset-0 bg-slate-100 flex items-center justify-center p-6 text-center">
                <div className="space-y-2 z-20">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-accent">Real-world Drills</span>
                  <p className="font-editorial text-lg text-primary font-medium">Fuselage Safety Evacuation</p>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="relative overflow-hidden rounded-2xl border-hairline group h-[220px]">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent z-10"></div>
              <div className="absolute inset-0 bg-accent/90 flex items-center justify-center p-6 text-center">
                <div className="space-y-2 z-20">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-white">Wings Ceremony</span>
                  <p className="font-editorial text-lg text-white font-semibold">100% Guaranteed Auditing</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =================================================SECTION 11: FAQ ================================================= */}
      <section className="py-24 max-w-4xl mx-auto px-6 relative" id="faq">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Curriculum FAQ</p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-primary leading-tight">
            Frequently Asked Queries
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4"></div>
        </div>

        <div className="space-y-4">
          {[
            {
              q: 'What is the minimum height criteria for Cabin Crew?',
              a: 'Airlines strictly enforce physical safety metrics. For females, the threshold is typically 155 cm (approx 5\'1"). For males, the threshold is 170 cm (approx 5\'7"). Height metrics are calibrated relative to overhead bins access.'
            },
            {
              q: 'Can I apply if I have clear vision corrected by lenses?',
              a: 'Yes. Most airlines allow corrected vision provided you can wear contact lenses or thin rimless spectacles. Visual acuity must be normal with corrections.'
            },
            {
              q: 'Is a passport mandatory prior to admission?',
              a: 'A passport is not mandatory to enroll in our academy, but we strongly assist you in filing your passport applications during Step 1 of your training, as it is required to attend airline interview panels.'
            },
            {
              q: 'Are grooming makeup kits provided by the academy?',
              a: 'Yes. Every student admitted to our premium grooming tracks is provided with a curated, professional cosmetics and style kit matching international makeup standards.'
            },
            {
              q: 'What is the placement assistance policy?',
              a: 'We hold exclusive campus recruitment drives with national partners and refer qualified students to international panels. Placement support continues for up to 18 months after course completion.'
            }
          ].map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all hover:border-accent/40"
            >
              <button 
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between font-medium text-primary hover:text-accent transition-colors"
              >
                <span className="text-sm font-semibold tracking-wide">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transform transition-transform duration-300 ${openFaq === index ? 'rotate-180 text-accent' : ''}`} />
              </button>

              {openFaq === index && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-50/50">
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* =================================================SECTION 12: Final CTA ================================================= */}
      <section className="py-24 bg-navy-gradient text-white relative overflow-hidden" id="counseling">
        {/* Background visual detail */}
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side details */}
            <div className="lg:col-span-6 text-left space-y-6">
              <span className="text-xxs uppercase tracking-[0.35em] font-bold text-accent">Boarding Now</span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light leading-tight">
                Ready to Begin Your <br />
                <span className="italic text-gold-gradient font-normal">Airline Career?</span>
              </h2>
              <p className="text-white/70 text-sm font-light leading-relaxed">
                Schedule a complimentary 1-on-1 career counseling and physical metrics verification session at our premium campus.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-white/10 text-accent rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-xs text-white/90">Free physical metrics evaluation (height/posture)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-white/10 text-accent rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-xs text-white/90">Personal grooming consult with professional stylists</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-white/10 text-accent rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-xs text-white/90">English language proficiency diagnostic</span>
                </div>
              </div>
            </div>

            {/* Right side form */}
            <div className="lg:col-span-6">
              <div className="bg-white text-primary rounded-3xl p-8 border-hairline shadow-2xl shadow-black/10">
                <h3 className="font-editorial text-xl font-bold text-primary mb-6 text-left">Request Career Advisory</h3>
                
                <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-100 focus:border-accent outline-none text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="Mobile number"
                        className="w-full px-4 py-3 rounded-xl border border-slate-100 focus:border-accent outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">Select Campus</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-slate-100 focus:border-accent outline-none text-xs bg-white">
                        <option>Mumbai Campus</option>
                        <option>Delhi Campus</option>
                        <option>Bangalore Campus</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">Prior Experience?</label>
                    <div className="grid grid-cols-2 gap-3 mt-1">
                      <button type="button" className="p-3 border border-accent bg-light-blue text-primary font-bold text-xxs uppercase tracking-wider rounded-xl">Fresh Candidate</button>
                      <button type="button" className="p-3 border border-slate-100 text-slate-400 font-bold text-xxs uppercase tracking-wider rounded-xl">Ground Staff/Hotel Exp</button>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-gold-gradient text-white text-xs font-bold uppercase tracking-widest py-4 rounded-xl mt-6 hover:scale-[1.01] transition-transform shadow-md shadow-accent/20"
                  >
                    Confirm Consultation Booking
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =================================================FOOTER ================================================= */}
      <footer className="bg-white border-t border-slate-100 py-16 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-12">
          
          <div className="space-y-4">
            <span className="font-editorial text-2xl font-bold tracking-widest text-primary">
              AERO<span className="text-accent">LUXE</span>
            </span>
            <p className="text-slate-400 font-light leading-relaxed">
              India's premium aviation grooming and cabin crew preparatory academy training students for global skies.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-primary uppercase tracking-wider">Courses</h5>
            <ul className="space-y-2 font-light">
              <li><a href="#" className="hover:text-accent">Cabin Crew Preparation</a></li>
              <li><a href="#" className="hover:text-accent">International Air Hostess</a></li>
              <li><a href="#" className="hover:text-accent">Airport Ground Staff Training</a></li>
              <li><a href="#" className="hover:text-accent">Luxury Hospitality & Grooming</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-primary uppercase tracking-wider">Academy</h5>
            <ul className="space-y-2 font-light">
              <li><a href="#" className="hover:text-accent">About Our Founders</a></li>
              <li><a href="#" className="hover:text-accent">Elite Faculty Profiles</a></li>
              <li><a href="#" className="hover:text-accent">Placement Board Reports</a></li>
              <li><a href="#" className="hover:text-accent">Careers with Aero Luxe</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-primary uppercase tracking-wider">Contact</h5>
            <ul className="space-y-2 font-light text-slate-400">
              <li>Premium Suite 402, Signature Towers, Mumbai, India</li>
              <li>admissions@aeroluxeacademy.com</li>
              <li>+91 98765 43210 (Admissions Line)</li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between text-slate-400">
          <p>© 2026 Aero Luxe Prep Academy. All Rights Reserved. Designed as a premium agency project.</p>
          <div className="flex space-x-6 mt-4 md:mt-0 font-light">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms of Admission</a>
          </div>
        </div>
      </footer>

      {/* =================================================WhatsApp Widget & Counseling Float ================================================= */}
      {/* Sticky Bottom Right WhatsApp trigger */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
        
        {/* Floating whatsapp popup panel */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="bg-white border-hairline rounded-2xl p-5 shadow-2xl w-80 text-left space-y-4"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-2.5">
                  <div className="relative">
                    <div className="w-9 h-9 bg-primary/5 rounded-full flex items-center justify-center font-bold text-sm text-primary">AL</div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary">Aero Luxe Concierge</h4>
                    <span className="text-[10px] text-slate-400">Online | Average reply: 5 mins</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="text-slate-300 hover:text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-light-blue p-3 rounded-xl border border-primary/5">
                <p className="text-[11px] text-slate-600 leading-relaxed font-light">
                  "Greetings! Dreaming of joining the skies? Ask us anything about course durations, height standards, fees or placement details."
                </p>
              </div>

              <a 
                href="https://wa.me/919876543210?text=I%20am%20interested%20in%20the%20Cabin%20Crew%20Preparation%20program%20at%20Aero%20Luxe."
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider py-3 rounded-xl flex items-center justify-center space-x-1.5 shadow-md shadow-emerald-500/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start WhatsApp Chat</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Circular Trigger button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex items-center justify-center group"
        >
          {isChatOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageCircle className="w-6 h-6 transform group-hover:scale-105" />
          )}
        </button>
      </div>

    </div>
  )
}

export default App
