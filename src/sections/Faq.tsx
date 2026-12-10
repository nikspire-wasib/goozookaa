import { useState } from 'react'
import Reveal from '../components/Reveal'
import './Faq.css'

const QA: [q: string, a: string][] = [
  ['Goozookaa ki?', 'Bangladeshi parent-der jonno 2–6 boyosher toys ar learning kits. Screen-free khela, Bangla guide card shoho. Protita item pathanor age check kora.'],
  ['Kobe launch hobe?', 'Ekhon kit-gulo final korchi. Waitlist-e join korle launch-er din prothome apnake janabo.'],
  ['Payment kivabe korbo?', 'Cash on delivery amader default. bKash ar Nagad option-o thakbe.'],
  ['Delivery charge ar koto din lagbe?', 'Dhaka-r bhetore ar baire alada. Order confirm korar age-i charge ar somoy dekhabo. Pore kono lukano charge nai.'],
  ['Return korte parbo?', 'Return policy launch-er age publish korbo, ar protita product page-e ek line-e lekha thakbe.'],
  ['"Checked by Goozookaa ✓" mane ki?', 'Pathanor age protita item haate check kori: pieces gona, label, small-parts warning ar packing. Thik thakle tarpor box bondho.'],
  ['Bidesh theke gift pathano jabe?', 'Eta amader plan-e ache. Kivabe kaj korbe ar payment kivabe hobe, launch-e janabo. Waitlist-e "Gift dite chai" bechhe nin.'],
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq section frame" data-block="gzk-faq" id="faq">
      <div className="panel faq__panel">
        <div className="faq__head">
          <p className="label">FAQ</p>
          <Reveal className="display faq__title" text={'Proshno?\nUttor ekhane'} />
        </div>
        <ul className="faq__list">
          {QA.map(([q, a], i) => (
            <li key={q} className={`faq__item ${open === i ? 'is-open' : ''}`}>
              <button className="faq__q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`faq-a-${i}`}>
                <span>{q}</span><span className="faq__plus" aria-hidden="true" />
              </button>
              <div className="faq__a" id={`faq-a-${i}`} role="region"><div><p>{a}</p></div></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
