import { useEffect, useRef } from 'react'
import { gsap, reduced, scrollToId, markIntroDone } from '../lib/motion'
import { onPointer } from '../lib/pointer'
import Wordmark from '../components/Wordmark'
import Button from '../components/Button'
import Ticker from '../components/Ticker'
import Kit from '../components/Kit'
import RingToy from '../components/RingToy'
import Reveal from '../components/Reveal'
import { KITS, waLink } from '../config'
import './Hero.css'

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const kit = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const wa = waLink('Assalamu alaikum! Goozookaa-r kit somporke jante chai.')

  useEffect(() => {
    const el = root.current
    if (!el || reduced()) { markIntroDone(); return }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15, onComplete: markIntroDone })
      tl.from('.hero__panel', { scale: 0.92, borderRadius: 120, duration: 1, ease: 'expo.out' })
        .from('.hero__kicker', { y: -30, autoAlpha: 0, duration: 0.6, ease: 'back.out(2)' }, 0.2)
        .from('.hero .wm__l', { yPercent: -160, rotate: (i) => (i % 2 ? 14 : -14), duration: 1.1, ease: 'bounce.out', stagger: 0.1 }, 0.25)
        .from('.hero .wm__eye', { scale: 0, rotate: -120, duration: 0.9, ease: 'back.out(2.4)', stagger: 0.07 }, 0.7)
        .from('.hero__kit', { x: -420, rotate: -60, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 0.8)
        .from('.hero__ring', { x: 420, rotate: 90, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 0.9)
        .from('.hero__dot', { scale: 0, duration: 0.7, ease: 'back.out(3)', stagger: 0.08 }, 1)
        .from('.hero__sub', { autoAlpha: 0, y: 14, duration: 0.6 }, 1.25)
        .from('.hero__cta > *', { y: 40, autoAlpha: 0, duration: 0.7, ease: 'back.out(2)', stagger: 0.08 }, 1.15)
        .from('.hero__note', { autoAlpha: 0, duration: 0.6 }, 1.45)
    }, el)

    // objects drift with the cursor, each at its own depth
    const items: [node: HTMLElement | null, depth: number, side: number][] = [[kit.current, 14, -1], [ring.current, 10, 1]]
    const tos = items.map(([n]) => [gsap.quickTo(n, 'x', { duration: 1, ease: 'power3.out' }), gsap.quickTo(n, 'y', { duration: 1, ease: 'power3.out' })])
    const off = onPointer((p) => {
      if (!p.active) return
      const nx = p.x / window.innerWidth - 0.5, ny = p.y / window.innerHeight - 0.5
      items.forEach(([, d, s], i) => { tos[i][0](nx * d * 2 * s); tos[i][1](ny * d * 2) })
    })
    return () => { ctx.revert(); off() }
  }, [])

  return (
    <section className="hero frame" id="top" data-block="gzk-hero" ref={root}>
      <div className="hero__panel panel">
        <Ticker items={['Screen-free khela', 'Bangla first', 'Checked by Goozookaa ✓', 'Age 2–6', 'Cash on delivery', <span key="bn" lang="bn">স্ক্রিন বন্ধ, মজা চালু!</span>]} speed={50} />
        <div className="hero__stage">
          <span className="hero__dot hero__dot--a" aria-hidden="true" />
          <span className="hero__dot hero__dot--b" aria-hidden="true" />
          <span className="hero__dot hero__dot--c" aria-hidden="true" />
          <p className="label hero__kicker">Toys &amp; Learning Kits · <b lang="bn">স্ক্রিন বন্ধ, মজা চালু!</b></p>
          <h1 className="hero__wm"><Wordmark /></h1>
          <Reveal as="p" className="hero__line" text="Learn it. Play it. Love it." immediate delay={1.05} />
          <p className="hero__sub">2–6 boyosher bacchader jonno screen-free khela. Bangla guide card shoho.</p>
          <div className="hero__cta">
            <Button onClick={() => scrollToId('waitlist')}>Launch-e janaben?</Button>
            {wa
              ? <Button variant="chat" arrow={false} href={wa} external>WhatsApp-e kotha bolun</Button>
              : <Button variant="ghost" arrow={false} onClick={() => scrollToId('kits')}>Kits dekhun</Button>}
          </div>
          <div className="hero__kit" ref={kit}><Kit kit={KITS[0]} width="100%" /></div>
          <div className="hero__ring" ref={ring}><RingToy size="100%" /></div>
        </div>
        <p className="hero__note">Protita item check kore pathai · Cash on delivery · Shiggiri ashche</p>
      </div>
    </section>
  )
}
