import { useEffect, useRef, useState } from 'react'
import type { SyntheticEvent } from 'react'
import { gsap, reduced, scrollToId } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import Button from '../components/Button'
import { AGES, KITS } from '../config'
import './Quiz.css'

/** Quick finder: pick an age range and what the child loves; Goozoo looks at what you hover or pick. Collects nothing. */
export default function Quiz() {
  const [age, setAge] = useState(2)
  const [picked, setPicked] = useState<string[]>(['letters', 'hands'])
  const focus = useRef<HTMLElement | null>(null)
  const kitEl = useRef<HTMLSpanElement>(null)

  const top = KITS.find((k) => k.id === picked[0]) ?? KITS[0]

  useEffect(() => {
    if (reduced() || !kitEl.current) return
    const tw = gsap.fromTo(kitEl.current, { scale: 1.14, rotate: -3 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    return () => { tw.kill() }
  }, [top.id, age])

  const look = (e: SyntheticEvent<HTMLElement>) => { focus.current = e.currentTarget }
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? (p.length > 1 ? p.filter((x) => x !== id) : p) : [...p, id].slice(-2)))

  const choose = () => {
    try { sessionStorage.setItem('gzk-age', AGES[age].id) } catch { /* private mode */ }
    window.dispatchEvent(new CustomEvent('gzk:age', { detail: AGES[age].id }))
    scrollToId('waitlist')
  }

  return (
    <section className="quiz section frame" data-block="gzk-quiz" id="quiz">
      <div className="panel quiz__panel">
        <div className="quiz__form">
          <p className="label">Konta nibo? · 20 second</p>
          <Reveal className="display quiz__title" text={'Apnar baccha\nkoto boro?'} />
          <div className="quiz__ages" role="radiogroup" aria-label="Bacchar boyosh">
            {AGES.map((s, i) => (
              <button key={s.id} role="radio" aria-checked={age === i} className={`qs ${age === i ? 'is-on' : ''}`} style={{ '--c': s.c }}
                onClick={(e) => { setAge(i); look(e) }} onPointerEnter={look}>
                <span className="display qs__id">{s.id}</span>
                <span className="qs__name">{s.name}</span>
                <span className="qs__kg">{s.note}</span>
              </button>
            ))}
          </div>
          <p className="label quiz__sub">Ki bhalobashe? (duto bechhe nin)</p>
          <div className="quiz__picks">
            {KITS.map((k) => (
              <button key={k.id} className={`qr ${picked.includes(k.id) ? 'is-on' : ''}`} style={{ '--c': k.color }} aria-pressed={picked.includes(k.id)}
                onClick={(e) => { toggle(k.id); look(e) }} onPointerEnter={look}>
                {k.skill}
              </button>
            ))}
          </div>
        </div>

        <aside className="plan" aria-live="polite">
          <div className="plan__face"><Face width="100%" mood={picked.length === 2 ? 'happy' : 'curious'} target={focus} /></div>
          <p className="label">{AGES[age].name}-er jonno</p>
          <p className="display plan__kit"><span ref={kitEl}>{top.name.replace('\n', ' ')}</span></p>
          <ul className="plan__list">
            {picked.map((id) => {
              const k = KITS.find((x) => x.id === id) ?? KITS[0]
              return <li key={id} style={{ '--c': k.color }}>{k.name.replace('\n', ' ')}<span>{k.age}</span></li>
            })}
          </ul>
          <p className="plan__fine">Launch hole ei kit-gulo prothome dekhabo · Kono spam na</p>
          <Button variant="primary" className="plan__cta" onClick={choose}>Launch-e amake janaben</Button>
          <span className="plan__badge display">Shiggiri<br />ashche</span>
        </aside>
      </div>
    </section>
  )
}
