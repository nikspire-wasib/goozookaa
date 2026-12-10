import 'react'

/* CSS custom properties (--c, --t …) in inline style objects */
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}
