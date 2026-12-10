import { useEffect, useRef } from 'react'
import type MatterJS from 'matter-js'
import { scrollToId } from '../lib/motion'
import Wordmark from '../components/Wordmark'
import Button from '../components/Button'
import { openPolicy } from '../lib/policy'
import type { PolicyId } from '../lib/policy'
import { SITE } from '../config'
import './Footer.css'

/** A ball: its matter-js body plus how it is drawn. */
interface Ball { body: MatterJS.Body; color: string; r: number; born: number }

const COLORS = ['#FFC93C', '#FF7F6B', '#5BC8E8', '#7CC242', '#0F5C6E']

type Link = { label: string; to?: string; policy?: PolicyId }
const COLS: [string, Link[]][] = [
  ['Kits', [{ label: 'Lekha Shuru', to: 'kits' }, { label: 'Bornomala Moja', to: 'kits' }, { label: 'Hands Busy', to: 'kits' }, { label: 'Gift Box', to: 'kits' }]],
  ['Help', [{ label: 'Delivery', policy: 'delivery' }, { label: 'Returns', policy: 'returns' }, { label: 'Privacy', policy: 'privacy' }, { label: 'FAQ', to: 'faq' }]],
  ['Goozookaa', [{ label: 'Checked ✓', to: 'checked' }, { label: 'Parent tips', to: 'tips' }, { label: 'Waitlist', to: 'waitlist' }]],
]

/**
 * Sticky reveal footer: it sits under the page, and the last section slides up off it.
 * Flat balls drop in once it is half revealed, pile up and can be pushed with the cursor.
 * When the footer is taller than the screen (phones), it falls back to a normal block.
 */
