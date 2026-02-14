"use client";

import Navbar from "@/components/layout/Navbar";
import Link from "next/link";
import React from "react";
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
              Register your organization and give students access to exam-style questions that build confidence and readiness.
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
              title="Organization Registration"
              description="Register your organization to the TYP program and get access credentials for your institution."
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
              title="Organization Dashboard"
              description="Teachers and administrators can monitor all students' progress from a central dashboard."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Choose how you want to join TYP
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/typ/register"
              className="group relative overflow-hidden rounded-3xl border-2 border-orange-200 bg-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                  Register
                </h3>
                <p className="text-gray-600 mb-6">
                  Create a new account for your organization or as a student to access BECE practice questions.
                </p>
                <div className="inline-flex items-center gap-2 text-orange-600 font-semibold">
                  Get Started <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            <Link
              href="/typ/login"
              className="group relative overflow-hidden rounded-3xl border-2 border-orange-200 bg-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 mb-4">
                  <User className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                  Sign In
                </h3>
                <p className="text-gray-600 mb-6">
                  Already have an account? Sign in to access your dashboard and continue practicing.
                </p>
                <div className="inline-flex items-center gap-2 text-orange-600 font-semibold">
                  Sign In Now <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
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
