import { useEffect, useRef, useState } from 'react'
import { gsap, reduced, scrollToId } from '../lib/motion'
import Reveal from '../components/Reveal'
import Kit from '../components/Kit'
import Button from '../components/Button'
import { KITS } from '../config'
import './Kits.css'

const TILT = [-5, 3, -2, 5]
const BG = ['var(--teal)', 'var(--coral)', 'var(--sun)', 'var(--sky)']

/** Drag-to-scroll row of tilted kit cards. Hover straightens, tap flips to what the child practises. */
export default function Kits() {
  const rail = useRef<HTMLDivElement>(null)
  const [flipped, setFlipped] = useState<number | null>(null)

  useEffect(() => {
    const el = rail.current
    if (!el) return
    let down = false, sx = 0, sl = 0, v = 0, lx = 0, moved = 0, raf = 0
    const glide = () => { if (Math.abs(v) < 0.4) return; el.scrollLeft -= v; v *= 0.94; raf = requestAnimationFrame(glide) }
    const pd = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = lx = e.clientX; sl = el.scrollLeft; cancelAnimationFrame(raf); el.classList.add('is-drag') }
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); v = e.clientX - lx; lx = e.clientX; el.scrollLeft = sl - dx }
    const pu = () => { if (!down) return; down = false; el.classList.remove('is-drag'); glide() }
    const click = (e: MouseEvent) => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); moved = 0 } }
    el.addEventListener('pointerdown', pd); window.addEventListener('pointermove', pm); window.addEventListener('pointerup', pu)
    el.addEventListener('click', click, true)
    let tw: gsap.core.Tween | undefined
    if (!reduced()) {
      tw = gsap.from(el.querySelectorAll('.kc-slot'), { y: 160, rotate: 18, autoAlpha: 0, duration: 1.1, ease: 'elastic.out(1, 0.6)', stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
    }
    return () => {
      el.removeEventListener('pointerdown', pd); window.removeEventListener('pointermove', pm); window.removeEventListener('pointerup', pu)
      el.removeEventListener('click', click, true); cancelAnimationFrame(raf)
      if (tw) { if (tw.scrollTrigger) tw.scrollTrigger.kill(); tw.kill() }
    }
  }, [])

  return (
    <section className="kits section frame" data-block="gzk-kits" id="kits">
      <div className="panel kits__panel">
        <header className="kits__head wrap">
          <div>
            <p className="label">Kits · by skill</p>
            <Reveal className="display kits__title" text={'Char rokom\nkhela'} />
          </div>
          <div className="kits__side">
            <p>Lekha, bornomala, haat-busy khela ar gift. Product photo ar dam launch-er age ashbe. Row-ta tene dekhun, card-e tap korle ulte jabe.</p>
            <Button variant="primary" size="m" onClick={() => scrollToId('quiz')}>Amar bacchar jonno konta?</Button>
          </div>
        </header>
        <div className="kits__rail" ref={rail}>
          {KITS.map((k, i) => (
            <div className="kc-slot" key={k.id}>
              <button className={`kc ${flipped === i ? 'is-flipped' : ''}`} style={{ '--t': `${TILT[i]}deg`, '--bg': BG[i] }}
                onClick={() => setFlipped(flipped === i ? null : i)} aria-pressed={flipped === i}
                aria-label={`${k.name.replace('\n', ' ')} kit, ${k.age}. ${flipped === i ? 'Ja practice korbe: ' + k.practises.join(', ') : 'Tap korle dekhun ki practice korbe'}`}>
                <span className="kc__in" aria-hidden="true">
                  <span className="kc__front">
                    <Kit kit={k} width="64%" />
                    <span className="kc__meta"><span className="display">{k.name.replace('\n', ' ')}</span>{k.price ? <span className="kc__price">{k.price}</span> : <span>{k.age}</span>}</span>
                  </span>
                  <span className="kc__back" style={{ background: k.color }}>
                    <span className="label">Ja practice korbe</span>
                    <ul className="kc__list">{k.practises.map((p) => <li key={p}>{p}</li>)}</ul>
                    <span className="kc__note">Bangla guide card shathe · {k.age} · Checked ✓</span>
                  </span>
                </span>
              </button>
            </div>
          ))}
          <span className="kits__spacer" />
        </div>
        <p className="kc__hint">← Tene dekhun →</p>
      </div>
    </section>
  )
}
