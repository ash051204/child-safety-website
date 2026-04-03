'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/app/auth-context'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'parent' | 'child' | 'admin'>('parent')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const user = await login(email, password, role)

      if (user.role === 'parent') router.push('/dashboard/parent')
      else if (user.role === 'child') router.push('/dashboard/child')
      else if (user.role === 'admin') router.push('/dashboard/admin')

    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 flex items-center justify-center px-6">
      <div className="w-full max-w-md">

        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center gap-3 mb-8 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              C
            </div>
            <span className="font-serif text-2xl text-white">
              Cure<span className="text-teal-500">Block</span>
            </span>
          </Link>

          <h1 className="font-serif text-3xl text-white mb-2">Welcome back</h1>
          <p className="text-slate-400">Sign in to access your CureBlock account</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/40 rounded-2xl p-8 mb-6">

          <div className="mb-8">
            <label className="block text-white font-semibold mb-4">I am a...</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { role: 'parent' as const, label: 'Parent', emoji: '👨‍👩‍👧' },
                { role: 'child' as const, label: 'Child', emoji: '👦' },
                { role: 'admin' as const, label: 'Admin', emoji: '🔑' },
              ].map((option) => (
                <button
                  key={option.role}
                  onClick={() => setRole(option.role)}
                  className={`py-3 px-2 rounded-lg border-2 transition-all text-center ${
                    role === option.role
                      ? 'border-teal-600 bg-teal-600/20'
                      : 'border-slate-700/40 hover:border-slate-600/60'
                  }`}
                >
                  <div className="text-2xl mb-1">{option.emoji}</div>
                  <div className={`text-xs font-semibold ${role === option.role ? 'text-teal-400' : 'text-slate-400'}`}>
                    {option.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-600/20 border border-red-600/40 rounded-lg p-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 transition-colors text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 transition-colors text-sm pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-700 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/30 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-700/40">
            <p className="text-slate-400 text-sm text-center mb-4">New to CureBlock?</p>
            <Link
              href="/register"
              className="w-full block text-center py-3 border border-slate-600/40 hover:border-slate-500/60 text-white rounded-lg font-medium transition-all text-sm"
            >
              Create an Account
            </Link>
          </div>
        </div>

        <div className="mt-8 text-center space-y-2 text-sm text-slate-400">
          <Link href="/" className="block hover:text-teal-400 transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}