import type { ReactNode } from "react"

interface AuthCardProps {
  children: ReactNode
  title: string
}

export default function AuthCard({ children, title }: AuthCardProps) {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12">
      <div className="auth-card">
        <h1 className="text-3xl font-bold text-center text-[#002b5c] mb-8">{title}</h1>
        {children}
      </div>
    </div>
  )
}
