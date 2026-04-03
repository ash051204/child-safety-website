'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Mail, MapPin, Phone } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: 'general', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <Navbar />

      <section className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4">Get in Touch</div>
            <h1 className="font-serif text-5xl md:text-6xl text-white mb-6 leading-tight">
              We'd love to <em className="italic text-teal-400">hear from you</em>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Have questions? Want to partner with us? Or just want to chat about child safety? Reach out — we respond within 24 hours.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-slate-900/40 border border-slate-700/40 rounded-xl p-8 text-center">
              <Mail className="text-teal-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold text-white mb-2">Email</h3>
              <a href="mailto:support@safechain.in" className="text-teal-400 hover:text-teal-300">
                support@cureblock.com
              </a>
              <p className="text-slate-400 text-sm mt-2">Response time: 24 hours</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-700/40 rounded-xl p-8 text-center">
              <Phone className="text-teal-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold text-white mb-2">Phone</h3>
              <a href="tel:+91-9876543210" className="text-teal-400 hover:text-teal-300">
                +91 9876543210
              </a>
              <p className="text-slate-400 text-sm mt-2">Monday to Friday, 9 AM - 6 PM IST</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-700/40 rounded-xl p-8 text-center">
              <MapPin className="text-teal-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold text-white mb-2">Headquarters</h3>
              <p className="text-slate-400">Jaipur, Rajasthan</p>
              <p className="text-slate-400 text-sm mt-2">India 302020</p>
            </div>
          </div>

          
          <div className="bg-gradient-to-br from-teal-600/10 to-teal-600/5 border border-teal-600/30 rounded-2xl p-12">
            <h2 className="font-serif text-2xl text-white mb-8">Send us a message</h2>

            {submitted ? (
              <div className="bg-teal-600/20 border border-teal-600/40 rounded-lg p-6 text-center">
                <div className="text-teal-400 font-semibold mb-2">Message sent successfully!</div>
                <p className="text-slate-400">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-900/60 border border-slate-700/40 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 transition-colors"
                      placeholder="Full Name"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-900/60 border border-slate-700/40 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 transition-colors"
                      placeholder="name@gmail.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-slate-900/60 border border-slate-700/40 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-600/60 transition-colors"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="support">Support & Bug Report</option>
                    <option value="research">Research Collaboration</option>
                    <option value="careers">Careers</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-slate-900/60 border border-slate-700/40 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 transition-colors resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/30 active:scale-95"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

        
          <div className="mt-20">
            <h2 className="font-serif text-3xl text-white mb-8 text-center">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  q: 'How quickly do you respond to inquiries?',
                  a: 'We aim to respond to all messages within 24 hours during business days.',
                },
                {
                  q: 'Can I schedule a demo?',
                  a: 'Absolutely! Email us your preferred time and we\'ll set up a personalized demo call.',
                },
                {
                  q: 'Do you offer enterprise pricing?',
                  a: 'Yes, we offer custom enterprise solutions. Contact our sales team for a quote.',
                },
                {
                  q: 'Is there a trial period?',
                  a: 'Yes, we offer a 14-day free trial for all new parents. No credit card required.',
                },
              ].map((faq, idx) => (
                <div key={idx} className="border border-slate-700/40 rounded-lg p-6">
                  <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-slate-400 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
