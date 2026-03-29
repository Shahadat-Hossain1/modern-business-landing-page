import { useEffect } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    quote: "FlowPilot cut our sprint planning time by 60%. The AI suggestions are shockingly accurate — it's like having a project manager who never sleeps.",
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'Meridian Labs',
    initials: 'SC',
    color: '#00d4aa',
    stars: 5,
  },
  {
    quote: "We onboarded our 40-person team in a single afternoon. The workflow builder is intuitive, and the integrations just work. Game-changer for us.",
    name: 'Marcus Webb',
    role: 'Head of Operations',
    company: 'Axiom Health',
    initials: 'MW',
    color: '#2b7fff',
    stars: 5,
  },
  {
    quote: "The analytics alone are worth the subscription. We found three major bottlenecks in week one that we'd been ignoring for months. ROI in 2 days.",
    name: 'Priya Nair',
    role: 'Product Lead',
    company: 'Synapse Digital',
    initials: 'PN',
    color: '#8b5cf6',
    stars: 5,
  },
]

function Stars({ count }) {
  return (
    <div className="testimonial__stars">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 1.5l1.8 3.6 4 .58-2.9 2.83.69 4-3.59-1.89L4.41 12.5l.69-4L2.2 5.68l4-.58L8 1.5z" fill="#f59e0b" stroke="#f59e0b" strokeWidth="0.5"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll('.testi-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="testimonials section-pad" id="testimonials">
      <div className="container">
        <div className="section-header testi-reveal reveal">
          <span className="section-label">Testimonials</span>
          <h2 className="display-lg">Loved by thousands of teams</h2>
          <p className="text-lg" style={{ color: 'var(--txt-light-secondary)', marginTop: '1rem' }}>
            Don't just take our word for it — hear from the teams who've transformed their workflows.
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`testimonials__card light-card testi-reveal reveal reveal-delay-${i + 1}`}>
              <Stars count={t.stars} />

              <blockquote className="testimonials__quote">
                "{t.quote}"
              </blockquote>

              <div className="testimonials__author">
                <div className="testimonials__avatar" style={{ '--avatar-color': t.color }}>
                  {t.initials}
                </div>
                <div className="testimonials__info">
                  <strong className="testimonials__name">{t.name}</strong>
                  <span className="testimonials__role">{t.role} · {t.company}</span>
                </div>
              </div>

              {/* Decorative quote mark */}
              <div className="testimonials__deco" aria-hidden="true">"</div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="testimonials__trust testi-reveal reveal">
          <div className="testimonials__trust-item">
            <span className="testimonials__trust-num">5,000+</span>
            <span>Teams worldwide</span>
          </div>
          <div className="testimonials__trust-divider"></div>
          <div className="testimonials__trust-item">
            <span className="testimonials__trust-num">4.9/5</span>
            <span>Average rating</span>
          </div>
          <div className="testimonials__trust-divider"></div>
          <div className="testimonials__trust-item">
            <span className="testimonials__trust-num">2M+</span>
            <span>Tasks automated</span>
          </div>
          <div className="testimonials__trust-divider"></div>
          <div className="testimonials__trust-item">
            <span className="testimonials__trust-num">99.9%</span>
            <span>Uptime SLA</span>
          </div>
        </div>
      </div>
    </section>
  )
}
