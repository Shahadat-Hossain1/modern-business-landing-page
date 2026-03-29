import { useEffect, useRef } from 'react'
import './TrustedBy.css'

const companies = [
  { name: 'Stripe', icon: '⚡' },
  { name: 'Notion', icon: '📋' },
  { name: 'Linear', icon: '◈' },
  { name: 'Vercel', icon: '▲' },
  { name: 'Figma', icon: '✦' },
  { name: 'Slack', icon: '◆' },
  { name: 'GitHub', icon: '◉' },
  { name: 'Loom', icon: '⊙' },
]

export default function TrustedBy() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    // Duplicate items for seamless loop
    const items = track.querySelectorAll('.trusted__logo')
    items.forEach(item => {
      const clone = item.cloneNode(true)
      track.appendChild(clone)
    })
  }, [])

  return (
    <section className="trusted">
      <div className="container">
        <p className="trusted__headline">Trusted by 5,000+ teams worldwide</p>
      </div>
      <div className="trusted__track-wrap">
        <div className="trusted__fade trusted__fade--left"></div>
        <div className="trusted__track" ref={trackRef}>
          {companies.map((c, i) => (
            <div key={i} className="trusted__logo">
              <span className="trusted__logo-icon">{c.icon}</span>
              <span className="trusted__logo-name">{c.name}</span>
            </div>
          ))}
        </div>
        <div className="trusted__fade trusted__fade--right"></div>
      </div>
    </section>
  )
}
