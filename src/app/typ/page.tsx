"use client";

import Navbar from "@/components/layout/Navbar";
import Link from "next/link";
import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Target,
  Users,
  Award,
  TrendingUp,
  Building2,
  Mail,
  Phone,
  User,
} from "lucide-react";

export default function TYPPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-100 via-orange-50 to-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orange-400/20 blur-[90px]" />
          <div className="absolute top-24 -left-24 h-[380px] w-[380px] rounded-full bg-amber-300/15 blur-[90px]" />
          <div className="absolute top-24 -right-24 h-[380px] w-[380px] rounded-full bg-orange-300/10 blur-[90px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-16 md:pt-24 md:pb-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm text-orange-700 backdrop-blur">
              <Target className="h-4 w-4" />
              BECE Preparation Program
            </div>

            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-gray-900">
              Testing Your Preparedness
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Prepare your students for BECE success with our comprehensive question bank and practice tests. 
              Register your school and give students access to exam-style questions that build confidence and readiness.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/typ/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white shadow-lg hover:bg-orange-600 hover:-translate-y-0.5 hover:shadow-xl transition-all"
              >
                Register Now <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/typ/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-orange-300 bg-white px-6 py-3 font-semibold text-gray-900 backdrop-blur hover:bg-orange-50 transition-all"
              >
                Sign In
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 max-w-2xl mx-auto">
              <Stat value="1000+" label="Practice questions" />
              <Stat value="All Subjects" label="BECE coverage" />
              <Stat value="Real-time" label="Progress tracking" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Three simple steps to get your students exam-ready
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              number="1"
              icon={Users}
              title="School Registration"
              description="Register your school to the TYP program and get access credentials for your institution."
            />
            <StepCard
              number="2"
              icon={GraduationCap}
              title="Onboard Students"
              description="Add your students to the platform so they can access practice questions and mock exams."
            />
            <StepCard
              number="3"
              icon={ClipboardCheck}
              title="Practice & Track"
              description="Students take practice tests while teachers monitor progress and identify areas for improvement."
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              Program Features
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Everything you need to prepare students for BECE success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={BookOpen}
              title="Comprehensive Question Bank"
              description="Access hundreds of BECE-style questions across all subjects, regularly updated to match exam standards."
            />
            <FeatureCard
              icon={Target}
              title="Subject-Specific Practice"
              description="Students can focus on specific subjects or topics where they need the most improvement."
            />
            <FeatureCard
              icon={ClipboardCheck}
              title="Mock Examinations"
              description="Full-length practice exams that simulate the actual BECE experience and timing."
            />
            <FeatureCard
              icon={TrendingUp}
              title="Performance Analytics"
              description="Track student progress, identify weak areas, and measure improvement over time."
            />
            <FeatureCard
              icon={Award}
              title="Instant Feedback"
              description="Students receive immediate results and explanations to learn from their mistakes."
            />
            <FeatureCard
              icon={Users}
              title="School Dashboard"
              description="Teachers and administrators can monitor all students' progress from a central dashboard."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
                Ready to Prepare Your Students?
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Join schools across Ghana using TYP to boost BECE performance. Register your school and get started today.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-orange-500 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-900">Instant Access</div>
                    <div className="text-sm text-gray-600">Get credentials immediately after registration</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-orange-500 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-900">Easy Onboarding</div>
                    <div className="text-sm text-gray-600">Add students in minutes with our simple interface</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-orange-500 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-900">Dedicated Support</div>
                    <div className="text-sm text-gray-600">Our team is here to help you succeed</div>
                  </div>
                </div>
              </div>
            </div>

            <TYPRegistrationForm />
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 backdrop-blur">
      <div className="text-2xl font-bold tracking-tight text-gray-900">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

function StepCard({
  number,
  icon: Icon,
  title,
  description,
}: {
  number: string;
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all">
      <div className="absolute -top-4 left-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
        {number}
      </div>
      <div className="mt-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-xl font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}

function TYPRegistrationForm() {
  const [registrationType, setRegistrationType] = useState<"school" | "individual">("school");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl">
      {/* Tab Switcher */}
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
          School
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
          Individual
        </button>
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-extrabold tracking-tight text-gray-900">
          {registrationType === "school" ? "Register School" : "Register Individual"}
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          {registrationType === "school"
            ? "Fill in your school details to join the program"
            : "Create your personal account for BECE preparation"}
        </p>
      </div>

      {submitted ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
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
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {registrationType === "school" ? (
            <>
              <Field
                icon={Building2}
                label="School name"
                placeholder="e.g., Bright Future Academy"
                required
              />
              <Field
                icon={Mail}
                label="School email"
                placeholder="e.g., info@school.com"
                type="email"
                required
              />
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
            </>
          ) : (
            <>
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
              <Field
                icon={Phone}
                label="Phone number"
                placeholder="e.g., +233 24 000 0000"
                required
              />
              <Field
                icon={GraduationCap}
                label="Student/Parent"
                placeholder="e.g., Student"
                required
              />
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white shadow hover:bg-orange-600 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {loading ? "Submitting…" : "Register"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}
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
          className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-orange-200"
        />
      </div>
    </div>
  );
}
