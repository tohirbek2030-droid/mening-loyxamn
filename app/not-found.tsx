import Link from 'next/link'
import { LayoutDashboard } from 'lucide-react'

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ background: 'var(--bg)' }}
    >
      <div className="text-center max-w-md">
        {/* Big 404 */}
        <div className="relative mb-8 select-none">
          <p
            className="text-[140px] font-extrabold leading-none tracking-tighter"
            style={{ color: 'var(--primary)', opacity: 0.12 }}
          >
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-24 h-24 rounded-3xl flex items-center justify-center"
              style={{ background: 'var(--primary-bg)' }}
            >
              {/* Pyramid */}
              <div
                className="w-0 h-0"
                style={{
                  borderLeft: '28px solid transparent',
                  borderRight: '28px solid transparent',
                  borderBottom: '48px solid var(--primary)',
                  opacity: 0.8,
                  filter: 'drop-shadow(0 6px 12px rgba(108,99,255,0.4))',
                }}
              />
            </div>
          </div>
        </div>

        <h1
          className="text-2xl font-extrabold mb-3 tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Page Not Found
        </h1>
        <p className="text-sm mb-8 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>

        <Link
          href="/"
          className="btn-primary inline-flex items-center gap-2"
        >
          <LayoutDashboard size={16} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
