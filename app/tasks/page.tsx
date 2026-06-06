import DashboardLayout from '@/components/layout/DashboardLayout'
import { Plus, CheckCircle2, Circle } from 'lucide-react'
import { COLORS } from '@/lib/theme'

const tasks = [
  { title: 'Finalize homepage design',  team: 'Design',     priority: 'High',   done: false, due: 'Today'  },
  { title: 'Review pull requests',       team: 'Developers', priority: 'High',   done: false, due: 'Today'  },
  { title: 'Update employee handbook',   team: 'HR',         priority: 'Medium', done: false, due: 'Jun 10' },
  { title: 'Prepare Q2 report',          team: 'Marketing',  priority: 'Medium', done: true,  due: 'Jun 8'  },
  { title: 'Set up CI/CD pipeline',      team: 'Developers', priority: 'High',   done: false, due: 'Jun 12' },
  { title: 'Onboard new designers',      team: 'Design',     priority: 'Low',    done: true,  due: 'Jun 5'  },
  { title: 'Client presentation slides', team: 'Marketing',  priority: 'High',   done: false, due: 'Jun 14' },
  { title: 'Database optimization',      team: 'Developers', priority: 'Low',    done: false, due: 'Jun 20' },
]

const prioColor = (p: string) => p === 'High' ? COLORS.orange : p === 'Medium' ? COLORS.yellow : COLORS.cyan

export default function TasksPage() {
  const done = tasks.filter(t => t.done).length
  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Tasks</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{done}/{tasks.length} completed</p>
        </div>
        <button className="btn-primary flex items-center gap-2"><Plus size={16} /> Add Task</button>
      </div>
      <div className="card">
        <div className="flex flex-col gap-2">
          {tasks.map((task, i) => (
            <div key={i} className="flex items-center gap-4 p-3.5 rounded-xl" style={{ background: 'var(--bg)', opacity: task.done ? 0.6 : 1 }}>
              {task.done
                ? <CheckCircle2 size={20} style={{ color: COLORS.primary, flexShrink: 0 }} />
                : <Circle size={20} style={{ color: 'var(--border)', flexShrink: 0 }} />
              }
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)', textDecoration: task.done ? 'line-through' : 'none' }}>{task.title}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{task.team} · Due {task.due}</p>
              </div>
              <span className="badge text-xs" style={{ background: prioColor(task.priority) + '20', color: prioColor(task.priority) }}>{task.priority}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
