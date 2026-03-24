"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { User } from './types'

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (provider: 'google' | 'whop') => void
  signOut: () => void
  updateUser: (updates: Partial<User>) => void
  updateCredits: (amount: number) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user for development
const MOCK_USER: User = {
  uid: 'user_123',
  name: 'John Doe',
  email: 'john@example.com',
  photo: null,
  provider: 'google',
  credits: 20,
  totalMessagesUsed: 0,
  plan: 'free',
  storeUrl: '',
  whatYouSell: '',
  targetAudience: '',
  personality: 'balanced',
  responseLength: 'medium',
  alwaysIncludeActions: true,
  createdAt: new Date(),
  memberSince: new Date()
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session in localStorage
    const savedUser = localStorage.getItem('sellr_user')
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser)
        setUser({
          ...parsed,
          createdAt: new Date(parsed.createdAt),
          memberSince: new Date(parsed.memberSince)
        })
      } catch {
        localStorage.removeItem('sellr_user')
      }
    }
    setLoading(false)
  }, [])

  const signIn = (provider: 'google' | 'whop') => {
    // For demo: create mock user with selected provider
    const newUser: User = {
      ...MOCK_USER,
      provider,
      name: provider === 'google' ? 'John Doe' : 'Whop User',
      email: provider === 'google' ? 'john@gmail.com' : 'user@whop.com'
    }
    setUser(newUser)
    localStorage.setItem('sellr_user', JSON.stringify(newUser))
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem('sellr_user')
    localStorage.removeItem('sellr_chats')
  }

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem('sellr_user', JSON.stringify(updatedUser))
    }
  }

  const updateCredits = (amount: number) => {
    if (user) {
      const newCredits = Math.max(0, user.credits + amount)
      updateUser({ credits: newCredits })
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, updateUser, updateCredits }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  // Return safe defaults during SSR/prerendering when AuthProvider isn't available
  if (context === undefined) {
    return {
      user: null,
      loading: true,
      signIn: () => {},
      signOut: () => {},
      updateUser: () => {},
      updateCredits: () => {}
    } as AuthContextType
  }
  return context
}
