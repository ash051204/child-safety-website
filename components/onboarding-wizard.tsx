'use client'

import { useState } from 'react'
import { Shield, Plus, Trash2, ArrowRight, CheckCircle } from 'lucide-react'

interface ChildInput {
  name: string
  age: string
}

interface SafeZoneInput {
  name: string
  radius: string
}

interface Props {
  email: string
  onComplete: (data: { children: ChildInput[]; safezones: SafeZoneInput[] }) => void
}

export default function OnboardingWizard({ email, onComplete }: Props) {
  const [step, setStep] = useState(1)
  const [children, setChildren] = useState<ChildInput[]>([{ name: '', age: '' }])
  const [safezones, setSafezones] = useState<SafeZoneInput[]>([{ name: 'Home', radius: '200' }])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const addChild = () => setChildren([...children, { name: '', age: '' }])
  const removeChild = (i: number) => setChildren(children.filter((_, idx) => idx !== i))

  const updateChild = (i: number, field: keyof ChildInput, value: string) => {
    const updated = [...children]
    updated[i][field] = value
    setChildren(updated)
  }

  const addZone = () => setSafezones([...safezones, { name: '', radius: '200' }])
  const removeZone = (i: number) => setSafezones(safezones.filter((_, idx) => idx !== i))

  const updateZone = (i: number, field: keyof SafeZoneInput, value: string) => {
    const updated = [...safezones]
    updated[i][field] = value
    setSafezones(updated)
  }

  const handleFinish = async () => {
    if (isSubmitting) return
    setIsSubmitting(true)

    try {
      
      await Promise.all(
        children.filter(c => c.name).map(c =>
          fetch('http://127.0.0.1:5000/add-child', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email,
              name: c.name,
              age: Number(c.age),
            }),
          }).catch(() => {})
        )
      )

      
      await Promise.all(
        safezones.filter(z => z.name).map(z =>
          fetch('http://127.0.0.1:5000/add-safezone', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email,
              name: z.name,
              radius: Number(z.radius),
            }),
          }).catch(() => {})
        )
      )

      
      await fetch('http://127.0.0.1:5000/complete-onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      }).catch(() => {})

    } catch (e) {
        console.error("Onboarding error:", e)
    }

    onComplete({ children, safezones })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 flex items-center justify-center px-6">
      <div className="w-full max-w-lg">

        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-teal-600 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Shield size={28} className="text-white" />
          </div>
          <h1 className="font-serif text-3xl text-white mb-2">Welcome to CureBlock</h1>
          <p className="text-slate-400">Let's set up your dashboard in 2 quick steps</p>
        </div>

        <div className="flex items-center justify-center gap-3 mb-8">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-400'}`}>
                {step > s ? <CheckCircle size={16} /> : s}
              </div>
              {s < 2 && <div className={`w-12 h-0.5 ${step > s ? 'bg-teal-600' : 'bg-slate-700'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/40 rounded-2xl p-8">

          {step === 1 && (
            <div>
              <h2 className="text-white font-semibold text-lg mb-1">Add your children</h2>
              <div className="space-y-4 mt-4">
                {children.map((child, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        placeholder="Child's full name"
                        value={child.name}
                        onChange={(e) => updateChild(i, 'name', e.target.value)}
                        className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-600/60"
                      />
                      <input
                        type="number"
                        placeholder="Age"
                        value={child.age}
                        onChange={(e) => updateChild(i, 'age', e.target.value)}
                        className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-600/60"
                      />
                    </div>
                    {children.length > 1 && (
                      <button onClick={() => removeChild(i)} className="text-slate-500 hover:text-red-400 mt-3">
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button onClick={addChild} className="mt-4 flex items-center gap-2 text-teal-400 text-sm hover:text-teal-300 transition-colors">
                <Plus size={16} /> Add another child
              </button>

              <button
                onClick={() => setStep(2)}
                className="mt-8 w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition-all"
              >
                Next <ArrowRight size={16} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-white font-semibold text-lg mb-1">Set up safe zones</h2>
              <div className="space-y-4 mt-4">
                {safezones.map((zone, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="flex-1 space-y-2">
                      <input
                        placeholder="Zone Name (e.g. School)"
                        value={zone.name}
                        onChange={(e) => updateZone(i, 'name', e.target.value)}
                        className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-600/60"
                      />
                      <input
                        type="number"
                        placeholder="Radius (meters)"
                        value={zone.radius}
                        onChange={(e) => updateZone(i, 'radius', e.target.value)}
                        className="w-full bg-slate-800/50 border border-slate-700/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-600/60"
                      />
                    </div>
                    {safezones.length > 1 && (
                      <button onClick={() => removeZone(i)} className="text-slate-500 hover:text-red-400 mt-3">
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button onClick={addZone} className="mt-4 flex items-center gap-2 text-teal-400 text-sm hover:text-teal-300 transition-colors">
                <Plus size={16} /> Add another safe zone
              </button>

              <div className="flex gap-3 mt-8">
                <button onClick={() => setStep(1)} className="flex-1 py-3 border border-slate-700 text-white rounded-lg hover:bg-slate-800 transition-all">
                  Back
                </button>

                <button
                  onClick={handleFinish}
                  disabled={isSubmitting}
                  className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-700 text-white font-semibold rounded-lg transition-all"
                >
                  {isSubmitting ? 'Setting up...' : 'Go to Dashboard'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}