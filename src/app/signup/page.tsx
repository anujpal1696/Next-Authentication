"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);

  const onSignup = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);
      toast.success("Welcome to the crew 🚀");
      router.push("/login");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Signup failed 💀");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setButtonDisabled(!user.username || !user.email || !user.password);
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white font-[Inter]">
      {/* Signup Card */}
      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-2xl border border-white/10 shadow-[0_0_60px_-10px_rgba(255,255,255,0.1)] rounded-3xl p-10">
        <h1 className="text-4xl font-semibold text-center mb-3 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent tracking-tight">
          {loading ? "Processing..." : "Create Account ✨"}
        </h1>
        <p className="text-center text-gray-400 mb-10">
          Join the crew and start your journey.
        </p>

        {/* Username */}
        <div className="mb-6">
          <label
            htmlFor="username"
            className="block text-sm mb-2 font-medium text-gray-300 tracking-wide"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            placeholder="coolkid_07"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label
            htmlFor="email"
            className="block text-sm mb-2 font-medium text-gray-300 tracking-wide"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="you@email.com"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
          />
        </div>

        {/* Password */}
        <div className="mb-8">
          <label
            htmlFor="password"
            className="block text-sm mb-2 font-medium text-gray-300 tracking-wide"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
          />
        </div>

        {/* Signup Button */}
        <button
          onClick={onSignup}
          disabled={buttonDisabled || loading}
          className={`w-full py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 shadow-lg ${
            buttonDisabled || loading
              ? "bg-white/20 cursor-not-allowed text-gray-400"
              : "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:scale-[1.02] hover:shadow-[0_0_25px_-5px_rgba(168,85,247,0.7)]"
          }`}
        >
          {loading ? "Signing Up..." : "Sign Up 🚀"}
        </button>

        {/* Login Link */}
        <p className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-white font-semibold hover:text-pink-300 transition"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
