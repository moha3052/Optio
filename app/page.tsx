'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'

/* ─── animation constants ────────────────────────────────── */
const EXPO = [0.16, 1, 0.3, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: EXPO, delay },
  }),
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut', delay },
  }),
}

/* ─── helpers ────────────────────────────────────────────── */
function Reveal({
  children, delay = 0, className = '', x = 0,
}: {
  children: React.ReactNode; delay?: number; className?: string; x?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.12 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: x === 0 ? 28 : 0, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, ease: EXPO, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function StaggerReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function StaggerItem({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── cursor glow ────────────────────────────────────────── */
function CursorGlow() {
  const [pos, setPos] = useState({ x: -999, y: -999 })
  useEffect(() => {
    const h = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', h)
    return () => window.removeEventListener('mousemove', h)
  }, [])
  return (
    <div
      className="pointer-events-none fixed inset-0 z-1 hidden lg:block"
      style={{
        background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(34,197,94,0.06), transparent 70%)`,
      }}
    />
  )
}

/* ─── count-up ───────────────────────────────────────────── */
function useCountUp(target: number, inView: boolean, duration = 1800) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    let t0: number | null = null
    const tick = (ts: number) => {
      if (!t0) t0 = ts
      const p = Math.min((ts - t0) / duration, 1)
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target, duration])
  return val
}

/* ─── page ───────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#0a0a0a]">
      <CursorGlow />
      <LandingNav />
      <main>
        <HeroSection />
        <LogoBar />
        <FeatureCards />
        <Testimonial />
        <HowItWorks />
        <StatsRow />
        <PricingSection />
        <FinalCTA />
      </main>
      <LandingFooter />
    </div>
  )
}

/* ─── Navbar ─────────────────────────────────────────────── */
const navLinks = [
  { href: '#features',     label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#pricing',      label: 'Pricing' },
  { href: '#',             label: 'Blog' },
]

function LandingNav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EXPO }}
      className="sticky top-0 z-50 bg-transparent px-4 pt-4 pb-2"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-gray-200 bg-white px-5 py-3 shadow-sm">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-base font-bold tracking-tight text-[#0a0a0a]">
          <Image src="/quaero-icon-green.svg" alt="Optio logo" width={28} height={28} className="rounded-md" />
          Optio
        </Link>

        {/* Center nav links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }, i) => (
            <motion.a
              key={href + label}
              href={href}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EXPO, delay: 0.08 + i * 0.05 }}
              className="rounded-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              {label}
            </motion.a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.3 }}
          >
            <Link
              href="/login"
              className="hidden rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:border-gray-500 hover:text-gray-900 transition-colors md:block"
            >
              Log in
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: EXPO, delay: 0.36 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link
              href="/register"
              className="rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
            >
              Get started free
            </Link>
          </motion.div>
        </div>

      </div>
    </motion.header>
  )
}

/* ─── Hero ───────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-gray-100 px-6 pb-0 pt-20 text-center">
      {/* Animated background blobs */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 h-125 w-175 -translate-x-1/2 rounded-full bg-green-100/60 blur-[80px]"
        animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.8, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute left-1/4 top-20 h-75 w-75 rounded-full bg-emerald-100/40 blur-[60px]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute right-1/4 top-10 h-62.5 w-62.5 rounded-full bg-green-200/30 blur-[50px]"
        animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EXPO }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-500"
        >
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-green-500"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          AI-powered job applications
        </motion.div>

        {/* Headline — staggered lines */}
        <div style={{ fontFamily: 'var(--font-playfair)' }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EXPO, delay: 0.1 }}
            className="text-6xl font-bold leading-[1.05] tracking-tight text-[#0a0a0a] sm:text-7xl lg:text-8xl"
          >
            Land your
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EXPO, delay: 0.22 }}
            className="text-6xl font-bold leading-[1.05] tracking-tight text-green-600 sm:text-7xl lg:text-8xl"
          >
            next job
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EXPO, delay: 0.34 }}
            className="text-6xl font-bold leading-[1.05] tracking-tight text-[#0a0a0a] sm:text-7xl lg:text-8xl"
          >
            automatically.
          </motion.div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EXPO, delay: 0.52 }}
          className="mx-auto mt-8 max-w-xl text-base text-gray-500 leading-relaxed"
        >
          Optio finds relevant jobs, writes tailored CVs and cover letters,
          and submits applications — all on autopilot. You approve before
          anything is sent.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EXPO, delay: 0.66 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-full bg-green-600 px-7 py-3 text-sm font-medium text-white hover:bg-green-700 transition-colors"
            >
              Start for free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <a
              href="#how-it-works"
              className="flex items-center gap-2 rounded-full border border-gray-200 px-7 py-3 text-sm font-medium text-gray-700 hover:border-gray-400 hover:text-gray-900 transition-colors"
            >
              See how it works
            </a>
          </motion.div>
        </motion.div>

        {/* Product mockup — floats into view, then gently bobs */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: EXPO, delay: 0.8 }}
          className="mt-16 mx-auto max-w-4xl"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            {/* Glow under mockup */}
            <div className="pointer-events-none absolute -bottom-6 left-1/2 h-16 w-3/4 -translate-x-1/2 rounded-full bg-green-200/60 blur-2xl" />

            <div className="relative rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xl shadow-gray-200/80">
              {/* Browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-gray-100 bg-gray-50 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400/60" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/60" />
                <span className="h-3 w-3 rounded-full bg-green-400/60" />
                <div className="mx-auto flex items-center gap-2 rounded-md bg-white border border-gray-200 px-3 py-1 text-xs text-gray-400">
                  <span className="h-2 w-2 rounded-full bg-green-500/70" />
                  app.optio.ai/jobs
                </div>
              </div>

              {/* Dashboard */}
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100 min-h-70">
                {/* Job queue */}
                <div className="col-span-1 p-4 space-y-2 bg-gray-50/50">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
                    Job Queue
                  </p>
                  {[
                    { title: 'Senior Frontend Engineer', co: 'Stripe', match: '98%', active: true },
                    { title: 'Staff Engineer', co: 'Vercel', match: '94%', active: false },
                    { title: 'React Lead', co: 'Linear', match: '89%', active: false },
                  ].map((job, i) => (
                    <motion.div
                      key={job.title}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: job.active ? 1 : 0.55, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.1 + i * 0.1 }}
                      className={`rounded-lg border p-3 ${job.active ? 'border-green-200 bg-green-50' : 'border-gray-100 bg-white'}`}
                    >
                      <p className="text-xs font-semibold text-gray-900">{job.title}</p>
                      <p className="text-xs text-gray-500">{job.co} · Remote</p>
                      <span className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${job.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {job.match}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Review pane */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                  className="col-span-2 p-5"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">Senior Frontend Engineer</h4>
                      <p className="text-xs text-gray-500">Stripe · Remote · $180k–$230k</p>
                    </div>
                    <span className="rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-[10px] font-semibold text-green-700">
                      AI GENERATED
                    </span>
                  </div>
                  <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 mb-3">
                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                      Cover Letter Preview
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                      Dear Stripe Hiring Team, I am excited to apply for the Senior Frontend
                      Engineer role. With 6+ years building high-performance React applications...
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 rounded-lg bg-green-600 px-4 py-2 text-xs font-semibold text-white">
                      Approve &amp; Send
                    </button>
                    <button className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs text-gray-600">
                      Edit
                    </button>
                    <button className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-xs text-red-500">
                      Reject
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Logo bar ───────────────────────────────────────────── */
function LogoBar() {
  const boards = ['LinkedIn', 'Indeed', 'Glassdoor', 'Stepstone', 'Jobindex', 'The Hub']
  return (
    <section className="border-b border-gray-100 px-6 py-8">
      <div className="mx-auto max-w-5xl">
        <StaggerReveal className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          <StaggerItem>
            <span className="text-xs text-gray-400 uppercase tracking-widest">Searches</span>
          </StaggerItem>
          {boards.map((name) => (
            <StaggerItem key={name}>
              <span className="text-sm font-semibold text-gray-300 tracking-tight select-none">
                {name}
              </span>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}

/* ─── Feature Cards ──────────────────────────────────────── */
function FeatureCards() {
  return (
    <section id="features" className="border-b border-gray-100">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">

          {/* Card 1 — dark */}
          <Reveal x={-40} className="relative overflow-hidden bg-[#0a0a0a] p-8 min-h-120 flex flex-col justify-between group">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">01</p>
                <p className="mt-1 text-sm font-medium text-white">Job Discovery</p>
              </div>
              <motion.a
                href="#how-it-works"
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1 rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-400 hover:border-gray-500 hover:text-white transition-colors"
              >
                Explore <ArrowUpRight className="h-3 w-3" />
              </motion.a>
            </div>

            <div className="mt-8 space-y-2">
              {[
                { title: 'Senior Frontend Engineer', co: 'Stripe',  match: '98%', active: true },
                { title: 'Staff Engineer',            co: 'Vercel', match: '94%', active: false },
                { title: 'React Lead',                co: 'Linear', match: '91%', active: false },
                { title: 'Frontend Architect',        co: 'Shopify',match: '89%', active: false },
              ].map((job, i) => (
                <Reveal key={job.title} delay={0.1 + i * 0.08} className={`flex items-center justify-between rounded-xl px-4 py-3 ${job.active ? 'bg-white/10 border border-white/20' : 'border border-white/5 opacity-50'}`}>
                  <div>
                    <p className="text-sm font-medium text-white">{job.title}</p>
                    <p className="text-xs text-gray-500">{job.co} · Remote</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${job.active ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-gray-500'}`}>
                    {job.match}
                  </span>
                </Reveal>
              ))}
            </div>

            <motion.div
              className="absolute bottom-6 right-6 h-3 w-3 rounded-full bg-green-500"
              animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </Reveal>

          {/* Card 2 — light */}
          <Reveal x={40} className="relative overflow-hidden bg-[#f8f9f4] p-8 min-h-120 flex flex-col justify-between group">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest">02</p>
                <p className="mt-1 text-sm font-medium text-gray-900">Application Generation</p>
              </div>
              <motion.a
                href="#how-it-works"
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1 rounded-full border border-gray-300 px-3 py-1 text-xs text-gray-500 hover:border-gray-500 hover:text-gray-900 transition-colors"
              >
                Explore <ArrowUpRight className="h-3 w-3" />
              </motion.a>
            </div>

            <div className="mt-8">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-gray-900">CV — Stripe application</p>
                    <p className="text-xs text-gray-400">Generated in 4 seconds</p>
                  </div>
                  <span className="rounded-full bg-green-50 border border-green-200 px-2 py-0.5 text-[10px] font-medium text-green-700">
                    Ready
                  </span>
                </div>
                <div className="space-y-2">
                  {[1/2, 1, 5/6, 1, 1/3, 1, 4/5, 1, 2/5, 3/4, 1].map((w, i) => (
                    <motion.div
                      key={i}
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, ease: EXPO, delay: 0.05 * i }}
                      className={`rounded-full bg-gray-${i % 4 === 0 ? '900' : '100'}`}
                      style={{ height: i % 4 === 0 ? 10 : 6, width: `${w * 100}%`, marginTop: i % 4 === 0 && i !== 0 ? 12 : 0 }}
                    />
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-1 rounded-lg bg-green-600 py-2 text-xs font-semibold text-white hover:bg-green-700 transition-colors"
                  >
                    Approve &amp; Send
                  </motion.button>
                  <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-500 hover:bg-gray-50">
                    Edit
                  </button>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-[10px] font-medium text-green-700">
                  Tailored to JD
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-[10px] text-gray-500">
                  ATS-optimised
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ─── Testimonial ────────────────────────────────────────── */
function Testimonial() {
  return (
    <section className="border-b border-gray-100 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Photo */}
          <Reveal x={-30} className="relative min-h-[360px] md:min-h-[520px] overflow-hidden mt-3 rounded-2xl">
            <Image
              src="/microsoft-copilot-pEVjp7yIc2A-unsplash.jpg"
              alt="Job seeker working at desk"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* fade into white on the right */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/30 hidden md:block" />
          </Reveal>

          {/* Quote */}
          <Reveal x={30} className="flex flex-col justify-center bg-white px-8 py-16 sm:px-14">
            {/* Stars */}
            <div className="mb-6 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.07, ease: EXPO }}
                  className="text-yellow-400 text-lg leading-none"
                >
                  ★
                </motion.span>
              ))}
            </div>

            <blockquote
              className="text-2xl font-medium leading-snug text-[#0a0a0a] sm:text-3xl"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              &ldquo;Optio saved me 6 hours a week on job applications.
              I got 3 interviews in the first two weeks of using it.&rdquo;
            </blockquote>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xs font-semibold text-green-700">
                JM
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0a0a0a]">Jonas M.</p>
                <p className="text-xs text-gray-400">Software Engineer, Copenhagen</p>
              </div>
            </div>

            {/* Social proof badges */}
            <div className="mt-10 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                3 interviews in 2 weeks
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-500">
                6 hrs saved / week
              </span>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}

/* ─── How It Works ───────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    {
      n: '01',
      title: 'Tell Optio what you want',
      body: 'Set your preferences once — role, location, seniority, salary. The agent starts searching immediately across 50+ job boards.',
    },
    {
      n: '02',
      title: 'Review jobs & approve',
      body: 'Each matched job lands in your queue. One click to approve — Optio generates a tailored CV and cover letter for that role.',
    },
    {
      n: '03',
      title: 'Applications sent',
      body: 'Review the final documents, hit Approve & Send. Optio submits the application. Nothing leaves without your confirmation.',
    },
  ]

  return (
    <section id="how-it-works" className="border-b border-gray-100 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between">
          <Reveal>
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              How it works
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/register"
              className="hidden items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors sm:flex"
            >
              Start now <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <StaggerReveal className="grid gap-px bg-gray-100 border border-gray-100 rounded-2xl overflow-hidden sm:grid-cols-3">
          {steps.map(({ n, title, body }) => (
            <StaggerItem key={n} className="bg-white p-8 hover:bg-green-50/40 transition-colors duration-300">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-green-600">
                {n}
              </p>
              <h3 className="mb-3 text-lg font-semibold text-[#0a0a0a]">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{body}</p>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}

/* ─── Stats Row ──────────────────────────────────────────── */
function StatItem({ target, format, label }: { target: number; format: (n: number) => string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const count = useCountUp(target, inView)
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: EXPO }}
      className="flex flex-col gap-1"
    >
      <span
        className="text-4xl font-bold tracking-tight text-[#0a0a0a]"
        style={{ fontFamily: 'var(--font-playfair)' }}
      >
        {format(count)}
      </span>
      <span className="text-sm text-gray-400">{label}</span>
    </motion.div>
  )
}