export default function Footer() {
  const foot = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  const socials = ([['Facebook', SITE.facebook], ['Instagram', SITE.instagram], ['TikTok', SITE.tiktok], ['YouTube', SITE.youtube], ['X', SITE.x]] as [string, string][]).filter(([, u]) => u)

  useEffect(() => {
    const ft = foot.current, host = card.current, cv = canvas.current
    const main = document.querySelector<HTMLElement>('.site-main')
    if (!ft || !host || !cv || !main) return
    let alive = true
    let M: typeof MatterJS | null = null, engine: MatterJS.Engine | null = null, walls: MatterJS.Body[] = [], ctx: CanvasRenderingContext2D | null = null
    const balls: Ball[] = []
    let W = 0, H = 0, raf = 0, last = 0, running = false, started = false, loading = false
    let p = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const layout = () => {
      const top = host.querySelector<HTMLElement>('.ft__top')
      if (!top) return
      const cs = getComputedStyle(host), fs = getComputedStyle(ft)
      const need = top.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(fs.paddingTop) + parseFloat(fs.paddingBottom) + 160
      ft.classList.toggle('is-static', need > window.innerHeight)
      size()
      progress()
    }

    const progress = () => {
      const vh = window.innerHeight
      if (ft.classList.contains('is-static')) {
        const r = host.getBoundingClientRect()
        p = Math.max(0, Math.min(1, (vh - r.top) / Math.min(r.height, vh)))
      } else {
        const b = main.getBoundingClientRect().bottom
        p = Math.max(0, Math.min(1, (vh - b) / ft.offsetHeight))
      }
      ft.style.setProperty('--p', p.toFixed(4))
      if (p > 0 && !M && !loading) load()
      if (p > 0.45) begin()
      if (p > 0 && started) play(); else pause()
    }

    const load = () => {
      loading = true
      import('matter-js').then((mod) => {
        if (!alive) return
        M = (mod as unknown as { default?: typeof MatterJS }).default ?? (mod as unknown as typeof MatterJS)
        engine = M.Engine.create({ gravity: { x: 0, y: 1, scale: 0.001 } })
        ctx = cv.getContext('2d')
        size(); progress()
      })
    }
    const size = () => {
      W = host.clientWidth; H = host.clientHeight
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = `${W}px`; cv.style.height = `${H}px`
      if (!M || !engine) return
      M.Composite.remove(engine.world, walls)
      walls = [
        M.Bodies.rectangle(W / 2, H + 50, W * 2, 100, { isStatic: true }),
        M.Bodies.rectangle(-50, H / 2, 100, H * 6, { isStatic: true }),
        M.Bodies.rectangle(W + 50, H / 2, 100, H * 6, { isStatic: true }),
      ]
      M.Composite.add(engine.world, walls)
      const m = M
      balls.forEach((b) => { if (b.body.position.x > W) m.Body.setPosition(b.body, { x: W - b.r, y: b.body.position.y }) })
      if (!running) draw(performance.now(), true)
    }
    const begin = () => {
      if (started || !M || !engine) return
      const m = M, world = engine.world
      const top = host.querySelector<HTMLElement>('.ft__top')
      if (!top) return
      started = true
      const small = W < 700
      const free = Math.max(160, H - top.offsetTop - top.offsetHeight)
      const rAvg = small ? 27 : 44
      const n = Math.round(Math.max(10, Math.min(46, (W * free * 0.5) / (Math.PI * rAvg * rAvg))))
      for (let i = 0; i < n; i++) {
        setTimeout(() => {
          if (!alive) return
          const r = (small ? 16 : 24) + Math.random() * (small ? 22 : 40)
          const y0 = Math.max(r, H - free - 40)
          const body = m.Bodies.circle(r + Math.random() * (W - r * 2), y0 + Math.random() * 60, r, { restitution: 0.5, friction: 0.04, density: 0.002 })
          balls.push({ body, color: COLORS[i % COLORS.length], r, born: performance.now() }); m.Composite.add(world, body)
        }, i * 55)
      }
      play()
    }
    const draw = (t: number, still = false) => {
      if (!ctx) return
      if (!still && M && engine) { M.Engine.update(engine, Math.min(1000 / 60, Math.max(1, t - last))); last = t }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      for (const b of balls) {
        const k = Math.max(0, Math.min(1, (t - b.born) / 380))
        const e = 1 - Math.pow(1 - k, 3)
        const bx = b.body.position.x, by = b.body.position.y, rr = Math.max(0.5, b.r * e)
        ctx.beginPath(); ctx.arc(bx, by, rr, 0, Math.PI * 2)
        ctx.fillStyle = b.color; ctx.fill()
        ctx.lineWidth = 3; ctx.strokeStyle = '#0F3D47'; ctx.stroke()
        ctx.beginPath(); ctx.arc(bx - rr * 0.32, by - rr * 0.32, rr * 0.18, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill()
      }
    }
    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop) }
    const play = () => { if (running || !started) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop) }
    const pause = () => { if (!running) return; running = false; cancelAnimationFrame(raf) }

    let mouse: { x: number; y: number } | null = null
    const move = (e: PointerEvent) => {
      if (!M) return
      const r = host.getBoundingClientRect()
      const mx = e.clientX - r.left, my = e.clientY - r.top
      if (mouse) {
        const vx = mx - mouse.x, vy = my - mouse.y
        for (const { body: b, r: br } of balls) {
          const dx = b.position.x - mx, dy = b.position.y - my, d = Math.hypot(dx, dy) || 1
          if (d < br + 36) M.Body.setVelocity(b, { x: b.velocity.x + vx * 0.22 + (dx / d) * 2, y: b.velocity.y + vy * 0.22 - 3 })
        }
      }
      mouse = { x: mx, y: my }
    }
    const leave = () => { mouse = null }
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave)

    window.addEventListener('scroll', progress, { passive: true })
    const ro = new ResizeObserver(layout); ro.observe(ft); ro.observe(main)
    window.addEventListener('resize', layout)
    layout()

    return () => {
      alive = false; pause()
      window.removeEventListener('scroll', progress); window.removeEventListener('resize', layout); ro.disconnect()
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave)
      if (M && engine) { M.Composite.clear(engine.world, false); M.Engine.clear(engine) }
    }
  }, [])


  return (
    <footer className="ft frame" data-block="gzk-footer" ref={foot}>
      <div className="ft__card" ref={card}>
        <canvas className="ft__balls" ref={canvas} aria-hidden="true" />
        <div className="ft__top">
          <div className="ft__brand">
            <Wordmark className="ft__wm" logo />
            <p className="ft__line">Learn it. Play it. Love it. · <span lang="bn">স্ক্রিন বন্ধ, মজা চালু!</span></p>
            {SITE.email && <a className="display ft__mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>}
            <div className="ft__social">
              {socials.map(([s, u]) => <a key={s} href={u} target="_blank" rel="noopener noreferrer" className="ft__pill">{s}</a>)}
            </div>
          </div>
          <div className="ft__cols">
            {COLS.map(([h, ls]) => (
              <div key={h}>
                <p className="label">{h}</p>
                {ls.map((l) => (
                  <button key={l.label} className="ft__link" onClick={() => (l.policy ? openPolicy(l.policy) : l.to && scrollToId(l.to))}>{l.label}</button>
                ))}
              </div>
            ))}
            <Button variant="primary" size="m" arrow={false} onClick={() => scrollToId('top')}>Upore jai ↑</Button>
            <p className="ft__legal">© 2026 Goozookaa · A Plotlords brand<br />Ball-gulo dhakka din ↓</p>
          </div>
        </div>
        <div className="ft__pit" />
      </div>
    </footer>
  )
}
