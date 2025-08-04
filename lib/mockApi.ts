import type { User } from "./types"


export const mockApi = {
  register: async (userData: Omit<User, "id">): Promise<User> => {
    return new Promise((resolve) => {
    
      setTimeout(() => {
        const newUser = {
          ...userData,
          id: Date.now().toString(),
        }
        const users = JSON.parse(localStorage.getItem("cliniq:users") || "[]")
        users.push(newUser)
        localStorage.setItem("cliniq:users", JSON.stringify(users))

        resolve(newUser)
      }, 500)
    })
  },

  login: async ({ email, password }: { email: string; password: string }): Promise<User> => {
    return new Promise((resolve, reject) => {
 
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem("cliniq:users") || "[]")
        const user = users.find((u: User) => u.email === email && u.password === password)

        if (user) {
          resolve(user)
        } else {
          reject(new Error("Invalid credentials"))
        }
      }, 500)
    })
  },

  getProfile: async (): Promise<User | null> => {
    return new Promise((resolve) => {
    
      setTimeout(() => {
        const user = localStorage.getItem("cliniq:user")
        resolve(user ? JSON.parse(user) : null)
      }, 500)
    })
  },

  updateProfile: async (userId: string, updatedData: Partial<User>): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users: User[] = JSON.parse(localStorage.getItem("cliniq:users") || "[]")
        const userIndex = users.findIndex((u) => u.id === userId)

        if (userIndex > -1) {
          const updatedUser = { ...users[userIndex], ...updatedData }
          users[userIndex] = updatedUser
          localStorage.setItem("cliniq:users", JSON.stringify(users))
          resolve(updatedUser)
        } else {
          reject(new Error("User not found"))
        }
      }, 500)
    })
  },
}
