import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach token if present on each request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('aurix_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Global response error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('aurix_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api

// ─── Auth ──────────────────────────────────────────────────────────────────────
export const authService = {
  signup:          (data) => api.post('/auth/signup', data),
  login:           (data) => api.post('/auth/login', data),
  completeProfile: (data) => api.post('/auth/profile', data),
  me:              ()     => api.get('/auth/me'),
}

// ─── Registration ──────────────────────────────────────────────────────────────
export const registrationService = {
  registerIndividual: (data) => api.post('/registrations/individual', data),
  registerTeam:       (data) => api.post('/registrations/team', data),
  myRegistrations:    ()     => api.get('/registrations/my'),
  getByEvent:         (eventId) => api.get(`/registrations/event/${eventId}`),
}

// ─── Events ───────────────────────────────────────────────────────────────────
export const eventService = {
  getAll:    ()        => api.get('/events'),
  getById:   (id)      => api.get(`/events/${id}`),
  getByType: (type)    => api.get(`/events?type=${type}`),
}

// ─── Reports ──────────────────────────────────────────────────────────────────
export const reportService = {
  downloadAll:       () => api.get('/reports/all',       { responseType: 'blob' }),
  downloadByEvent:   (eventId) => api.get(`/reports/event/${eventId}`, { responseType: 'blob' }),
}
