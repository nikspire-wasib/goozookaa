import { useEffect, useRef } from 'react'
import { gsap, reduced, scrollToId } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import Stamp from '../components/Stamp'
import Wordmark from '../components/Wordmark'
import Button from '../components/Button'
import './HowItWorks.css'

const STEPS = [
  { n: '01', t: 'Boyosh\nbechhe nin', d: 'Apnar baccha 2 theke 6 er moddhe? Boyosh bolun, amra shei boyosher kit dekhabo. Protita box-e age label thakbe.', c: 'var(--sun)', art: 'face' },
  { n: '02', t: 'Amra\ncheck kori', d: 'Pathanor age protita item haate check hoy: pieces, label, packing. Tai box-e lekha thake "Checked by Goozookaa ✓".', c: 'var(--sky)', art: 'stamp' },
  { n: '03', t: 'Box khulun,\nkhela shuru', d: 'Cash on delivery. Delivery charge ar somoy order-er age-i dekhabo. Bangla guide card dekhe ekshathe khelun.', c: 'var(--coral)', art: 'box' },
]

function Art({ kind }: { kind: string }) {
  if (kind === 'face') return <Face width="min(360px, 70%)" mood="curious" />
  if (kind === 'stamp') return <Stamp size="min(360px, 70%)" className="how__spin" />
  return (
    <div className="how__box">
      <div className="how__lid" />
      <div className="how__boxbody"><Wordmark /><span className="how__boxtag">Khulun, khelun</span></div>
    </div>
  )
}

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || reduced()) return
    const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('.how__card'))
    const sts = cards.slice(0, -1).map((card, i) =>
      gsap.to(card, {
        scale: 0.92, rotate: i % 2 ? 1.5 : -1.5,
        ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 120px', scrub: true },
      }),
    )
    const pops = cards.map((card) => gsap.from(card.querySelector('.how__art'), {
      scale: 0.4, rotate: -25, duration: 1, ease: 'elastic.out(1, 0.5)',
      scrollTrigger: { trigger: card, start: 'top 70%', once: true },
    }))
    return () => { [...sts, ...pops].forEach((t) => { if (t.scrollTrigger) t.scrollTrigger.kill(); t.kill() }) }
  }, [])

  return (
    <section className="how section frame" data-block="gzk-how" id="how" ref={root}>
      <div className="panel how__panel">
        <header className="how__head wrap">
          <p className="label">Kivabe kaj kore</p>
          <Reveal className="display how__title" text={'Teen step-e\nkhela shuru'} />
        </header>
        <div className="how__stack wrap">
          {STEPS.map((s, i) => (
            <article key={s.n} className="how__card" style={{ '--c': s.c, top: `${100 + i * 26}px` }}>
              <div className="how__text">
                <span className="how__n display">{s.n}</span>
                <h3 className="display how__t">{s.t}</h3>
                <p className="how__d">{s.d}</p>
                {i === 0 && <Button variant="cream" size="m" onClick={() => scrollToId('quiz')}>Quiz-ta din</Button>}
              </div>
              <div className="how__art"><Art kind={s.art} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
