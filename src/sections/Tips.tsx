import Reveal from '../components/Reveal'
import Face from '../components/Face'
import type { Mood } from '../components/Face'
import './Tips.css'

const TIPS: { t: string; d: string; mood: Mood; c: string; r: number }[] = [
  { t: 'Ghore 10 minute-er screen-free khela', d: 'Rannar shomoy bacchake ki diye busy rakhben: shohoj idea, ghore ja ache tai diye.', mood: 'excited', c: 'var(--sun)', r: -2 },
  { t: 'Bornomala khela, boi chhara', d: 'অ আ chenar moja upay: gaan, chhobi ar ghorer jinish diye.', mood: 'curious', c: 'var(--sky)', r: 2 },
  { t: 'Boyosh onujayi gift bachhai', d: '2, 3, 4 ar 5–6 bochhorer jonno ki kinben, ki kinben na.', mood: 'happy', c: 'var(--grass)', r: -1.5 },
]

/** Parent tips teaser: the blog comes later. */
export default function Tips() {
  return (
    <section className="tips section frame" data-block="gzk-tips" id="tips">
      <div className="panel tips__panel">
        <header className="tips__head wrap">
          <div>
            <p className="label">Parent tips</p>
            <Reveal className="display tips__title" text={'Apu-r\nchhoto tips'} />
          </div>
          <p className="tips__side">Choto, kajer kotha. Kono lecture na. Prothom tips launch-er shathe ashbe.</p>
        </header>
        <div className="tips__grid wrap">
          {TIPS.map((t) => (
            <article key={t.t} className="tip" style={{ '--c': t.c, '--t': `${t.r}deg` }}>
              <span className="tip__tag">Shiggiri ashche</span>
              <span className="tip__art"><Face width="72%" mood={t.mood} /></span>
              <h3 className="display tip__t">{t.t}</h3>
              <p className="tip__d">{t.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
