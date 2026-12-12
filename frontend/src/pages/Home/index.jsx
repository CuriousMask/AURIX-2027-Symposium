import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight, ChevronDown,
  Cpu, Code2, Database, Network,
  Music, Mic2, Palette, Gamepad2,
  Trophy, Medal, Award, FileText,
  Users,
  Clock, MapPin,
  Star, Zap, Sparkles, Calendar,
} from 'lucide-react'
import ScrollRevealSection from '../../components/animations/ScrollRevealSection'
import Countdown from '../../components/common/Countdown'
import PortalScene from '../../components/portal/PortalScene'
import IntroSequence from '../../components/portal/IntroSequence'
import { staggerContainer, staggerFadeUp } from '../../components/animations/motionVariants'
import { technicalEvents, nonTechnicalEvents, funEvents, chiefGuest, schedule, symposiumInfo, venueInfo } from '../../data/events'
import { useDimension } from '../../context/DimensionContext'

gsap.registerPlugin(ScrollTrigger)

const TECH_ICONS    = { 'cpu': Cpu, 'code-2': Code2, 'database': Database, 'network': Network }
const NONTECH_ICONS = { 'music': Music, 'mic-2': Mic2, 'palette': Palette, 'gamepad-2': Gamepad2, 'sparkles': Sparkles }
const FUN_ICONS     = { star: Star, zap: Zap, sparkles: Sparkles }

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem('aurix_intro_seen'))
  const { setDimension } = useDimension()

  useEffect(() => { setDimension('neutral') }, [setDimension])

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <IntroSequence onComplete={() => {
            sessionStorage.setItem('aurix_intro_seen', '1')
            setShowIntro(false)
          }} />
        )}
      </AnimatePresence>

      <div className="relative">
        <HeroSection />
        <AboutSection />
        <HighlightsSection />
        <ChiefGuestSection />
        <TechnicalPreview />
        <NonTechnicalPreview />
        <PrizesSection />
        <WhyAurixSection />
        <ScheduleSection />
        <ContactSection />
        <FunEventsSection />
      </div>
    </>
  )
}

