'use client'
import React, { useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function ProfilePage() {
  const router = useRouter()
  const [data, setData] = useState("Nothing")
  const [loading, setLoading] = useState(false)

  const getUserDetail = async () => {
    setLoading(true)
    try {
      const res = await axios.post("/api/users/me")
      const id = res.data?.data?._id
      if (id) {
        setData(id)
        toast.success("Fetched your deets 🔥")
      } else {
        toast.error("No user found 🤷‍♂️")
      }
    } catch (err: any) {
      console.error(err.message)
      toast.error("Error fetching user 💀")
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await axios.get('/api/users/logout')
      toast.success("Logged out 👋")
      router.push('/login')
    } catch (err: any) {
      console.error(err.message)
      toast.error("Logout failed 💩")
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white gap-4">
      <h1 className="text-4xl font-bold tracking-tight">👤 Profile</h1>
      <div className="w-60 text-center">
        <h2 className="text-lg mt-2">
          {data === "Nothing"
            ? "nothing yet 🥲"
            : <Link href={`/profile/${data}`} className="text-blue-400 hover:underline">
                {data}
              </Link>
          }
        </h2>
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-xl font-medium transition-all"
        >
          Logout
        </button>

        <button
          onClick={getUserDetail}
          disabled={loading}
          className={`px-4 py-2 bg-green-500 hover:bg-green-600 rounded-xl font-medium transition-all ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {loading ? 'Loading...' : 'Get User Detail'}
        </button>
      </div>
    </div>
  )
}
