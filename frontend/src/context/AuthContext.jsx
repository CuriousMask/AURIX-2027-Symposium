import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null)
  const [token,   setToken]   = useState(() => localStorage.getItem('aurix_token'))
  const [loading, setLoading] = useState(true)

  // ── Restore session on mount ───────────────────────────────────────
  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      api.get('/auth/me')
        .then(res => setUser(res.data))
        .catch(() => _clearSession())
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const _clearSession = useCallback(() => {
    localStorage.removeItem('aurix_token')
    delete api.defaults.headers.common['Authorization']
    setToken(null)
    setUser(null)
  }, [])

  // ── Signup — email + password only ────────────────────────────────
  const signup = useCallback(async ({ email, password }) => {
    const res = await api.post('/auth/signup', { email, password })
    const { token: jwt, user: userData } = res.data
    localStorage.setItem('aurix_token', jwt)
    api.defaults.headers.common['Authorization'] = `Bearer ${jwt}`
    setToken(jwt)
    setUser(userData)
    return userData
  }, [])

  // ── Login — email + password ───────────────────────────────────────
  const login = useCallback(async ({ email, password }) => {
    const res = await api.post('/auth/login', { email, password })
    const { token: jwt, user: userData } = res.data
    localStorage.setItem('aurix_token', jwt)
    api.defaults.headers.common['Authorization'] = `Bearer ${jwt}`
    setToken(jwt)
    setUser(userData)
    return userData
  }, [])

  // ── Complete student profile ───────────────────────────────────────
  const completeProfile = useCallback(async (profileData) => {
    const res = await api.post('/auth/profile', profileData)
    setUser(res.data)
    return res.data
  }, [])

  // ── Logout ────────────────────────────────────────────────────────
  const logout = useCallback(() => _clearSession(), [_clearSession])

  /**
   * profileComplete — true when the backend user record has
   * name + registerNumber filled in. Guards event registration.
   */
  const profileComplete = !!(user?.name && user?.registerNumber)

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      isAuthenticated: !!user,
      profileComplete,
      signup,
      login,
      completeProfile,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
