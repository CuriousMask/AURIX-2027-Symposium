import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Cpu, Code2, Database, Network } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { staggerContainer, staggerFadeUp } from '../../components/animations/motionVariants'
import { technicalEvents, symposiumInfo } from '../../data/events'
import { useDimension } from '../../context/DimensionContext'

const icons = { 'cpu': Cpu, 'code-2': Code2, 'database': Database, 'network': Network }

export default function TechnicalPage() {
  const { setDimension } = useDimension()
  useEffect(() => { setDimension('technical') }, [setDimension])

  return (
    <div className="min-h-screen bg-dark-800 pt-16">
      {/* Hero — Technical Universe */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid" />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at top right, rgba(22,119,255,0.12) 0%, transparent 60%)' }} />

        {/* Geometric decorative grid lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px bg-electric-blue/10"
              style={{ top: `${10 + i * 15}%`, left: 0, right: 0 }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: i * 0.15, ease: [0.0, 0.0, 0.2, 1.0] }}
            />
          ))}
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px bg-electric-blue/10"
              style={{ left: `${10 + i * 25}%`, top: 0, bottom: 0 }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.5, delay: 0.2 + i * 0.1, ease: [0.0, 0.0, 0.2, 1.0] }}
            />
          ))}
        </div>

        <div className="relative w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
          <SectionReveal variant="left">
            <div className="label-chip mb-6"
              style={{ borderColor: 'rgba(22,119,255,0.4)', color: '#1677FF' }}>
              Technical Universe
            </div>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.1}>
            <h1 className="font-display font-medium leading-[1.05] tracking-tightest mb-6">
              <span className="block text-[clamp(1.875rem,9vw,3rem)] sm:text-7xl text-ice">Precision.</span>
              <span className="block text-[clamp(1.875rem,9vw,3rem)] sm:text-7xl text-gradient-blue">Intelligence.</span>
              <span className="block text-[clamp(1.875rem,9vw,3rem)] sm:text-7xl text-ice/50">Innovation.</span>
            </h1>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.2}>
            <p className="text-ice/50 font-body max-w-lg leading-relaxed mb-8">
              {technicalEvents.length} technical event slots are configured. Official names, descriptions,
              rules and eligibility details will be added when confirmed.
            </p>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.3}>
            <Link to="/register/technical" className="btn-primary">
              Register Now <ArrowRight size={16} />
            </Link>
          </SectionReveal>
        </div>
      </section>

      {/* Events Grid */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-dark-700" />
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-ice mb-12">
              Technical <span className="text-gradient-blue">Events</span>
            </h2>
          </SectionReveal>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {technicalEvents.map((event, i) => {
              const Icon = icons[event.icon] ?? Cpu
              return (
                <motion.div
                  key={event.id}
                  variants={staggerFadeUp}
                  className="relative group"
                >
                  <Link
                    to={`/technical/events/${event.slug}`}
                    className="event-content-card block relative rounded-sm p-8
                               border transition-all duration-500"
                    style={{
                      background: 'rgba(22,119,255,0.03)',
                      borderColor: `${event.accent}20`,
                    }}
                  >
                    {event.image && <img src={event.image} alt="" className="w-full aspect-video object-cover rounded-sm mb-6" />}
                    {/* Animated border glow on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-sm"
                      style={{ boxShadow: `inset 0 0 0 1px ${event.accent}40` }} />

                    {/* Number */}
                    <span className="absolute top-6 right-6 font-body text-6xl font-semibold opacity-5 select-none"
                      style={{ color: event.accent }}>
                      0{i + 1}
                    </span>

                    {/* Top accent line */}
                    <div className="h-px w-16 mb-6"
                      style={{ background: event.accent }} />

                    <div className="flex items-start gap-4 mb-6 min-w-0">
                      <div className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0"
                        style={{ background: `${event.accent}10`, border: `1px solid ${event.accent}25` }}>
                        <Icon size={22} style={{ color: event.accent }} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display font-medium text-xl text-ice">{event.title}</h3>
                        <p className="text-ice/40 text-xs font-body mt-1">{event.tagline}</p>
                      </div>
                    </div>

                    <p className="text-ice/50 font-body text-sm leading-relaxed mb-6">
                      {event.coming_soon ? 'Details will be announced soon.' : event.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex min-w-0 flex-wrap gap-2">
                        {event.participationType !== 'TBD' && (
                          <span className="text-xs font-body px-2 py-0.5 rounded-sm border"
                            style={{ borderColor: `${event.accent}25`, color: event.accent }}>
                            {event.participationType}
                          </span>
                        )}
                        {event.coming_soon && (
                          <span className="text-xs font-body px-2 py-0.5 rounded-sm border border-white/10 text-ice/30">
                            Coming Soon
                          </span>
                        )}
                      </div>
                      <span className="flex items-center gap-1.5 text-xs font-body text-ice/30
                                       group-hover:text-electric-blue transition-colors">
                        Details <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Registration CTA */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-dark-800" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-ice mb-4">
              Ready to <span className="text-gradient-blue">Compete?</span>
            </h2>
            <p className="text-ice/50 font-body mb-8">
              Registration is currently a frontend preview. {symposiumInfo.eligibility}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register/technical" className="btn-primary">Register — Technical</Link>
              <Link to="/non-technical" className="btn-secondary">Explore Non-Technical</Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  )
}
