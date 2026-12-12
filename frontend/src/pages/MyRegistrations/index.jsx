import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Hash, Users, CheckCircle, Clock, ArrowRight, LogOut } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { staggerContainer, staggerFadeUp } from '../../components/animations/motionVariants'
import { useAuth } from '../../context/AuthContext'
import { registrationService } from '../../services/api'
import { useDimension } from '../../context/DimensionContext'

export default function MyRegistrationsPage() {
  const { isAuthenticated, user, logout } = useAuth()
  const { setDimension } = useDimension()
  const navigate          = useNavigate()

  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading]             = useState(true)
  const [error, setError]                 = useState('')

  useEffect(() => { setDimension('neutral') }, [setDimension])

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login', { replace: true }); return }
    registrationService.myRegistrations()
      .then(res => setRegistrations(res.data))
      .catch(() => setError('Could not load registrations.'))
      .finally(() => setLoading(false))
  }, [isAuthenticated, navigate])

  if (!isAuthenticated) return null

  return (
    <div className="pt-24 pb-20 min-h-screen bg-dark-700">
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-12">
            <div>
              <div className="label-chip mb-4">My Dashboard</div>
              <h1 className="font-display font-medium text-4xl text-ice">
                {user?.name ?? 'Participant'}<span className="text-electric-blue">.</span>
              </h1>
              <p className="text-ice/40 font-body mt-1">{user?.registerNumber ?? ''} · {user?.department ?? ''}</p>
            </div>
            <button onClick={logout}
              className="flex items-center gap-2 btn-secondary py-2 text-xs self-start">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </SectionReveal>

        {/* Profile card */}
        <SectionReveal variant="up" delay={0.1}>
          <div className="card-glass p-6 rounded-sm mb-10">
            <div className="grid sm:grid-cols-4 gap-4">
              {[
                { label: 'Name',          value: user?.name ?? '—' },
                { label: 'Register No.',  value: user?.registerNumber ?? '—' },
                { label: 'Department',    value: user?.department ?? '—' },
                { label: 'Year',          value: user?.year ?? '—' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs font-body tracking-widest uppercase text-electric-blue/50 mb-1">{label}</p>
                  <p className="font-body font-semibold text-ice text-sm">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Registrations */}
        <SectionReveal variant="up" delay={0.2}>
          <h2 className="font-display font-medium text-xl text-ice mb-6">
            Registered Events
            <span className="ml-2 text-electric-blue/60 text-base">({registrations.length})</span>
          </h2>
        </SectionReveal>

        {loading && (
          <div className="text-center py-16">
            <span className="w-8 h-8 border-2 border-electric-blue/30 border-t-electric-blue rounded-full animate-spin inline-block" />
          </div>
        )}

        {error && (
          <div role="alert" className="card-glass p-6 rounded-sm text-center text-ice/50 font-body">{error}</div>
        )}

        {!loading && !error && registrations.length === 0 && (
          <div className="card-glass p-10 rounded-sm text-center">
            <Clock size={32} className="text-ice/20 mx-auto mb-4" />
            <p className="text-ice/50 font-body mb-6">You haven't registered for any events yet.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register/technical" className="btn-primary text-sm py-2.5">Register — Technical</Link>
              <Link to="/register/non-technical" className="btn-creative text-sm py-2.5">Register — Non-Technical</Link>
            </div>
          </div>
        )}

        {!loading && registrations.length > 0 && (
          <motion.div
            className="grid gap-4"
            variants={staggerContainer(0.1)}
            initial="hidden"
            animate="visible"
          >
            {registrations.map((reg) => (
              <motion.div key={reg.id} variants={staggerFadeUp}>
                <div className="card-glass p-6 rounded-sm">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display font-medium text-ice text-lg">{reg.eventName}</span>
                        <span className={`px-2 py-0.5 rounded-sm text-xs font-body
                                          ${reg.universe === 'technical'
                                            ? 'bg-electric-blue/10 text-electric-blue border border-electric-blue/20'
                                            : 'bg-magenta/10 text-magenta border border-magenta/20'}`}>
                          {reg.universe === 'technical' ? 'Technical' : 'Non-Technical'}
                        </span>
                        {reg.isTeam && (
                          <span className="px-2 py-0.5 rounded-sm text-xs font-body
                                           bg-cyan/10 text-cyan border border-cyan/20">
                            Team
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm font-body text-ice/50">
                        <span className="flex items-center gap-1.5">
                          <Hash size={12} /> {reg.registrationId}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar size={12} /> {reg.registeredAt ? new Date(reg.registeredAt).toLocaleDateString() : '—'}
                        </span>
                        {reg.teamName && (
                          <span className="flex items-center gap-1.5">
                            <Users size={12} /> {reg.teamName}
                          </span>
                        )}
                      </div>
                      {reg.isEsports && (
                        <p className={`text-xs font-body px-2 py-1 rounded-sm w-fit
                                       ${reg.esportsFeePaid
                                         ? 'bg-green-500/10 text-green-400 border border-green-400/20'
                                         : 'bg-orange-500/10 text-orange-400 border border-orange-400/20'}`}>
                          Esports Fee: {reg.esportsFeePaid ? '✓ Confirmed' : 'Pending verification'}
                        </p>
                      )}
                    </div>
                    <div className="flex-shrink-0">
                      <span className={`flex items-center gap-1.5 text-xs font-body px-3 py-1.5 rounded-sm
                                        ${reg.status === 'confirmed'
                                          ? 'bg-green-500/10 text-green-400 border border-green-400/20'
                                          : 'bg-ice/5 text-ice/40 border border-white/10'}`}>
                        <CheckCircle size={12} />
                        {reg.status ?? 'confirmed'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && (
          <SectionReveal variant="up" delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/register/technical" className="btn-primary text-sm py-2.5">
                Register Another Event <ArrowRight size={14} />
              </Link>
            </div>
          </SectionReveal>
        )}
      </div>
    </div>
  )
}
