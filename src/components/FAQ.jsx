import { useState, useEffect } from 'react'
import './FAQ.css'

const faqs = [
  {
    q: 'Is there a free trial?',
    a: 'Yes! Every plan comes with a full 14-day free trial — no credit card required. You get access to all Pro features during the trial so you can see the real value before committing.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Absolutely. FlowPilot is month-to-month with no lock-in contracts. Cancel from your account settings at any time with just a few clicks, and you\'ll retain access until the end of your billing period.',
  },
  {
    q: 'Do you offer team pricing?',
    a: 'Yes — our Pro plan supports up to 20 members and the Business plan is unlimited. For organizations with 50+ people or enterprise requirements, contact our sales team for a custom volume quote.',
  },
  {
    q: 'What integrations are available?',
    a: 'FlowPilot integrates with 200+ tools including Slack, GitHub, Jira, Notion, Salesforce, HubSpot, Google Workspace, Stripe, Zapier, and many more. We add new integrations every month based on community requests.',
  },
  {
    q: 'Is my data secure?',
    a: 'Security is our top priority. FlowPilot is SOC 2 Type II certified, GDPR compliant, and uses AES-256 encryption for all data at rest and in transit. We never share or sell your data to third parties.',
  },
  {
    q: 'Do I need technical skills to use FlowPilot?',
    a: 'Not at all. FlowPilot is designed to be used without any coding knowledge. Our visual workflow builder lets anyone automate complex processes in minutes. For developers, we also offer a full API and webhooks.',
  },
]

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
      <button className="faq__question" onClick={onToggle} aria-expanded={isOpen}>
        <span>{faq.q}</span>
        <div className="faq__icon" aria-hidden="true">
          <span></span>
          <span></span>
        </div>
      </button>
      <div className="faq__answer-wrap" style={{ maxHeight: isOpen ? '300px' : '0' }}>
        <p className="faq__answer">{faq.a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll('.faq-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="faq section-pad" id="faq">
      <div className="container faq__inner">
        {/* Left: heading */}
        <div className="faq__heading faq-reveal reveal">
          <span className="section-label">FAQ</span>
          <h2 className="display-lg" style={{ color: '#fff', marginTop: '0.75rem' }}>
            Frequently<br />asked<br />questions
          </h2>
          <p style={{ color: 'var(--txt-dark-secondary)', marginTop: '1.25rem', lineHeight: 1.7, fontSize: '0.95rem' }}>
            Can't find what you're looking for? Our team is happy to help.
          </p>
          <button className="btn btn-outline-light" style={{ marginTop: '2rem' }}>
            Contact Support
          </button>
        </div>

        {/* Right: accordion */}
        <div className="faq__list faq-reveal reveal reveal-delay-1">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.q}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
