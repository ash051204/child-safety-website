import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <Navbar />

      <section className="pt-32 pb-24 px-6">
  <div className="max-w-5xl mx-auto space-y-20">

    
    <div>
      <h1 className="font-serif text-5xl md:text-6xl text-white mb-6 leading-tight">
        Company Profile
      </h1>
      <p className="text-xl text-slate-400 leading-relaxed">
        Building a secure identity ecosystem focused on child protection and safety.
      </p>
    </div>

    
    <div>
      <h2 className="font-serif text-3xl text-white mb-4">
        Partners
      </h2>
      <p className="text-slate-400 text-lg">
        Working with organizations and institutions that contribute to strengthening child safety systems and infrastructure.
      </p>
    </div>

    
    <div>
      <h2 className="font-serif text-3xl text-white mb-4">
        Blog / Events
      </h2>
      <p className="text-slate-400 text-lg">
        Conducting workshops, pilot programs and awareness initiatives to promote safer environments for children.
      </p>
    </div>

    
    <div className="text-center">
      <h2 className="font-serif text-4xl text-white mb-4">
        Meet Our Team
      </h2>
      <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12">
        A multidisciplinary team working on building secure and ethical identity solutions.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-teal-500/30"></div>
          <h3 className="text-xl font-semibold text-teal-400">
            Dr. A Sharma
          </h3>
          <p className="text-sm text-slate-300 mb-2">
            Founder & Chief Scientist
          </p>
          <p className="text-slate-400 text-sm">
            20+ years in Al, cryptography and national identity projects.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-teal-500/30"></div>
          <h3 className="text-xl font-semibold text-teal-400">
            Dr. Boudhayan Ganguly
          </h3>
          <p className="text-sm text-slate-300 mb-2">
            Chief Data Strategy & Analytics Advisor
          </p>
          <p className="text-slate-400 text-sm">
            Expert in IT & Analytics with a PhD from IM Lucknow; specializes in Data Mining, MCDM and Graph Theory. led high-value digital transformation and analytics projects.
          </p>
        </div>

      </div>
    </div>

  </div>
</section>

      <Footer />
    </main>
  )
}
