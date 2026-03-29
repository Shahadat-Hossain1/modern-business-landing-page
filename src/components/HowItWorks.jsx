import { useEffect } from 'react'
import './HowItWorks.css'

const steps = [
  {
    number: '01',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4C8.477 4 4 8.477 4 14s4.477 10 10 10 10-4.477 10-10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M20 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 8H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Connect Your Tools',
    desc: 'Integrate your existing apps in seconds. FlowPilot connects to 200+ services through native integrations — no code required.',
  },
  {
    number: '02',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="8" width="8" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="16" y="14" width="8" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M12 11h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M8 17v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M20 8v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Build Automated Workflows',
    desc: 'Use the visual drag-and-drop canvas to map out your processes. Set triggers, conditions, and actions — then let AI optimize the flow.',
  },
  {
    number: '03',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 6h20M4 14h20M4 22h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="22" cy="22" r="4" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M20.5 22l1 1 2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Track Performance',
    desc: 'Monitor every workflow in real time. Spot bottlenecks, measure ROI, and continuously improve with AI-powered insights.',
  },
]

export default function HowItWorks() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll('.hiw-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="hiw section-pad" id="how-it-works">
      <div className="container">
        <div className="section-header hiw-reveal reveal">
          <span className="section-label">How It Works</span>
          <h2 className="display-lg">Up and running in minutes</h2>
          <p className="text-lg" style={{ color: 'var(--txt-dark-secondary)', marginTop: '1rem' }}>
            Three simple steps to transform how your team works.
          </p>
        </div>

        <div className="hiw__steps">
          {steps.map((step, i) => (
            <div key={step.number} className={`hiw__step hiw-reveal reveal reveal-delay-${i + 1}`}>
              {/* Connector line */}
              {i < steps.length - 1 && <div className="hiw__connector" aria-hidden="true"></div>}

              <div className="hiw__icon-wrap">
                <div className="hiw__icon-bg">{step.icon}</div>
                <span className="hiw__step-number">{step.number}</span>
              </div>
              <h3 className="hiw__step-title">{step.title}</h3>
              <p className="hiw__step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
