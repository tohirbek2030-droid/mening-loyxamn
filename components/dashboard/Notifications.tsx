import Image from 'next/image'
import { notificationsData } from '@/lib/data'

export default function Notifications() {
  return (
    <div className="card w-[280px] min-w-[280px] animate-slide-up animate-fill-both animate-delay-500">
      <div className="flex items-center justify-between mb-4">
        <p className="card-title">Notifications</p>
        <button className="text-sm font-semibold transition-opacity hover:opacity-70"
          style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans' }}>
          View All
        </button>
      </div>

      <div className="flex flex-col">
        {notificationsData.map(({ id, img, text, time }, i) => (
          <div
            key={id}
            className="flex items-center gap-3 py-3.5"
            style={{ borderBottom: i < notificationsData.length - 1 ? '1px solid var(--border)' : 'none' }}
          >
            <Image src={img} alt="" width={38} height={38} className="rounded-full object-cover flex-shrink-0" />
            <div>
              <p className="text-[13px] font-500 leading-snug mb-0.5" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                {text}
              </p>
              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
