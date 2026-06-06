'use client'

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { employeesData } from '@/lib/data'
import { COLORS } from '@/lib/theme'
import { formatNumber } from '@/lib/utils'

const pieData = [
  { name: 'Active',   value: employeesData.active,   color: COLORS.primary },
  { name: 'Inactive', value: employeesData.inactive, color: COLORS.yellow  },
]

const stats = [
  { dot: 'var(--text-muted)',   label: 'Inactive', value: formatNumber(employeesData.inactive) },
  { dot: COLORS.primary,        label: 'Active',   value: formatNumber(employeesData.active)   },
  { dot: COLORS.yellow,         label: 'Total',    value: formatNumber(employeesData.total)    },
]

export default function Employees() {
  return (
    <div className="card flex-1 animate-slide-up animate-fill-both animate-delay-200">
      <div className="flex items-center justify-between mb-5">
        <p className="card-title">Employees</p>
        <button className="flex items-center gap-1 text-sm" style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans' }}>
          Aug 25–Sept 25 <ChevronDown size={14} />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4">
        {/* Stats */}
        <div className="flex flex-col gap-4">
          {stats.map(({ dot, label, value }) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: dot }} />
              <div>
                <div className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>{label}</div>
                <div className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Donut */}
        <div className="relative w-[160px] h-[160px] flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={48} outerRadius={72} dataKey="value" strokeWidth={0}>
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full overflow-hidden border-[3px]" style={{ borderColor: 'var(--surface)' }}>
              <Image src="https://i.pravatar.cc/48?img=12" alt="center" width={48} height={48} className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
