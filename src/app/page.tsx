"use client";

import Navbar from "@/components/layout/Navbar";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import React from "react";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Crown,
  GraduationCap,
  Landmark,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Sprout,
  Target,
  Timer,
  Users,
  Waypoints,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const trustItems = [
  "Built for African school workflows",
  "Secure, role-based access controls",
  "Designed to eliminate result errors",
  "Cloud-based and accessible anywhere",
];

const problemPoints = [
  "Manual result calculations and errors",
  "Lost or scattered student records",
  "Delayed report generation",
  "Poor communication between staff and parents",
  "No centralized data for decision-making",
];

const solutionPoints = [
  "Register and track students digitally",
  "Create exams and compute results automatically",
  // "Generate professional report cards instantly",
  // "Control staff access and approvals",
  "Communicate updates from one dashboard",
];

const featureCards = [
  {
    icon: Users,
    title: "Student Management",
    desc: "Maintain complete digital records for every student, from admissions to performance history.",
  },
  {
    icon: ClipboardCheck,
    title: "Exams & Results Automation",
    desc: "Create assessments, compute scores instantly, and eliminate avoidable grading errors.",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    desc: "Understand trends across classes, subjects, and terms with clear visual insight.",
  },
  {
    icon: MessageSquare,
    title: "Communication Hub",
    desc: "Share announcements, updates, and results efficiently with staff and stakeholders.",
  },
];

const valuePoints = [
  "Faster report preparation",
  "Improved data accuracy",
  "Better transparency for parents",
  "Reduced administrative workload",
  "Stronger reputation for professionalism",
];

const proofProfiles = [
  {
    school: "North Ridge Academy",
    witness: "Daniel Owusu",
    role: "School Administrator",
    laneLabel: "Administration",
    partnerLabel: "Admin-led rollout",
    quote:
      "Our administrators finally have one place to track admissions, records, and exam readiness.",
    icon: Landmark,
    iconBgClass:
      "bg-[linear-gradient(135deg,#0f172a_0%,#1d4ed8_55%,#38bdf8_100%)]",
    iconAccentClass: "text-blue-100",
    metaAccentClass: "text-blue-600",
  },
  {
    school: "Bright Future School",
    witness: "Akosua Mensah",
    role: "Academic Coordinator",
    laneLabel: "Academics",
    partnerLabel: "Assessment workflow",
    quote:
      "Result processing moved from long evenings of manual checks to a workflow our team can trust.",
    icon: Sparkles,
    iconBgClass:
      "bg-[linear-gradient(135deg,#0f766e_0%,#0ea5e9_52%,#67e8f9_100%)]",
    iconAccentClass: "text-cyan-50",
    metaAccentClass: "text-cyan-600",
  },
  {
    school: "Golden Crest College",
    witness: "Esi Boateng",
    role: "Headmistress",
    laneLabel: "Leadership",
    partnerLabel: "Headmistress review",
    quote:
      "As headmistress, I needed a system that reflects academic standards and gives leadership cleaner oversight.",
    icon: Crown,
    iconBgClass:
      "bg-[linear-gradient(135deg,#7c2d12_0%,#d97706_48%,#fbbf24_100%)]",
    iconAccentClass: "text-amber-50",
    metaAccentClass: "text-amber-600",
  },
  {
    school: "Greenfield Preparatory",
    witness: "Mavis Asare",
    role: "Head of Operations",
    laneLabel: "Operations",
    partnerLabel: "Operations coordination",
    quote:
      "Parents now receive updates with more consistency, and that has improved confidence in our reporting.",
    icon: Sprout,
    iconBgClass:
      "bg-[linear-gradient(135deg,#14532d_0%,#16a34a_50%,#86efac_100%)]",
    iconAccentClass: "text-lime-50",
    metaAccentClass: "text-emerald-600",
  },
  {
    school: "Future Leaders Academy",
    witness: "Nana Tandoh",
    role: "Principal",
    laneLabel: "Leadership",
    partnerLabel: "Principal oversight",
    quote:
      "The reporting flow gives our leadership team confidence before any term result leaves the office.",
    icon: GraduationCap,
    iconBgClass:
      "bg-[linear-gradient(135deg,#312e81_0%,#4f46e5_50%,#a78bfa_100%)]",
    iconAccentClass: "text-indigo-50",
    metaAccentClass: "text-indigo-600",
  },
  {
    school: "Sunrise International",
    witness: "Linda Kwarteng",
    role: "Director of Studies",
    laneLabel: "Reporting",
    partnerLabel: "Results coordination",
    quote:
      "The system helps us coordinate classes, assessments, and publishing timelines without chasing spreadsheets.",
    icon: Waypoints,
    iconBgClass:
      "bg-[linear-gradient(135deg,#7c2d12_0%,#ea580c_45%,#fb7185_100%)]",
    iconAccentClass: "text-rose-50",
    metaAccentClass: "text-orange-600",
  },
];

