'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  async function handleGoogleSignUp() {
    setError(null)
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    })
  }

  return (
    <div className="flex min-h-screen bg-white">

      {/* ── Left panel ── */}
      <div className="relative flex w-full flex-col">

        {/* Top-left logo */}
        <div className="absolute left-6 top-6">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[#0a0a0a]">
            <Image src="/quaero-icon-green.svg" alt="Optio logo" width={29} height={29} className="rounded-md" />
            Optio
          </Link>
        </div>

        {/* Form — vertically centered */}
        <div className="flex flex-1 flex-col items-center justify-center px-8 py-24">
          <div className="w-full max-w-sm">

            <h1 className="mb-1 text-3xl font-bold tracking-tight text-[#0a0a0a]">
              Create your account
            </h1>
            <p className="mb-8 text-sm text-gray-400">
              Your AI-powered job application assistant
            </p>

            {/* Google button */}
            <button
              type="button"
              onClick={handleGoogleSignUp}
              className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-gray-200 bg-white py-2.5 text-sm text-gray-700 transition-colors hover:bg-gray-50"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400">or</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-[#0a0a0a] placeholder-gray-300 outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-900/10"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 pr-10 text-sm text-[#0a0a0a] placeholder-gray-300 outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-900/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-500">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-1 w-full rounded-lg bg-green-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-60"
              >
                {loading ? 'Creating account…' : 'Continue with email'}
              </button>
            </form>

            {/* Sign in link */}
            <p className="mt-6 text-xs text-gray-400">
              Already have an account?{' '}
              <Link href="/login" className="font-medium text-[#0a0a0a] underline-offset-2 hover:underline">
                Sign in
              </Link>
            </p>

            {/* Terms */}
            <p className="mt-4 text-xs text-gray-400 leading-relaxed">
              By signing up, you agree to the{' '}
              <a href="#" className="underline underline-offset-2 hover:text-gray-700 transition-colors">
                Terms of Use
              </a>
              ,{' '}
              <a href="#" className="underline underline-offset-2 hover:text-gray-700 transition-colors">
                Privacy Notice
              </a>
              , and{' '}
              <a href="#" className="underline underline-offset-2 hover:text-gray-700 transition-colors">
                Cookie Policy
              </a>
              .
            </p>

          </div>
        </div>
      </div>

    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M15.68 8.18c0-.57-.05-1.11-.14-1.64H8v3.1h4.3a3.67 3.67 0 0 1-1.6 2.41v2h2.58c1.51-1.39 2.4-3.44 2.4-5.87Z" fill="#4285F4" />
      <path d="M8 16c2.16 0 3.97-.72 5.29-1.94l-2.58-2a4.8 4.8 0 0 1-2.71.75 4.79 4.79 0 0 1-4.5-3.31H.83v2.06A8 8 0 0 0 8 16Z" fill="#34A853" />
      <path d="M3.5 9.5a4.8 4.8 0 0 1 0-3.01V4.43H.83a8 8 0 0 0 0 7.14L3.5 9.5Z" fill="#FBBC05" />
      <path d="M8 3.18a4.34 4.34 0 0 1 3.07 1.2l2.3-2.3A7.71 7.71 0 0 0 8 0a8 8 0 0 0-7.17 4.43L3.5 6.49A4.79 4.79 0 0 1 8 3.18Z" fill="#EA4335" />
    </svg>
  )
}
