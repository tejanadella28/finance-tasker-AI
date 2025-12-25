import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE || '/api'

const client = axios.create({
  baseURL,
  withCredentials: true,
})

// Attach JWT if stored
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auto-refresh on 401 once
let isRefreshing = false
let pendingRequests = []

client.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const refreshToken = localStorage.getItem('refresh_token')
    const shouldRetry = error.response?.status === 401 && refreshToken && !original._retry

    if (!shouldRetry) return Promise.reject(error)

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        pendingRequests.push({ resolve, reject })
      }).then((token) => {
        original.headers.Authorization = `Bearer ${token}`
        return client(original)
      })
    }

    try {
      isRefreshing = true
      original._retry = true
      const res = await client.post('/auth/token/refresh/', { refresh: refreshToken })
      const newAccess = res.data.access
      localStorage.setItem('access_token', newAccess)
      pendingRequests.forEach((p) => p.resolve(newAccess))
      pendingRequests = []
      original.headers.Authorization = `Bearer ${newAccess}`
      return client(original)
    } catch (err) {
      pendingRequests.forEach((p) => p.reject(err))
      pendingRequests = []
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      return Promise.reject(err)
    } finally {
      isRefreshing = false
    }
  }
)

export default client
