import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, AlertCircle, User } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { useAuth } from '../../context/AuthContext'
import { useDimension } from '../../context/DimensionContext'

const DEPARTMENTS = [
  'Computer Science', 'Information Technology', 'Electronics',
  'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering',
  'Business Administration', 'Commerce', 'Mathematics', 'Physics', 'Other',
]
const YEARS = ['1st Year', '2nd Year', '3rd Year', 'Final Year']

export default function CompleteProfilePage() {
  const { setDimension } = useDimension()
  const { isAuthenticated, profileComplete, completeProfile, user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '', registerNumber: '', department: '', year: '',
    mobile: '', collegeEmail: '',
  })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [done,    setDone]    = useState(false)

  useEffect(() => { setDimension('neutral') }, [setDimension])

  // Redirect if not logged in
  useEffect(() => {
    if (!isAuthenticated) navigate('/login', { replace: true })
  }, [isAuthenticated]) // eslint-disable-line react-hooks/exhaustive-deps

  // Skip if profile already complete
  useEffect(() => {
    if (profileComplete) navigate('/my-registrations', { replace: true })
  }, [profileComplete]) // eslint-disable-line react-hooks/exhaustive-deps

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Client-side validation
    if (!/^\d{10}$/.test(form.mobile)) {
      setError('Mobile number must be exactly 10 digits.')
      return
    }
    if (!form.registerNumber.trim()) {
      setError('Register number is required.')
      return
    }

    setLoading(true)
    try {
      await completeProfile(form)
      setDone(true)
      setTimeout(() => navigate('/my-registrations', { replace: true }), 1800)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputCls = 'w-full px-4 py-3 rounded-sm font-body text-sm text-ice focus:outline-none transition-all duration-200'
  const inputStyle = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', caretColor: '#1677FF' }
  const focusIn  = e => e.target.style.borderColor = 'rgba(22,119,255,0.5)'
  const focusOut = e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'
  const labelCls = 'block text-xs font-body tracking-widest uppercase mb-2'
  const labelStyle = { color: 'rgba(244,245,250,0.5)' }

  if (done) {
    return (
      <div className="pt-24 pb-20 min-h-screen flex items-center justify-center relative">
        <div className="absolute inset-0" style={{ background: '#0D1121' }} />
        <motion.div className="relative text-center"
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <CheckCircle size={56} style={{ color: '#1677FF' }} className="mx-auto mb-4" />
          <h2 className="font-display font-bold text-2xl text-ice mb-2">Profile Complete!</h2>
          <p className="font-body text-sm" style={{ color: 'rgba(244,245,250,0.5)' }}>Redirecting to your dashboard…</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0" style={{ background: '#0D1121' }} />
      <div className="absolute inset-0 bg-tech-grid" style={{ opacity: 0.3 }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(84,43,206,0.08) 0%, transparent 60%)' }} />

      <div className="relative w-full max-w-lg mx-auto px-4">
        <SectionReveal variant="scale">
          <div className="card-glass rounded-sm p-8 sm:p-10">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(22,119,255,0.1)', border: '1px solid rgba(22,119,255,0.3)' }}>
                <User size={22} style={{ color: '#1677FF' }} />
              </div>
              <h1 className="font-display font-bold text-3xl text-ice mb-2">Complete Your Profile</h1>
              <p className="font-body text-sm" style={{ color: 'rgba(244,245,250,0.4)' }}>
                Step 2 of 2 — Student details required for registration
              </p>
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-8">
              <div className="flex-1 h-1 rounded-full" style={{ background: '#1677FF' }} />
              <div className="flex-1 h-1 rounded-full" style={{ background: '#1677FF' }} />
            </div>

            {/* Account email (read-only context) */}
            {user?.email && (
              <p className="text-xs font-body mb-6 px-3 py-2 rounded-sm"
                style={{ background: 'rgba(22,119,255,0.06)', border: '1px solid rgba(22,119,255,0.15)', color: 'rgba(22,119,255,0.7)' }}>
                Account: {user.email}
              </p>
            )}

            {error && (
              <motion.div className="flex items-center gap-3 p-4 rounded-sm mb-6"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm font-body">{error}</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Full Name */}
              <div>
                <label htmlFor="name" className={labelCls} style={labelStyle}>Full Name *</label>
                <input id="name" type="text" required
                  value={form.name} onChange={set('name')}
                  placeholder="As on college ID"
                  className={inputCls} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
              </div>

              {/* Register Number */}
              <div>
                <label htmlFor="regNo" className={labelCls} style={labelStyle}>Register Number *</label>
                <input id="regNo" type="text" required
                  value={form.registerNumber} onChange={set('registerNumber')}
                  placeholder="e.g. 24CS001"
                  className={inputCls} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
              </div>

              {/* Department + Year — 2-col */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="dept" className={labelCls} style={labelStyle}>Department *</label>
                  <select id="dept" required value={form.department} onChange={set('department')}
                    className={inputCls} style={{ ...inputStyle, appearance: 'none' }}
                    onFocus={focusIn} onBlur={focusOut}>
                    <option value="" disabled>Select…</option>
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="year" className={labelCls} style={labelStyle}>Year *</label>
                  <select id="year" required value={form.year} onChange={set('year')}
                    className={inputCls} style={{ ...inputStyle, appearance: 'none' }}
                    onFocus={focusIn} onBlur={focusOut}>
                    <option value="" disabled>Select…</option>
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>

              {/* Mobile */}
              <div>
                <label htmlFor="mobile" className={labelCls} style={labelStyle}>Mobile Number *</label>
                <input id="mobile" type="tel" required
                  value={form.mobile} onChange={set('mobile')}
                  placeholder="10-digit number"
                  maxLength={10}
                  className={inputCls} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
              </div>

              {/* College Email */}
              <div>
                <label htmlFor="collegeEmail" className={labelCls} style={labelStyle}>College Email *</label>
                <input id="collegeEmail" type="email" required
                  value={form.collegeEmail} onChange={set('collegeEmail')}
                  placeholder="yourname@college.edu"
                  className={inputCls} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
              </div>

              <p className="text-xs font-body" style={{ color: 'rgba(244,245,250,0.3)' }}>
                * Only students of New Prince Shri Bhavani Arts and Science College may register for events.
                Your register number will be verified by the organising team.
              </p>

              <button type="submit" disabled={loading}
                className="btn-primary justify-center mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving…
                  </span>
                ) : 'Save Profile & Continue'}
              </button>
            </form>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
