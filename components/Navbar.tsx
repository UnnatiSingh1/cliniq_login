"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import Image from "next/image"
import { Menu } from "lucide-react" 
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Navbar() {
  const { user } = useAuth()
  const router = useRouter()
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const handleProfileClick = () => {
    if (user) {
      router.push("/profile")
    } else {
      router.push("/login")
    }
    setIsSheetOpen(false) 
  }

  const navLinks = (
    <>
      <Link
        href="#"
        className="text-[#002b5c] hover:text-[#0056b3] hover:underline"
        onClick={() => setIsSheetOpen(false)}
      >
        Doctor List
      </Link>
      <Link
        href="#"
        className="text-[#002b5c] hover:text-[#0056b3] hover:underline"
        onClick={() => setIsSheetOpen(false)}
      >
        Booking
      </Link>
      <Link
        href="#"
        className="text-[#002b5c] hover:text-[#0056b3] hover:underline"
        onClick={() => setIsSheetOpen(false)}
      >
        Appointments
      </Link>
      <button onClick={handleProfileClick} className="text-[#002b5c] hover:text-[#0056b3] hover:underline">
        Profile
      </button>
      <Link
        href="#"
        className="text-[#002b5c] hover:text-[#0056b3] hover:underline"
        onClick={() => setIsSheetOpen(false)}
      >
        Doctor Portal
      </Link>
    </>
  )

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
          
            <Link href="/" className="flex items-center">
              <Image src="/logo.jpg" alt="Cliniq Plus Logo" width={32} height={32} className="h-8 w-8" />
              <span className="text-[#002b5c] font-semibold text-2xl ml-3">CLINIQ</span> 
            </Link>
          </div>
          <nav className="hidden md:flex items-center space-x-8">{navLinks}</nav>
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <button className="p-2 rounded-md text-[#002b5c] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-100">
                  <Menu className="h-6 w-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[250px] sm:w-[300px] bg-white p-6">
                <nav className="flex flex-col space-y-4 mt-8">{navLinks}</nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      <div className="h-px bg-gray-200"></div>
    </header>
  )
}