/* ── HERO ─────────────────────────────────────────────────────────────── */
function HeroSection() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const portalY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const heroO   = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  useEffect(() => {
    if (!heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.timeline({ delay: 0.2 })
        .fromTo('.hero-chip',    { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' })
        .fromTo('.hero-word',    { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, '-=0.2')
        .fromTo('.hero-sub',     { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
        .fromTo('.hero-count',   { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.2')
        .fromTo('.hero-cta',     { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-obsidian" />
      <div className="absolute inset-0 bg-tech-grid" style={{ opacity: 0.6 }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(84,43,206,0.18) 0%, transparent 70%)' }} />

      {/* Portal — parallax */}
      <motion.div
        className="absolute right-0 top-0 h-full w-full lg:w-1/2 flex items-center justify-center lg:justify-end pointer-events-none"
        style={{ y: portalY }}
      >
        <div style={{ opacity: 0.3 }}>
          <PortalScene size={580} variant="hero" />
        </div>
      </motion.div>

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(8,11,22,0.85) 100%)' }} />

      <motion.div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20" style={{ opacity: heroO }}>
        <div className="max-w-2xl xl:max-w-3xl">
          <div className="hero-chip mb-6 opacity-0">
            <span className="label-chip">
              <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-pulse" />
              {symposiumInfo.department} · {symposiumInfo.eventDate.label}
            </span>
          </div>

          <h1 className="font-display font-bold leading-none tracking-tightest mb-6">
            <span className="hero-word block text-gradient-aurora opacity-0" style={{ fontSize: 'clamp(4rem,12vw,10rem)' }}>{symposiumInfo.brand}</span>
            <span className="hero-word block text-ice/85 opacity-0" style={{ fontSize: 'clamp(2.5rem,7vw,6rem)' }}>{symposiumInfo.year}</span>
          </h1>

          <p className="hero-sub text-xl sm:text-2xl font-display text-ice/70 mb-1 opacity-0">{symposiumInfo.tagline}</p>
          <p className="hero-sub text-sm font-body tracking-widest uppercase text-electric-blue/70 mb-8 opacity-0">Ignite. Innovate. Inspire.</p>
          <p className="hero-sub text-sm font-body opacity-0" style={{ color: 'rgba(244,245,250,0.35)' }}>
            {symposiumInfo.college}
          </p>

          <div className="hero-count mb-10 opacity-0">
            <p className="text-xs font-body tracking-widest uppercase mt-6 mb-3" style={{ color: 'rgba(244,245,250,0.25)' }}>Time Remaining</p>
            <Countdown />
          </div>

          <div className="flex flex-wrap gap-4">
            <Link to="/technical"     className="hero-cta btn-primary opacity-0"><Cpu size={15} /> Explore Technical <ArrowRight size={14} /></Link>
            <Link to="/non-technical" className="hero-cta btn-creative opacity-0"><Sparkles size={15} /> Non-Technical <ArrowRight size={14} /></Link>
          </div>
        </div>
      </motion.div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        animate={{ y: [0, 7, 0] }} transition={{ duration: 2.2, repeat: Infinity }}>
        <span className="text-xs font-body tracking-widest uppercase" style={{ color: 'rgba(244,245,250,0.2)' }}>Scroll</span>
        <ChevronDown size={14} style={{ color: 'rgba(244,245,250,0.2)' }} />
      </motion.div>
    </section>
  )
}

/* ── ABOUT ────────────────────────────────────────────────────────────── */
function AboutSection() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'rgba(13,17,33,0.6)' }} />
      <div className="absolute left-0 top-0 w-1/2 h-full pointer-events-none" style={{ background: 'radial-gradient(ellipse at left top, rgba(84,43,206,0.1) 0%, transparent 60%)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <ScrollRevealSection variant="left"><div className="label-chip mb-6">About AURIX</div></ScrollRevealSection>
            <ScrollRevealSection variant="left" delay={0.08}>
              <h2 className="section-heading mb-6">The Electric<br /><span className="text-gradient-blue">Dimension</span></h2>
            </ScrollRevealSection>
            <ScrollRevealSection variant="left" delay={0.15}>
              <p className="font-body leading-relaxed mb-4" style={{ color: 'rgba(244,245,250,0.55)' }}>
                {symposiumInfo.title} is hosted by {symposiumInfo.department},
                {` ${symposiumInfo.college}`} — a convergence of technology, creativity, and talent.
              </p>
              <p className="font-body leading-relaxed" style={{ color: 'rgba(244,245,250,0.4)' }}>
                Two distinct universes await you on <strong style={{ color: 'rgba(244,245,250,0.7)' }}>{symposiumInfo.eventDate.label}</strong>. Compete, create, and connect.
              </p>
            </ScrollRevealSection>
            <ScrollRevealSection variant="left" delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-8">
                {[
                  { label: 'Events', value: String(technicalEvents.length + nonTechnicalEvents.length) },
                  { label: 'Universes', value: '2' },
                  { label: 'Medal Places', value: '3' },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <span className="font-display text-5xl font-bold text-gradient-blue block leading-none">{value}</span>
                    <span className="text-xs font-body tracking-widest uppercase mt-2 block" style={{ color: 'rgba(244,245,250,0.35)' }}>{label}</span>
                  </div>
                ))}
              </div>
            </ScrollRevealSection>
            <ScrollRevealSection variant="left" delay={0.25}>
              <div className="mt-8"><Link to="/about" className="btn-secondary">Learn More <ArrowRight size={14} /></Link></div>
            </ScrollRevealSection>
          </div>
          <ScrollRevealSection variant="scale" delay={0.1}>
            <div className="relative flex items-center justify-center h-80 lg:h-96">
              <PortalScene size={360} variant="mini" />
            </div>
          </ScrollRevealSection>
        </div>
      </div>
    </section>
  )
}

/* ── HIGHLIGHTS ───────────────────────────────────────────────────────── */
function HighlightsSection() {
  const highlights = [
    { label: 'Technical Events', value: String(technicalEvents.length), Icon: Cpu, color: '#1677FF' },
    { label: 'Non-Technical Events', value: String(nonTechnicalEvents.length), Icon: Sparkles, color: '#E0399B' },
    { label: 'Eligibility', value: 'TBD', Icon: Users, color: '#20E3D2' },
    { label: 'Awards', value: 'Medals + Certificates', Icon: Trophy, color: '#FFD700' },
  ]
  return (
    <section className="relative py-24" style={{ background: '#080B16' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealSection variant="fade">
          <div className="label-chip mb-8 mx-auto w-fit">Symposium Highlights</div>
        </ScrollRevealSection>
        <ScrollRevealSection variant="up" delay={0.08}>
          <h2 className="section-heading text-center mb-14">
            Explore the <span className="text-gradient-aurora">Experience</span>
          </h2>
        </ScrollRevealSection>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {highlights.map(({ label, value, Icon, color }) => (
            <motion.div key={label} variants={staggerFadeUp} className="card-glass p-7 rounded-sm">
              <div className="w-11 h-11 rounded-sm flex items-center justify-center mb-5"
                style={{ background: `${color}12`, border: `1px solid ${color}28` }}>
                <Icon size={20} style={{ color }} />
              </div>
              <p className="font-display font-bold text-xl text-ice">{value}</p>
              <p className="text-xs font-body tracking-widest uppercase mt-2" style={{ color: 'rgba(244,245,250,0.35)' }}>
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ── CHIEF GUEST ──────────────────────────────────────────────────────── */
function ChiefGuestSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: '#080B16' }} />
      <div className="absolute inset-0 bg-tech-grid" style={{ opacity: 0.25 }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealSection variant="fade"><div className="label-chip mb-10 mx-auto w-fit">Chief Guest</div></ScrollRevealSection>
        <ScrollRevealSection variant="up" delay={0.1}>
          <h2 className="section-heading text-center mb-14">Distinguished <span className="text-gradient-violet">Guest</span></h2>
        </ScrollRevealSection>
        <ScrollRevealSection variant="scale" delay={0.15}>
          <div className="max-w-2xl mx-auto">
            <div className="card-glass rounded-sm p-8 sm:p-12 flex flex-col sm:flex-row gap-8 items-center">
              <div className="w-36 h-36 rounded-sm flex-shrink-0 overflow-hidden flex items-center justify-center relative"
                style={{ background: '#1C2235', border: '1px solid rgba(255,255,255,0.1)' }}>
                {chiefGuest.photo ? (
                  <img src={chiefGuest.photo} alt={chiefGuest.name} className="w-full h-full object-cover" />
                ) : (
                  <>
                    <div className="absolute inset-0 opacity-20" style={{ background: 'linear-gradient(135deg, #542BCE, #1677FF)' }} />
                    <div className="relative text-center px-3">
                      <div className="w-14 h-14 rounded-full mx-auto mb-2 flex items-center justify-center"
                        style={{ background: 'rgba(37,42,59,0.8)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <span style={{ color: 'rgba(244,245,250,0.3)', fontSize: 24 }}>?</span>
                      </div>
                      <p className="text-xs font-body" style={{ color: 'rgba(244,245,250,0.25)' }}>Photo TBD</p>
                    </div>
                  </>
                )}
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ice mb-1">{chiefGuest.name === 'TBD' ? 'To Be Announced' : chiefGuest.name}</p>
                <p className="text-sm font-body mb-0.5" style={{ color: 'rgba(22,119,255,0.7)' }}>{chiefGuest.designation === 'TBD' ? 'Designation — TBD' : chiefGuest.designation}</p>
                <p className="text-xs font-body mb-5" style={{ color: 'rgba(244,245,250,0.35)' }}>{chiefGuest.organization === 'TBD' ? 'Organization — TBD' : chiefGuest.organization}</p>
                <p className="text-sm font-body leading-relaxed" style={{ color: 'rgba(244,245,250,0.5)' }}>{chiefGuest.bio}</p>
              </div>
            </div>
          </div>
        </ScrollRevealSection>
      </div>
    </section>
  )
}

/* ── TECHNICAL PREVIEW ────────────────────────────────────────────────── */
function TechnicalPreview() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0" style={{ background: '#0D1121' }} />
      <div className="absolute inset-0 bg-tech-grid" />
      <div className="absolute right-0 top-0 w-2/3 h-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at right top, rgba(22,119,255,0.09) 0%, transparent 55%)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <ScrollRevealSection variant="left">
              <div className="label-chip mb-4" style={{ borderColor: 'rgba(22,119,255,0.4)', color: '#1677FF' }}>Technical Universe</div>
            </ScrollRevealSection>
            <ScrollRevealSection variant="left" delay={0.08}>
              <h2 className="section-heading">Precision.<br /><span className="text-gradient-blue">Intelligence.</span></h2>
            </ScrollRevealSection>
          </div>
          <ScrollRevealSection variant="right" delay={0.1}>
            <Link to="/technical" className="btn-primary whitespace-nowrap self-start lg:self-auto">Enter Universe <ArrowRight size={16} /></Link>
          </ScrollRevealSection>
        </div>
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={staggerContainer(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          {technicalEvents.map((event, i) => {
            const Icon = TECH_ICONS[event.icon] ?? Cpu
            return (
              <motion.div key={event.id} variants={staggerFadeUp}
                className={`event-card group cursor-pointer p-6 ${i === 0 ? 'lg:col-span-2' : ''}`}
                style={{ borderColor: `${event.accent}1A` }}>
                <Link to={`/technical/events/${event.slug}`} className="block h-full">
                  {event.image && <img src={event.image} alt="" className="w-full aspect-video object-cover rounded-sm mb-5" />}
                  <div className="h-px w-full mb-6" style={{ background: `linear-gradient(90deg, ${event.accent}, transparent)` }} />
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-10 h-10 rounded-sm flex items-center justify-center"
                      style={{ background: `${event.accent}12`, border: `1px solid ${event.accent}28` }}>
                      <Icon size={18} style={{ color: event.accent }} />
                    </div>
                    <span className="text-xs font-body tracking-widest uppercase" style={{ color: 'rgba(244,245,250,0.15)' }}>0{i + 1}</span>
                  </div>
                  <h3 className={`font-display font-bold text-ice mb-2 ${i === 0 ? 'text-2xl' : 'text-lg'}`}>{event.title}</h3>
                  <p className="text-sm font-body leading-relaxed" style={{ color: 'rgba(244,245,250,0.4)' }}>
                    {event.coming_soon ? 'Details will be announced soon.' : event.description}
                  </p>
                  {event.coming_soon && (
                    <span className="mt-4 inline-block px-2 py-0.5 text-xs font-body rounded-sm"
                      style={{ background: `${event.accent}0C`, border: `1px solid ${event.accent}20`, color: `${event.accent}99` }}>
                      Coming Soon
                    </span>
                  )}
                  <div className="mt-6 flex items-center gap-1 text-xs font-body transition-colors duration-200"
                    style={{ color: 'rgba(244,245,250,0.25)' }}>
                    View Details <ArrowRight size={12} />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

/* ── NON-TECHNICAL PREVIEW ────────────────────────────────────────────── */
function NonTechnicalPreview() {
  return (
    <section className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(145deg, #0D0A14 0%, #130A1A 50%, #0A0D18 100%)' }}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div className="absolute -left-40 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(224,57,155,0.1) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 12, repeat: Infinity }} />
        <motion.div className="absolute -right-40 bottom-1/4 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(155,79,212,0.09) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 10, repeat: Infinity, delay: 2 }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <ScrollRevealSection variant="left">
              <div className="label-chip mb-4" style={{ borderColor: 'rgba(224,57,155,0.4)', color: '#E0399B' }}>Non-Technical Universe</div>
            </ScrollRevealSection>
            <ScrollRevealSection variant="left" delay={0.08}>
              <h2 className="section-heading">Expression.<br /><span className="text-gradient-creative">Creativity.</span></h2>
            </ScrollRevealSection>
          </div>
          <ScrollRevealSection variant="right" delay={0.1}>
            <Link to="/non-technical" className="btn-creative whitespace-nowrap self-start lg:self-auto">Enter Universe <ArrowRight size={16} /></Link>
          </ScrollRevealSection>
        </div>
        <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          variants={staggerContainer(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nonTechnicalEvents.filter(e => !e.isEsports).map((event) => {
              const Icon = NONTECH_ICONS[event.icon] ?? Music
              return (
                <motion.div key={event.id} variants={staggerFadeUp}>
                  <Link to={`/non-technical/events/${event.slug}`}
                    className="block event-card p-6 h-full" style={{ borderColor: `${event.accent}1A` }}>
                    {event.image && <img src={event.image} alt="" className="w-full aspect-video object-cover rounded-sm mb-4" />}
                    <div className="w-9 h-9 rounded-full flex items-center justify-center mb-4"
                      style={{ background: `${event.accent}18`, border: `1px solid ${event.accent}28` }}>
                      <Icon size={16} style={{ color: event.accent }} />
                    </div>
                    <h3 className="font-display font-bold text-ice text-base mb-1">{event.title}</h3>
                    <p className="text-xs font-body" style={{ color: 'rgba(244,245,250,0.35)' }}>
                      {event.coming_soon ? 'Details will be announced soon.' : event.description}
                    </p>
                  </Link>
                </motion.div>
              )
            })}
          </div>
          {nonTechnicalEvents.filter(e => e.isEsports).map(event => (
            <motion.div key={event.id} variants={staggerFadeUp}>
              <Link to={`/non-technical/events/${event.slug}`}
                className="block relative event-card p-6 h-full overflow-hidden group"
                style={{ background: 'rgba(255,107,107,0.05)', borderColor: 'rgba(255,107,107,0.28)' }}>
                {event.image && <img src={event.image} alt="" className="w-full aspect-video object-cover rounded-sm mb-5" />}
                <div className="label-chip mb-3" style={{ borderColor: 'rgba(255,107,107,0.4)', color: '#FF6B6B' }}>Featured</div>
                <div className="w-14 h-14 rounded-sm flex items-center justify-center mb-4"
                  style={{ background: 'rgba(255,107,107,0.14)', border: '1px solid rgba(255,107,107,0.3)' }}>
                  <Gamepad2 size={26} style={{ color: '#FF6B6B' }} />
                </div>
                <h3 className="font-display font-bold text-2xl text-ice mb-2">{event.title}</h3>
                <p className="text-sm font-body leading-relaxed mb-4" style={{ color: 'rgba(244,245,250,0.5)' }}>{event.tagline}</p>
                <p className="text-xs font-body leading-relaxed p-3 rounded-sm"
                  style={{ color: 'rgba(255,107,107,0.7)', border: '1px solid rgba(255,107,107,0.2)', background: 'rgba(255,107,107,0.05)' }}>
                  {event.esportsNote}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ── PRIZES ───────────────────────────────────────────────────────────── */
function PrizesSection() {
  const prizeStyles = [
    { Icon: Trophy, color: '#FFD700', bg: 'rgba(255,215,0,0.07)', border: 'rgba(255,215,0,0.22)' },
    { Icon: Medal, color: '#C0C0C0', bg: 'rgba(192,192,192,0.07)', border: 'rgba(192,192,192,0.22)' },
    { Icon: Award, color: '#CD7F32', bg: 'rgba(205,127,50,0.07)', border: 'rgba(205,127,50,0.22)' },
  ]
  const prizes = symposiumInfo.awards.placements.map((prize, index) => ({
    ...prize,
    ...prizeStyles[index],
  }))
  return (
    <section id="awards" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: '#080B16' }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealSection variant="fade"><div className="label-chip mb-8 mx-auto w-fit">Awards &amp; Recognition</div></ScrollRevealSection>
        <ScrollRevealSection variant="up" delay={0.08}>
          <h2 className="section-heading text-center mb-3">Medals &amp; <span className="text-gradient-aurora">Certificates</span></h2>
          <p className="text-center font-body mb-12" style={{ color: 'rgba(244,245,250,0.45)' }}>
            Recognition for winners and every participant.
          </p>
        </ScrollRevealSection>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.article
            variants={staggerFadeUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="card-glass h-full rounded-sm p-7 sm:p-8"
            style={{ borderColor: 'rgba(255,215,0,0.22)' }}
          >
            <div className="flex items-center gap-4 mb-7">
              <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.24)' }}>
                <Trophy size={26} style={{ color: '#FFD700' }} />
              </div>
              <div>
                <p className="font-body text-xs tracking-widest uppercase mb-1" style={{ color: '#FFD700' }}>Medals</p>
                <h3 className="font-display font-bold text-xl text-ice">Top Three Winners</h3>
              </div>
            </div>
            <p className="text-sm font-body text-ice/50 mb-5">{symposiumInfo.awards.medalNote}</p>
            <div className="flex flex-col gap-3">
              {prizes.map(({ place, title, Icon, color, bg, border }) => (
                <div key={place} className="flex items-center gap-4 p-4 rounded-sm"
                  style={{ background: bg, border: `1px solid ${border}` }}>
                  <Icon size={22} style={{ color }} className="flex-shrink-0" />
                  <p className="font-body text-sm text-ice/60">
                    <span className="text-ice font-semibold">{place} Place</span>
                    <span className="mx-2 text-ice/25">·</span>
                    <span>{title}</span>
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            variants={staggerFadeUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="card-glass h-full rounded-sm p-7 sm:p-8 flex flex-col"
            style={{ borderColor: 'rgba(32,227,210,0.2)' }}
          >
            <div className="flex items-center gap-4 mb-7">
              <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(32,227,210,0.08)', border: '1px solid rgba(32,227,210,0.24)' }}>
                <FileText size={25} style={{ color: '#20E3D2' }} />
              </div>
              <div>
                <p className="font-body text-xs tracking-widest uppercase mb-1" style={{ color: '#20E3D2' }}>Participation</p>
                <h3 className="font-display font-bold text-xl text-ice">Certificates</h3>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center text-center rounded-sm p-8"
              style={{ background: 'rgba(32,227,210,0.035)', border: '1px solid rgba(32,227,210,0.12)' }}>
              <div className="w-20 h-24 flex items-center justify-center rounded-sm mb-5"
                style={{ background: 'rgba(32,227,210,0.08)', border: '1px solid rgba(32,227,210,0.24)' }}>
                <FileText size={38} style={{ color: '#20E3D2' }} />
              </div>
              <p className="font-display text-lg sm:text-xl font-bold text-ice leading-relaxed">
                {symposiumInfo.awards.participationCertificate}
              </p>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  )
}

/* ── WHY AURIX ────────────────────────────────────────────────────────── */
function WhyAurixSection() {
  const features = [
    { title: 'Technical Depth', text: 'Explore structured competitive experiences across technology-focused event formats.', Icon: Cpu },
    { title: 'Creative Expression', text: 'Discover events designed for performance, creativity, entertainment and collaboration.', Icon: Sparkles },
    { title: 'Recognition', text: 'Top three winners receive medals, and every participant receives a participation certificate.', Icon: Award },
  ]
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: '#0D1121' }}>
      <div className="absolute inset-0 bg-tech-grid opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealSection variant="fade">
          <div className="label-chip mb-8 mx-auto w-fit">Why AURIX</div>
        </ScrollRevealSection>
        <ScrollRevealSection variant="up" delay={0.08}>
          <h2 className="section-heading text-center mb-14">
            One Symposium. <span className="text-gradient-aurora">Two Universes.</span>
          </h2>
        </ScrollRevealSection>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ title, text, Icon }, index) => (
            <ScrollRevealSection key={title} variant="up" delay={index * 0.1}>
              <div className="card-glass p-8 rounded-sm h-full">
                <div className="w-12 h-12 rounded-sm flex items-center justify-center mb-6"
                  style={{ background: 'rgba(84,43,206,0.12)', border: '1px solid rgba(84,43,206,0.28)' }}>
                  <Icon size={22} className="text-violet-light" />
                </div>
                <h3 className="font-display font-bold text-xl text-ice mb-3">{title}</h3>
                <p className="text-sm font-body leading-relaxed text-ice/45">{text}</p>
              </div>
            </ScrollRevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── SCHEDULE ─────────────────────────────────────────────────────────── */
function ScheduleSection() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0" style={{ background: 'rgba(13,17,33,0.5)' }} />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealSection variant="fade">
          <div className="label-chip mb-8 mx-auto w-fit"><Calendar size={12} /> Schedule · {symposiumInfo.eventDate.label}</div>
        </ScrollRevealSection>
        <ScrollRevealSection variant="up" delay={0.08}>
          <h2 className="section-heading text-center mb-14">Event <span className="text-gradient-blue">Timeline</span></h2>
        </ScrollRevealSection>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(180deg, rgba(22,119,255,0.4), rgba(84,43,206,0.3), transparent)' }} />
          <div className="flex flex-col gap-8">
            {schedule.map((item, i) => (
              <ScrollRevealSection key={item.id} variant="left" delay={i * 0.08}>
                <div className="flex gap-7 items-start">
                  <div className="relative flex-shrink-0 w-12 h-12 rounded-sm flex items-center justify-center z-10"
                    style={{ background: '#0D1121', border: '1px solid rgba(22,119,255,0.2)' }}>
                    <Clock size={16} style={{ color: 'rgba(22,119,255,0.5)' }} />
                  </div>
                  <div className="pb-2 flex-1">
                    <p className="font-display text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(22,119,255,0.55)' }}>{item.time}</p>
                    <h3 className="font-display font-semibold text-ice text-lg mb-1">{item.title}</h3>
                    <p className="text-sm font-body" style={{ color: 'rgba(244,245,250,0.35)' }}>{item.description}</p>
                  </div>
                </div>
              </ScrollRevealSection>
            ))}
          </div>
        </div>
        <ScrollRevealSection variant="up" delay={0.2}>
          <p className="text-center mt-10 text-xs font-body" style={{ color: 'rgba(244,245,250,0.25)' }}>
            Detailed schedule will be announced closer to the event.
          </p>
          <div className="text-center mt-5">
            <Link to="/schedule" className="btn-secondary py-2 px-6 text-xs">View Full Schedule</Link>
          </div>
        </ScrollRevealSection>
      </div>
    </section>
  )
}

/* ── CONTACT ──────────────────────────────────────────────────────────── */
function ContactSection() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0" style={{ background: 'rgba(13,17,33,0.6)' }} />
      <div className="absolute inset-0 bg-tech-grid" style={{ opacity: 0.2 }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealSection variant="fade">
          <div className="label-chip mb-8 mx-auto w-fit"><MapPin size={12} /> Venue &amp; Contact</div>
        </ScrollRevealSection>
        <ScrollRevealSection variant="up" delay={0.08}>
          <h2 className="section-heading text-center mb-14">Find <span className="text-gradient-blue">Us</span></h2>
        </ScrollRevealSection>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <ScrollRevealSection variant="left" delay={0.1}>
            <div className="card-glass p-8 rounded-sm h-full">
              <h3 className="font-display font-semibold text-ice text-lg mb-5">Venue</h3>
              <div className="flex flex-col gap-3">
                <p className="font-display font-bold" style={{ color: 'rgba(244,245,250,0.9)' }}>{venueInfo.college}</p>
                <p className="text-sm font-body" style={{ color: 'rgba(22,119,255,0.6)' }}>{venueInfo.department}</p>
                <p className="text-sm font-body" style={{ color: 'rgba(244,245,250,0.35)' }}>Venue: {venueInfo.venue === 'TBD' ? 'To Be Announced' : venueInfo.venue}</p>
                <p className="text-sm font-body" style={{ color: 'rgba(244,245,250,0.35)' }}>Address: {venueInfo.address === 'TBD' ? 'To Be Announced' : venueInfo.address}</p>
              </div>
            </div>
          </ScrollRevealSection>
          <ScrollRevealSection variant="right" delay={0.1}>
            <div className="card-glass p-8 rounded-sm h-full">
              <h3 className="font-display font-semibold text-ice text-lg mb-5">Contacts</h3>
              <div className="flex flex-col gap-4">
                {venueInfo.contacts.map(c => (
                  <div key={c.role} className="pb-3 last:pb-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <p className="text-xs font-body tracking-widest uppercase mb-1" style={{ color: 'rgba(22,119,255,0.45)' }}>{c.role}</p>
                    <p className="text-sm font-body" style={{ color: 'rgba(244,245,250,0.65)' }}>{c.name === 'TBD' ? 'To Be Announced' : c.name}</p>
                    <p className="text-xs font-body" style={{ color: 'rgba(244,245,250,0.25)' }}>{c.phone === 'TBD' ? 'To Be Announced' : c.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollRevealSection>
        </div>
        <ScrollRevealSection variant="up" delay={0.2}>
          <div className="text-center mt-8">
            <Link to="/contact" className="btn-secondary py-2 px-6 text-xs">Full Contact Page</Link>
          </div>
        </ScrollRevealSection>
      </div>
    </section>
  )
}

/* ── FUN EVENTS (last before footer) ─────────────────────────────────── */
function FunEventsSection() {
  return (
    <section id="fun-events" className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0A080F 0%, #0D0A14 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,57,155,0.35), transparent)' }} />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div className="absolute -left-24 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(224,57,155,0.09) 0%, transparent 70%)', opacity: 1 }}
          animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 9, repeat: Infinity }} />
        <motion.div className="absolute -right-24 top-1/3 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(155,79,212,0.09) 0%, transparent 70%)', opacity: 1 }}
          animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 11, repeat: Infinity, delay: 2 }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealSection variant="fade">
          <div className="flex justify-center mb-6">
            <span className="label-chip" style={{ borderColor: 'rgba(224,57,155,0.4)', color: '#E0399B' }}>
              <Sparkles size={12} /> Fun Events
            </span>
          </div>
        </ScrollRevealSection>
        <ScrollRevealSection variant="up" delay={0.08}>
          <h2 className="section-heading text-center mb-3 text-gradient-creative">Pure. Fun.</h2>
          <p className="text-center font-body mb-14 max-w-md mx-auto" style={{ color: 'rgba(244,245,250,0.35)' }}>
            Fun event names and details will be announced when confirmed.
          </p>
        </ScrollRevealSection>
        <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          variants={staggerContainer(0.15)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          {funEvents.map(ev => {
            const Icon = FUN_ICONS[ev.icon] ?? Star
            return (
              <motion.div key={ev.id} variants={staggerFadeUp}
                className="h-full"
                whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
                <Link to={`/fun/events/${ev.id}`}
                  className="relative block h-full p-8 rounded-sm text-center overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(224,57,155,0.13)' }}>
                  {ev.image && <img src={ev.image} alt="" className="w-full aspect-video object-cover rounded-sm mb-5" />}
                  <motion.div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'rgba(224,57,155,0.09)', border: '1px solid rgba(224,57,155,0.22)' }}
                    whileHover={{ scale: 1.1, rotate: 10 }} transition={{ duration: 0.2 }}>
                    <Icon size={22} style={{ color: '#E0399B' }} />
                  </motion.div>
                  <h3 className="font-display font-bold text-ice text-lg mb-2">{ev.title}</h3>
                  <p className="text-sm font-body" style={{ color: 'rgba(244,245,250,0.35)' }}>{ev.description}</p>
                  <span className="mt-5 inline-block px-3 py-1 rounded-full text-xs font-body"
                    style={{ background: 'rgba(224,57,155,0.06)', border: '1px solid rgba(224,57,155,0.18)', color: 'rgba(224,57,155,0.5)' }}>
                    Coming Soon
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
