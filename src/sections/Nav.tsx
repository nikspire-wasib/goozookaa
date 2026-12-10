import { useEffect, useRef, useState } from 'react'
import { gsap, scrollToId, scrollState, reduced } from '../lib/motion'
import Symbol from '../components/Symbol'
import Face from '../components/Face'
import './Nav.css'

const LINKS = [
  { id: 'how', label: 'Kivabe', color: 'var(--sun)' },
  { id: 'kits', label: 'Kits', color: 'var(--coral)' },
  { id: 'checked', label: 'Checked ✓', color: 'var(--grass)' },
  { id: 'quiz', label: 'Konta nibo?', color: 'var(--sky)' },
  { id: 'waitlist', label: 'Waitlist', color: 'var(--cream)' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    // the notch scrolls away with the hero; the pill drops in the moment the notch is gone
    const notch = document.querySelector<HTMLElement>('.nav-notch')
    const check = () => {
      const r = notch ? notch.getBoundingClientRect() : null
      setScrolled(r ? r.bottom < 8 : window.scrollY > 160)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  useEffect(() => {
    const root = menu.current
    if (!root) return
    if (first.current) { first.current = false; return }
    const pills = root.querySelectorAll('.menu__pill')
    const d = reduced() ? 0 : 1
    if (open) {
      scrollState.lenis?.stop()
      gsap.set(root, { autoAlpha: 1 })
      gsap.fromTo(root, { clipPath: 'circle(0% at 50% 0%)' }, { clipPath: 'circle(150% at 50% 0%)', duration: 0.7 * d, ease: 'power3.inOut' })
      gsap.fromTo(pills, { y: () => -window.innerHeight, rotate: () => gsap.utils.random(-35, 35) },
        { y: 0, rotate: -4, duration: 1.1 * d, ease: 'elastic.out(1, 0.55)', stagger: 0.07 * d, delay: 0.25 * d })
      gsap.fromTo(root.querySelector('.menu__face'), { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.8 * d, ease: 'back.out(2)', delay: 0.6 * d })
      const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
      window.addEventListener('keydown', key)
      root.querySelector<HTMLButtonElement>('.menu__close')?.focus()
      return () => window.removeEventListener('keydown', key)
    }
    scrollState.lenis?.start()
    gsap.to(root, { clipPath: 'circle(0% at 50% 0%)', duration: 0.5 * d, ease: 'power3.in', onComplete: () => { gsap.set(root, { autoAlpha: 0 }) } })
  }, [open])

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), 350) }

  return (
    <>
      <header className="nav-notch">
        <button className="nav__home" onClick={() => scrollToId('top')} aria-label="Goozookaa home"><Symbol size={46} round /></button>
        <nav className="nav__links" aria-label="Main">
          {LINKS.slice(0, 3).map((l) => (
            <button key={l.id} className="nav__link" onClick={() => scrollToId(l.id)}>
              <span data-text={l.label}>{l.label}</span>
            </button>
          ))}
        </nav>
        <button className="nav__cta" onClick={() => scrollToId('waitlist')}>Waitlist-e join</button>
      </header>

      <div className={`nav-pill ${scrolled ? 'is-shown' : ''}`} aria-hidden={!scrolled}>
        <button className="nav__home" onClick={() => scrollToId('top')} aria-label="Goozookaa home" tabIndex={scrolled ? 0 : -1}><Symbol size={42} round /></button>
        <button className="nav-pill__menu" onClick={() => setOpen(true)} tabIndex={scrolled ? 0 : -1} aria-expanded={open}>
          <span className="burger" /> Menu
        </button>
        <button className="nav__cta" onClick={() => scrollToId('waitlist')} tabIndex={scrolled ? 0 : -1}>Waitlist-e join</button>
      </div>

      <div className="menu" ref={menu} style={{ visibility: 'hidden' }} aria-hidden={!open} role="dialog" aria-label="Menu">
        <button className="menu__close" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Bondho ✕</button>
        <ul className="menu__list">
          {LINKS.map((l) => (
            <li key={l.id} className="menu__pill" style={{ '--c': l.color }}>
              <button className="menu__pill-in" onClick={() => go(l.id)} tabIndex={open ? 0 : -1}>{l.label}</button>
            </li>
          ))}
        </ul>
        <div className="menu__face"><Face width="100%" mood="wow" /></div>
      </div>
    </>
  )
}