const decisionSignals = [
  { label: "Faster reporting", value: "Prepare reports in hours, not days" },
  { label: "Cleaner approvals", value: "Reduce manual result corrections" },
  { label: "Stronger confidence", value: "Keep parent communication clearer" },
];

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={className}>
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px 0px -120px 0px" }}>
        {children}
      </motion.div>
    </section>
  );
}

function Pill({
  icon: Icon,
  text,
}: {
  icon: React.ElementType;
  text: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 px-3 py-1 text-sm text-white backdrop-blur">
      <Icon className="h-4 w-4" />
      {text}
    </span>
  );
}

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "group relative overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg",
        className,
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-blue-600/8 blur-2xl" />
        <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-teal-500/8 blur-2xl" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/12 px-5 py-4 text-white backdrop-blur">
      <div className="text-2xl font-bold tracking-tight">{value}</div>
      <div className="text-sm text-white/90">{label}</div>
    </div>
  );
}

function FeatureRow({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-semibold text-gray-900">{title}</div>
        <div className="text-sm text-gray-600">{desc}</div>
      </div>
    </div>
  );
}

function MiniBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700">
      {children}
    </span>
  );
}

function ProofTile({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
      <div className="mb-4">
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="text-xs text-white/65">{subtitle}</div>
      </div>
      {children}
    </div>
  );
}

function ProofProfileCard({
  laneLabel,
  school,
  witness,
  role,
  partnerLabel,
  quote,
  icon: Icon,
  iconBgClass,
  iconAccentClass,
  metaAccentClass,
}: {
  laneLabel: string;
  school: string;
  witness: string;
  role: string;
  partnerLabel: string;
  quote: string;
  icon: React.ElementType;
  iconBgClass: string;
  iconAccentClass: string;
  metaAccentClass: string;
}) {
  return (
    <article
      tabIndex={0}
      className="proof-card min-w-[304px] max-w-[304px] rounded-[22px] border border-white/12 bg-white/10 p-3.5 text-white shadow-lg shadow-slate-950/25 backdrop-blur focus:outline-none"
    >
      <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-sky-200/85">
        <span>{laneLabel}</span>
        <span className={["font-semibold", metaAccentClass].join(" ")}>
          {partnerLabel}
        </span>
      </div>

      <div className="mt-2.5 flex items-start gap-2.5">
        <span className={["relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl", iconBgClass].join(" ")}>
          <svg
            viewBox="0 0 48 48"
            className="absolute inset-0 h-full w-full opacity-35"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="15" cy="14" r="10" fill="rgba(255,255,255,0.2)" />
            <circle cx="38" cy="38" r="12" fill="rgba(255,255,255,0.16)" />
            <path d="M6 36C14 26 22 24 42 12" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          </svg>
          <Icon className={["relative h-4.5 w-4.5", iconAccentClass].join(" ")} />
        </span>

        <div className="min-w-0">
          <div className="text-sm font-semibold text-white">{school}</div>
          <div className="mt-0.5 text-xs text-white/68">{role}</div>
        </div>
      </div>

      <p className="mt-2.5 text-sm leading-5.5 text-white/92">
        &ldquo;{quote}&rdquo;
      </p>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-2.5">
        <div>
          <div className="text-sm font-semibold text-white">{witness}</div>
          <div className="text-xs text-white/65">{role}</div>
        </div>
        <div className="text-right text-xs text-white/60">{school}</div>
      </div>
    </article>
  );
}

function SignalCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="proof-card min-w-[200px] rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
        {label}
      </div>
      <div className="mt-1.5 text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-blue-950 to-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-500/25 blur-[90px]" />
          <div className="absolute top-24 -left-24 h-[380px] w-[380px] rounded-full bg-teal-400/20 blur-[90px]" />
          <div className="absolute top-24 -right-24 h-[380px] w-[380px] rounded-full bg-indigo-400/15 blur-[90px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-16 md:pb-24 md:pt-24">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <motion.div variants={stagger} initial="hidden" animate="show">
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                <Pill icon={ShieldCheck} text="Built for African school workflows" />
                <Pill icon={Sparkles} text="Fewer result errors" />
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl"
              >
                Adillis Edu
                <span className="mt-2 block text-2xl text-white md:text-2xl">
                  From Admissions to Results - Run Your School With Confidence
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 text-lg leading-relaxed text-white/90 md:text-xl"
              >
                Adillis Edu is the all-in-one school management and examination
                platform built for modern African schools. Manage students,
                automate results, reduce errors, and make faster decisions in one
                secure system.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/enroll"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-blue-900/30 transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Request a Demo <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/#how"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/8 px-6 py-3 font-semibold text-white backdrop-blur transition-all hover:bg-white/14"
                >
                  See How It Works <MessageSquare className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-10 grid grid-cols-3 gap-3">
                <Stat value="Admissions" label="Student intake tracked" />
                <Stat value="Results" label="Automated computation" />
                <Stat value="Secure" label="Role-based approvals" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-blue-500/20 to-teal-400/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 backdrop-blur shadow-2xl shadow-black/30">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <div className="flex items-center gap-2 text-white/80">
                    <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
                    <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    <span className="ml-2 text-sm">Adillis Edu Dashboard</span>
                  </div>
                  <span className="text-xs text-white/60">Preview</span>
                </div>

                <div className="p-5">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Students", value: "1,240" },
                      { label: "Teachers", value: "62" },
                      { label: "Classes", value: "28" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                      >
                        <div className="text-xs text-white/60">{s.label}</div>
                        <div className="mt-1 text-xl font-bold text-white">{s.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-semibold text-white/90">
                          Exam Performance
                        </div>
                        <MiniBadge>Avg / High / Low</MiniBadge>
                      </div>
                      <div className="mt-3 space-y-2">
                        {[72, 88, 64].map((w, i) => (
                          <div key={i} className="h-2 w-full rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${w}%` }}
                              transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 + i * 0.1 }}
                              className="h-2 rounded-full bg-gradient-to-r from-blue-400 to-teal-300"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 text-xs text-white/60">
                        Track class averages and spot improvement areas.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-semibold text-white/90">
                          Upcoming Schedule
                        </div>
                        <MiniBadge>Auto reminders</MiniBadge>
                      </div>
                      <div className="mt-3 space-y-3">
                        {[
                          { title: "Math Test", meta: "JHS 2 • 45 mins" },
                          { title: "Science Exam", meta: "JHS 3 • 60 mins" },
                          { title: "Results Approval", meta: "Admin • Today" },
                        ].map((e) => (
                          <div key={e.title} className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                              <CalendarDays className="h-4 w-4 text-white/70" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-white/90">{e.title}</div>
                              <div className="text-xs text-white/60">{e.meta}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-2 font-semibold text-white/90">
                      <Lock className="h-4 w-4 text-white/70" />
                      Role-based access & audit-friendly actions
                    </div>
                    <div className="mt-2 text-xs text-white/60">
                      Protect scores, approvals, and result slips with permissions.
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                <MiniBadge>Clean UI</MiniBadge>
                <MiniBadge>Mobile-friendly</MiniBadge>
                <MiniBadge>Fast workflows</MiniBadge>
                <MiniBadge>Secure data</MiniBadge>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Section className="border-y border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-3 px-6 py-5 md:grid-cols-2 xl:grid-cols-4">
          {trustItems.map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm font-semibold text-gray-700"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="problem" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-2">
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm font-semibold text-gray-700">
                <Target className="h-4 w-4 text-blue-700" />
                Problem
              </div>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-4xl">
                Schools Are Growing, But Systems Haven&apos;t
              </h2>
              <p className="mt-4 max-w-xl text-lg text-gray-600">
                Many schools still struggle with manual calculations, scattered
                records, delayed reporting, and poor information flow between
                staff and families. This slows growth and reduces trust in the
                school.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <div className="grid gap-4 sm:grid-cols-2">
                {problemPoints.map((item) => (
                  <Card key={item} className="border-rose-100 bg-rose-50/70">
                    <div className="flex gap-3">
                      <Timer className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                      <p className="font-medium text-gray-800">{item}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      <Section id="solution" className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-800">
                <Sparkles className="h-4 w-4" />
                Solution
              </div>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-4xl">
                A Single System To Run Your Entire School
              </h2>
              <p className="mt-4 text-gray-600">
                Adillis Edu replaces spreadsheets, paper files, and disconnected
                tools with one intelligent platform. Everything is organized,
                secure, and ready when you need it.
              </p>

              <div className="mt-8 space-y-4">
                {solutionPoints.map((item) => (
                  <Card key={item}>
                    <FeatureRow
                      icon={CheckCircle2}
                      title={item}
                      desc="Operationally simple, accurate, and available from one dashboard."
                    />
                  </Card>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 via-white to-teal-50 p-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/90 px-3 py-1 text-sm font-semibold text-gray-800">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Built Around Real School Operations
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {featureCards.map((feature) => (
                    <Card key={feature.title} className="bg-white/90">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white">
                        <feature.icon className="h-6 w-6 text-blue-700" />
                      </span>
                      <h3 className="mt-4 text-lg font-extrabold">{feature.title}</h3>
                      <p className="mt-2 text-sm text-gray-600">{feature.desc}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      <Section id="value" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Why Schools Choose Adillis Edu
              </h2>
              <p className="mt-4 text-gray-600">
                Schools that adopt Adillis Edu gain faster reporting, more
                accurate records, less administrative burden, and stronger
                confidence from parents and leadership.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {valuePoints.map((item) => (
                  <Card key={item}>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <div className="font-medium text-gray-800">{item}</div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <div className="rounded-3xl border border-gray-200 bg-slate-950 p-8 text-white">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-sm font-semibold text-white">
                  <Sparkles className="h-4 w-4 text-sky-300" />
                  Trusted By Forward-Thinking Schools
                </div>

                <blockquote className="mt-6 text-2xl font-semibold leading-10">
                  “Adillis Edu reduced our result preparation time by over 70%.”
                </blockquote>
                <p className="mt-4 text-sm uppercase tracking-[0.22em] text-white/70">
                  Mary Akussah, [Akrynix Labs]
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  <ProofTile
                    title="School network"
                    subtitle="Partner school logos area"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {["North Ridge", "Bright Star", "Golden Crest", "Future Leaders"].map((name) => (
                        <div
                          key={name}
                          className="flex h-14 items-center justify-center rounded-xl border border-white/10 bg-slate-900/60"
                        >
                          <svg
                            viewBox="0 0 48 48"
                            className="h-6 w-6 text-sky-300"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            aria-hidden="true"
                          >
                            <path d="M24 8 10 14v10c0 8 6 13 14 16 8-3 14-8 14-16V14L24 8Z" />
                            <path d="M18 24h12M24 18v12" />
                          </svg>
                        </div>
                      ))}
                    </div>
                  </ProofTile>

                  <ProofTile
                    title="Pilot metrics"
                    subtitle="Illustrative KPI snapshot"
                  >
                    <div className="space-y-3">
                      {[
                        ["Report time", "70%", "bg-emerald-400"],
                        ["Data accuracy", "92%", "bg-sky-400"],
                        ["Admin effort", "55%", "bg-blue-400"],
                      ].map(([label, value, color]) => (
                        <div key={label}>
                          <div className="mb-1 flex items-center justify-between text-xs text-white/75">
                            <span>{label}</span>
                            <span>{value}</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/10">
                            <div
                              className={`h-2 rounded-full ${color}`}
                              style={{ width: value }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </ProofTile>

                  <ProofTile
                    title="Case study"
                    subtitle="Rollout and impact story"
                  >
                    <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3">
                      <svg
                        viewBox="0 0 160 90"
                        className="h-20 w-full"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect x="8" y="10" width="46" height="70" rx="8" fill="rgba(56,189,248,0.18)" stroke="rgba(125,211,252,0.55)" />
                        <rect x="57" y="25" width="46" height="55" rx="8" fill="rgba(45,212,191,0.16)" stroke="rgba(153,246,228,0.5)" />
                        <rect x="106" y="40" width="46" height="40" rx="8" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.22)" />
                        <path d="M30 24v42M79 39v27M128 54v12" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                      <div className="mt-2 text-xs leading-5 text-white/75">
                        Admissions digitized, result workflows automated, and reporting reduced from days to hours.
                      </div>
                    </div>
                  </ProofTile>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <MiniBadge>Faster reporting</MiniBadge>
                  <MiniBadge>Cleaner records</MiniBadge>
                  <MiniBadge>Professional delivery</MiniBadge>
                  <MiniBadge>Operational trust</MiniBadge>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      <Section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-800">
                <Sparkles className="h-4 w-4" />
                Founder Story
              </div>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-4xl">
                From real school problems to a real solution
              </h2>
              <p className="mt-4 text-gray-600 leading-8">
                Adillis Edu was founded by Ellis Adigbli after seeing how much
                time and trust schools lose to manual records, result errors,
                and scattered data.
              </p>
              <p className="mt-4 text-gray-600 leading-8">
                Working within the education space in Ghana, he realized most
                school systems were not built for how African schools actually
                operate: term structures, reporting needs, and administrative
                realities.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full border border-sky-100 bg-sky-50 shadow-sm">
                    <Image
                      src="/mary'.jpeg"
                      alt="Founder portrait"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700">
                      Founder&apos;s message
                    </div>
                    <div className="mt-1 text-sm text-gray-500">
                      Ellis Adigbli, Founder
                    </div>
                  </div>
                </div>

                <blockquote className="text-2xl font-semibold leading-10 text-gray-900">
                  “Instead of adapting foreign software, we built a platform designed specifically for local schools.”
                </blockquote>
                <p className="mt-5 text-gray-600 leading-8">
                  Today, Adillis Edu helps schools move from paperwork and
                  spreadsheets to a secure, organized digital system, improving
                  accuracy, saving time, and strengthening confidence in
                  academic results.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white transition-all hover:-translate-y-0.5"
                  >
                    Read the founder story <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="inline-flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
                    Built in Ghana for modern African schools
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      <Section id="how" className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Get Started in Three Simple Steps
            </h2>
            <p className="mt-4 text-gray-600">
              No complicated setup. No technical expertise required.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "1. Request a demo",
                desc: "See the system in action and map it to your school workflow.",
                icon: Users,
              },
              {
                title: "2. Onboard your school",
                desc: "We migrate your data and set up your core academic structure.",
                icon: ClipboardCheck,
              },
              {
                title: "3. Start managing digitally",
                desc: "Run admissions, exams, reports, and communication within days.",
                icon: BarChart3,
              },
            ].map((step) => (
              <motion.div key={step.title} variants={fadeUp}>
                <Card>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white">
                      <step.icon className="h-6 w-6 text-blue-700" />
                    </span>
                    <div className="text-lg font-extrabold">{step.title}</div>
                  </div>
                  <p className="mt-3 text-gray-600">{step.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-14">
          <motion.div
            variants={fadeUp}
            className="mb-4 grid gap-4 rounded-[26px] border border-slate-200 bg-slate-50 p-5 md:grid-cols-[1.05fr_0.95fr] md:items-center md:p-6"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700">
                School Trust Signals
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 md:text-3xl">
                Why school leaders trust Adillis Edu
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
                See how administrators, principals, and academic leaders
                describe the day-to-day value they get from the platform.
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              {decisionSignals.map((signal) => (
                <SignalCard
                  key={signal.label}
                  label={signal.label}
                  value={signal.value}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="proof-stage relative overflow-hidden rounded-[28px] border border-slate-200 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.10),transparent_34%),linear-gradient(180deg,#162033_0%,#20314d_58%,#dfe9f7_100%)] px-4 py-5 shadow-[0_24px_64px_rgba(15,23,42,0.10)] md:px-6 md:py-6"
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#162033]/68 via-[#162033]/16 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#dfe9f7]/46 via-[#dfe9f7]/12 to-transparent" />

            <div className="relative z-20">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-sky-100/76">
                Stories from partner schools
              </div>
              <div className="proof-ribbon">
                <div
                  className="proof-track"
                  aria-label="Partner schools and testimonials"
                >
                  {[...proofProfiles, ...proofProfiles].map((profile, index) => (
                    <ProofProfileCard
                      key={`${profile.school}-${profile.witness}-${index}`}
                      laneLabel={profile.laneLabel}
                      school={profile.school}
                      witness={profile.witness}
                      role={profile.role}
                      partnerLabel={profile.partnerLabel}
                      quote={profile.quote}
                      icon={profile.icon}
                      iconBgClass={profile.iconBgClass}
                      iconAccentClass={profile.iconAccentClass}
                      metaAccentClass={profile.metaAccentClass}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section id="cta" className="bg-slate-950">
        <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 left-10 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl" />
          </div>

          <motion.div
            variants={fadeUp}
            className="relative rounded-3xl border border-white/10 bg-white/7 p-10 text-center backdrop-blur md:p-14"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Ready to Run Your School Smarter?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/80">
              Join schools moving from manual processes to secure digital
              management.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/enroll"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-950 shadow transition-all hover:-translate-y-0.5"
              >
                Request a Demo Today <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10"
              >
                Contact Us to Learn More <MessageSquare className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>

      <footer className="bg-gray-950 text-gray-400">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="border-t border-white/10 pt-4 text-center text-sm">
            © 2026 Adillis Edu - Building the Digital Backbone for African Schools
          </div>
        </div>
      </footer>
    </main>
  );
}
