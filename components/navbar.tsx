'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image' 
import { Menu, X } from 'lucide-react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/85 backdrop-blur-xl border-b border-slate-700/30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <Link href="/" className="flex items-center gap-3">
        
          <Image 
            src="/logo_hd.png" 
            alt="CureBlock Logo" 
            width={36} 
            height={36} 
            className="rounded-lg object-contain"
            priority
          />
          <span className="font-serif text-xl text-white tracking-tight hidden sm:inline font-semibold">
            Cure<span className="text-teal-500">Block</span>
          </span>
        </Link>

        
        <ul className="hidden lg:flex items-center gap-8 list-none">
          <li>
            <Link href="/about" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
              About
            </Link>
          </li>
          <li>
            <Link href="/solutions" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
              Solutions
            </Link>
          </li>
          <li>
            <Link href="/company" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
              Company
            </Link>
          </li>
          <li>
            <Link href="/publications" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
              Research
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
              Contact
            </Link>
          </li>
        </ul>

        
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/login"
            className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/30 hover:-translate-y-0.5"
          >
            Get Started
          </Link>
        </div>

        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      
      {isOpen && (
        <div className="lg:hidden border-t border-slate-700/30 bg-slate-900/95 backdrop-blur-xl">
          <ul className="flex flex-col gap-0 py-4 px-6 list-none">
            <li>
              <Link
                href="/about"
                className="block py-3 text-slate-400 hover:text-white transition-colors text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/solutions"
                className="block py-3 text-slate-400 hover:text-white transition-colors text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                Solutions
              </Link>
            </li>
            <li>
              <Link
                href="/company"
                className="block py-3 text-slate-400 hover:text-white transition-colors text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                Company
              </Link>
            </li>
            <li>
              <Link
                href="/publications"
                className="block py-3 text-slate-400 hover:text-white transition-colors text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                Research
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="block py-3 text-slate-400 hover:text-white transition-colors text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </li>
            <li className="mt-2 pt-2 border-t border-slate-700/30">
              <Link
                href="/login"
                className="block py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-center font-semibold text-sm transition-all"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}