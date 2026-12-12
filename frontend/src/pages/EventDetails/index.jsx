import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Users, Trophy, Clock, AlertCircle, Gamepad2 } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { getTechnicalEventById, getNonTechnicalEventById, getFunEventById } from '../../data/events'
import { useDimension } from '../../context/DimensionContext'

export default function EventDetailsPage({ universe }) {
  const { eventId } = useParams()
  const navigate    = useNavigate()
  const { setDimension } = useDimension()

  const isFun = universe === 'fun'
  const event = universe === 'technical'
    ? getTechnicalEventById(eventId)
    : isFun
      ? getFunEventById(eventId)
      : getNonTechnicalEventById(eventId)

  useEffect(() => {
    setDimension(isFun ? 'neutral' : universe)
  }, [universe, isFun, setDimension])

  const isTech = universe === 'technical'
  const eventCategory = isTech ? 'Technical' : isFun ? 'Fun' : 'Non-Technical'
  const accent = isTech ? '#1677FF' : (event?.accent ?? '#E0399B')

  if (!event) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-ice/50 font-body mb-4">Event not found.</p>
          <Link to={isTech ? '/technical' : isFun ? '/' : '/non-technical'} className="btn-secondary">
            ← Back
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20 min-h-screen">
      {/* Back nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-body text-ice/40 hover:text-ice transition-colors"
        >
          <ArrowLeft size={14} /> Back to {isFun ? 'Fun Events' : `${eventCategory} Universe`}
        </button>
      </div>

      {/* Event hero */}
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at top left, ${accent}0F 0%, transparent 60%)`,
          }} />
        {isTech && <div className="absolute inset-0 bg-tech-grid opacity-30" />}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal variant="left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm text-xs font-body
                            font-medium tracking-widest uppercase mb-6"
              style={{ border: `1px solid ${accent}40`, color: accent, background: `${accent}08` }}>
              {eventCategory} · Event
            </div>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.1}>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-ice mb-4">
              {event.title}
            </h1>
            <p className="text-ice/60 font-body text-lg mb-8">{event.tagline}</p>
            {event.image && (
              <img
                src={event.image}
                alt={`${event.title} event`}
                className="w-full max-w-3xl aspect-video object-cover rounded-sm"
              />
            )}
          </SectionReveal>
        </div>
      </section>

      {/* Content grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* About */}
            <SectionReveal variant="up">
              <div className="card-glass p-8 rounded-sm">
                <h2 className="font-display font-medium text-xl text-ice mb-4">About the Event</h2>
                <p className="text-ice/60 font-body leading-relaxed">{event.about}</p>
              </div>
            </SectionReveal>

            {/* Rules */}
            <SectionReveal variant="up" delay={0.1}>
              <div className="card-glass p-8 rounded-sm">
                <h2 className="font-display font-medium text-xl text-ice mb-4">Rules & Regulations</h2>
                {event.rules && event.rules.length > 0 ? (
                  <ul className="flex flex-col gap-3">
                    {event.rules.map((rule, i) => (
                      <li key={i} className="flex gap-3 text-ice/60 font-body text-sm">
                        <span style={{ color: accent }} className="flex-shrink-0 font-semibold">{i + 1}.</span>
                        {rule}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex items-center gap-3 p-4 rounded-sm bg-white/[0.03] border border-white/5">
                    <AlertCircle size={16} className="text-ice/30" />
                    <p className="text-ice/40 font-body text-sm">
                      Rules and regulations will be announced soon.
                    </p>
                  </div>
                )}
              </div>
            </SectionReveal>

            {/* Eligibility */}
            <SectionReveal variant="up" delay={0.15}>
              <div className="card-glass p-8 rounded-sm">
                <h2 className="font-display font-medium text-xl text-ice mb-4">Eligibility</h2>
                <p className="text-ice/60 font-body leading-relaxed">{event.eligibility}</p>
              </div>
            </SectionReveal>

            {/* Registration instructions */}
            {!event.isEsports && (
              <SectionReveal variant="up" delay={0.2}>
                <div className="card-glass p-8 rounded-sm">
                  <h2 className="font-display font-medium text-xl text-ice mb-4">Registration Instructions</h2>
                  <p className="text-ice/60 font-body leading-relaxed">{event.registrationInstructions}</p>
                </div>
              </SectionReveal>
            )}

            {/* Esports special note */}
            {event.isEsports && (
              <SectionReveal variant="up" delay={0.25}>
                <div className="p-6 rounded-sm"
                  style={{ background: 'rgba(255,107,107,0.05)', border: '1px solid rgba(255,107,107,0.2)' }}>
                  <div className="flex items-start gap-3">
                    <Gamepad2 size={18} className="text-coral flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-medium text-coral mb-2">Esports Registration Note</h3>
                      <p className="text-ice/60 font-body text-sm leading-relaxed">
                        {event.registrationInstructions}
                      </p>
                      <p className="text-ice/40 font-body text-xs mt-2">
                        Entry Fee: {event.entryFee === 'TBD' ? 'To Be Announced' : event.entryFee}
                      </p>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            {/* Quick info */}
            <SectionReveal variant="right">
              <div className="card-glass p-6 rounded-sm">
                <h3 className="font-display font-medium text-ice text-sm mb-4 tracking-wider uppercase">
                  Event Details
                </h3>
                <div className="flex flex-col gap-4">
                  {[
                    { icon: Users, label: 'Participation', value: event.participationType === 'TBD' ? 'TBD' : event.participationType },
                    { icon: Trophy, label: 'Entry Fee', value: event.entryFee === 'TBD' ? 'To Be Announced' : event.entryFee },
                    {
                      icon: Users,
                      label: 'Team Size',
                      value: event.teamSize?.min
                        ? `${event.teamSize.min}–${event.teamSize.max} members`
                        : 'TBD',
                    },
                    { icon: Trophy, label: '1st Prize', value: event.prize?.first ?? 'To Be Announced' },
                    { icon: Trophy, label: '2nd Prize', value: event.prize?.second ?? 'To Be Announced' },
                    { icon: Trophy, label: '3rd Prize', value: event.prize?.third ?? 'To Be Announced' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon size={14} style={{ color: accent }} className="mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-body tracking-widest uppercase text-ice/30">{label}</p>
                        <p className="text-sm font-body text-ice/70">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            {/* Coordinator */}
            <SectionReveal variant="right" delay={0.1}>
              <div className="card-glass p-6 rounded-sm">
                <h3 className="font-display font-medium text-ice text-sm mb-4 tracking-wider uppercase">
                  Coordinator
                </h3>
                <div className="flex flex-col gap-2">
                  <p className="text-ice/70 font-body text-sm">
                    {event.coordinator.name === 'TBD' ? 'To Be Announced' : event.coordinator.name}
                  </p>
                  <p className="text-ice/40 font-body text-xs">{event.coordinator.phone}</p>
                  <p className="text-ice/40 font-body text-xs">{event.coordinator.email}</p>
                </div>
              </div>
            </SectionReveal>

            {/* Register CTA */}
            <SectionReveal variant="right" delay={0.2}>
              <div className="flex flex-col gap-3">
                {!isFun && (
                  <>
                  <Link
                    to={`/register/${universe}`}
                    state={{ eventId: event.id }}
                    className={isTech ? 'btn-primary' : 'btn-creative'}
                  >
                    {event.registrationOpen ? 'Continue to Registration' : 'Preview Registration'} <ArrowRight size={16} />
                  </Link>
                  {!event.registrationOpen && (
                    <p className="text-ice/35 text-xs font-body text-center">
                      This opens a frontend preview; registration is not submitted or stored.
                    </p>
                  )}
                  </>
                )}
                {isFun && (
                  <div className="p-4 rounded-sm text-center border border-white/10">
                    <Clock size={16} className="text-ice/30 mx-auto mb-2" />
                    <p className="text-ice/40 text-xs font-body">Event information will be announced soon</p>
                  </div>
                )}
                <Link
                  to={isTech ? '/technical' : isFun ? '/' : '/non-technical'}
                  className="btn-secondary text-xs text-center"
                >
                  ← {isFun ? 'Home' : 'All Events'}
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </div>
  )
}
