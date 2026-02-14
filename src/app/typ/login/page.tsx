"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { Eye, EyeOff, ArrowRight, Lock, Mail, Target, Building2, User } from "lucide-react";

export default function TYPLoginPage() {
  const [loginType, setLoginType] = useState<"school" | "individual">("school");
  const [email, setEmail] = useState("");
  const [studentCode, setStudentCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (loginType === "school" && (!email || !password)) {
      setError("Please fill all fields.");
      return;
    }

    if (loginType === "individual" && (!studentCode || !password)) {
      setError("Please fill all fields.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 700);
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-100 via-orange-50 to-gray-50" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orange-400/20 blur-[90px]" />
          <div className="absolute top-20 -left-24 h-[360px] w-[360px] rounded-full bg-amber-300/15 blur-[90px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-gray-900">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm backdrop-blur">
                <Target className="h-4 w-4 text-orange-600" />
                TYP - BECE Preparation
              </div>

              <h1 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Welcome to TYP
              </h1>

              <p className="mt-4 text-gray-700 text-lg max-w-xl">
                Sign in to access BECE practice questions and track your progress.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-3 max-w-xl">
                <MiniStat title="1000+ Questions" desc="All BECE subjects" />
                <MiniStat title="Track Progress" desc="Real-time analytics" />
              </div>
            </div>

            <div className="lg:flex lg:justify-end">
              <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-xl">
                <div className="flex gap-2 p-1 rounded-xl bg-gray-100">
                  <button
                    type="button"
                    onClick={() => setLoginType("school")}
                    className={[
                      "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all",
                      loginType === "school"
                        ? "bg-white text-gray-900 shadow"
                        : "text-gray-600 hover:text-gray-900"
                    ].join(" ")}
                  >
                    <Building2 className="inline h-4 w-4 mr-1.5" />
                    School
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginType("individual")}
                    className={[
                      "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all",
                      loginType === "individual"
                        ? "bg-white text-gray-900 shadow"
                        : "text-gray-600 hover:text-gray-900"
                    ].join(" ")}
                  >
                    <User className="inline h-4 w-4 mr-1.5" />
                    Student
                  </button>
                </div>

                <div className="mt-6 text-center">
                  <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
                    Sign in to TYP
                  </h2>
                  <p className="mt-2 text-sm text-gray-600">
                    {loginType === "school" 
                      ? "Access your school's TYP dashboard"
                      : "Access your student account"}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  {loginType === "school" ? (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700">
                        Email
                      </label>
                      <div className="mt-2 relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          placeholder="school@example.com"
                          className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-orange-200"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          disabled={loading}
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700">
                        Student Code
                      </label>
                      <div className="mt-2 relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="e.g., STU2024001"
                          className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-orange-200"
                          value={studentCode}
                          onChange={(e) => setStudentCode(e.target.value)}
                          disabled={loading}
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <label className="block text-sm font-semibold text-gray-700">
                        Password
                      </label>
                      <Link
                        href="/typ/forgot-password"
                        className="text-sm font-semibold text-orange-600 hover:text-orange-700"
                      >
                        Forgot?
                      </Link>
                    </div>

                    <div className="mt-2 relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-12 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-orange-200"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-2 text-gray-500 hover:bg-gray-100 transition"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white shadow hover:bg-orange-600 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {loading ? "Signing in..." : "Sign in"}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link
                      href="/typ/register"
                      className="font-semibold text-orange-600 hover:text-orange-700"
                    >
                      Register
                    </Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function MiniStat({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 backdrop-blur">
      <div className="text-gray-900 font-extrabold">{title}</div>
      <div className="text-gray-600 text-sm">{desc}</div>
    </div>
  );
}
