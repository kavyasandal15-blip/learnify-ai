"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  Brain,
  BookOpen,
  Sparkles,
  GraduationCap,
} from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      alert(error.message);
    }
  }

  async function signIn() {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-slate-100 flex items-center justify-center p-8">

      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">

        {/* Left Side */}

        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-indigo-600 to-violet-600 p-14 text-white">

          <GraduationCap className="h-14 w-14" />

          <h1 className="mt-8 text-5xl font-bold">
            Learnify AI
          </h1>

          <p className="mt-6 text-lg text-indigo-100">
            Transform PDFs into complete AI-powered learning
            experiences with quizzes, summaries and your own AI tutor.
          </p>

          <div className="mt-12 space-y-6">

            <div className="flex items-center gap-4">
              <BookOpen />
              <span>Interactive AI Courses</span>
            </div>

            <div className="flex items-center gap-4">
              <Brain />
              <span>Personal AI Tutor</span>
            </div>

            <div className="flex items-center gap-4">
              <Sparkles />
              <span>Generate Courses in Seconds</span>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex items-center justify-center p-10">

          <div className="w-full max-w-md">

            <div className="mb-8 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-3xl font-bold text-white">
                L
              </div>

              <h2 className="text-4xl font-bold">
                Welcome Back
              </h2>

              <p className="mt-3 text-slate-500">
                Sign in to continue learning.
              </p>

            </div>

            {/* Google */}

            <button
              onClick={signInWithGoogle}
              className="mb-6 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Continue with Google
            </button>

            <div className="relative my-8">

              <div className="border-t"></div>

              <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-sm text-slate-500">
                OR
              </span>

            </div>

            {/* Email */}

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mb-4 w-full rounded-xl border p-3 outline-none focus:border-indigo-500"
            />

            {/* Password */}

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mb-3 w-full rounded-xl border p-3 outline-none focus:border-indigo-500"
            />

            <div className="mb-6 text-right">

              <button className="text-sm text-indigo-600 hover:underline">
                Forgot Password?
              </button>

            </div>

            {/* Sign In */}

            <button
              onClick={signIn}
              disabled={loading}
              className="w-full rounded-xl bg-slate-900 py-3 font-semibold text-white transition hover:bg-black disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            <p className="mt-8 text-center text-sm text-slate-500">

              Don't have an account?

              <Link
                href="/signup"
                className="ml-2 font-semibold text-indigo-600 hover:underline"
              >
                Create Account
              </Link>

            </p>

          </div>

        </div>

      </div>

        </main>
  );
}