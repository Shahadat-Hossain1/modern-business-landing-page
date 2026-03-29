import { useEffect, useRef } from 'react'
import './Hero.css'

function DashboardMockup() {
  return (
    <div className="hero__mockup">
      <div className="mockup__window">
        {/* Title bar */}
        <div className="mockup__titlebar">
          <div className="mockup__dots">
            <span className="dot dot--red"></span>
            <span className="dot dot--yellow"></span>
            <span className="dot dot--green"></span>
          </div>
          <span className="mockup__title">FlowPilot Dashboard</span>
        </div>

        {/* Content */}
        <div className="mockup__body">
          {/* Sidebar */}
          <aside className="mockup__sidebar">
            <div className="mockup__avatar"></div>
            {[1,2,3,4,5].map(i => (
              <div key={i} className={`mockup__sidebar-item ${i === 2 ? 'active' : ''}`}></div>
            ))}
          </aside>

          {/* Main */}
          <div className="mockup__main">
            {/* Stats row */}
            <div className="mockup__stats">
              {[
                { val: '98%', label: 'Uptime', col: '#00d4aa' },
                { val: '2.4k', label: 'Tasks Done', col: '#2b7fff' },
                { val: '47%', label: 'Time Saved', col: '#8b5cf6' },
              ].map(s => (
                <div key={s.label} className="mockup__stat-card">
                  <span className="mockup__stat-val" style={{ color: s.col }}>{s.val}</span>
                  <span className="mockup__stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="mockup__chart">
              <div className="mockup__chart-label">Workflow Activity</div>
              <div className="mockup__chart-bars">
                {[45, 70, 55, 85, 60, 95, 75, 88, 65, 90, 72, 98].map((h, i) => (
                  <div key={i} className="mockup__bar-wrap">
                    <div
                      className="mockup__bar"
                      style={{ height: `${h}%`, animationDelay: `${i * 0.06}s` }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Task list */}
            <div className="mockup__tasks">
              {[
                { label: 'Deploy pipeline update', done: true },
                { label: 'Review AI workflow', done: true },
                { label: 'Sync team integrations', done: false },
                { label: 'Generate weekly report', done: false },
              ].map((t, i) => (
                <div key={i} className={`mockup__task ${t.done ? 'done' : ''}`}>
                  <div className="mockup__task-check">
                    {t.done && <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4L3 5.5L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                  <span>{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Glow effects */}
      <div className="mockup__glow mockup__glow--teal"></div>
      <div className="mockup__glow mockup__glow--blue"></div>
    </div>
  )
}

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    // Parallax grid on mouse move
    const hero = heroRef.current
    if (!hero) return
    const handleMove = (e) => {
      const { clientX, clientY } = e
      const { width, height } = hero.getBoundingClientRect()
      const x = (clientX / width - 0.5) * 20
      const y = (clientY / height - 0.5) * 20
      hero.style.setProperty('--mouse-x', `${x}px`)
      hero.style.setProperty('--mouse-y', `${y}px`)
    }
    hero.addEventListener('mousemove', handleMove)
    return () => hero.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <section className="hero" ref={heroRef} id="home">
      {/* Background layers */}
      <div className="hero__bg">
        <div className="hero__grid"></div>
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
        <div className="hero__orb hero__orb--3"></div>
      </div>

      <div className="container hero__inner">
        {/* Left: Copy */}
        <div className="hero__copy">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            <span>AI-Powered Automation · v2.0 Now Live</span>
          </div>

          <h1 className="display-xl hero__headline">
            Automate Your<br />
            Workflow<br />
            <span className="gradient-text">With AI</span>
          </h1>

          <p className="hero__sub text-lg">
            FlowPilot helps teams manage tasks, automate processes, and boost
            productivity using intelligent automation that learns from your work.
          </p>

          <div className="hero__actions">
            <button className="btn btn-primary btn-lg">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Start Free Trial
            </button>
            <button className="btn btn-outline-light btn-lg">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M7.5 6.5l5 2.5-5 2.5V6.5z" fill="currentColor"/>
              </svg>
              Watch Demo
            </button>
          </div>

          <div className="hero__social-proof">
            <div className="hero__avatars">
              {[1,2,3,4].map(i => (
                <div key={i} className="hero__avatar" style={{ zIndex: 5-i }}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="16" fill={['#00d4aa','#2b7fff','#8b5cf6','#f59e0b'][i-1]} fillOpacity="0.8"/>
                    <circle cx="16" cy="13" r="5" fill="white" fillOpacity="0.7"/>
                    <ellipse cx="16" cy="26" rx="8" ry="5" fill="white" fillOpacity="0.7"/>
                  </svg>
                </div>
              ))}
            </div>
            <p className="hero__proof-text">
              <strong>5,000+</strong> teams automate smarter with FlowPilot
            </p>
          </div>
        </div>

        {/* Right: Dashboard mockup */}
        <DashboardMockup />
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-hint">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}
