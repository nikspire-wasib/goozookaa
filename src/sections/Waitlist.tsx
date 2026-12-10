import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { gsap, reduced } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import Symbol from '../components/Symbol'
import Button from '../components/Button'
import { openPolicy } from '../lib/policy'
import { AGES, SITE, waLink } from '../config'
import './Waitlist.css'

/** Bangla digits → ASCII, strip spaces/dashes, +880 → 0. Returns '' when the number is not a valid BD mobile. */
function normalizePhone(raw: string): string {
  const ascii = raw.replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d))).replace(/[\s\-().]/g, '')
  const local = ascii.replace(/^\+?880/, '0')
  return /^01[3-9]\d{8}$/.test(local) ? local : ''
}

type Status = 'idle' | 'sending' | 'done' | 'error'

/** Waitlist: name, phone, age range. Posts to SITE.waitlistEndpoint, or opens WhatsApp when there is none. */
export default function Waitlist() {
  const root = useRef<HTMLElement>(null)
  const phoneEl = useRef<HTMLDivElement>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [age, setAge] = useState(() => { try { return sessionStorage.getItem('gzk-age') ?? '' } catch { return '' } })
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const valid = normalizePhone(phone)
  const phoneErr = touched && !valid

  // the quiz hands over the chosen age range
  useEffect(() => {
    const on = (e: Event) => setAge((e as CustomEvent<string>).detail)
    window.addEventListener('gzk:age', on)
    return () => window.removeEventListener('gzk:age', on)
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el || reduced()) return
    const ph = phoneEl.current
    const rx = gsap.quickTo(ph, 'rotationX', { duration: 0.8, ease: 'power3.out' })
    const ry = gsap.quickTo(ph, 'rotationY', { duration: 0.8, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      ry(((e.clientX - r.left) / r.width - 0.5) * 22)
      rx(-((e.clientY - r.top) / r.height - 0.5) * 16)
    }
    const leave = () => { rx(0); ry(0) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    const tw = gsap.from(el.querySelectorAll('.wl__chip, .wl__msg'), { scale: 0, rotate: -12, duration: 0.8, ease: 'back.out(2.2)', stagger: 0.14,
      scrollTrigger: { trigger: el, start: 'top 60%', once: true } })
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); if (tw.scrollTrigger) tw.scrollTrigger.kill(); tw.kill() }
  }, [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!valid) return
    const data = { name: name.trim(), phone: valid, childAge: age, source: 'website-waitlist' }
    if (SITE.waitlistEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(SITE.waitlistEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        setStatus(res.ok ? 'done' : 'error')
      } catch { setStatus('error') }
      return
    }
    const wa = waLink(`Assalamu alaikum! Goozookaa launch-e amake janaben.\nNam: ${data.name || '-'}\nPhone: ${data.phone}\nBacchar boyosh: ${data.childAge || '-'}`)
    if (wa) window.open(wa, '_blank', 'noopener')
    setStatus('done')
  }

  return (
    <section className="wl section frame" data-block="gzk-waitlist" id="waitlist" ref={root}>
      <div className="wl__panel">
        <div className="wl__text">
          <p className="label">Waitlist</p>
          <Reveal className="display wl__title" text={'Prothom box\napnar'} />
          <p className="wl__lead">Launch hole SMS ba WhatsApp-e janabo. Shudhu nam, phone ar bacchar boyosh lagbe. Ar kichu na.</p>

          {status === 'done' ? (
            <div className="wl__done" role="status">
              <Face mood="excited" />
              <p className="display wl__done-t">Dhonnobad!</p>
              <p>Launch-er din prothome apnake janabo. <span lang="bn">শেখার খেলা</span> shiggiri ashche.</p>
            </div>
          ) : (
            <form className="wl__form" onSubmit={submit} noValidate>
              <div className="wl__row">
                <label className="wl__field">
                  <span className="label">Apnar nam</span>
                  <input value={name} onChange={(e) => setName(e.target.value.slice(0, 40))} placeholder="Jemon: Nusrat" autoComplete="name" />
                </label>
                <label className="wl__field">
                  <span className="label">Bacchar boyosh</span>
                  <select value={age} onChange={(e) => setAge(e.target.value)}>
                    <option value="">Bechhe nin</option>
                    {AGES.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                    <option value="gift">Gift dite chai</option>
                  </select>
                </label>
              </div>
              <label className="wl__field">
                <span className="label">Mobile number *</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value.slice(0, 20))} onBlur={() => setTouched(true)}
                  placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" aria-invalid={phoneErr} aria-describedby={phoneErr ? 'wl-err' : undefined} required />
              </label>
              {phoneErr && <p className="wl__err" id="wl-err">Ektu check korun: 01 diye shuru, 11 digit (jemon 017XXXXXXXX).</p>}
              {status === 'error' && <p className="wl__err" role="alert">Pathano gelo na. Abar chesta korun, ba WhatsApp-e message din.</p>}
              <Button type="submit" className="wl__submit">{status === 'sending' ? 'Pathacchi…' : 'Waitlist-e join'}</Button>
              <p className="wl__fine">Shudhu launch-er khobor dite use korbo. <button type="button" onClick={() => openPolicy('privacy')}>Privacy</button></p>
            </form>
          )}
        </div>

        <div className="wl__stage" aria-hidden="true">
          <div className="wl__phone" ref={phoneEl}>
            <div className="wl__screen">
              <div className="wl__bar"><Symbol size={38} round follow={false} /><span><b>Goozookaa</b><small>Chat-e order korun</small></span></div>
              <p className="wl__msg wl__msg--me">Apu, 4 bochhorer jonno kon kit?</p>
              <p className="wl__msg wl__msg--gz">Bornomala Moja dekhun 😊 Age label 3–6, Bangla guide card shathe.</p>
              <p className="wl__msg wl__msg--me">Delivery charge koto?</p>
              <p className="wl__msg wl__msg--gz">Order-er age-i janabo. Dhaka ar Dhaka-r baire alada.</p>
              <div className="wl__type"><span>Message likhun…</span><i /></div>
            </div>
          </div>
          <div className="wl__chips">
            <div className="wl__chip wl__chip--a"><span className="wl__face"><Face width="100%" mood="excited" /></span>Chat-eo order hobe</div>
            <div className="wl__chip wl__chip--b">Cash on delivery</div>
            <div className="wl__chip wl__chip--c">Checked by Goozookaa ✓</div>
          </div>
        </div>
      </div>
    </section>
  )
}
