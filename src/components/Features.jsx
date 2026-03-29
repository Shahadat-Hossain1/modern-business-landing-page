import { useEffect, useRef } from 'react'
import './Features.css'

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#00d4aa',
    title: 'AI Task Automation',
    desc: 'Let intelligent agents handle repetitive tasks. Define rules once and let FlowPilot execute them flawlessly across your entire stack.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="7" r="3" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="15" cy="7" r="3" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M3 21v-2a5 5 0 015-5h8a5 5 0 015 5v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    color: '#2b7fff',
    title: 'Team Collaboration',
    desc: 'Assign tasks, set permissions, and collaborate in real time. Keep your entire team aligned with shared workspaces and live updates.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M7 16l4-5 4 3 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#8b5cf6',
    title: 'Smart Analytics',
    desc: 'Visualize team performance, workflow bottlenecks, and automation ROI through a live analytics dashboard built for decision-makers.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="13" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
    color: '#f59e0b',
    title: 'Workflow Builder',
    desc: 'Build multi-step workflows visually using a drag-and-drop canvas. No code required — just connect blocks and hit publish.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    color: '#ec4899',
    title: 'Integrations',
    desc: 'Connect to 200+ apps including Slack, Jira, Notion, GitHub, and Salesforce. Your entire toolchain, unified in one platform.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="18" cy="5" r="3" fill="#00d4aa"/>
      </svg>
    ),
    color: '#06b6d4',
    title: 'Real-time Notifications',
    desc: "Never miss a critical update. Smart alerts notify you exactly when action is needed — no noise, just signal.",
  },
]

function useReveal(selector) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll(selector).forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [selector])
}

export default function Features() {
  useReveal('.features-reveal')

  return (
    <section className="features section-pad" id="features">
      <div className="container">
        <div className="section-header features-reveal">
          <span className="section-label">Features</span>
          <h2 className="display-lg">Everything your team needs to move faster</h2>
          <p className="text-lg" style={{ color: 'var(--txt-light-secondary)', marginTop: '1rem' }}>
            Powerful features designed to eliminate bottlenecks and multiply your team's output.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`features__card light-card features-reveal reveal-delay-${(i % 3) + 1}`}
            >
              <div className="features__icon" style={{ '--icon-color': f.color }}>
                {f.icon}
              </div>
              <h3 className="features__title">{f.title}</h3>
              <p className="features__desc">{f.desc}</p>
              <div className="features__arrow">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Learn more</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
