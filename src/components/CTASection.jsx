import { useEffect } from 'react'
import './CTASection.css'

export default function CTASection() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.cta-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="cta-section section-pad" id="cta">
      <div className="container">
        <div className="cta-section__card cta-reveal reveal">
          {/* Background glow orbs */}
          <div className="cta-section__orb cta-section__orb--1" aria-hidden="true"></div>
          <div className="cta-section__orb cta-section__orb--2" aria-hidden="true"></div>

          {/* Grid overlay */}
          <div className="cta-section__grid" aria-hidden="true"></div>

          <div className="cta-section__content">
            <span className="section-label cta-section__label">Get Started Today</span>
            <h2 className="display-lg cta-section__headline">
              Start Automating Your<br />Work Today
            </h2>
            <p className="text-lg cta-section__sub">
              Join 5,000+ teams already saving hours every week. Free for 14 days, no credit card needed.
            </p>

            <div className="cta-section__actions">
              <button className="btn btn-primary btn-lg cta-section__btn-primary">
                Start Free Trial
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="btn btn-outline-light btn-lg">
                Book a Demo
              </button>
            </div>

            <p className="cta-section__note">
              ✓ Free 14-day trial &nbsp;&nbsp; ✓ No credit card &nbsp;&nbsp; ✓ Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
