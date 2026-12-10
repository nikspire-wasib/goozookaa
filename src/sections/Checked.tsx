import { useEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import type { Mood } from '../components/Face'
import Button from '../components/Button'
import './Checked.css'

/* The trust story. Draft steps: ABRAR confirms the real checking process before launch. */
const STEPS: { q: string; who: string; mood: Mood; c: string }[] = [
  { q: 'Box khule protita piece gune dekhi. Ekta-o kom na.', who: 'Step 1 · Gona', mood: 'curious', c: 'var(--sun)' },
  { q: 'Bhanga, dharalo kona ba alga kichu ache kina haate dekhi.', who: 'Step 2 · Haate check', mood: 'wow', c: 'var(--sky)' },
  { q: 'Age label ar small-parts warning thik ache kina mili.', who: 'Step 3 · Label', mood: 'excited', c: 'var(--grass)' },
  { q: 'Bangla guide card bhore, seal kore, tarpor pathai.', who: 'Step 4 · Pack', mood: 'happy', c: 'var(--coral)' },
]
const ROT = [-4, 3, -2, 5]

/** Card stack: drag the top card and throw it, or press the button. */
export default function Checked() {
  const [order, setOrder] = useState(STEPS.map((_, i) => i))
  const stack = useRef<HTMLDivElement>(null)
  const busy = useRef(false)

  const throwTop = (dir = 1, from?: { y: number }) => {
    const el = stack.current && stack.current.querySelector<HTMLElement>('.ck-card.is-top')
    if (!el || busy.current) return
    busy.current = true
    const d = reduced() ? 0 : 1
    const outX = dir * Math.min(window.innerWidth * 0.45, 620)
    gsap.to(el, {
      x: outX, y: (from && from.y) || -30, rotate: dir * 22, duration: 0.7 * d, ease: 'power3.out',
      onComplete: () => {
        setOrder((o) => [...o.slice(1), o[0]])
        requestAnimationFrame(() => {
          gsap.to(el, { x: 0, y: 0, rotate: 0, duration: 0.9 * d, ease: 'power3.inOut', onComplete: () => { busy.current = false } })
        })
      },
    })
  }

  useEffect(() => {
    const el = stack.current
    if (!el) return
    let down = false, sx = 0, sy = 0, dragging = false
    let card: HTMLElement | null = null
    const pd = (e: PointerEvent) => { card = e.target instanceof Element ? e.target.closest<HTMLElement>('.ck-card.is-top') : null; if (!card) return; down = true; dragging = false; sx = e.clientX; sy = e.clientY }
    const pm = (e: PointerEvent) => {
      if (!down || !card) return
      const dx = e.clientX - sx, dy = e.clientY - sy
      if (!dragging) {
        if (Math.abs(dx) < 8) return
        if (Math.abs(dy) > Math.abs(dx)) { down = false; return } // vertical: let the page scroll
        dragging = true; card.setPointerCapture(e.pointerId)
      }
      gsap.to(card, { x: dx, y: dy * 0.4, rotate: dx * 0.05, duration: 0.25, ease: 'power2.out', overwrite: 'auto' })
    }
    const pu = (e: PointerEvent) => {
      if (!down || !card) return; down = false
      const dx = e.clientX - sx, dy = e.clientY - sy
      if (dragging && Math.abs(dx) > 100) throwTop(Math.sign(dx), { y: dy * 0.4 })
      else if (dragging) gsap.to(card, { x: 0, y: 0, rotate: 0, duration: 0.7, ease: 'power3.out' })
      card = null; dragging = false
    }
    el.addEventListener('pointerdown', pd); el.addEventListener('pointermove', pm); el.addEventListener('pointerup', pu); el.addEventListener('pointercancel', pu)
    return () => { el.removeEventListener('pointerdown', pd); el.removeEventListener('pointermove', pm); el.removeEventListener('pointerup', pu); el.removeEventListener('pointercancel', pu) }
  }, [])

  return (
    <section className="ck section frame" data-block="gzk-checked" id="checked">
      <div className="ck__panel">
        <div className="ck__text">
          <p className="label">Amader promise</p>
          <Reveal className="display ck__title" text={'Checked by\nGoozookaa\u00A0✓'} />
          <p className="ck__lead">FB shop theke kinte bhoy lage? Bujhi. Tai protita item pathanor age amra nijer haate check kori. Card-ta chhure feln, porer step dekhun.</p>
          <div className="ck__btns">
            <Button variant="cream" size="m" onClick={() => throwTop(1)}>Porer step</Button>
          </div>
        </div>
        <div className="ck__stack" ref={stack} aria-live="polite">
          {order.slice().reverse().map((idx, k) => {
            const r = STEPS[idx]
            const depth = order.length - 1 - k
            return (
              <article key={idx} className={`ck-card ${depth === 0 ? 'is-top' : ''}`} aria-hidden={depth !== 0}
                style={{ '--r': `${ROT[idx]}deg`, '--d': depth, zIndex: 10 - depth }}>
                <div className="ck-card__top">
                  <div className="ck-card__badge" style={{ background: r.c }}><Face width="76%" mood={r.mood} /></div>
                  <span className="display ck-card__n">0{idx + 1}</span>
                </div>
                <p className="display ck-card__q">{r.q}</p>
                <p className="ck-card__who">{r.who}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
