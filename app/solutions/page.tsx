'use client'

import { Lock, Brain, Bell, MapPin, Users, Shield } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navbar />

      
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-teal-600/20 border border-teal-600/40 rounded-full mb-6">
            <span className="text-teal-300 text-sm font-semibold uppercase tracking-wider">Technology</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-8 leading-tight">
            How CureBlock <em className="italic text-teal-400">works</em>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Four layers of protection combining blockchain immutability, AI intelligence, and real-time responsiveness.
          </p>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {getSolutions().map((solution, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-700/30 rounded-2xl p-8 hover:border-teal-600/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-teal-600/20 rounded-lg">
                  <solution.icon className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-white mb-2">{solution.title}</h2>
                  <p className="text-slate-400">{solution.desc}</p>
                </div>
              </div>

              <div className="space-y-3">
                {solution.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-start gap-3 text-slate-300 text-sm list-none">
                    <div className="w-5 h-5 rounded-full bg-teal-600/30 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl text-white mb-12 text-center">Why CureBlock is Different</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {getFeatures().map((feat, idx) => (
            <div key={idx} className="bg-slate-900/40 border border-slate-700/20 rounded-xl p-6 hover:bg-slate-900/60 transition-all">
              <div className="w-12 h-12 bg-teal-600/20 rounded-lg flex items-center justify-center mb-4">
                <feat.icon className="w-6 h-6 text-teal-400" />
              </div>
              <h3 className="font-semibold text-white mb-3">{feat.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}

function getSolutions() {
  return [
    {
      icon: Lock,
      title: "Secure Child Identity",
      desc: "Each child gets a unique, tamper-proof digital ID stored on a distributed blockchain.",
      features: [
        "Stored securely across multiple systems",
        "No single point of failure or data loss risk",
        "Parents control access — no third-party trading",
        "Instant verification by authorized agencies",
        "Protected with strong security measures",
      ],
    },
    {
      icon: Brain,
      title: "AI Safety Monitoring",
      desc: "The system learns your child’s routine and alerts you if something unusual happens.",
      features: [
        "Learns location routines over time (home, school, tuition)",
        "Detects unusual changes in activity",
        "Flags unknown contacts and unusual behavior",
        "Reduces unnecessary alerts",
        "Continuously improves accuracy with your family's data",
      ],
    },
    {
      icon: Bell,
      title: "Real-Time Alert System",
      desc: "You get alerts immediately if your child needs attention.",
      features: [
        "Alerts are sent quickly",
        "Alerts are sent through app, SMS, and email",
        "All guardians are notified at once",
        "Ensures alerts are not missed",
        "You can customize alert settings",
      ],
    },
    {
      icon: Shield,
      title: "End-to-End Data Protection",
      desc: "All data is encrypted at rest and in transit with zero third-party access.",
      features: [
        "Real-time GPS tracking on your child's device",
        "View past location history",
        "Get alerts when your child enters or leaves safe areas",
        "Safe zone management with multiple locations",
        "Location history analytics and reports",
      ],
    },
  ]
}

function getFeatures() {
  return [
    {
      icon: MapPin,
      title: "Live Location Tracking",
      desc: "See your child’s location in real-time.",
    },
    {
      icon: Shield,
      title: "Smart Geofencing",
      desc: "Set safe zones and get alerts when your child enters or leaves them.",
    },
    {
      icon: Users,
      title: "Trusted Contacts",
      desc: "Add trusted contacts your child can reach in emergencies.",
    },
  ]
}
