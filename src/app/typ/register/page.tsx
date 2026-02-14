"use client";

import Navbar from "@/components/layout/Navbar";
import Link from "next/link";
import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  Mail,
  Phone,
  User,
  GraduationCap,
  CheckCircle2,
  Target,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

export default function TYPRegisterPage() {
  const [registrationType, setRegistrationType] = useState<"school" | "individual">("school");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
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

        <div className="relative max-w-7xl mx-auto px-6 py-14 md:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="text-gray-900">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs backdrop-blur">
                <Target className="h-4 w-4 text-orange-600" />
                Register for TYP • BECE Preparation
              </div>

              <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Join TYP Today
              </h1>

              <p className="mt-4 text-gray-700 max-w-xl">
                Register your organization or create a student account to access comprehensive BECE practice questions.
              </p>

              <div className="mt-7 grid sm:grid-cols-2 gap-3 max-w-xl">
                <MiniStat title="Quick setup" desc="Start in minutes" />
                <MiniStat title="1000+ Questions" desc="All subjects covered" />
              </div>

              <div className="mt-6 text-sm text-gray-600">
                Already have an account?{" "}
                <Link className="text-orange-600 font-semibold underline underline-offset-4" href="/typ/login">
                  Sign in
                </Link>
              </div>
            </div>

            <div className="lg:flex lg:justify-end">
              <div className="w-full max-w-xl rounded-3xl border border-gray-200 bg-white p-8 md:p-10 shadow-2xl">
                <div className="flex gap-2 p-1 rounded-xl bg-gray-100">
                  <button
                    type="button"
                    onClick={() => setRegistrationType("school")}
                    className={[
                      "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all",
                      registrationType === "school"
                        ? "bg-white text-gray-900 shadow"
                        : "text-gray-600 hover:text-gray-900"
                    ].join(" ")}
                  >
                    <Building2 className="inline h-4 w-4 mr-1.5" />
                    Organization
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegistrationType("individual")}
                    className={[
                      "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all",
                      registrationType === "individual"
                        ? "bg-white text-gray-900 shadow"
                        : "text-gray-600 hover:text-gray-900"
                    ].join(" ")}
                  >
                    <User className="inline h-4 w-4 mr-1.5" />
                    Student
                  </button>
                </div>

                <div className="mt-6 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
                      {registrationType === "school" ? "Organization Registration" : "Student Registration"}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      {registrationType === "school" 
                        ? "Register your organization for TYP access"
                        : "Create your student account"}
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600 mt-0.5" />
                      <div>
                        <div className="font-extrabold text-emerald-900">
                          Registration received
                        </div>
                        <div className="mt-1 text-sm text-emerald-800">
                          We'll contact you soon with your TYP access credentials.
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col sm:flex-row gap-3">
                      <Link
                        href="/typ"
                        className="inline-flex items-center justify-center rounded-xl border border-emerald-200 bg-white px-4 py-3 font-semibold text-emerald-900 hover:bg-emerald-50 transition"
                      >
                        Back to TYP
                      </Link>
                      <Link
                        href="/typ/login"
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700 transition"
                      >
                        Sign in <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    {registrationType === "school" ? (
                      <>
                        <div className="grid md:grid-cols-2 gap-4">
                          <Field
                            icon={Building2}
                            label="Organization name"
                            placeholder="e.g., Bright Future Academy"
                            required
                          />
                          <Field
                            icon={Mail}
                            label="Organization email"
                            placeholder="e.g., info@organization.com"
                            type="email"
                            required
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <Field
                            icon={User}
                            label="Contact person"
                            placeholder="e.g., Headteacher name"
                            required
                          />
                          <Field
                            icon={Phone}
                            label="Phone number"
                            placeholder="e.g., +233 24 000 0000"
                            required
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <PasswordField
                            label="Password"
                            placeholder="••••••••"
                            showPassword={showPassword}
                            setShowPassword={setShowPassword}
                            required
                          />
                          <PasswordField
                            label="Confirm password"
                            placeholder="••••••••"
                            showPassword={showConfirmPassword}
                            setShowPassword={setShowConfirmPassword}
                            required
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="grid md:grid-cols-2 gap-4">
                          <Field
                            icon={User}
                            label="Full name"
                            placeholder="e.g., John Doe"
                            required
                          />
                          <Field
                            icon={Mail}
                            label="Email address"
                            placeholder="e.g., john@example.com"
                            type="email"
                            required
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <Field
                            icon={Phone}
                            label="Phone number"
                            placeholder="e.g., +233 24 000 0000"
                            required
                          />
                          <Field
                            icon={GraduationCap}
                            label="Class/Grade"
                            placeholder="e.g., JHS 3"
                            required
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <PasswordField
                            label="Password"
                            placeholder="••••••••"
                            showPassword={showPassword}
                            setShowPassword={setShowPassword}
                            required
                          />
                          <PasswordField
                            label="Confirm password"
                            placeholder="••••••••"
                            showPassword={showConfirmPassword}
                            setShowPassword={setShowConfirmPassword}
                            required
                          />
                        </div>
                      </>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white shadow hover:bg-orange-600 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:hover:translate-y-0"
                    >
                      {loading ? "Submitting…" : "Register"}
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <p className="text-center text-sm text-gray-600">
                      Already have an account?{" "}
                      <Link
                        href="/typ/login"
                        className="font-semibold text-orange-600 hover:text-orange-700"
                      >
                        Sign in
                      </Link>
                    </p>

                    <div className="text-xs text-gray-500 text-center">
                      By registering, you agree to TYP terms and conditions.
                    </div>
                  </form>
                )}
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

function Field({
  icon: Icon,
  label,
  placeholder,
  type = "text",
  required = false,
}: {
  icon: React.ElementType;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700">
        {label} {required ? <span className="text-red-600">*</span> : null}
      </label>
      <div className="mt-2 relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type={type}
          placeholder={placeholder}
          required={required}
          className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-4 py-3.5 text-gray-900 outline-none focus:ring-2 focus:ring-orange-200"
        />
      </div>
    </div>
  );
}

function PasswordField({
  label,
  placeholder,
  showPassword,
  setShowPassword,
  required = false,
}: {
  label: string;
  placeholder: string;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700">
        {label} {required ? <span className="text-red-600">*</span> : null}
      </label>
      <div className="mt-2 relative">
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          required={required}
          className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-12 py-3.5 text-gray-900 outline-none focus:ring-2 focus:ring-orange-200"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-2 text-gray-500 hover:bg-gray-100 transition"
        >
          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}
