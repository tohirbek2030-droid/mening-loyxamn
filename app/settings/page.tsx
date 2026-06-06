import DashboardLayout from '@/components/layout/DashboardLayout'
import { User, Bell, Shield, Palette, Globe, Save } from 'lucide-react'
import Image from 'next/image'

const profileFields = [
  { name: 'Full Name', value: 'Anima Agrawal',    type: 'text'  },
  { name: 'Email',     value: 'anima@teamify.io', type: 'email' },
  { name: 'Role',      value: 'Product Designer', type: 'text'  },
]
const notifFields = [
  { name: 'Email Notifications', value: 'Enabled',  type: 'toggle' },
  { name: 'Push Notifications',  value: 'Enabled',  type: 'toggle' },
  { name: 'Weekly Digest',       value: 'Disabled', type: 'toggle' },
]

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="mb-2">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Settings</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Manage your account preferences</p>
      </div>
      <div className="grid grid-cols-3 gap-5">
        <div className="card col-span-1 flex flex-col items-center text-center gap-3 py-8">
          <div className="relative">
            <Image src="https://i.pravatar.cc/80?img=47" alt="avatar" width={80} height={80} className="rounded-full border-4" style={{ borderColor: 'var(--primary-bg)' }} />
            <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: 'var(--primary)' }}>
              <User size={12} color="white" />
            </div>
          </div>
          <div>
            <p className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>Anima Agrawal</p>
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>Product Designer</p>
          </div>
          <span className="badge text-xs" style={{ background: 'var(--primary-bg)', color: 'var(--primary)' }}>Pro Plan</span>
          <div className="w-full mt-4 flex flex-col gap-2">
            {[{ icon: Palette, label: 'Appearance' }, { icon: Shield, label: 'Security' }, { icon: Globe, label: 'Language' }].map(({ icon: Icon, label }) => (
              <button key={label} className="w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium" style={{ color: 'var(--text-medium)', background: 'var(--bg)' }}>
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-5">
          <div className="card">
            <div className="flex items-center gap-2 mb-5"><User size={18} style={{ color: 'var(--primary)' }} /><p className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>Profile</p></div>
            <div className="flex flex-col gap-4">
              {profileFields.map(f => (
                <div key={f.name} className="flex items-center justify-between">
                  <label className="text-sm font-medium" style={{ color: 'var(--text-medium)' }}>{f.name}</label>
                  <div className="px-3 py-2 rounded-xl text-sm w-56" style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="flex items-center gap-2 mb-5"><Bell size={18} style={{ color: 'var(--primary)' }} /><p className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>Notifications</p></div>
            <div className="flex flex-col gap-4">
              {notifFields.map(f => (
                <div key={f.name} className="flex items-center justify-between">
                  <label className="text-sm font-medium" style={{ color: 'var(--text-medium)' }}>{f.name}</label>
                  <div className="w-11 h-6 rounded-full relative" style={{ background: f.value === 'Enabled' ? 'var(--primary)' : 'var(--border)' }}>
                    <div className="absolute top-[3px] rounded-full bg-white" style={{ width: 18, height: 18, left: f.value === 'Enabled' ? 'calc(100% - 21px)' : 3 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="btn-primary self-start flex items-center gap-2"><Save size={16} /> Save Changes</button>
        </div>
      </div>
    </DashboardLayout>
  )
}
