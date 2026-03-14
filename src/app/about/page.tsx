"use client";

import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Sparkles, Target } from "lucide-react";

const missionPoints = [
  "Reduce administrative stress for school leaders",
  "Improve trust through accurate and transparent results",
  "Give schools real data to guide decisions",
  "Prepare institutions for a digital future",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-blue-950 to-gray-50">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-36 left-1/2 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-blue-500/25 blur-[90px]" />
          <div className="absolute top-24 -left-24 h-[320px] w-[320px] rounded-full bg-teal-400/20 blur-[90px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
              <Sparkles className="h-4 w-4 text-sky-300" />
              Founder Story
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-white/20 bg-white/10 shadow-lg shadow-slate-950/30">
                <Image
                  src="/mary'.jpeg"
                  alt="Founder portrait"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-200">
                  Founder&apos;s message
                </div>
                <div className="mt-1 text-sm text-white/70">
                  Ellis Adigbli, Founder
                </div>
              </div>
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              Built From Real School Challenges. Not Just an Idea.
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/85 md:text-xl">
              Adillis Edu was founded by Ellis Adigbli to help schools operate
              with the same efficiency, accuracy, and confidence as modern
              organizations.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl overflow-visible px-6 py-18 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-visible space-y-6 rounded-3xl border border-gray-200 bg-white p-8 pb-12 shadow-sm md:p-10 md:pb-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700">
                The Story
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
               The Inspiration Behind Adillis Edu
              </h2>
            </div>

            <p className="text-gray-600 leading-8">
              Growing up and working within the education environment in Ghana,
              Ellis saw firsthand how much time schools lose to manual processes,
              from handwritten records and spreadsheet errors to delayed results
              and scattered student data.
            </p>

            <p className="text-gray-600 leading-8">
              These challenges do not only affect administrators. They affect
              teachers, parents, and most importantly students whose futures
              depend on accurate academic records.
            </p>

            <p className="text-gray-600 leading-8">
              He realized that many schools were trying to grow and modernize,
              but lacked systems built for their real workflows. Most available
              solutions were either too complex, too expensive, or not designed
              for African education structures.
            </p>

            <p className="text-gray-600 leading-8">
              So instead of adapting foreign tools, he set out to build something
              better: a platform created specifically for the realities of local
              schools, their term systems, reporting structures, and
              administrative needs.
            </p>

            <div className="absolute -bottom-4 -right-2 h-16 w-16 overflow-hidden rounded-full border-4 border-white bg-sky-50 shadow-xl shadow-slate-300/70 md:-bottom-5 md:-right-3 md:h-20 md:w-20">
              <Image
                src="/mary'.jpeg"
                alt="Founder portrait"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 via-white to-teal-50 p-8 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-700">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold tracking-tight">
                Built for local school realities
              </h3>
              <p className="mt-3 text-gray-600 leading-7">
                Adillis Edu was designed around how schools in Ghana and across
                Africa actually run: term structures, result workflows,
                approvals, and reporting expectations.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-slate-950 p-8 text-white shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                <Target className="h-6 w-6 text-sky-300" />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold tracking-tight">
                What the platform was built to do
              </h3>
              <div className="mt-5 space-y-4">
                {missionPoints.map((point) => (
                  <div key={point} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                    <p className="text-white/85">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-18 md:py-24">
          <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700">
              The Mission Today
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
              The goal remains the same
            </h2>
            <p className="mt-5 max-w-4xl text-lg leading-8 text-gray-600">
              To help schools move from manual operations to intelligent, secure,
              and scalable systems that support long-term growth. Because when
              schools run better, students learn better and communities grow
              stronger.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/enroll"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Request a Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-900 transition-all hover:bg-gray-100"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
