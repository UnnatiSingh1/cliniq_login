"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { Phone, Mail, MapPin, UserIcon, Edit, LogOut, HomeIcon } from "lucide-react" 
import { useToast } from "@/hooks/use-toast"
import EditProfileModal from "@/components/EditProfileModal"

export default function Profile() {
  const { user, logout, updateProfile } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged out successfully!",
      description: "You have been logged out of your account.",
    })
    router.push("/")
  }

  const handleSave = async (updatedData: {
    name: string
    email: string
    age: string
    phone: string
    location: string
  }) => {
    try {
      await updateProfile(updatedData)
      setIsModalOpen(false)
      toast({
        title: "Profile updated successfully!",
        description: "Your profile information has been saved.",
      })
    } catch (error) {
      console.error("Failed to update profile:", error)
      toast({
        title: "Profile Update Failed",
        description: "Could not update profile. Please try again.",
        variant: "destructive",
      })
    }
  }

  if (!user) {
    return null 
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12 relative">
      <button
        onClick={() => router.push("/")} 
        className="absolute top-4 left-4 text-[#002b5c] hover:text-[#0056b3] flex items-center gap-1"
        aria-label="Go to home page"
      >
        <HomeIcon className="h-5 w-5" /> 
        <span className="sr-only md:not-sr-only">Home</span> 
      </button>
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#002b5c]">Welcome!</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-[#002b5c] hover:underline flex items-center gap-1 px-4 py-2 rounded-md border border-gray-300 text-sm font-medium"
          >
            <Edit className="h-4 w-4" />
            Edit
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center">
            <UserIcon className="h-5 w-5 text-gray-500 mr-3" />
            <div>
              <span className="text-gray-500 mr-2">Full Name:</span>
              <span>{user.name}</span>
            </div>
          </div>
          <div className="flex items-center">
            <Phone className="h-5 w-5 text-pink-500 mr-3" />
            <div>
              <span className="text-gray-500 mr-2">Phone:</span>
              <span>{user.phone}</span>
            </div>
          </div>

          <div className="flex items-center">
            <Mail className="h-5 w-5 text-blue-500 mr-3" />
            <div>
              <span className="text-gray-500 mr-2">Email:</span>
              <span>{user.email.toUpperCase()}</span>
            </div>
          </div>

          {user.age && (
            <div className="flex items-center">
              <UserIcon className="h-5 w-5 text-purple-500 mr-3" />
              <div>
                <span className="text-gray-500 mr-2">Age:</span>
                <span>{user.age}</span>
              </div>
            </div>
          )}

          <div className="flex items-center">
            <MapPin className="h-5 w-5 text-red-500 mr-3" />
            <div>
              <span className="text-gray-500 mr-2">Location:</span>
              <span>{user.location.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleLogout}
            className="text-[#002b5c] hover:underline flex items-center justify-center mx-auto gap-1"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      {user && (
        <EditProfileModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          currentUser={user}
        />
      )}
    </div>
  )
}
