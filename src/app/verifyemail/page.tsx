"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

export default function VerifyEmailPage() {
  const [token, setToken] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(false);

  const verifyUserEmail = async () => {
    try {
      await axios.post("/api/users/verifyemail", { token });
      setVerified(true);
      setError(false);
      toast.success("Email verified 🎉");
    } catch (err: any) {
      setError(true);
      toast.error("Verification failed 💀");
      console.log(err?.response?.data);
    }
  };

  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if (token.length > 0) {
      verifyUserEmail();
    }
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
      {/* Floating blobs */}
      <div className="absolute w-72 h-72 bg-white/10 rounded-full blur-3xl top-10 left-10 animate-pulse" />
      <div className="absolute w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl text-white flex flex-col items-center text-center">
        <h1 className="text-4xl font-extrabold mb-4 tracking-tight">
          Verify Email ✉️
        </h1>

        {/* Token Info */}
        <p className="text-sm mb-6 text-gray-200 break-all">
          {token ? (
            <span className="px-3 py-1 bg-white/20 rounded-lg text-xs font-mono">
              {token}
            </span>
          ) : (
            "No token found in URL 🚫"
          )}
        </p>

        {/* Status Display */}
        {!verified && !error && (
          <div className="animate-pulse mt-4 text-gray-200">
            Verifying your email...
          </div>
        )}

        {verified && (
          <div className="mt-4">
            <h2 className="text-2xl font-bold text-green-400">
              ✅ Email Verified Successfully!
            </h2>
            <p className="text-gray-200 mt-2">You're all set to log in 😎</p>
            <Link
              href="/login"
              className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold rounded-xl shadow-md hover:scale-105 transition-all duration-300"
            >
              Go to Login
            </Link>
          </div>
        )}

        {error && (
          <div className="mt-4">
            <h2 className="text-2xl font-bold text-red-400">
              ❌ Verification Failed
            </h2>
            <p className="text-gray-200 mt-2">
              The token might be invalid or expired 😔
            </p>
            <Link
              href="/signup"
              className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300"
            >
              Back to Signup
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
