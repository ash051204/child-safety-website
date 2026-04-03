'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image' // Added for the logo
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/auth-context'
import { Menu, X, LogOut, Home, Settings } from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
  icon: React.ReactNode
}

export function DashboardLayout({ children, title, icon }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
    }
  }, [user, isLoading, router])

 
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <p className="text-slate-400">Loading...</p>
      </div>
    )
  }

  
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <p className="text-slate-400">Redirecting to login...</p>
      </div>
    )
  }

  const navigationItems = [
    { href: '/dashboard/parent', label: 'Dashboard', icon: Home, show: user.role === 'parent' },
    { href: '/dashboard/child', label: 'My Safety', icon: Home, show: user.role === 'child' },
    { href: '/dashboard/admin', label: 'Admin Panel', icon: Home, show: user.role === 'admin' },
    { href: '#settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-900/80 backdrop-blur-xl border-r border-slate-700/30 transition-all duration-300 flex flex-col`}
      >
        <div className="h-20 flex items-center justify-between px-4 border-b border-slate-700/30 flex-shrink-0">
          {sidebarOpen ? (
            <Link href="/" className="flex items-center gap-3">
              {/* ✅ NEW LOGO IMAGE */}
              <Image 
                src="/logo_hd.png" 
                alt="CureBlock Logo" 
                width={36} 
                height={36} 
                className="rounded-lg object-contain"
                priority
              />
              <span className="font-serif text-lg text-white font-semibold">Cure<span className="text-teal-500">Block</span></span>
            </Link>
          ) : (
            <div className="mx-auto">
               <Image src="/logo_hd.png" alt="CB" width={32} height={32} className="rounded-lg" />
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors ml-auto"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {navigationItems
            .filter((item) => item.show !== false)
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all group"
                title={!sidebarOpen ? item.label : ''}
              >
                <item.icon size={20} className="flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            ))}
        </nav>

        <div className="border-t border-slate-700/30 p-4 bg-slate-900/40 backdrop-blur-xl">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm font-medium"
            title={!sidebarOpen ? 'Logout' : ''}
          >
            <LogOut size={20} className="flex-shrink-0" />
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-slate-900/60 backdrop-blur-xl border-b border-slate-700/30 flex items-center justify-between px-8 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-800/50 rounded-lg">
                {icon}
            </div>
            <h1 className="font-serif text-2xl text-white tracking-tight">{title}</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-white font-semibold text-sm leading-none mb-1">{user.name}</p>
              <p className="text-slate-500 text-xs capitalize tracking-wider">{user.role}</p>
            </div>
            {/* Dynamic Avatar (First Initial of Name) */}
            <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-teal-500 rounded-full flex items-center justify-center text-white font-bold border-2 border-slate-700/50 shadow-lg">
              {user.name ? user.name[0].toUpperCase() : 'U'}
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto bg-slate-950/50">
          <div className="p-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}