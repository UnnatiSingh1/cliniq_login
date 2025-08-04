"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import AuthCard from "@/components/AuthCard"
import { useAuth } from "@/context/AuthContext"
import { useToast } from "@/hooks/use-toast"
import { HomeIcon } from "lucide-react" 

export default function Register() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [location, setLocation] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [age, setAge] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()
  const { register } = useAuth()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name || !phone || !location || !email || !password || !age) {
      setError("All fields are required")
      toast({
        title: "Registration Failed",
        description: "All fields are required.",
        variant: "destructive",
      })
      return
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address")
      toast({
        title: "Registration Failed",
        description: "Please enter a valid email address.",
        variant: "destructive",
      })
      return
    }

    try {
      await register({ name, phone, location, email, password, age })
      toast({
        title: "Registered successfully!",
        description: "Please login with your new account.",
      })
      router.push("/login")
    } catch (err) {
      setError("Registration failed. Please try again.")
      toast({
        title: "Registration Failed",
        description: "An error occurred during registration. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => router.push("/")} // Changed to router.push('/')
        className="absolute top-4 left-4 text-[#002b5c] hover:text-[#0056b3] flex items-center gap-1"
        aria-label="Go to home page"
      >
        <HomeIcon className="h-5 w-5" /> {/* Changed icon to HomeIcon */}
        <span className="sr-only md:not-sr-only">Home</span> {/* Changed text to Home */}
      </button>
      <AuthCard title="Create Account">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-[#002b5c] font-medium mb-2">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="auth-input"
              required
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-[#002b5c] font-medium mb-2">
              Phone
            </label>
            <input
              id="phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone"
              className="auth-input"
              required
            />
          </div>

          <div>
            <label htmlFor="location" className="block text-[#002b5c] font-medium mb-2">
              Location
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your location"
              className="auth-input"
              required
            />
          </div>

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
              placeholder="Create a password"
              className="auth-input"
              required
            />
          </div>

          <div>
            <label htmlFor="age" className="block text-[#002b5c] font-medium mb-2">
              Age
            </label>
            <input
              id="age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              className="auth-input"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button type="submit" className="primary-button">
            Register
          </button>

          <p className="text-center text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="text-[#002b5c] hover:underline">
              Login
            </Link>
          </p>
        </form>
      </AuthCard>
    </div>
  )
}
