"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      toast.success("Welcome back 🚀");
      router.push("/profile");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Login failed 💀");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setButtonDisabled(!user.email || !user.password);
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white font-[Inter]">
      {/* Card */}
      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-2xl border border-white/10 shadow-[0_0_60px_-10px_rgba(255,255,255,0.1)] rounded-3xl p-10">
        <h1 className="text-4xl font-semibold text-center mb-3 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent tracking-tight">
          {loading ? "Processing..." : "Sign In to Continue"}
        </h1>
        <p className="text-center text-gray-400 mb-10">
          Welcome back — we missed you ✨
        </p>

        {/* Email */}
        <div className="mb-6">
          <label
            htmlFor="email"
            className="block text-sm mb-2 font-medium text-gray-300 tracking-wide"
          >
            Email Address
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

        {/* Button */}
        <button
          onClick={onLogin}
          disabled={buttonDisabled || loading}
          className={`w-full py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 shadow-lg ${
            buttonDisabled || loading
              ? "bg-white/20 cursor-not-allowed text-gray-400"
              : "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:scale-[1.02] hover:shadow-[0_0_25px_-5px_rgba(168,85,247,0.7)]"
          }`}
        >
          {loading ? "Logging in..." : "Login 🚀"}
        </button>

        {/* Signup Redirect */}
        <p className="mt-6 text-center text-gray-400 text-sm">
          Don’t have an account?{" "}
          <Link
            href="/signup"
            className="text-white font-semibold hover:text-pink-300 transition"
          >
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
}
