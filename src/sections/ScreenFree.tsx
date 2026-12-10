import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, reduced } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import type { Mood } from '../components/Face'
import './ScreenFree.css'

/** Deep Teal block: a screen counter that runs down to 0, and Goozoo busy playing. Hover and it says wow. */
export default function ScreenFree() {
  const root = useRef<HTMLElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const [mood, setMood] = useState<Mood>('think')

  useEffect(() => {
    const el = root.current
    if (!el) return
    const o = { v: 9 }
    const render = () => { if (num.current) num.current.textContent = `${Math.round(o.v)}` }
    if (reduced()) { o.v = 0; render(); return }
    const tw = gsap.to(o, { v: 0, duration: 2.2, ease: 'power3.out', onUpdate: render, paused: true })
    const st = ScrollTrigger.create({ trigger: el, start: 'top 65%', once: true, onEnter: () => tw.play() })
    const lines = el.querySelectorAll('.sf__lines path')
    const sc = gsap.fromTo(lines, { strokeDashoffset: 120 }, { strokeDashoffset: -120, duration: 2.4, ease: 'sine.inOut', repeat: -1, stagger: 0.3, paused: true })
    const vis = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? sc.play() : sc.pause()) })
    return () => { st.kill(); tw.kill(); sc.kill(); vis.kill() }
  }, [])

  return (
    <section className="sf section frame" data-block="gzk-screenfree" id="screen-free" ref={root}>
      <div className="sf__panel">
        <div className="sf__text">
          <p className="label">Screen-free</p>
          <p className="display sf__num" aria-label="0 screen"><span className="sf__digit" ref={num} aria-hidden="true">9</span><span className="sf__unit" aria-hidden="true">screen</span></p>
          <Reveal as="p" className="lead sf__lead" text="Mobile na, haat. Amader kit khelte kono screen lage na: shudhu bacchar haat, apnar ektu somoy, ar Bangla guide card." />
        </div>
        <div className="sf__art" onPointerEnter={() => setMood('wow')} onPointerLeave={() => setMood('think')}>
          <div className="sf__disc">
            <svg className="sf__lines" viewBox="0 0 300 300" aria-hidden="true">
              <path d="M60 230 C40 190 90 170 70 130 C50 90 100 70 80 30" />
              <path d="M150 250 C130 200 180 180 160 130 C140 80 190 60 170 10" />
              <path d="M240 230 C220 190 270 170 250 130 C230 90 280 70 260 30" />
            </svg>
            <span className="sf__phone" aria-hidden="true" />
            <Face width="70%" mood={mood} className="sf__face" />
          </div>
          <span className="sf__hint">Goozoo-ke chhuye dekhun</span>
        </div>
      </div>
    </section>
  )
}
