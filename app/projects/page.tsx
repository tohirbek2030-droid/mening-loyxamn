import DashboardLayout from '@/components/layout/DashboardLayout'
import { Plus, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { COLORS } from '@/lib/theme'

const projects = [
  { name: 'Teamify Redesign',   team: 'Design',     progress: 78,  status: 'On Track',  due: 'Jun 30', color: COLORS.primary },
  { name: 'API Integration',    team: 'Developers', progress: 45,  status: 'At Risk',   due: 'Jun 15', color: COLORS.orange  },
  { name: 'Marketing Campaign', team: 'Marketing',  progress: 92,  status: 'On Track',  due: 'Jul 1',  color: COLORS.yellow  },
  { name: 'HR Onboarding Flow', team: 'HR',         progress: 60,  status: 'On Track',  due: 'Jul 10', color: COLORS.cyan    },
  { name: 'Mobile App v2',      team: 'Developers', progress: 30,  status: 'Delayed',   due: 'Aug 1',  color: COLORS.orange  },
  { name: 'Brand Guidelines',   team: 'Design',     progress: 100, status: 'Completed', due: 'Jun 1',  color: COLORS.primary },
]

function StatusIcon({ s }: { s: string }) {
  if (s === 'Completed') return <CheckCircle size={14} style={{ color: '#66BB6A' }} />
  if (s === 'At Risk' || s === 'Delayed') return <AlertCircle size={14} style={{ color: COLORS.orange }} />
  return <Clock size={14} style={{ color: COLORS.cyan }} />
}

export default function ProjectsPage() {
  return (
    <DashboardLayout title="Projects" subtitle={`${projects.length} active projects`}>
      <div className="flex items-center justify-end mb-2">
        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} /> New Project
        </button>
      </div>
      <div className="grid grid-cols-3 gap-5">
        {projects.map((p) => (
          <div key={p.name} className="card hover:shadow-lg transition-all duration-200 cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{p.name}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{p.team}</p>
              </div>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Due {p.due}</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <StatusIcon s={p.status} />
              <span className="text-xs font-medium" style={{ color: 'var(--text-medium)' }}>{p.status}</span>
            </div>
            <div className="flex items-center justify-between text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
              <span>Progress</span>
              <span className="font-bold" style={{ color: p.color }}>{p.progress}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
              <div className="h-full rounded-full" style={{ width: `${p.progress}%`, background: p.color }} />
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
