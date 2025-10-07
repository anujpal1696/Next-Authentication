import React from "react"

export default function Page({ params }: any) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white text-center">
      <h1 className="text-5xl font-extrabold tracking-tight mb-4">👤 Profile</h1>

      <div className="bg-gray-900/60 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-gray-800 w-[90%] sm:w-[400px]">
        <h2 className="text-xl font-semibold text-gray-300">
          ID:
          <span className="block mt-2 text-2xl font-bold text-blue-400">
            {params.id || "Unknown 🤷‍♂️"}
          </span>
        </h2>
      </div>

      <p className="mt-8 text-sm text-gray-500">
        That's your unique tag, don't lose it 🚀
      </p>
    </div>
  )
}
