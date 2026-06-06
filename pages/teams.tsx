// pages/teams.tsx
// TASK 4: getStaticProps orqali /api/teams dan barcha teamlar olinadi va sahifa quriladi
// getStaticProps — build vaqtida bir marta chaqiriladi, natija props sifatida keladi

import type { GetStaticProps } from 'next'
import DashboardLayout from '@/components/layout/DashboardLayout'
import type { Team } from '@/lib/data/teams'
import Link from 'next/link'
import Image from 'next/image'
import { UserPlus, Users, ChevronRight } from 'lucide-react'

interface Props {
  teams: Team[]
}

// getStaticProps: build vaqtida /api/teams ga so'rov yuboriladi
// va natija bu sahifaga props sifatida uzatiladi
export const getStaticProps: GetStaticProps<Props> = async () => {
  // API dan barcha teamlarni olamiz
  // Build vaqtida server ishlamaydi, shuning uchun to'g'ridan-to'g'ri import ishlatamiz
  const { teams } = await import('@/lib/data/teams')

  return {
    props: { teams },
    revalidate: 60, // ISR: 60 soniyada bir yangilanadi
  }
}

export default function TeamsPage({ teams }: Props) {
  return (
    <DashboardLayout title="Teams" subtitle="Manage and overview all teams">

      {/* Header action */}
      <div className="flex items-center justify-end mb-2">
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'var(--primary)' }}
        >
          <UserPlus size={16} /> New Team
        </button>
      </div>

      {/* Teams grid — getStaticProps dan kelgan props.teams bilan render */}
      <div className="grid grid-cols-2 gap-5">
        {teams.map((team: Team) => {
          const activeCount = team.members.filter((m) => m.status === 'Active').length

          return (
            <Link
              key={team.slug}
              href={`/teams/${team.slug}`}
              className="card group hover:shadow-xl transition-all duration-300 cursor-pointer"
              style={{ textDecoration: 'none', display: 'block' }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: team.color + '20' }}
                  >
                    <Users size={22} style={{ color: team.color }} />
                  </div>
                  <div>
                    <p className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                      {team.name}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      Lead: {team.lead}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ background: team.color + '18', color: team.color }}
                  >
                    {team.growth}
                  </span>
                  <ChevronRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: 'var(--text-muted)' }}
                  />
                </div>
              </div>

              {/* Description */}
              <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {team.description}
              </p>

              {/* Stats: jami / faol / nofaol */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Jami',    value: team.members.length,              color: 'var(--text-primary)' },
                  { label: 'Faol',    value: activeCount,                      color: team.color            },
                  { label: 'Nofaol', value: team.members.length - activeCount, color: 'var(--text-muted)'  },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl p-3 text-center"
                    style={{ background: 'var(--bg)' }}
                  >
                    <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
                    <p className="text-xl font-extrabold" style={{ color: s.color }}>{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Avatarlar + capacity bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {team.members.slice(0, 5).map((m, i) => (
                    <div
                      key={m.id}
                      className="w-8 h-8 rounded-full border-2 overflow-hidden"
                      style={{
                        borderColor: 'var(--surface)',
                        marginLeft: i === 0 ? 0 : -10,
                        zIndex: 5 - i,
                        position: 'relative',
                      }}
                    >
                      <Image src={m.img} alt={m.name} width={32} height={32} className="object-cover" />
                    </div>
                  ))}
                  {team.members.length > 5 && (
                    <div
                      className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                      style={{
                        borderColor: 'var(--surface)',
                        background: team.color + '20',
                        color: team.color,
                        marginLeft: -10,
                        position: 'relative',
                        zIndex: 0,
                      }}
                    >
                      +{team.members.length - 5}
                    </div>
                  )}
                </div>
                <div className="flex-1 ml-4">
                  <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                    <span>Capacity</span>
                    <span>{Math.round((team.members.length / 44) * 100)}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(team.members.length / 44) * 100}%`, background: team.color }}
                    />
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </DashboardLayout>
  )
}
