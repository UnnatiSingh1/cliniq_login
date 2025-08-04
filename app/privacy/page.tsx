"use client"
import { useRouter } from "next/navigation"
import { HomeIcon } from "lucide-react" 

export default function PrivacyPage() {
  const router = useRouter()
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center relative">
      <button
        onClick={() => router.push("/")}
        className="absolute top-4 left-4 text-[#002b5c] hover:text-[#0056b3] flex items-center gap-1"
        aria-label="Go to home page"
      >
        <HomeIcon className="h-5 w-5" /> 
        <span className="sr-only md:not-sr-only">Home</span> 
      </button>
      <h1 className="text-3xl font-bold text-[#002b5c]">Privacy Policy</h1>
    </div>
  )
}
