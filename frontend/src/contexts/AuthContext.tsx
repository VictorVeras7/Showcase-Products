import { createContext, useContext, useState } from 'react'
import api from '../api/api'

type AuthContextType = {
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext({} as AuthContextType)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem('access')
  )

  async function login(username: string, password: string) {
    const response = await api.post('auth/token/', { username, password })
    localStorage.setItem('access', response.data.access)
    setIsAuthenticated(true)
  }

  function logout() {
    localStorage.removeItem('access')
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
