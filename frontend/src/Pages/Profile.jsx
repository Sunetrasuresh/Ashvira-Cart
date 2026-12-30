import { useEffect, useState } from "react"
import { authFetch } from "../utils/auth.js"

function Profile() {
  const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await authFetch(`${BASE_URL}/api/profile/`)

        if (!response.ok) {
          throw new Error("Unable to load profile details")
        }

        const data = await response.json()
        setUser(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-lg font-semibold text-orange-500">
          Loading profile...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-12">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="bg-black px-6 py-10 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-500">
            <i className="bi bi-person-fill text-5xl text-black"></i>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-white">My Profile</h2>

          <p className="mt-1 text-sm text-gray-400">
            Manage your account information
          </p>
        </div>

        {/* User Details */}
        <div className="space-y-5 p-6 sm:p-10">
          <div>
            <p className="text-sm font-semibold text-gray-500">User ID</p>
            <p className="mt-1 text-lg font-medium text-gray-900">{user.id}</p>
          </div>

          <div className="border-t border-gray-200 pt-5">
            <p className="text-sm font-semibold text-gray-500">Username</p>
            <p className="mt-1 text-lg font-medium text-gray-900">
              {user.username}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-5">
            <p className="text-sm font-semibold text-gray-500">Email Address</p>
            <p className="mt-1 break-all text-lg font-medium text-gray-900">
              {user.email || "No email added"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
