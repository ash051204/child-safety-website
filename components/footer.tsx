'use client'

import Link from 'next/link'
import Image from 'next/image' // Added for the logo
import { Facebook, Linkedin, Youtube } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-700/30 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              {/* ✅ NEW LOGO IMAGE */}
              <Image 
                src="/logo_hd.png" 
                alt="CureBlock Logo" 
                width={36} 
                height={36} 
                className="rounded-lg object-contain"
              />
              <span className="font-serif text-lg text-white font-semibold">
                Cure<span className="text-teal-500">Block</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-xs">
              CureBlock Technologies develops trusted & ethical Blockchain-AI security for child identification.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-slate-800 hover:bg-teal-600 border border-slate-700 hover:border-teal-600 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-slate-800 hover:bg-teal-600 border border-slate-700 hover:border-teal-600 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-slate-800 hover:bg-teal-600 border border-slate-700 hover:border-teal-600 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Platform Column */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/solutions" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Parent login
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Partner login
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/company" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Team
                </Link>
              </li>
              <li>
                <Link href="/publications" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Research
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Terms of use
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  Updates
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700/30 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
          <span>© 2026 CureBlock Technologies. All rights reserved.</span>
          <span>📍 Jaipur, Rajasthan, India · support@cureblock.com</span>
        </div>
      </div>
    </footer>
  )
}