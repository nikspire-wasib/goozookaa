import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { scrollState } from '../lib/motion'
import type { PolicyId } from '../lib/policy'
import './Policies.css'


/* Drafts. Rates, times and return terms come from ABRAR before launch. */
const POLICIES: Record<PolicyId, { title: string; body: ReactNode }> = {
  delivery: {
    title: 'Delivery',
    body: (
      <>
        <p>Cash on delivery amader default. bKash ar Nagad option-o thakbe.</p>
        <ul>
          <li>Dhaka-r bhetore ar Dhaka-r baire delivery charge ar somoy alada.</li>
          <li>Order confirm korar <b>age-i</b> charge ar somoy dekhabo. Pore kono lukano charge nai.</li>
          <li>Order-er por SMS ba WhatsApp-e confirm korbo, tarpor box pathabo.</li>
        </ul>
        <p>Exact charge ar delivery time launch-er age ekhane jog hobe.</p>
      </>
    ),
  },
  returns: {
    title: 'Returns',
    body: (
      <>
        <p>Protita item pathanor age amra check kori. Tarpor-o kono shomossha thakle amader janan, amra shomadhan korbo.</p>
        <ul>
          <li>Return ba replace kivabe hobe, koto diner moddhe: launch-er age ekhane publish korbo.</li>
          <li>Protita product page-e return policy ek line-e lekha thakbe.</li>
        </ul>
      </>
    ),
  },
  privacy: {
    title: 'Privacy',
    body: (
      <>
        <p>Amra shudhu je tottho dorkar, shetai nei.</p>
        <ul>
          <li><b>Waitlist:</b> apnar nam, phone number ar bacchar boyosher range (jemon 3–4). Kaj: launch-e apnake janano.</li>
          <li><b>Order:</b> nam, phone, thikana ar area. Kaj: delivery ar order confirm kora.</li>
          <li>Bacchar nam, chhobi ba onno kono personal tottho amra nei na. Shudhu boyosher range.</li>
          <li>Apnar tottho kauke bikri kori na.</li>
          <li>Tottho muchhe dite chaile amader message korun, muchhe debo.</li>
        </ul>
        <p>Site-e measurement tools (jemon Meta Pixel, Google Analytics) jog korle ekhane janabo.</p>
      </>
    ),
  },
}

export default function Policies() {
  const [open, setOpen] = useState<PolicyId | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const on = (e: Event) => setOpen((e as CustomEvent<PolicyId>).detail)
    window.addEventListener('gzk:policy', on)
    return () => window.removeEventListener('gzk:policy', on)
  }, [])

  useEffect(() => {
    if (!open) return
    scrollState.lenis?.stop()
    closeBtn.current?.focus()
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null) }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); scrollState.lenis?.start() }
  }, [open])

  if (!open) return null
  const p = POLICIES[open]
  return (
    <div className="pol" role="dialog" aria-modal="true" aria-labelledby="pol-title" data-lenis-prevent>
      <div className="pol__scrim" onClick={() => setOpen(null)} />
      <div className="pol__card">
        <button className="pol__close" ref={closeBtn} onClick={() => setOpen(null)} aria-label="Close">✕</button>
        <div className="pol__tabs" role="tablist">
          {(Object.keys(POLICIES) as PolicyId[]).map((id) => (
            <button key={id} role="tab" aria-selected={open === id} className={`pol__tab ${open === id ? 'is-on' : ''}`} onClick={() => setOpen(id)}>{POLICIES[id].title}</button>
          ))}
        </div>
        <h2 className="display pol__title" id="pol-title">{p.title}</h2>
        <p className="pol__draft">Draft · launch-er age final hobe</p>
        <div className="pol__body">{p.body}</div>
      </div>
    </div>
  )
}
