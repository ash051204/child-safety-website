import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { FileText } from 'lucide-react'

export default function PublicationsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <Navbar />

      <section className="pt-32 pb-24 px-6">
  <div className="max-w-5xl mx-auto space-y-20">

    
    <div>
      <h1 className="font-serif text-5xl md:text-6xl text-white mb-6 leading-tight">
        Publications
      </h1>
      <p className="text-xl text-slate-400 leading-relaxed">
        Research-backed foundation for responsible technological deployment.
      </p>
    </div>

 
    <div>
      <h2 className="font-serif text-3xl text-white mb-6">
        Technical Publications & Research
      </h2>
      <ul className="space-y-4 text-slate-400 text-lg">
        <li> Child ID Framework – System architecture for safe identity capture</li>
        <li> AI Safety Lens – Ensuring responsible child-focused AI</li>
        <li> Blockchain Ledger for Child Protection</li>
        <li> Ethical Identity Deployment in Public Infrastructure</li>
      </ul>
    </div>

    
    <div>
      <h2 className="font-serif text-4xl text-white mb-4">
        Leadership
      </h2>
      <p className="text-xl text-slate-400 mb-10">
        Guided by experts across technology, policy, child rights and implementation.
      </p>

 
      <div className="mb-10">
        <h3 className="font-serif text-2xl text-white mb-3">
          Advisory Board
        </h3>
        <div className="space-y-2 text-slate-400 text-lg">
          <p>Industry experts in digital identity</p>
          <p>Child rights advocates</p>
          <p>AI governance specialists</p>
        </div>
      </div>

      
      <div>
        <h3 className="font-serif text-2xl text-white mb-3">
          Core Leadership
        </h3>
        <div className="space-y-2 text-slate-400 text-lg">
          <p>Blockchain technology leads</p>
          <p>Systems architects</p>
          <p>Field deployment and strategy experts</p>
        </div>
      </div>
    </div>

    
    <div>
      <h2 className="font-serif text-4xl text-white mb-4">
        Updates
      </h2>
      <p className="text-xl text-slate-400 mb-10">
        Latest news, pilot launches and announcements from CureBlock.
      </p>

  
      <div className="mb-10">
        <h3 className="font-serif text-2xl text-white mb-4">
          Latest Announcements
        </h3>
        <ul className="space-y-3 text-slate-400 text-lg">
          <li> Pilot launched with NGOs and local authorities</li>
          <li> Recognition for innovation in secure digital identity</li>
          <li> Collaboration with academic institutions</li>
        </ul>
      </div>

      <div>
        <h3 className="font-serif text-2xl text-white mb-2">
          Coming Soon
        </h3>
        <p className="text-slate-400 text-lg">
          More updates, milestones and developments will be shared as the platform evolves.
        </p>
      </div>
    </div>

  </div>
</section>

      <Footer />
    </main>
  )
}
