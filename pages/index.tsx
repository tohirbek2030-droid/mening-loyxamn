// pages/index.tsx
// TASK 2: useEffect orqali /api endpoint dan ma'lumot olinadi
// TeamsStrength va ProjectDeliveries komponentlari shu ma'lumotlar bilan render qilinadi

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import TeamsStrength from '@/components/dashboard/TeamsStrength'
import Employees from '@/components/dashboard/Employees'
import StatsCards from '@/components/dashboard/StatsCards'
import ProjectDeliveries from '@/components/dashboard/ProjectDeliveries'
import Notifications from '@/components/dashboard/Notifications'

interface TeamItem {
  name: string
  value: number
  color: string
  label: string
}

interface DeliveryItem {
  month: string
  achieved: number
  target: number
}

interface DashboardData {
  teamsStrength: TeamItem[]
  projectDeliveries: DeliveryItem[]
}

export default function DashboardPage() {
  const [data, setData]       = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  // useEffect orqali /api ga GET so'rov yuboriladi
  // Natija state ga saqlanadi va komponentlarga props sifatida uzatiladi
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await fetch('/api')
        if (!res.ok) throw new Error("Ma'lumot olishda xatolik yuz berdi")
        const json: DashboardData = await res.json()
        setData(json)
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Nomalum xatolik')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, []) // [] — faqat birinchi render da chaqiriladi

  return (
    <DashboardLayout
      title="Good Morning, Anima"
      subtitle="Hope you have a good day"
    >
      {error && (
        <div
          className="rounded-xl px-4 py-3 text-sm font-medium"
          style={{ background: '#FF704318', color: '#FF7043' }}
        >
          ⚠️ {error}
        </div>
      )}

      {/* Top row */}
      <div className="flex gap-5 items-stretch">
        {/* useEffect dan kelgan teamsStrength ma'lumotlari */}
        <TeamsStrength data={data?.teamsStrength ?? []} loading={loading} />
        <Employees />
        <StatsCards />
      </div>

      {/* Bottom row */}
      <div className="flex gap-5 items-stretch">
        {/* useEffect dan kelgan projectDeliveries ma'lumotlari */}
        <ProjectDeliveries data={data?.projectDeliveries ?? []} loading={loading} />
        <Notifications />
      </div>
    </DashboardLayout>
  )
}
