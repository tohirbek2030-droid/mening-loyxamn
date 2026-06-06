import DashboardLayout from '@/components/layout/DashboardLayout'
import { Plus, Video, Users, Clock } from 'lucide-react'
import { COLORS } from '@/lib/theme'

const meetings = [
  { title: 'Design Review',    time: '09:00 AM', duration: '1h',   team: 'Design',     color: COLORS.primary, today: true  },
  { title: 'Sprint Planning',  time: '11:00 AM', duration: '2h',   team: 'Developers', color: COLORS.cyan,    today: true  },
  { title: 'HR 1-on-1',       time: '02:00 PM', duration: '30m',  team: 'HR',         color: COLORS.yellow,  today: true  },
  { title: 'Marketing Sync',   time: 'Tomorrow', duration: '45m',  team: 'Marketing',  color: COLORS.orange,  today: false },
  { title: 'Product Roadmap',  time: 'Thu 10AM', duration: '1.5h', team: 'All Teams',  color: COLORS.primary, today: false },
  { title: 'Budget Review',    time: 'Fri 2PM',  duration: '1h',   team: 'Management', color: COLORS.yellow,  today: false },
]

function MeetingCard({ m }: { m: typeof meetings[0] }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg)' }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: m.color + '20' }}>
        <Video size={18} style={{ color: m.color }} />
      </div>
      <div className="flex-1">
        <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{m.title}</p>
        <div className="flex items-center gap-3 mt-0.5">
          <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}><Clock size={11} />{m.time}</span>
          <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}><Users size={11} />{m.team}</span>
        </div>
      </div>
      <span className="text-xs font-medium px-2 py-1 rounded-lg" style={{ background: m.color + '18', color: m.color }}>{m.duration}</span>
    </div>
  )
}

export default function MeetingsPage() {
  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Meetings</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>3 meetings today</p>
        </div>
        <button className="btn-primary flex items-center gap-2"><Plus size={16} /> Schedule Meeting</button>
      </div>
      <div className="grid grid-cols-2 gap-5">
        <div className="card">
          <p className="font-bold text-base mb-4" style={{ color: 'var(--text-primary)' }}>Today</p>
          <div className="flex flex-col gap-3">{meetings.filter(m => m.today).map((m, i) => <MeetingCard key={i} m={m} />)}</div>
        </div>
        <div className="card">
          <p className="font-bold text-base mb-4" style={{ color: 'var(--text-primary)' }}>Upcoming</p>
          <div className="flex flex-col gap-3">{meetings.filter(m => !m.today).map((m, i) => <MeetingCard key={i} m={m} />)}</div>
        </div>
      </div>
    </DashboardLayout>
  )
}
