import type { CSSProperties } from 'react'
import Face from './Face'
import Wordmark from './Wordmark'
import type { Kit as KitData } from '../config'
import './Kit.css'

/** A kit box drawn in CSS with Goozoo on the badge. When the kit has a product photo, the photo is shown instead. */
export default function Kit({ kit, width = 260, soon = true, className = '', style }: { kit: KitData; width?: number | string; soon?: boolean; className?: string; style?: CSSProperties }) {
  if (kit.image) {
    return (
      <div className={`kit kit--photo ${className}`} style={{ width, ...style }}>
        <img src={kit.image} alt={`${kit.name.replace('\n', ' ')} kit`} loading="lazy" decoding="async" />
      </div>
    )
  }
  return (
    <div className={`kit ${className}`} style={{ '--kc': kit.color, '--fc': kit.face, width, ...style }}>
      <div className="kit__lid" />
      <Wordmark className="kit__wm" follow />
      <p className="kit__name">{kit.name}</p>
      <p className="kit__age">{kit.age}</p>
      <div className="kit__badge"><Face width="80%" mood="happy" /></div>
      {soon && <span className="kit__soon">Shiggiri<br />ashche</span>}
    </div>
  )
}
