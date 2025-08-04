"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User } from "@/lib/types"
import { mockApi } from "@/lib/mockApi"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (userData: Omit<User, "id">) => Promise<void>
  logout: () => void
  updateProfile: (updatedData: Partial<User>) => Promise<void> 
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    
    const storedUser = localStorage.getItem("cliniq:user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error("Failed to parse stored user data", error)
        localStorage.removeItem("cliniq:user")
      }
    }
  }, [])

  const login = async (email: string, password: string) => {
    const userData = await mockApi.login({ email, password })
    setUser(userData)
    localStorage.setItem("cliniq:user", JSON.stringify(userData))
  }

  const register = async (userData: Omit<User, "id">) => {
    const newUser = await mockApi.register(userData)
    setUser(newUser) 
    localStorage.setItem("cliniq:user", JSON.stringify(newUser)) 
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("cliniq:user")
  }

  const updateProfile = async (updatedData: Partial<User>) => {
    if (!user || !user.id) {
      throw new Error("No user logged in to update profile.")
    }
    const updatedUser = await mockApi.updateProfile(user.id, updatedData)
    setUser(updatedUser)
    localStorage.setItem("cliniq:user", JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
