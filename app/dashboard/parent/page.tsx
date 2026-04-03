'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/auth-context'
import { DashboardLayout } from '@/components/dashboard-layout'
import OnboardingWizard from '@/components/onboarding-wizard'
import { MapPin, Users, Zap, Shield, Bell } from 'lucide-react'

export default function ParentDashboard() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  const [onboarded, setOnboarded] = useState<boolean | null>(null)
  const [children, setChildren] = useState<any[]>([])
  const [safezones, setSafezones] = useState<any[]>([])
  const [alerts, setAlerts] = useState<any[]>([])
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (!user?.email) return

    const fetchDashboard = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:5000/dashboard?email=${user.email}`)
        const data = await res.json()

        setOnboarded(data.onboarded ?? false)
        setChildren(data.children ?? [])
        setSafezones(data.safezones ?? [])
        setAlerts(data.alerts ?? [])
      } catch {
        setOnboarded(false)
      } finally {
        setDataLoading(false)
      }
    }

    fetchDashboard()
  }, [user?.email])

  if (isLoading || dataLoading) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>
  }

  if (!user) return null

  
  if (onboarded === false && children.length === 0) {
    return (
      <OnboardingWizard
        email={user.email}
        onComplete={({ children, safezones }) => {
          setOnboarded(true)
          setChildren(children)
          setSafezones(safezones)
        }}
      />
    )
  }

  return (
    <DashboardLayout title="Parent Dashboard" icon={<Shield size={28} className="text-teal-400" />}>
      <div className="grid grid-cols-2 gap-4">

        <div className="bg-slate-900 p-4 rounded text-white">
          <Users /> {children.length} Children
        </div>

        <div className="bg-slate-900 p-4 rounded text-white">
          <MapPin /> {safezones.length} Zones
        </div>

        <div className="bg-slate-900 p-4 rounded text-white">
          <Bell /> {alerts.length} Alerts
        </div>

        <div className="bg-slate-900 p-4 rounded text-white">
          <Zap /> Live
        </div>

      </div>
    </DashboardLayout>
  )
}