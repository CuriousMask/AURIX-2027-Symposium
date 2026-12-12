import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, UserPlus, AlertCircle } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { useAuth } from '../../context/AuthContext'
import { useDimension } from '../../context/DimensionContext'

export default function SignupPage() {
  const { setDimension } = useDimension()
  const { signup, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [form,     setForm]     = useState({ email: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  useEffect(() => { setDimension('neutral') }, [setDimension])
  useEffect(() => {
    if (isAuthenticated) navigate('/complete-profile', { replace: true })
  }, [isAuthenticated]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    setLoading(true)
    try {
      await signup({ email: form.email, password: form.password })
      navigate('/complete-profile', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create account. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    caretColor: '#1677FF',
  }
  const focusIn  = e => e.target.style.borderColor = 'rgba(22,119,255,0.5)'
  const focusOut = e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'
  const labelCls = 'block text-xs font-body tracking-widest uppercase mb-2'
  const inputCls = 'w-full px-4 py-3 rounded-sm font-body text-sm text-ice focus:outline-none transition-all duration-200'

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0" style={{ background: '#0D1121' }} />
      <div className="absolute inset-0 bg-tech-grid" style={{ opacity: 0.3 }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(84,43,206,0.08) 0%, transparent 60%)' }} />

      <div className="relative w-full max-w-md mx-auto px-4">
        <SectionReveal variant="scale">
          <div className="card-glass rounded-sm p-8 sm:p-10">
            <div className="text-center mb-8">
              <h1 className="font-display font-medium text-3xl text-ice mb-2">Create Account</h1>
              <p className="font-body text-sm" style={{ color: 'rgba(244,245,250,0.4)' }}>
                Step 1 of 2 — Account credentials
              </p>
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-8">
              <div className="flex-1 h-1 rounded-full" style={{ background: '#1677FF' }} />
              <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
            </div>

            {error && (
              <motion.div className="flex items-center gap-3 p-4 rounded-sm mb-6"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}
                role="alert" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm font-body">{error}</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label htmlFor="email" className={labelCls} style={{ color: 'rgba(244,245,250,0.5)' }}>
                  Email Address
                </label>
                <input id="email" type="email" autoComplete="email" required
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className={inputCls} style={inputStyle}
                  onFocus={focusIn} onBlur={focusOut}
                />
              </div>

              <div>
                <label htmlFor="password" className={labelCls} style={{ color: 'rgba(244,245,250,0.5)' }}>
                  Password
                </label>
                <div className="relative">
                  <input id="password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="new-password" required
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    placeholder="At least 8 characters"
                    className={`${inputCls} pr-11`} style={inputStyle}
                    onFocus={focusIn} onBlur={focusOut}
                  />
                  <button type="button" onClick={() => setShowPass(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: 'rgba(244,245,250,0.3)' }}
                    aria-label={showPass ? 'Hide password' : 'Show password'}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirm" className={labelCls} style={{ color: 'rgba(244,245,250,0.5)' }}>
                  Confirm Password
                </label>
                <input id="confirm" type="password" autoComplete="new-password" required
                  value={form.confirm}
                  onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
                  placeholder="Repeat your password"
                  className={inputCls} style={inputStyle}
                  onFocus={focusIn} onBlur={focusOut}
                />
              </div>

              <button type="submit" disabled={loading}
                className="btn-primary justify-center mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account…
                  </span>
                ) : (
                  <><UserPlus size={16} /> Create Account</>
                )}
              </button>
            </form>

            <p className="text-center mt-6 text-sm font-body" style={{ color: 'rgba(244,245,250,0.4)' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#1677FF' }}>Sign in</Link>
            </p>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
