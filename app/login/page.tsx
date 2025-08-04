"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import AuthCard from "@/components/AuthCard"
import { useAuth } from "@/context/AuthContext"
import { useToast } from "@/hooks/use-toast"
import { HomeIcon } from "lucide-react" 

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()
  const { login } = useAuth()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      await login(email, password)
      toast({
        title: "Logged in successfully!",
        description: "Welcome back to CLINIQ.",
      })
      router.push("/")
    } catch (err) {
      setError("Invalid email or password")
      toast({
        title: "Login Failed",
        description: "Invalid email or password. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => router.push("/")} 
        className="absolute top-4 left-4 text-[#002b5c] hover:text-[#0056b3] flex items-center gap-1"
        aria-label="Go to home page"
      >
        <HomeIcon className="h-5 w-5" /> 
        <span className="sr-only md:not-sr-only">Home</span>
      </button>
      <AuthCard title="Login">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-[#002b5c] font-medium mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="auth-input"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-[#002b5c] font-medium mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="auth-input"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button type="submit" className="primary-button">
            Login
          </button>

          <p className="text-center text-gray-600">
            First time here?{" "}
            <Link href="/register" className="text-[#002b5c] hover:underline">
              Register
            </Link>
          </p>
        </form>
      </AuthCard>
    </div>
  )
}