function StatsRow() {
  const stats = [
    { target: 10000, format: (n: number) => n.toLocaleString() + '+', label: 'Applications sent' },
    { target: 94,    format: (n: number) => n + '%',                   label: 'Match accuracy' },
    { target: 3,     format: (n: number) => n + ' min',                label: 'Avg. time saved per job' },
    { target: 500,   format: (n: number) => n + '+',                   label: 'Jobs found daily' },
  ]

  return (
    <section className="border-b border-gray-100 px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {stats.map((s) => (
            <StatItem key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Pricing ────────────────────────────────────────────── */
function PricingSection() {
  const plans = [
    {
      name: 'Free',
      price: '€0',
      period: 'forever',
      description: 'Good for trying it out. No card needed.',
      cta: 'Get started free',
      ctaHref: '/register',
      highlight: false,
      features: [
        '10 job matches per week',
        '3 AI-generated applications/month',
        'Basic CV template',
        'Application dashboard',
      ],
    },
    {
      name: 'Pro',
      price: '€19',
      period: 'per month',
      description: 'For people who are serious about finding a job.',
      cta: 'Start Pro',
      ctaHref: '/register',
      highlight: true,
      popular: true,
      features: [
        'Unlimited job matches',
        '40 auto-applications/month',
        'AI CV + cover letter per application',
        'Multi-board search (50+ boards)',
        'Application tracking & status',
        'Email support',
      ],
    },
    {
      name: 'Power',
      price: '€39',
      period: 'per month',
      description: 'When you need to move fast and apply everywhere.',
      cta: 'Start Power',
      ctaHref: '/register',
      highlight: false,
      features: [
        'Everything in Pro',
        'Unlimited applications',
        'Priority AI processing',
        'LinkedIn profile review',
        'Dedicated onboarding call',
        'Slack support',
      ],
    },
  ]

  return (
    <section id="pricing" className="border-b border-gray-100 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <Reveal>
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Simple, honest pricing
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 text-gray-500">
              No dark patterns. No surprise charges. Cancel any time.
            </p>
          </Reveal>
        </div>

        <StaggerReveal className="grid gap-4 sm:grid-cols-3 items-start">
          {plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <motion.div
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                className={`relative flex flex-col rounded-2xl border p-7 cursor-default ${
                  plan.highlight
                    ? 'border-green-500 bg-[#f9fdf9] shadow-md shadow-green-100'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.popular && (
                  <motion.span
                    animate={{ rotate: [-2, -1, -2] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -top-3 left-6 rounded-full bg-green-600 px-3 py-0.5 text-[11px] font-semibold text-white shadow-sm"
                  >
                    Most popular
                  </motion.span>
                )}

                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
                    {plan.name}
                  </p>
                  <div className="mt-2 flex items-end gap-1.5">
                    <span
                      className="text-5xl font-bold tracking-tight text-[#0a0a0a]"
                      style={{ fontFamily: 'var(--font-playfair)' }}
                    >
                      {plan.price}
                    </span>
                    <span className="mb-1.5 text-sm text-gray-400">{plan.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">{plan.description}</p>
                </div>

                <ul className="mb-8 space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href={plan.ctaHref}
                    className={`block rounded-full py-2.5 text-center text-sm font-medium transition-colors ${
                      plan.highlight
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'border border-gray-200 text-gray-700 hover:border-gray-400 hover:text-gray-900'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <Reveal delay={0.2}>
          <p className="mt-8 text-xs text-gray-400">
            All plans include a 7-day free trial of Pro features. Prices ex. VAT.
            Questions?{' '}
            <a href="mailto:hello@optio.ai" className="underline hover:text-gray-700 transition-colors">
              Just email us.
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Final CTA ──────────────────────────────────────────── */
function FinalCTA() {
  return (
    <section className="border-b border-gray-100 px-6 py-28 text-center">
      <Reveal className="mx-auto max-w-3xl">
        <h2
          className="text-5xl font-bold leading-tight tracking-tight text-[#0a0a0a] sm:text-6xl"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Stop applying manually.
          <br />
          <em className="not-italic text-green-600">Let Optio do it.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-sm text-base text-gray-500">
          Free to start. No credit card required.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-full bg-green-600 px-8 py-3.5 text-sm font-medium text-white hover:bg-green-700 transition-colors shadow-sm"
            >
              Create your free account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </Reveal>
    </section>
  )
}

/* ─── Footer ─────────────────────────────────────────────── */
function LandingFooter() {
  return (
    <footer className="bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-green-600 text-[10px] font-bold text-white">
                O
              </span>
              Optio
            </Link>
            <p className="mt-3 max-w-xs text-sm text-gray-400 leading-relaxed">
              AI-powered job application platform. Find, apply, and land — with you in control.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">Product</p>
            <ul className="space-y-2.5">
              {[['#features', 'Features'], ['#how-it-works', 'How it works'], ['#pricing', 'Pricing']].map(([href, label]) => (
                <li key={label}>
                  <a href={href} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">Account</p>
            <ul className="space-y-2.5">
              {[['/login', 'Sign in'], ['/register', 'Get started']].map(([href, label]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">Legal</p>
            <ul className="space-y-2.5">
              {['Privacy policy', 'Terms of service', 'Cookie settings'].map((label) => (
                <li key={label}>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-gray-100 pt-8">
          <p className="text-sm text-gray-400">© 2026 Optio</p>
          <p className="text-xs text-gray-300">AI-powered · Built for job seekers</p>
        </div>
      </div>
    </footer>
  )
}
