"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Why Adillis", href: "/#solution" },
  { label: "How it works", href: "/#how" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const close = () => {
      setOpen(false);
      setServicesOpen(false);
    };
    window.addEventListener("hashchange", close);
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener("hashchange", close);
      window.removeEventListener("popstate", close);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setServicesOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClass = useMemo(() => {
    return [
      "sticky top-0 z-50 w-full",
      "transition-all duration-300",
      scrolled
        ? "bg-white/85 backdrop-blur border-b border-gray-200 shadow-sm"
        : "bg-white/35 backdrop-blur border-b border-white/10",
    ].join(" ");
  }, [scrolled]);

  const handleSmartHashNav = (href: string) => (e: React.MouseEvent) => {
    const isHashOnHome = href.startsWith("/#");
    const isOnHome =
      typeof window !== "undefined" &&
      (window.location.pathname === "/" || window.location.pathname === "");

    if (!isHashOnHome) return;
    if (!isOnHome) {
      setOpen(false);
      return;
    }

    e.preventDefault();
    setOpen(false);
    setServicesOpen(false);

    const id = href.replace("/#", "");
    setTimeout(() => {
      if (id === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="flex items-center justify-between py-4">
          <Link
            href="/"
            onClick={() => {
              setOpen(false);
              setServicesOpen(false);
            }}
            className="flex items-center"
          >
            <Image src="/assets/logo.png" alt="Adillis Edu" width={160} height={53} priority className="h-14 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-2xl border border-gray-200 bg-white/75 backdrop-blur px-2 py-2">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={handleSmartHashNav(l.href)}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition"
                >
                  {l.label}
                </Link>
              ))}

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen((value) => !value)}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                >
                  Other services
                  <ChevronDown
                    className={[
                      "h-4 w-4 transition-transform",
                      servicesOpen ? "rotate-180" : "",
                    ].join(" ")}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-[calc(100%+0.75rem)] z-20 w-72 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl"
                    >
                      <Link
                        href="https://testingyourpreparedness.com"
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setServicesOpen(false)}
                        className="flex items-start justify-between gap-3 rounded-xl px-4 py-3 hover:bg-gray-50"
                      >
                        <span>
                          <span className="block text-sm font-semibold text-gray-900">
                            Testing Your Preparedness
                          </span>
                          <span className="mt-1 block text-xs text-gray-500">
                            External assessment and readiness service
                          </span>
                        </span>
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-gray-500" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <Link
              href="/enroll"
              className="ml-2 inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-900 hover:bg-sky-100"
            >
              Request a Demo
            </Link>

            <Link
              href="/login"
              className="ml-2 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-700 hover:-translate-y-0.5 transition-all"
            >
              Login
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white/70 backdrop-blur px-3 py-2 shadow-sm hover:bg-white transition"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5 text-gray-900" />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              className="fixed inset-0 z-50 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
              aria-label="Close menu overlay"
            />

            <motion.aside
              className="fixed right-0 top-0 z-60 h-dvh w-[86%] max-w-sm border-l border-white/10 shadow-2xl"
              initial={{ x: "110%" }}
              animate={{ x: 0 }}
              exit={{ x: "110%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              aria-label="Mobile navigation"
              role="dialog"
              aria-modal="true"
            >
              <div className="relative h-full overflow-hidden bg-linear-to-b from-slate-950 via-blue-950 to-white">
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/30 blur-3xl" />
                  <div className="absolute top-40 -left-24 h-64 w-64 rounded-full bg-teal-400/25 blur-3xl" />
                  <div className="absolute -bottom-20 right-10 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
                </div>

                <div className="relative h-full flex flex-col">
                  <div className="px-5 py-5 border-b border-white/10 bg-white/5 backdrop-blur flex items-center justify-between">
                    <Link href="/" onClick={() => setOpen(false)} className="flex items-center">
                      <Image src="/assets/logo1.png" alt="Adillis Edu" width={160} height={53} priority className="h-14 w-auto" />
                    </Link>

                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 px-3 py-2 hover:bg-white/15 transition"
                      onClick={() => setOpen(false)}
                      aria-label="Close menu"
                    >
                      <X className="h-5 w-5 text-white" />
                    </button>
                  </div>

                  <div className="flex-1 p-5 overflow-y-auto">
                    {/* <div className="text-xs font-semibold text-white/70 mb-3">
                      Navigate
                    </div> */}

                    <div className="space-y-2">
                      {navLinks.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={handleSmartHashNav(l.href)}
                          className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/15 hover:border-white/20 transition"
                        >
                          <span>{l.label}</span>
                          <ArrowRight className="h-4 w-4 text-white/70 group-hover:text-white transition" />
                        </Link>
                      ))}

                      <div className="rounded-2xl border border-white/10 bg-white/7 px-4 py-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                          Other services
                        </div>
                        <Link
                          href="https://testingyourpreparedness.com"
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setOpen(false)}
                          className="mt-3 group flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-300 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-200 transition"
                        >
                          <span>Testing Your Preparedness</span>
                          <ArrowRight className="h-4 w-4 text-slate-800 transition" />
                        </Link>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3">
                      <Link
                        href="/login"
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-slate-950 shadow hover:-translate-y-0.5 transition-all"
                      >
                        Login
                      </Link>
                    </div>
                  </div>

                  <div className="h-10 bg-linear-to-b from-transparent to-white/20" />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
