import { useCallback, useEffect, useState } from 'react'
import { AuthContext } from './auth-context.js'
const API = import.meta.env.VITE_API_URL || 'http://localhost:5001'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('resumeio-token') || '')
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('resumeio-user') || 'null'))
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (token) localStorage.setItem('resumeio-token', token)
    else localStorage.removeItem('resumeio-token')
  }, [token])

  const request = useCallback(async (path, options = {}) => {
    setLoading(true)
    try {
      const response = await fetch(`${API}${path}`, {
        ...options,
        headers: {
          ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...options.headers,
        },
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Request failed')
      return data
    } finally {
      setLoading(false)
    }
  }, [token])

  const authenticate = useCallback(async (path, payload) => {
    const data = await request(path, { method: 'POST', body: JSON.stringify(payload) })
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('resumeio-user', JSON.stringify(data.user))
  }, [request])

  const logout = useCallback(() => {
    setToken('')
    setUser(null)
    localStorage.removeItem('resumeio-user')
  }, [])

  return <AuthContext.Provider value={{ API, token, user, loading, request, authenticate, logout }}>{children}</AuthContext.Provider>
}

