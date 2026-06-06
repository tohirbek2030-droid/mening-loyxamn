'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { COLORS } from '@/lib/theme'

interface DeliveryItem {
  month: string
  achieved: number
  target: number
}

interface Props {
  data: DeliveryItem[]
  loading?: boolean
}

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl px-3 py-2.5 flex flex-col gap-1.5 shadow-xl"
      style={{ background: 'var(--surface)', boxShadow: 'var(--shadow-elevated)' }}>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-sm font-semibold"
          style={{ color: 'var(--text-primary)' }}>
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          {p.value} Projects
        </div>
      ))}
    </div>
  )
}

export default function ProjectDeliveries({ data, loading }: Props) {
  return (
    <div className="card flex-1 animate-slide-up animate-fill-both animate-delay-400">
      <div className="flex items-center justify-between mb-4">
        <p className="card-title">Project Deliveries</p>
        <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-muted)' }}>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: COLORS.orange }} />
            Achieved
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: COLORS.primary }} />
            Target
          </span>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-[216px]">
          <div className="w-6 h-6 rounded-full border-2 animate-spin"
            style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }} />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={216}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="gradAchieved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={COLORS.orange}  stopOpacity={0.15} />
                <stop offset="95%" stopColor={COLORS.orange}  stopOpacity={0}    />
              </linearGradient>
              <linearGradient id="gradTarget" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={COLORS.primary} stopOpacity={0.12} />
                <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="month" axisLine={false} tickLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 12, fontFamily: 'DM Sans' }}
            />
            <YAxis
              axisLine={false} tickLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 12, fontFamily: 'DM Sans' }}
              domain={[0, 12]} ticks={[0, 2, 4, 6, 8, 10, 12]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="achieved" stroke={COLORS.orange} strokeWidth={2.5}
              fill="url(#gradAchieved)" dot={false} activeDot={{ r: 5, fill: COLORS.orange, strokeWidth: 0 }} />
            <Area type="monotone" dataKey="target"   stroke={COLORS.primary} strokeWidth={2.5}
              fill="url(#gradTarget)"   dot={false} activeDot={{ r: 5, fill: COLORS.primary, strokeWidth: 0 }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
