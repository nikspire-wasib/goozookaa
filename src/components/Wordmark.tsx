import type { CSSProperties } from 'react'
import Eye from './Eye'
import { SITE } from '../config'
import './Wordmark.css'

/**
 * GOOZOOKAA type treatment: G + two live eyes + Z + two live eyes + KAA. Size follows font-size.
 * `logo` mode uses the master logo file from SITE.logoSrc when one is set.
 */
export default function Wordmark({ className = '', color = 'var(--head)', follow = true, logo = false, style }: { className?: string; color?: string; follow?: boolean; logo?: boolean; style?: CSSProperties }) {
  if (logo && SITE.logoSrc) {
    return <span className={`wm ${className}`} style={style}><img className="wm-img" src={SITE.logoSrc} alt="Goozookaa" /></span>
  }
  const eyes = (
    <span className="wm__eyes">
      <Eye size="0.72em" follow={follow} className="wm__eye" />
      <Eye size="0.72em" follow={follow} className="wm__eye" />
    </span>
  )
  return (
    <span className={`wm ${className}`} style={{ color, ...style }} aria-label="Goozookaa" role="img">
      <span className="wm__l" data-wm="l">G</span>
      {eyes}
      <span className="wm__l" data-wm="l">Z</span>
      {eyes}
      <span className="wm__l" data-wm="l">KAA</span>
    </span>
  )
}
