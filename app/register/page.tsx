'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Check } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<'parent' | 'child' | 'admin'>('parent')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const passwordRequirements = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Contains lowercase letter', met: /[a-z]/.test(password) },
    { label: 'Contains number', met: /[0-9]/.test(password) },
  ]

  const allRequirementsMet = passwordRequirements.every((req) => req.met)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (!allRequirementsMet) {
      setError('Password does not meet all requirements')
      return
    }

    if (!agreedToTerms) {
      setError('You must agree to the Terms of Service')
      return
    }

    try {
      setIsLoading(true)

      const res = await fetch('http://127.0.0.1:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message)
      }

      router.push('/login')

    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center gap-3 mb-8 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <span className="font-serif text-2xl text-white">
              Cure<span className="text-teal-500">Block</span>
            </span>
          </Link>

          <h1 className="font-serif text-3xl text-white mb-2">Create Account</h1>
          <p className="text-slate-400">Join thousands of families protecting their children</p>
        </div>

        
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/40 rounded-2xl p-8 mb-6">
          
          <div className="mb-8">
            <label className="block text-white font-semibold mb-4 text-sm">I am signing up as a...</label>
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

          
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-600/20 border border-red-600/40 rounded-lg p-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 transition-colors text-sm"
                placeholder="Full Name"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 transition-colors text-sm"
                placeholder="name@gmail.com"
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

              <div className="mt-3 space-y-2">
                {passwordRequirements.map((req, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                        req.met ? 'bg-teal-600/30 text-teal-400' : 'bg-slate-700/30 text-slate-500'
                      }`}
                    >
                      {req.met && <Check size={12} />}
                    </div>
                    <span className={req.met ? 'text-teal-400' : 'text-slate-500'}>{req.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 transition-colors text-sm pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-300"
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 w-4 h-4 accent-teal-600 rounded"
              />
              <label htmlFor="terms" className="text-slate-400 text-xs leading-relaxed">
                I agree to the{' '}
                <Link href="#" className="text-teal-400 hover:text-teal-300">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="#" className="text-teal-400 hover:text-teal-300">
                  Privacy Policy
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading || !agreedToTerms || !allRequirementsMet}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-700 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/30 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-700/40">
            <p className="text-slate-400 text-sm text-center">
              Already have an account?{' '}
              <Link href="/login" className="text-teal-400 hover:text-teal-300 font-semibold">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center text-sm text-slate-400">
          <Link href="/" className="hover:text-teal-400 transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}