import React, { useState, useEffect } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, User, CheckCircle, AlertCircle, ArrowRight, Plus, Minus } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { useDimension } from '../../context/DimensionContext'
import { eventCatalog, symposiumInfo } from '../../data/events'

const eventGroups = [
  { category: 'technical', label: 'Technical Events', events: eventCatalog.technical },
  { category: 'non-technical', label: 'Non-Technical Events', events: eventCatalog.nonTechnical },
]
const registrationEvents = eventGroups.flatMap(({ events }) => events)

export default function RegistrationPage() {
  const { universe }  = useParams()
  const location      = useLocation()
  const { setDimension } = useDimension()

  const requestedEvent = registrationEvents.find(event =>
    event.id === location.state?.eventId || event.slug === location.state?.eventId
  )
  const validRouteUniverse = universe === 'technical' || universe === 'non-technical'
    ? universe
    : null

  const [selectedEventId, setSelectedEventId] = useState(requestedEvent?.id ?? '')
  const [mode, setMode] = useState(requestedEvent?.participationType === 'team' ? 'team' : 'individual')
  const [reviewing, setReviewing] = useState(false)
  const [previewComplete, setPreviewComplete] = useState(false)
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
  const [error, setError]     = useState('')

  const selectedEvent = registrationEvents.find(event => event.id === selectedEventId)
  const activeUniverse = selectedEvent?.universe ?? validRouteUniverse ?? 'neutral'
  const isTech = activeUniverse === 'technical'
  const selectedEventCategory = selectedEvent?.universe === 'technical' ? 'Technical' : 'Non-Technical'
  const accent = selectedEvent?.accent ?? (isTech ? '#1677FF' : activeUniverse === 'non-technical' ? '#E0399B' : '#542BCE')
  const bgStyle = activeUniverse === 'non-technical' ? 'bg-[#0A080F]' : 'bg-dark-700'
  const maxTeamSize = Number.isInteger(selectedEvent?.teamSize?.max) ? selectedEvent.teamSize.max : null
  const minTeamSize = Number.isInteger(selectedEvent?.teamSize?.min) ? selectedEvent.teamSize.min : null

  useEffect(() => {
    const preselectedEvent = registrationEvents.find(event =>
      event.id === location.state?.eventId || event.slug === location.state?.eventId
    )
    setSelectedEventId(preselectedEvent?.id ?? '')
    setMode(preselectedEvent?.participationType === 'team' ? 'team' : 'individual')
    setReviewing(false)
    setPreviewComplete(false)
    setError('')
  }, [location.key, location.state])

  useEffect(() => { setDimension(activeUniverse) }, [activeUniverse, setDimension])

  const selectEvent = (event) => {
    setSelectedEventId(event.id)
    setError('')
    setReviewing(false)
    setPreviewComplete(false)
    if (event.participationType === 'team') setMode('team')
    if (event.participationType === 'individual') setMode('individual')
  }

  const addMember = () => {
    if (maxTeamSize !== null && members.length >= maxTeamSize) return
    setMembers(current => [...current, { name: '', registerNumber: '', year: '', department: '' }])
  }
  const removeMember = (i) => setMembers(current => {
    if (minTeamSize !== null && current.length <= minTeamSize) return current
    return current.filter((_, idx) => idx !== i)
  })
  const updateMember = (i, field, val) =>
    setMembers(m => m.map((item, idx) => idx === i ? { ...item, [field]: val } : item))

  const handleReview = (e) => {
    e.preventDefault()
    setError('')

    if (!selectedEvent) {
      setError('Select an event before reviewing your registration.')
      return
    }

    const requiredStudentDetails = [
      ['name', 'student name'],
      ['collegeName', 'college name'],
      ['department', 'department'],
      ['year', 'year of study'],
      ['email', 'email address'],
      ['phone', 'phone number'],
    ]
    const missingStudentDetails = requiredStudentDetails
      .filter(([field]) => !student[field].trim())
      .map(([, label]) => label)

    if (missingStudentDetails.length > 0) {
      setError(`Complete the required participant details: ${missingStudentDetails.join(', ')}.`)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    if (!/^\d{10}$/.test(student.phone)) {
      setError('Phone number must be exactly 10 digits.')
      return
    }

    if (selectedEvent.participationType === 'team' && mode !== 'team') {
      setError('This event requires team registration.')
      return
    }
    if (selectedEvent.participationType === 'individual' && mode !== 'individual') {
      setError('This event requires individual registration.')
      return
    }

    if (mode === 'team') {
      if (!teamName.trim()) {
        setError('Enter a team name.')
        return
      }
      if (members.some(member => !member.name.trim() || !member.registerNumber.trim() || !member.year.trim() || !member.department.trim())) {
        setError('Complete the name, register number, year, and department for every team member.')
        return
      }
      if (minTeamSize !== null && members.length < minTeamSize) {
        setError(`This event requires at least ${minTeamSize} team member${minTeamSize === 1 ? '' : 's'}.`)
        return
      }
      if (maxTeamSize !== null && members.length > maxTeamSize) {
        setError(`This event allows at most ${maxTeamSize} team member${maxTeamSize === 1 ? '' : 's'}.`)
        return
      }
      const registerNumbers = members.map(member => member.registerNumber.trim().toLowerCase())
      if (new Set(registerNumbers).size !== registerNumbers.length) {
        setError('Each team member must have a unique register number.')
        return
      }
    }

    setPreviewComplete(false)
    setReviewing(true)
  }

  const updateStudent = (field, value) =>
    setStudent((current) => ({ ...current, [field]: value }))

  if (universe && !validRouteUniverse) {
    return (
      <div className="pt-24 pb-20 min-h-screen flex items-center justify-center px-4">
        <div className="card-glass p-8 rounded-sm text-center max-w-md">
          <h1 className="font-display font-medium text-2xl text-ice mb-3">Registration Universe Not Found</h1>
          <Link to="/" className="btn-primary">Return Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className={`pt-24 pb-20 min-h-screen ${bgStyle}`}>
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <SectionReveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm text-xs font-body
                          font-medium tracking-widest uppercase mb-6"
            style={{ border: `1px solid ${accent}40`, color: accent, background: `${accent}08` }}>
            {selectedEvent ? `${selectedEventCategory} Event` : validRouteUniverse ? `${isTech ? 'Technical' : 'Non-Technical'} Events` : 'All Events'}
          </div>
          <h1 className="section-heading section-heading-compact mb-2">
            Registration<br />
            <span style={{ color: accent }}>{symposiumInfo.title}</span>
          </h1>
          <p className="text-ice/40 font-body mb-10">
            Choose from all technical and non-technical events. This frontend preview does not submit or store registration data.
          </p>
        </SectionReveal>

        <AnimatePresence mode="wait" initial={false}>
          {reviewing ? (
            <motion.section
              key="registration-review"
              className="card-glass p-6 sm:p-8 rounded-sm"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              aria-live="polite"
            >
              <div className="flex items-start gap-3 mb-6">
                <CheckCircle size={22} style={{ color: accent }} className="mt-1 flex-shrink-0" />
                <div>
                  <h2 className="font-display font-medium text-2xl text-ice">
                    {previewComplete ? 'Preview complete' : 'Review your registration'}
                  </h2>
                  <p className="text-ice/50 text-sm font-body mt-1">
                    {previewComplete
                      ? 'No registration was submitted or stored. Backend submission is not connected.'
                      : 'Confirm the event and participant details below before finishing this frontend preview.'}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {[
                  ['Event', selectedEvent.title],
                  ['Category', selectedEventCategory],
                  ['Event ID', selectedEvent.id],
                  ['Registration type', mode === 'team' ? 'Team' : 'Individual'],
                  ['Participant', student.name],
                  ['College', student.collegeName],
                  ['Department', student.department],
                  ['Year of study', student.year],
                  ['Email', student.email],
                  ['Phone', student.phone],
                  ...(mode === 'team' ? [['Team name', teamName]] : []),
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <dt className="text-xs font-body tracking-widest uppercase text-ice/35">{label}</dt>
                    <dd className="text-ice/80 font-body break-words mt-1">{value}</dd>
                  </div>
                ))}
              </dl>

              {mode === 'team' && (
                <div className="mt-6">
                  <h3 className="text-xs font-body tracking-widest uppercase text-ice/35 mb-3">Team members</h3>
                  <ul className="flex flex-col gap-2">
                    {members.map((member, index) => (
                      <li key={`${member.registerNumber}-${index}`} className="text-sm text-ice/80 font-body break-words">
                        {index + 1}. {member.name} · {member.registerNumber} · {member.year} · {member.department}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-8">
                {!previewComplete && (
                  <button type="button" onClick={() => setReviewing(false)} className="btn-secondary">
                    Edit Details
                  </button>
                )}
                {previewComplete ? (
                  <button type="button" onClick={() => { setReviewing(false); setPreviewComplete(false) }} className="btn-secondary">
                    Return to Form
                  </button>
                ) : (
                  <button type="button" onClick={() => setPreviewComplete(true)} className={isTech ? 'btn-primary' : 'btn-creative'}>
                    Finish Preview
                  </button>
                )}
              </div>
            </motion.section>
          ) : (
          <motion.form key="registration-form" noValidate onSubmit={handleReview} className="flex flex-col gap-6">
            {/* Error */}
            {error && (
              <motion.div className="flex items-center gap-3 p-4 rounded-sm bg-red-500/10 border border-red-500/20"
                role="alert" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm font-body">{error}</p>
              </motion.div>
            )}

            {/* Event selector */}
            <div className="card-glass p-6 rounded-sm">
              <label className="block text-xs font-body tracking-widest uppercase text-ice/50 mb-3">
                Select Event *
              </label>
              <div className="flex flex-col gap-6">
                {eventGroups.map(({ category, label, events: groupEvents }) => (
                  <fieldset key={category} className="min-w-0">
                    <legend className="font-body font-medium text-ice mb-3">
                      {label} <span className="text-ice/35 text-sm">({groupEvents.length})</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {groupEvents.map(event => (
                        <button
                          key={event.id}
                          type="button"
                          aria-pressed={selectedEventId === event.id}
                          onClick={() => selectEvent(event)}
                          className={`text-left p-4 rounded-sm border transition-all duration-200 font-body text-sm min-w-0
                                      ${selectedEventId === event.id
                                        ? 'text-ice'
                                        : 'border-white/10 bg-white/[0.02] text-ice/50 hover:border-white/20'}`}
                          style={selectedEventId === event.id
                            ? { borderColor: `${event.accent}80`, background: `${event.accent}15` }
                            : undefined}
                        >
                          <span className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: event.accent }}>
                            {category === 'technical' ? 'Technical' : 'Non-Technical'}
                          </span>
                          <span className="block font-display font-medium break-words">{event.title}</span>
                          {event.isEsports && (
                            <span className="block text-xs text-coral/60 mt-2">{event.registrationInstructions}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>
            </div>

            {/* Individual / Team toggle */}
            <div className="card-glass p-6 rounded-sm">
              <p className="text-xs font-body tracking-widest uppercase text-ice/50 mb-3">
                Participation Type *
              </p>
              <p className="text-xs text-ice/35 font-body mb-4">
                {selectedEvent?.participationType === 'team'
                  ? 'Team registration is required for this event.'
                  : selectedEvent?.participationType === 'individual'
                    ? 'Individual registration is required for this event.'
                    : 'Choose individual or team registration.'}
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { key: 'individual', label: 'Individual', icon: User },
                  { key: 'team', label: 'Team', icon: Users },
                ].map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={mode === key}
                    disabled={(selectedEvent?.participationType === 'team' && key === 'individual')
                      || (selectedEvent?.participationType === 'individual' && key === 'team')}
                    onClick={() => { setMode(key); setError('') }}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-sm border
                                font-body text-sm transition-all duration-200
                                ${mode === key
                                  ? 'text-ice'
                                  : 'border-white/10 text-ice/50 hover:border-white/20'}
                                disabled:opacity-40 disabled:cursor-not-allowed`}
                    style={mode === key ? { borderColor: `${accent}80`, background: `${accent}15` } : undefined}
                  >
                    <Icon size={14} /> {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Team name */}
            {mode === 'team' && (
              <div className="card-glass p-6 rounded-sm">
                <label htmlFor="team-name" className="block text-xs font-body tracking-widest uppercase text-ice/50 mb-2">
                  Team Name *
                </label>
                <input
                  id="team-name"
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
                    Team Members * ({members.length})
                  </p>
                  <button type="button" onClick={addMember} disabled={maxTeamSize !== null && members.length >= maxTeamSize}
                    className="flex items-center gap-1 text-xs font-body text-electric-blue/70 hover:text-electric-blue disabled:opacity-40 disabled:cursor-not-allowed">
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
                          <button type="button" onClick={() => removeMember(i)} aria-label={`Remove team member ${i + 1}`}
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
                            aria-label={`${i === 0 ? 'Team Leader' : `Member ${i + 1}`} ${p}`}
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
              className={`${isTech ? 'btn-primary' : 'btn-creative'} justify-center`}
            >
              Review Registration <ArrowRight size={16} />
            </button>

            <p className="text-ice/25 text-xs font-body text-center">
              {symposiumInfo.awards.participationCertificate}
            </p>
          </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
