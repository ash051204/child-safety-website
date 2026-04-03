'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import {
  Shield,
  Brain,
  Bell,
  Building2,
  MapPin,
  AlertTriangle,
  Users,
  Zap,
  Lock,
  Smartphone,
  Heart,
  BarChart3,
} from 'lucide-react'

interface FloatingAlertProps {
  icon: 'check' | 'warning'
  title: string
  subtitle: string
  delay: number
}

function FloatingAlert({ icon, title, subtitle, delay }: FloatingAlertProps) {
  const isCheck = icon === 'check'

  return (
    <div
      className="absolute hidden lg:block animate-float"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/40 rounded-2xl p-4 flex items-center gap-3 min-w-fit shadow-lg shadow-black/20">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
            isCheck
              ? 'bg-teal-600/20 text-teal-400'
              : 'bg-amber-600/20 text-amber-400'
          }`}
        >
          {isCheck ? <Shield size={18} /> : <Bell size={18} />}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{title}</div>
          <div className="text-xs text-slate-400">{subtitle}</div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [reveals, setReveals] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setReveals((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }))
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('[data-reveal]').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <Navbar />

      
      <section className="relative min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center overflow-hidden">


        <div className="max-w-3xl mx-auto text-center">
          
        

          
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6 animate-fadeUp" style={{ animationDelay: '0.1s' }}>
            Every child deserves <em className="italic text-teal-400">a shield</em> that never sleeps
          </h1>

         
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-xl mx-auto mb-8 animate-fadeUp" style={{ animationDelay: '0.2s' }}>
            CureBlock combines verified digital identity, AI-driven alerts, and blockchain security to protect children — and give parents real peace of mind.
          </p>

          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fadeUp" style={{ animationDelay: '0.3s' }}>
            <Link
              href="/login"
              className="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/30 hover:-translate-y-0.5"
            >
              <Shield size={18} /> Protect My Child
            </Link>
            <Link
              href="#how-it-works"
              className="px-8 py-4 border border-slate-400/20 hover:border-slate-400/50 text-white rounded-lg font-medium inline-flex items-center justify-center gap-2 transition-all duration-200 hover:bg-slate-400/5 hover:-translate-y-0.5"
            >
               See How It Works
            </Link>
          </div>

          
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 pt-8 border-t border-slate-700/30 animate-fadeUp" style={{ animationDelay: '0.45s' }}>
            <div className="text-center">
              <div className="font-serif text-4xl md:text-5xl text-white mb-2">
                12<span className="text-teal-400">K+</span>
              </div>
              <div className="text-sm text-slate-400">Families protected</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-4xl md:text-5xl text-white mb-2">
                98<span className="text-teal-400">%</span>
              </div>
              <div className="text-sm text-slate-400">Alert accuracy</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-4xl md:text-5xl text-white mb-2">
                40<span className="text-teal-400">+</span>
              </div>
              <div className="text-sm text-slate-400">NGO partners</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-4xl md:text-5xl text-white mb-2">0</div>
              <div className="text-sm text-slate-400">Data breaches ever</div>
            </div>
          </div>
        </div>
      </section>

    
      <section id="how-it-works" className="py-24 px-6 bg-slate-900/40 border-y border-slate-700/30">
        <div className="max-w-6xl mx-auto">

          <div data-reveal className={`mb-16 transition-all duration-700 ${reveals['header-1'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} id="header-1">
            <div className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4">How it works</div>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Simple for families, <em className="italic text-teal-400">powerful</em> underneath
            </h2>
            <p className="text-slate-400 text-lg max-w-xl">
              Three layers of protection working silently in the background, so you never have to worry.
            </p>
          </div>

          
          <div data-reveal className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${reveals['cards-1'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} id="cards-1">
            {[
              {
                num: '01',
                icon: Lock,
                title: 'Verified child identity',
                desc: 'Each child gets a tamper-proof digital ID stored on a blockchain. Immutable, private, and instantly verifiable by authorised agencies.',
              },
              {
                num: '02',
                icon: Brain,
                title: 'AI safety monitoring',
                desc: 'Our AI engine watches for unusual patterns — unexpected location changes, unknown contacts, or safety triggers — and alerts instantly.',
              },
              {
                num: '03',
                icon: Bell,
                title: 'Real-time alerts',
                desc: 'Instant push notifications, SMS, and email when anything needs your attention. Average alert delivery: under 12 seconds.',
              },
              {
                num: '04',
                icon: Building2,
                title: 'Healthcare collaboration',
                desc: 'Verified health partners access anonymised data to run child wellness programs, with full consent and blockchain audit trails.',
              },
            ].map((card, idx) => (
              <div
                key={idx}
                className="relative bg-slate-900/50 border border-slate-700/40 rounded-2xl p-8 hover:border-teal-600/30 transition-all duration-300 group"
              >
                <div className="absolute top-6 right-6 text-6xl font-serif text-slate-700/20 group-hover:text-slate-600/30 transition-colors">
                  {card.num}
                </div>
                <div className="w-12 h-12 bg-teal-600/20 rounded-xl flex items-center justify-center mb-4 text-teal-400">
                  <card.icon size={24} />
                </div>
                <h3 className="font-semibold text-white mb-2 text-lg">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          
          <div data-reveal className={`text-center mb-16 transition-all duration-700 ${reveals['header-2'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} id="header-2">
            <div className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4">Built for you</div>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Who uses <em className="italic text-teal-400">CureBlock?</em>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Two distinct experiences — both trusted, both powerful.
            </p>
          </div>

          
          <div data-reveal className={`grid md:grid-cols-2 gap-8 transition-all duration-700 ${reveals['personas'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} id="personas">

            <div className="bg-gradient-to-br from-teal-600/10 to-teal-600/5 border border-teal-600/30 rounded-2xl p-8 hover:border-teal-600/50 transition-all duration-300 group">
              <div className="text-4xl mb-4">👨‍👩‍👧</div>
              <h3 className="font-serif text-2xl text-white mb-2">Parents & Guardians</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Get real-time visibility into your child's safety — wherever they are. Set up in minutes, monitor with confidence.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  { text: 'Live location & geofencing', tip: 'Draw virtual boundaries around home, school & get alerts.' },
                  { text: 'Instant SOS alerts', tip: 'One tap notifies all guardians within seconds.' },
                  { text: 'Trusted contacts management', tip: 'Define & verify emergency contacts your child can reach.' },
                  { text: 'Blockchain-secured child ID', tip: 'Tamper-proof digital identity on distributed ledger.' },
                  { text: 'AI activity summary', tip: 'Weekly digest of safety patterns & locations.' },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 group/item">
                    <div className="w-5 h-5 rounded-full bg-teal-600/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    </div>
                    <div>
                      <span className="text-white text-sm font-medium">{item.text}</span>
                      <p className="text-xs text-slate-500 mt-1 opacity-0 group-hover/item:opacity-100 transition-opacity">
                        {item.tip}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 font-semibold text-sm transition-colors"
              >
                Start protecting your child <span>→</span>
              </Link>
            </div>

            
            <div className="bg-gradient-to-br from-amber-600/10 to-amber-600/5 border border-amber-600/30 rounded-2xl p-8 hover:border-amber-600/50 transition-all duration-300 group">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="font-serif text-2xl text-white mb-2">Healthcare & NGO Partners</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Access verified child safety data, run wellness programs, and integrate your services — all with consent, compliance, and full audit trails.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  { text: 'Anonymised data dashboard', tip: 'Aggregated stats by region & age group, no personal data.' },
                  { text: 'API integration access', tip: 'Connect your systems securely via REST API.' },
                  { text: 'Wellness program manager', tip: 'Design & deploy health programs for specific regions.' },
                  { text: 'Blockchain audit trail', tip: 'Every access logged immutably for compliance.' },
                  { text: 'Co-publication pathway', tip: 'Co-author research on national child safety.' },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 group/item">
                    <div className="w-5 h-5 rounded-full bg-amber-600/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    </div>
                    <div>
                      <span className="text-white text-sm font-medium">{item.text}</span>
                      <p className="text-xs text-slate-500 mt-1 opacity-0 group-hover/item:opacity-100 transition-opacity">
                        {item.tip}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold text-sm transition-colors"
              >
                Apply for partnership <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-24 px-6 bg-slate-900/40 border-y border-slate-700/30">
        <div className="max-w-6xl mx-auto">
          
          <div data-reveal className={`mb-16 transition-all duration-700 ${reveals['header-3'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} id="header-3">
            <div className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4">Platform features</div>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Everything you need.
            </h2>
          </div>

          
          <div data-reveal className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${reveals['features'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} id="features">
            {[
              { icon: MapPin, title: 'Live location tracking', desc: 'See your child\'s real-time location. Works on any device.' },
              { icon: AlertTriangle, title: 'Custom geofences', desc: 'Draw safe zones around home, school, tuition & get alerts.' },
              { icon: Shield, title: 'Blockchain ID', desc: 'Verified identity stored immutably on the blockchain.' },
              { icon: Brain, title: 'AI anomaly detection', desc: 'ML models detect unusual patterns before emergencies.' },
              { icon: Users, title: 'Co-guardian access', desc: 'Add co-parents, grandparents & caretakers. Everyone stays in the loop.' },
              { icon: Heart, title: 'Health partner portal', desc: 'Dashboard for healthcare orgs to run programs & integrate APIs.' },
              { icon: Lock, title: 'End-to-end encryption', desc: 'All data encrypted in transit and at rest. Zero third-party selling.' },
              { icon: Smartphone, title: 'SOS panic button', desc: 'One tap sends emergency alert with GPS to all guardians.' },
            ].map((feat, idx) => (
              <div
                key={idx}
                className="bg-slate-900/50 border border-slate-700/40 rounded-2xl p-6 hover:border-teal-600/30 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-10 h-10 bg-teal-600/20 rounded-lg flex items-center justify-center mb-4 text-teal-400 group-hover:bg-teal-600/30 transition-colors">
                  <feat.icon size={20} />
                </div>
                <h4 className="font-semibold text-white mb-2">{feat.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 px-6 bg-teal-600/10 border-y border-teal-600/20">
        <div className="max-w-6xl mx-auto">
          <div
            data-reveal
            className={`grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-700 ${reveals['stats'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            id="stats"
          >
            {[
              { num: '12K+', label: 'Children protected' },
              { num: '40+', label: 'Healthcare & NGO partners' },
              { num: '98%', label: 'Alert delivery accuracy' },
              { num: '0', label: 'Data breaches since launch' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="font-serif text-3xl md:text-4xl text-white mb-2">{stat.num}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          
          <div data-reveal className={`text-center mb-16 transition-all duration-700 ${reveals['header-4'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} id="header-4">
            <div className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4">Trusted by families</div>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              What parents <em className="italic text-teal-400">say</em>
            </h2>
          </div>

          
          <div data-reveal className={`grid md:grid-cols-3 gap-6 transition-all duration-700 ${reveals['testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} id="testimonials">
            {[
              {
                stars: 5,
                text: '"The geofencing feature gave me something I never had before — actual peace of mind when my daughter takes the school bus alone."',
                name: 'Priya Mehta',
                role: 'Mother of 2, Jaipur',
                initials: 'P',
              },
              {
                stars: 5,
                text: '"As a paediatrician, the healthcare partner dashboard gives us exactly what we need — anonymised data to design better child wellness programs."',
                name: 'Dr. Rajan Sood',
                role: 'Paediatrician, HealthFirst NGO',
                initials: 'D',
              },
              {
                stars: 5,
                text: '"The SOS button saved us once. My son was lost at a fair and pressed it — we had his exact location within 10 seconds."',
                name: 'Amit Verma',
                role: 'Father, Delhi',
                initials: 'A',
              },
            ].map((testi, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-slate-700/40 rounded-2xl p-8">
                <div className="text-amber-400 text-sm mb-4">
                  {'★'.repeat(testi.stars)}
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed text-sm">{testi.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-teal-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {testi.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{testi.name}</div>
                    <div className="text-slate-400 text-xs">{testi.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-teal-600/20 to-teal-600/5 border border-teal-600/30 rounded-3xl p-12 md:p-16 text-center" data-reveal id="cta">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
            Ready to give your child the protection they deserve?
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Join 12,000+ families already using CureBlock. Setup takes less than 5 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/30 hover:-translate-y-0.5"
            >
              <Shield size={18} /> Start for free
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border border-slate-400/20 hover:border-slate-400/50 text-white rounded-lg font-medium inline-flex items-center justify-center gap-2 transition-all duration-200 hover:bg-slate-400/5 hover:-translate-y-0.5"
            >
              <Building2 size={18} /> Partner with us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
