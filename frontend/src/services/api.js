import axios from 'axios'

const API_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      localStorage.removeItem('user')
      window.location.href = '/'
    }
    return Promise.reject(error)
  }
)

export const getErrorMessage = (error) => {
  if (error.response?.data?.detail) {
    return error.response.data.detail
  }
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  if (error.message) {
    return error.message
  }
  return 'An error occurred'
}

export const authAPI = {
  register: (username, email, password) =>
    api.post('/auth/register/', { username, email, password }),
  login: (email, password) =>
    api.post('/auth/login/', { email, password }),
  logout: () =>
    api.post('/auth/logout/'),
  getProfile: () =>
    api.get('/auth/profile/'),
}

export const noteAPI = {
  create: (content, date) =>
    api.post('/notes/', { content, date }),
  getByDate: (date) => {
    const dateStr = date.toISOString().split('T')[0]
    return api.get('/notes/', { params: { date: dateStr } })
  },
  getAll: () =>
    api.get('/notes/'),
  update: (id, content) =>
    api.patch(`/notes/${id}/`, { content }),
  delete: (id) =>
    api.delete(`/notes/${id}/`),
  generateSummary: (date) => {
    const dateStr = date.toISOString().split('T')[0]
    return api.post(`/notes/generate-summary/`, { date: dateStr })
  },
  getCalendar: () =>
    api.get('/notes/calendar/'),
}

export const summaryAPI = {
  getByDate: (date) => {
    const dateStr = date.toISOString().split('T')[0]
    return api.get('/summaries/', { params: { date: dateStr } })
  },
  getAll: () =>
    api.get('/summaries/'),
  getById: (id) =>
    api.get(`/summaries/${id}/`),
}

export default api
