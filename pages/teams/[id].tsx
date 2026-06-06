// pages/teams/[id].tsx
// TASK 6 & 7: getServerSideProps orqali team a'zolari olinadi va ko'rsatiladi

import React from 'react'
import type { GetServerSideProps, GetServerSidePropsContext } from 'next'
import DashboardLayout from '@/components/layout/DashboardLayout'
import type { Team, Member } from '@/lib/data/teams'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, Crown, Mail, Calendar, Users, TrendingUp } from 'lucide-react'

interface Props {
  team: Team
}

export const getServerSideProps: GetServerSideProps<Props> = async (
  context: GetServerSidePropsContext
) => {
  const { id } = context.params as { id: string }

  const { teams } = await import('@/lib/data/teams')
  const team = teams.find((t) => t.slug === id) ?? null

  if (!team) {
    return { notFound: true }
  }

  return { props: { team } }
}

export default function TeamDetailPage({ team }: Props) {
  const activeMembers   = team.members.filter((m) => m.status === 'Active')
  const inactiveMembers = team.members.filter((m) => m.status === 'Inactive')

  return (
    <DashboardLayout title={team.name} subtitle={team.description}>

      <div className="flex items-center gap-4">
        <Link
          href="/teams"
          className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl flex-shrink-0"
          style={{ color: 'var(--text-muted)', background: 'var(--surface)', border: '1px solid var(--border)', textDecoration: 'none' }}
        >
          <ChevronLeft size={15} /> Orqaga
        </Link>

        <div className="flex gap-3 flex-1">
          {[
            { label: "Jami a'zolar", value: team.members.length,   color: team.color },
            { label: 'Faol',         value: activeMembers.length,   color: '#66BB6A'  },
            { label: 'Nofaol',       value: inactiveMembers.length, color: '#8A8FA8'  },
          ].map((s) => (
            <div key={s.label} className="card flex-1 py-4 text-center">
              <p className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            </div>
          ))}

          <div className="card flex items-center gap-3 px-5 py-4">
            <div className="relative">
              <Image src={team.leadImg} alt={team.lead} width={44} height={44} className="rounded-full object-cover" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: team.color }}>
                <Crown size={10} color="white" />
              </div>
            </div>
            <div>
              <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>Team Lead</p>
              <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{team.lead}</p>
            </div>
          </div>

          <div className="card flex items-center gap-3 px-5 py-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: team.color + '20' }}>
              <TrendingUp size={18} style={{ color: team.color }} />
            </div>
            <div>
              <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>O&apos;sish</p>
              <p className="font-extrabold text-lg" style={{ color: team.color }}>{team.growth}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Users size={18} style={{ color: team.color }} />
            <p className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>Barcha a&apos;zolar</p>
          </div>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: team.color + '18', color: team.color }}>
            {team.members.length} kishi
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {team.members.map((member: Member) => (
            <div key={member.id}>
              <MemberCard member={member} teamColor={team.color} teamLead={team.lead} />
            </div>
          ))}
        </div>
      </div>

    </DashboardLayout>
  )
}

// key prop React internal — TypeScript uni MemberCardProps dan alohida qabul qiladi
// Shuning uchun key ni props ichiga kiritmays
type MemberCardProps = {
  member: Member
  teamColor: string
  teamLead: string
}

function MemberCard({ member, teamColor, teamLead }: MemberCardProps) {
  const isLead   = member.name === teamLead
  const isActive = member.status === 'Active'

  return (
    <div className="flex items-center gap-3 p-3.5 rounded-xl" style={{ background: 'var(--bg)' }}>
      <div className="relative flex-shrink-0">
        <Image src={member.img} alt={member.name} width={44} height={44} className="rounded-full object-cover" />
        <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2"
          style={{ background: isActive ? '#66BB6A' : '#8A8FA8', borderColor: 'var(--bg)' }} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{member.name}</p>
          {isLead && <Crown size={12} style={{ color: teamColor, flexShrink: 0 }} />}
        </div>
        <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>{member.role}</p>
        <div className="flex items-center gap-1 text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
          <Mail size={10} />
          <span className="truncate">{member.email}</span>
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <span className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ background: isActive ? '#66BB6A18' : '#8A8FA818', color: isActive ? '#66BB6A' : '#8A8FA8' }}>
          {member.status}
        </span>
        <div className="flex items-center gap-1 justify-end mt-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
          <Calendar size={10} />
          <span>{member.joinedAt}</span>
        </div>
      </div>
    </div>
  )
}
