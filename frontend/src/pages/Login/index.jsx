import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { useAuth } from '../../context/AuthContext'
import { useDimension } from '../../context/DimensionContext'

export default function LoginPage() {
  const { setDimension } = useDimension()
  const { login, isAuthenticated, profileComplete } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()
  const from      = location.state?.from?.pathname || '/my-registrations'

  const [form,     setForm]     = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  useEffect(() => { setDimension('neutral') }, [setDimension])

  // Redirect if already fully authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(profileComplete ? from : '/complete-profile', { replace: true })
    }
  }, [isAuthenticated, profileComplete]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(form)
      // profileComplete is derived from the returned user object
      const complete = !!(user?.name && user?.registerNumber)
      navigate(complete ? from : '/complete-profile', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0" style={{ background: '#0D1121' }} />
      <div className="absolute inset-0 bg-tech-grid" style={{ opacity: 0.3 }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(84,43,206,0.08) 0%, transparent 60%)' }} />

      <div className="relative w-full max-w-md mx-auto px-4">
        <SectionReveal variant="scale">
          <div className="card-glass rounded-sm p-8 sm:p-10">
            <div className="text-center mb-8">
              <h1 className="font-display font-medium text-3xl text-ice mb-2">Sign In</h1>
              <p className="font-body text-sm" style={{ color: 'rgba(244,245,250,0.4)' }}>
                Access your AURIX 2027 account
              </p>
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
                <label htmlFor="email" className="block text-xs font-body tracking-widest uppercase mb-2"
                  style={{ color: 'rgba(244,245,250,0.5)' }}>
                  Email Address
                </label>
                <input id="email" type="email" autoComplete="email" required
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-sm font-body text-sm text-ice
                             focus:outline-none transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    caretColor: '#1677FF',
                  }}
                  onFocus={e => e.target.style.borderColor = 'rgba(22,119,255,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-xs font-body tracking-widest uppercase mb-2"
                  style={{ color: 'rgba(244,245,250,0.5)' }}>
                  Password
                </label>
                <div className="relative">
                  <input id="password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password" required
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 pr-11 rounded-sm font-body text-sm text-ice
                               focus:outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      caretColor: '#1677FF',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(22,119,255,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                  <button type="button" onClick={() => setShowPass(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: 'rgba(244,245,250,0.3)' }}
                    aria-label={showPass ? 'Hide password' : 'Show password'}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="btn-primary justify-center mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in…
                  </span>
                ) : (
                  <><LogIn size={16} /> Sign In</>
                )}
              </button>
            </form>

            <p className="text-center mt-6 text-sm font-body" style={{ color: 'rgba(244,245,250,0.4)' }}>
              Don't have an account?{' '}
              <Link to="/signup" className="transition-colors" style={{ color: '#1677FF' }}
                onMouseEnter={e => e.target.style.color = 'rgba(22,119,255,0.8)'}
                onMouseLeave={e => e.target.style.color = '#1677FF'}>
                Create account
              </Link>
            </p>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
