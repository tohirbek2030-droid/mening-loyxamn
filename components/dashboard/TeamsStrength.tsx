'use client'

import { BarChart, Bar, XAxis, Cell, ResponsiveContainer, Tooltip } from 'recharts'

interface TeamItem {
  name: string
  value: number
  color: string
  label: string
}

interface Props {
  data: TeamItem[]
  loading?: boolean
}

const CustomBarLabel = ({ x, y, width, value }: any) => (
  <text
    x={x + width / 2} y={y - 6}
    fill="var(--text-muted)" textAnchor="middle"
    fontSize={12} fontFamily="DM Sans, sans-serif" fontWeight={500}
  >
    {value}
  </text>
)

const CustomTooltip = ({ active, payload, label, data }: any) => {
  if (!active || !payload?.length) return null
  const item = data?.find((d: TeamItem) => d.name === label)
  return (
    <div className="rounded-xl px-3 py-2 text-sm font-semibold shadow-lg"
      style={{ background: 'var(--surface)', color: 'var(--text-primary)', boxShadow: 'var(--shadow-elevated)' }}>
      <span style={{ color: item?.color }}>{item?.label}: </span>
      {payload[0].value}
    </div>
  )
}

export default function TeamsStrength({ data, loading }: Props) {
  return (
    <div className="card flex-1 animate-slide-up animate-fill-both animate-delay-100">
      <p className="card-title mb-4">Teams Strength</p>

      {loading ? (
        <div className="flex items-center justify-center h-[176px]">
          <div className="w-6 h-6 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }} />
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={176}>
            <BarChart data={data} barSize={36} margin={{ top: 20, right: 8, left: 8, bottom: 0 }}>
              <XAxis
                dataKey="name" axisLine={false} tickLine={false}
                tick={{ fill: 'var(--text-muted)', fontSize: 13, fontFamily: 'DM Sans' }}
              />
              <Tooltip content={<CustomTooltip data={data} />} cursor={{ fill: 'rgba(108,99,255,0.04)' }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} label={<CustomBarLabel />}>
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-2 gap-2 mt-4">
            {data.map(({ color, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-medium)' }}>
                <span className="w-3.5 h-3.5 rounded-[4px] flex-shrink-0" style={{ background: color }} />
                {label}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
