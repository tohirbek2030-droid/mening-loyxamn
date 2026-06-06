import DashboardLayout from '@/components/layout/DashboardLayout'
import { UserPlus } from 'lucide-react'
import Image from 'next/image'

const employees = [
  { id: 1, name: 'Ellie Johnson',  role: 'Frontend Dev',    team: 'Developers', status: 'Active',   img: 'https://i.pravatar.cc/40?img=1'  },
  { id: 2, name: 'Jenny Wilson',   role: 'HR Manager',      team: 'HR',         status: 'Active',   img: 'https://i.pravatar.cc/40?img=5'  },
  { id: 3, name: 'Adam Smith',     role: 'UI Designer',     team: 'Design',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=8'  },
  { id: 4, name: 'Robert Brown',   role: 'Brand Designer',  team: 'Design',     status: 'Inactive', img: 'https://i.pravatar.cc/40?img=14' },
  { id: 5, name: 'Jack Davis',     role: 'Motion Designer', team: 'Design',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=20' },
  { id: 6, name: 'Nina Taylor',    role: 'Marketing Lead',  team: 'Marketing',  status: 'Active',   img: 'https://i.pravatar.cc/40?img=25' },
  { id: 7, name: 'Chris Martin',   role: 'Backend Dev',     team: 'Developers', status: 'Active',   img: 'https://i.pravatar.cc/40?img=33' },
  { id: 8, name: 'Emma White',     role: 'SEO Specialist',  team: 'Marketing',  status: 'Inactive', img: 'https://i.pravatar.cc/40?img=44' },
]

export default function EmployeesPage() {
  return (
    <DashboardLayout title="Employees" subtitle={`Total ${employees.length} employees`}>
      <div className="flex items-center justify-end mb-2">
        <button className="btn-primary flex items-center gap-2">
          <UserPlus size={16} /> Add Employee
        </button>
      </div>
      <div className="card">
        <div className="flex flex-col gap-2">
          {employees.map((emp) => (
            <div key={emp.id} className="flex items-center justify-between p-3 rounded-xl transition-all duration-200 cursor-pointer hover:opacity-80" style={{ background: 'var(--bg)' }}>
              <div className="flex items-center gap-3">
                <Image src={emp.img} alt={emp.name} width={40} height={40} className="rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{emp.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{emp.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{emp.team}</span>
                <span className="badge text-xs" style={{ background: emp.status === 'Active' ? '#6C63FF18' : '#FFA72618', color: emp.status === 'Active' ? '#6C63FF' : '#FFA726' }}>
                  {emp.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
