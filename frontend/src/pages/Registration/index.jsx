import React, { useState, useEffect } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, User, CheckCircle, AlertCircle, ArrowRight, Plus, Minus } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { useDimension } from '../../context/DimensionContext'
import { technicalEvents, nonTechnicalEvents } from '../../data/events'

export default function RegistrationPage() {
  const { universe }  = useParams()
  const location      = useLocation()
  const { setDimension } = useDimension()

  const isTech = universe === 'technical'

  useEffect(() => { setDimension(universe) }, [universe, setDimension])

  const events = isTech ? technicalEvents : nonTechnicalEvents

  const [mode, setMode]       = useState('individual')  // 'individual' | 'team'
  const [selectedEvent, setSelectedEvent] = useState(location.state?.eventId ?? '')
  const [teamName, setTeamName]           = useState('')
  const [members, setMembers]             = useState([{ name: '', registerNumber: '', year: '', department: '' }])
  const [student, setStudent]             = useState({
    name: '',
    collegeName: '',
    department: '',
    year: '',
    email: '',
    phone: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState(null)

  const addMember = () => setMembers(m => [...m, { name: '', registerNumber: '', year: '', department: '' }])
  const removeMember = (i) => setMembers(m => m.filter((_, idx) => idx !== i))
  const updateMember = (i, field, val) =>
    setMembers(m => m.map((item, idx) => idx === i ? { ...item, [field]: val } : item))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!/^\\d{10}$/.test(student.phone)) {
      setError('Phone number must be exactly 10 digits.')
      setLoading(false)
      return
    }

    await new Promise((resolve) => setTimeout(resolve, 450))
    setSuccess({
      eventId: selectedEvent,
      universe,
      mode,
    })
    setLoading(false)
  }

  const updateStudent = (field, value) =>
    setStudent((current) => ({ ...current, [field]: value }))

  if (universe !== 'technical' && universe !== 'non-technical') {
    return (
      <div className="pt-24 pb-20 min-h-screen flex items-center justify-center px-4">
        <div className="card-glass p-8 rounded-sm text-center max-w-md">
          <h1 className="font-display font-bold text-2xl text-ice mb-3">Registration Universe Not Found</h1>
          <Link to="/" className="btn-primary">Return Home</Link>
        </div>
      </div>
    )
  }

  const accent = isTech ? '#1677FF' : '#E0399B'
  const bgStyle = isTech
    ? 'bg-dark-700'
    : 'bg-[#0A080F]'

  return (
    <div className={`pt-24 pb-20 min-h-screen ${bgStyle}`}>
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <SectionReveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm text-xs font-body
                          font-medium tracking-widest uppercase mb-6"
            style={{ border: `1px solid ${accent}40`, color: accent, background: `${accent}08` }}>
            {isTech ? 'Technical' : 'Non-Technical'} Registration
          </div>
          <h1 className="section-heading mb-2">
            Register for<br />
            <span style={{ color: accent }}>AURIX 2027</span>
          </h1>
          <p className="text-ice/40 font-body mb-10">
            Only students of New Prince Shri Bhavani Arts and Science College may register.
          </p>
        </SectionReveal>

        {/* Success state */}
        <AnimatePresence>
          {success && (
            <motion.div
              className="card-glass p-8 rounded-sm text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle size={40} style={{ color: accent }} className="mx-auto mb-4" />
              <h2 className="font-display font-bold text-2xl text-ice mb-2">Registration Details Complete</h2>
              <p className="text-ice/40 text-sm font-body mb-6">
                This is a frontend preview. Submission is not stored until backend integration is approved.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to={isTech ? '/technical' : '/non-technical'} className="btn-primary">View Events</Link>
                <button onClick={() => setSuccess(null)} className="btn-secondary">Register Another</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!success && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Error */}
            {error && (
              <motion.div className="flex items-center gap-3 p-4 rounded-sm bg-red-500/10 border border-red-500/20"
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm font-body">{error}</p>
              </motion.div>
            )}

            {/* Event selector */}
            <div className="card-glass p-6 rounded-sm">
              <label className="block text-xs font-body tracking-widest uppercase text-ice/50 mb-3">
                Select Event *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {events.map(ev => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedEvent(ev.id)}
                    className={`text-left p-4 rounded-sm border transition-all duration-200
                                font-body text-sm
                                ${selectedEvent === ev.id
                                  ? 'border-electric-blue/50 bg-electric-blue/10 text-ice'
                                  : 'border-white/10 bg-white/[0.02] text-ice/50 hover:border-white/20'}`}
                  >
                    <p className="font-display font-semibold">{ev.title}</p>
                    {ev.isEsports && (
                      <p className="text-xs text-coral/60 mt-1">Pay fee to Symposium Head</p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Individual / Team toggle */}
            <div className="card-glass p-6 rounded-sm">
              <p className="text-xs font-body tracking-widest uppercase text-ice/50 mb-3">
                Participation Type *
              </p>
              <div className="flex gap-3">
                {[
                  { key: 'individual', label: 'Individual', icon: User },
                  { key: 'team', label: 'Team', icon: Users },
                ].map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-sm border
                                font-body text-sm transition-all duration-200
                                ${mode === key
                                  ? 'border-electric-blue/50 bg-electric-blue/10 text-ice'
                                  : 'border-white/10 text-ice/50 hover:border-white/20'}`}
                  >
                    <Icon size={14} /> {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Team name */}
            {mode === 'team' && (
              <div className="card-glass p-6 rounded-sm">
                <label className="block text-xs font-body tracking-widest uppercase text-ice/50 mb-2">
                  Team Name *
                </label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={e => setTeamName(e.target.value)}
                  placeholder="Enter team name"
                  className="w-full px-4 py-3 rounded-sm font-body text-sm
                             bg-white/[0.04] border border-white/10 text-ice placeholder-ice/20
                             focus:outline-none focus:border-electric-blue/50 transition-all"
                />
              </div>
            )}

            {/* Members */}
            {mode === 'team' && (
              <div className="card-glass p-6 rounded-sm">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-body tracking-widest uppercase text-ice/50">
                    Team Members *
                  </p>
                  <button type="button" onClick={addMember}
                    className="flex items-center gap-1 text-xs font-body text-electric-blue/70 hover:text-electric-blue">
                    <Plus size={12} /> Add Member
                  </button>
                </div>
                <div className="flex flex-col gap-4">
                  {members.map((m, i) => (
                    <div key={i} className="p-4 rounded-sm bg-white/[0.02] border border-white/5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-body text-ice/40">
                          {i === 0 ? 'Team Leader' : `Member ${i + 1}`}
                        </span>
                        {i > 0 && (
                          <button type="button" onClick={() => removeMember(i)}
                            className="text-ice/30 hover:text-red-400">
                            <Minus size={12} />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          { f: 'name', p: 'Full Name', t: 'text' },
                          { f: 'registerNumber', p: 'Register Number', t: 'text' },
                          { f: 'year', p: 'Year (1/2/3)', t: 'text' },
                          { f: 'department', p: 'Department', t: 'text' },
                        ].map(({ f, p, t }) => (
                          <input key={f} type={t} required placeholder={p} value={m[f]}
                            onChange={e => updateMember(i, f, e.target.value)}
                            className="px-3 py-2.5 rounded-sm font-body text-sm
                                       bg-white/[0.04] border border-white/10 text-ice placeholder-ice/20
                                       focus:outline-none focus:border-electric-blue/40 transition-all" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Student details */}
            {(mode === 'individual' || mode === 'team') && (
              <div className="card-glass p-6 rounded-sm">
                <p className="text-xs font-body tracking-widest uppercase text-ice/50 mb-3">Student Details *</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { field: 'name', label: 'Student Name', type: 'text', placeholder: 'Full name' },
                    { field: 'collegeName', label: 'College Name', type: 'text', placeholder: 'College name' },
                    { field: 'department', label: 'Department', type: 'text', placeholder: 'Department' },
                    { field: 'year', label: 'Year of Study', type: 'text', placeholder: '1 / 2 / 3 / 4' },
                    { field: 'email', label: 'Email', type: 'email', placeholder: 'student@example.com' },
                    { field: 'phone', label: 'Phone Number', type: 'tel', placeholder: '10-digit number' },
                  ].map(({ field, label, type, placeholder }) => (
                    <label key={field} className="text-xs font-body text-ice/40">
                      {label}
                      <input
                        type={type}
                        required
                        value={student[field]}
                        onChange={(event) => updateStudent(field, event.target.value)}
                        placeholder={placeholder}
                        maxLength={field === 'phone' ? 10 : undefined}
                        className="mt-2 w-full px-3 py-2.5 rounded-sm font-body text-sm
                                   bg-white/[0.04] border border-white/10 text-ice placeholder-ice/20
                                   focus:outline-none focus:border-electric-blue/40 transition-all"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !selectedEvent}
              className={`${isTech ? 'btn-primary' : 'btn-creative'} justify-center
                          disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Registering…
                </span>
              ) : (
                <>Complete Registration <ArrowRight size={16} /></>
              )}
            </button>

            <p className="text-ice/25 text-xs font-body text-center">
              By registering you agree to the event rules. All participants receive certificates.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
