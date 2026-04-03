'use client'

import { useState } from 'react'
import { useAuth } from '@/app/auth-context'
import { DashboardLayout } from '@/components/dashboard-layout'
import { BarChart3, Users, AlertTriangle, TrendingUp, Search, Filter, Eye } from 'lucide-react'

interface AdminUser {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  joinedDate: string
  alertsGenerated: number
}

export default function AdminDashboard() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterRole, setFilterRole] = useState('all')

  const [users] = useState<AdminUser[]>([
    {
      id: '1',
      name: 'Priyanka',
      email: 'prnk@example.com',
      role: 'Parent',
      status: 'active',
      joinedDate: '2025-01-15',
      alertsGenerated: 12,
    },
    {
      id: '2',
      name: 'Shambhu Kumar',
      email: 'shambhu@example.com',
      role: 'Parent',
      status: 'active',
      joinedDate: '2025-02-20',
      alertsGenerated: 5,
    },
    {
      id: '3',
      name: 'HealthFirst Foundation',
      email: 'partners@healthfirst.in',
      role: 'Partner',
      status: 'active',
      joinedDate: '2024-12-01',
      alertsGenerated: 150,
    },
    {
      id: '4',
      name: 'Priya Kumar',
      email: 'priya@example.com',
      role: 'Parent',
      status: 'inactive',
      joinedDate: '2024-11-10',
      alertsGenerated: 3,
    },
  ])

  const [stats] = useState([
    {
      label: 'Total Users',
      value: '12,450',
      change: '+12%',
      icon: Users,
      color: 'text-teal-400',
      bgColor: 'bg-teal-600/10',
    },
    {
      label: 'Active Children',
      value: '8,923',
      change: '+8%',
      icon: TrendingUp,
      color: 'text-blue-400',
      bgColor: 'bg-blue-600/10',
    },
    {
      label: 'Alerts (24h)',
      value: '2,341',
      change: '+25%',
      icon: AlertTriangle,
      color: 'text-amber-400',
      bgColor: 'bg-amber-600/10',
    },
    {
      label: 'Partners',
      value: '40',
      change: '+2',
      icon: Users,
      color: 'text-green-400',
      bgColor: 'bg-green-600/10',
    },
  ])

  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = filterRole === 'all' || u.role.toLowerCase() === filterRole.toLowerCase()
    return matchesSearch && matchesRole
  })

  return (
    <DashboardLayout title="Admin Panel" icon={<BarChart3 size={28} className="text-teal-400" />}>
      <div className="space-y-8">
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className={`${stat.bgColor} border border-slate-700/40 rounded-xl p-6`}>
              <stat.icon className={`${stat.color} mb-3`} size={24} />
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-slate-400 mb-2">{stat.label}</div>
              <div className={`text-xs font-semibold ${stat.color}`}>{stat.change} from last week</div>
            </div>
          ))}
        </div>

        
        <div className="bg-slate-900/40 border border-slate-700/40 rounded-xl p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h2 className="font-semibold text-white text-lg">User Management</h2>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
             
              <div className="relative flex-1 sm:flex-none min-w-80">
                <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700/40 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-600/60 text-sm"
                />
              </div>

              
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-slate-400" />
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="px-3 py-2 bg-slate-800/50 border border-slate-700/40 rounded-lg text-white text-sm focus:outline-none focus:border-teal-600/60"
                >
                  <option value="all">All Roles</option>
                  <option value="parent">Parent</option>
                  <option value="partner">Partner</option>
                </select>
              </div>
            </div>
          </div>

         
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700/40">
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Name</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Email</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Role</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Joined</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Alerts</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((u) => (
                    <tr key={u.id} className="border-b border-slate-700/20 hover:bg-slate-800/30 transition-colors">
                      <td className="py-3 px-4 text-white font-medium">{u.name}</td>
                      <td className="py-3 px-4 text-slate-400 text-xs">{u.email}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 bg-slate-800/50 border border-slate-700/40 rounded text-slate-300 text-xs font-semibold">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-400 text-xs">{u.joinedDate}</td>
                      <td className="py-3 px-4 text-white font-semibold">{u.alertsGenerated}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            u.status === 'active'
                              ? 'bg-teal-600/20 text-teal-400 border border-teal-600/40'
                              : 'bg-slate-600/20 text-slate-400 border border-slate-600/40'
                          }`}
                        >
                          {u.status.charAt(0).toUpperCase() + u.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="p-1 hover:bg-slate-700/50 rounded transition-colors text-slate-400 hover:text-teal-400">
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-slate-900/40 border border-slate-700/40 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-4">Recent Alerts</h3>
            <div className="space-y-3">
              {[
                { child: 'Priyanka', type: 'Geofence Exit', time: '2 min ago' },
                { child: 'Shambhu Kumar', type: 'SOS Activated', time: '15 min ago' },
                { child: 'Priya Kumar', type: 'Location Update', time: '45 min ago' },
              ].map((alert, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b border-slate-700/20">
                  <div>
                    <p className="text-white font-semibold text-sm">{alert.child}</p>
                    <p className="text-slate-400 text-xs">{alert.type}</p>
                  </div>
                  <span className="text-slate-500 text-xs">{alert.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-700/40 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-4">System Health</h3>
            <div className="space-y-4">
              {[
                { label: 'API Uptime', value: '99.98%', color: 'bg-teal-600' },
                { label: 'Database Response', value: '45ms', color: 'bg-green-600' },
                { label: 'Alert Delivery Rate', value: '99.9%', color: 'bg-teal-600' },
              ].map((metric, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-400 text-sm">{metric.label}</span>
                    <span className="text-white font-semibold text-sm">{metric.value}</span>
                  </div>
                  <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden">
                    <div className={`h-full ${metric.color} rounded-full`} style={{ width: metric.value }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
