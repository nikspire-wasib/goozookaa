import { Fragment } from 'react'
import Ticker from '../components/Ticker'
import Eye from '../components/Eye'
import './BlockTicker.css'

/** Big colour blocks band, tilted, reacts to scroll speed and direction. */
export default function BlockTicker() {
  const words: [text: string, bn?: boolean][] = [['Khelbo'], ['Shikhbo'], ['স্ক্রিন বন্ধ!', true], ['মজা চালু!', true], ['Screen-free'], ['Checked ✓'], ['Goozoo!']]
  const items = words.map(([w, bn], i) => (
    <Fragment key={w}>
      {bn ? <span lang="bn">{w}</span> : w}
      {i % 2 === 0 && <span className="bt__eyes"><Eye size=".6em" /><Eye size=".6em" /></span>}
    </Fragment>
  ))
  return (
    <section className="bt section" data-block="gzk-ticker" aria-hidden="true">
      <Ticker items={items} variant="blocks" speed={70} tilt={-3} />
    </section>
  )
}
