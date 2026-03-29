import { useEffect } from 'react'
import './DashboardPreview.css'

const bullets = [
  { icon: '📊', label: 'Visual analytics', desc: 'Beautiful charts that update in real time' },
  { icon: '✅', label: 'Task tracking', desc: 'Every task visible, assigned, and on schedule' },
  { icon: '👥', label: 'Team insights', desc: 'Understand how your team works best' },
  { icon: '⚡', label: 'Real-time updates', desc: 'Live sync across every device, always' },
]

function BigDashboardMock() {
  return (
    <div className="dash-preview__mock">
      <div className="dash-mock__header">
        <div className="dash-mock__dots">
          <span className="dot dot--red"></span>
          <span className="dot dot--yellow"></span>
          <span className="dot dot--green"></span>
        </div>
        <div className="dash-mock__tabs">
          {['Overview', 'Workflows', 'Team', 'Reports'].map((t, i) => (
            <span key={t} className={`dash-mock__tab ${i === 0 ? 'active' : ''}`}>{t}</span>
          ))}
        </div>
      </div>
      <div className="dash-mock__body">
        {/* Top metrics */}
        <div className="dash-mock__metrics">
          {[
            { label: 'Active Workflows', val: '42', delta: '+12%', up: true },
            { label: 'Tasks Completed', val: '1,240', delta: '+28%', up: true },
            { label: 'Time Saved', val: '87h', delta: '+5%', up: true },
            { label: 'Team Members', val: '18', delta: '0', up: null },
          ].map(m => (
            <div key={m.label} className="dash-mock__metric">
              <span className="dash-mock__metric-val">{m.val}</span>
              <span className="dash-mock__metric-label">{m.label}</span>
              {m.up !== null && (
                <span className={`dash-mock__delta ${m.up ? 'up' : 'down'}`}>{m.delta}</span>
              )}
            </div>
          ))}
        </div>

        <div className="dash-mock__row">
          {/* Area chart */}
          <div className="dash-mock__chart-panel">
            <div className="dash-mock__panel-label">Workflow Throughput</div>
            <svg viewBox="0 0 260 80" preserveAspectRatio="none" className="dash-mock__area-svg">
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4aa" stopOpacity="0.35"/>
                  <stop offset="100%" stopColor="#00d4aa" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0,60 C30,55 50,40 80,35 C110,30 130,50 160,30 C190,10 220,20 260,15 L260,80 L0,80 Z" fill="url(#areaGrad)"/>
              <path d="M0,60 C30,55 50,40 80,35 C110,30 130,50 160,30 C190,10 220,20 260,15" fill="none" stroke="#00d4aa" strokeWidth="2"/>
              <circle cx="160" cy="30" r="4" fill="#00d4aa"/>
              <circle cx="260" cy="15" r="4" fill="#2b7fff"/>
            </svg>
          </div>

          {/* Recent activity */}
          <div className="dash-mock__activity">
            <div className="dash-mock__panel-label">Recent Activity</div>
            {[
              { dot: '#00d4aa', text: 'Pipeline deployed', time: '2m ago' },
              { dot: '#2b7fff', text: 'Review completed', time: '5m ago' },
              { dot: '#8b5cf6', text: 'Report generated', time: '12m ago' },
              { dot: '#f59e0b', text: 'Integration synced', time: '1h ago' },
            ].map((a, i) => (
              <div key={i} className="dash-mock__activity-item">
                <span className="dash-mock__activity-dot" style={{ background: a.dot }}></span>
                <span className="dash-mock__activity-text">{a.text}</span>
                <span className="dash-mock__activity-time">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Glow */}
      <div className="dash-preview__glow"></div>
    </div>
  )
}

export default function DashboardPreview() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll('.dp-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="dash-preview section-pad" id="dashboard">
      <div className="container dash-preview__inner">
        {/* Left copy */}
        <div className="dash-preview__copy">
          <div className="dp-reveal reveal">
            <span className="section-label">Dashboard</span>
            <h2 className="display-lg" style={{ color: '#fff', marginTop: '0.75rem' }}>
              Powerful Dashboard<br />Built for Teams
            </h2>
          </div>
          <p className="text-lg dp-reveal reveal reveal-delay-1" style={{ color: 'var(--txt-dark-secondary)', marginTop: '1.25rem' }}>
            One place to see everything that matters. From task progress to team performance, your command center is always current.
          </p>

          <ul className="dash-preview__bullets">
            {bullets.map((b, i) => (
              <li key={b.label} className={`dash-preview__bullet dp-reveal reveal reveal-delay-${i + 2}`}>
                <div className="dash-preview__bullet-icon">{b.icon}</div>
                <div>
                  <strong>{b.label}</strong>
                  <span>{b.desc}</span>
                </div>
              </li>
            ))}
          </ul>

          <button className="btn btn-primary dp-reveal reveal reveal-delay-6" style={{ marginTop: '2rem' }}>
            Explore the Dashboard
          </button>
        </div>

        {/* Right mockup */}
        <BigDashboardMock />
      </div>
    </section>
  )
}
