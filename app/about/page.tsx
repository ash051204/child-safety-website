import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <Navbar />

      <section className="pt-32 pb-24 px-6">
  <div className="max-w-5xl mx-auto space-y-20">

    
    <div>
      <h1 className="font-serif text-5xl md:text-6xl text-white mb-6 leading-tight">
        About CureBlock
      </h1>
      <p className="text-xl text-slate-400 leading-relaxed">
        Building a secure and ethical technology platform focused on improving child safety.
      </p>
    </div>

    
    <div>
      <h2 className="font-serif text-3xl text-white mb-4">
        Our Story
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed">
        CureBlock was created with a clear goal — to improve child safety using reliable and transparent digital systems. 
        The platform focuses on combining modern technologies in a responsible way to support families, institutions, and communities.
      </p>
    </div>

    
    <div>
      <h2 className="font-serif text-3xl text-white mb-4">
        Terms & Conditions
      </h2>
      <p className="text-slate-400 text-lg">
        All services are designed to follow strict security standards and applicable legal frameworks.
      </p>
    </div>

   
    <div>
      <h2 className="font-serif text-3xl text-white mb-4">
        Privacy Policy
      </h2>
      <p className="text-slate-400 text-lg">
        We ensure that all user data is handled securely with a strong focus on privacy and responsible usage.
      </p>
    </div>

  </div>
</section>

      <Footer />
    </main>
  )
}
