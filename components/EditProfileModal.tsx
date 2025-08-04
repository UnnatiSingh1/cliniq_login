"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { User } from "@/lib/types"

interface EditProfileModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (updatedData: { name: string; email: string; age: string; phone: string; location: string }) => void
  currentUser: User
}

export default function EditProfileModal({ isOpen, onClose, onSave, currentUser }: EditProfileModalProps) {
  const [name, setName] = useState(currentUser.name)
  const [email, setEmail] = useState(currentUser.email)
  const [age, setAge] = useState(currentUser.age || "")
  const [phone, setPhone] = useState(currentUser.phone)
  const [location, setLocation] = useState(currentUser.location)

  useEffect(() => {
    if (isOpen) {
      setName(currentUser.name)
      setEmail(currentUser.email)
      setAge(currentUser.age || "")
      setPhone(currentUser.phone)
      setLocation(currentUser.location)
    }
  }, [isOpen, currentUser])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ name, email, age, phone, location })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-white rounded-xl shadow-lg p-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#002b5c] mb-2">Edit Profile</DialogTitle>
          <DialogDescription className="text-gray-600">
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="name" className="text-right text-[#002b5c] font-medium">
              Name
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="col-span-3 auth-input"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="email" className="text-right text-[#002b5c] font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="col-span-3 auth-input"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="age" className="text-right text-[#002b5c] font-medium">
              Age
            </label>
            <input
              id="age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="col-span-3 auth-input"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="phone" className="text-right text-[#002b5c] font-medium">
              Phone
            </label>
            <input
              id="phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="col-span-3 auth-input"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="location" className="text-right text-[#002b5c] font-medium">
              Location
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="col-span-3 auth-input"
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" onClick={onClose} className="secondary-button">
              Cancel
            </Button>
            <Button type="submit" className="primary-button w-auto px-6">
              Save changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
