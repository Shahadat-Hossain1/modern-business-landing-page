import { useEffect } from 'react'
import './Pricing.css'

const plans = [
  {
    name: 'Starter',
    price: 0,
    period: '/month',
    tagline: 'Perfect for small teams getting started.',
    cta: 'Start for Free',
    features: [
      'Up to 3 team members',
      '5 active workflows',
      '500 automations/month',
      'Basic integrations (10)',
      'Email support',
      'Community access',
    ],
    notIncluded: ['AI-powered automation', 'Advanced analytics', 'Custom integrations'],
    popular: false,
  },
  {
    name: 'Pro',
    price: 29,
    period: '/month',
    tagline: 'The best choice for growing teams.',
    cta: 'Start Free Trial',
    features: [
      'Up to 20 team members',
      'Unlimited workflows',
      '10,000 automations/month',
      'All integrations (200+)',
      'AI-powered automation',
      'Advanced analytics',
      'Priority email support',
      'Workflow templates',
    ],
    notIncluded: ['Custom integrations', 'Dedicated CSM'],
    popular: true,
  },
  {
    name: 'Business',
    price: 79,
    period: '/month',
    tagline: 'Enterprise-grade power for large teams.',
    cta: 'Start Free Trial',
    features: [
      'Unlimited team members',
      'Unlimited workflows',
      'Unlimited automations',
      'Custom integrations',
      'AI-powered automation',
      'Full analytics suite',
      'Dedicated CSM',
      'SLA & uptime guarantee',
      'SSO & advanced security',
    ],
    notIncluded: [],
    popular: false,
  },
]

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7" fill="rgba(0,212,170,0.15)"/>
    <path d="M5 8l2 2 4-4" stroke="#00d4aa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7" fill="rgba(255,255,255,0.04)"/>
    <path d="M6 6l4 4M10 6l-4 4" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)

export default function Pricing() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll('.pricing-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="pricing section-pad" id="pricing">
      <div className="container">
        <div className="section-header pricing-reveal reveal">
          <span className="section-label">Pricing</span>
          <h2 className="display-lg">Simple, transparent pricing</h2>
          <p className="text-lg" style={{ color: 'var(--txt-light-secondary)', marginTop: '1rem' }}>
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        <div className="pricing__grid">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`pricing__card pricing-reveal reveal reveal-delay-${i + 1} ${plan.popular ? 'pricing__card--popular' : ''}`}
            >
              {plan.popular && (
                <div className="pricing__popular-badge">Most Popular</div>
              )}
              <div className="pricing__header">
                <h3 className="pricing__name">{plan.name}</h3>
                <div className="pricing__price">
                  <span className="pricing__currency">$</span>
                  <span className="pricing__amount">{plan.price}</span>
                  <span className="pricing__period">{plan.period}</span>
                </div>
                <p className="pricing__tagline">{plan.tagline}</p>
              </div>

              <button className={`btn ${plan.popular ? 'btn-primary' : 'pricing__btn-outline'} pricing__cta`}>
                {plan.cta}
              </button>

              <div className="pricing__divider"></div>

              <ul className="pricing__features">
                {plan.features.map(f => (
                  <li key={f} className="pricing__feature">
                    <CheckIcon />
                    <span>{f}</span>
                  </li>
                ))}
                {plan.notIncluded.map(f => (
                  <li key={f} className="pricing__feature pricing__feature--off">
                    <XIcon />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="pricing__footnote pricing-reveal reveal">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  )
}
