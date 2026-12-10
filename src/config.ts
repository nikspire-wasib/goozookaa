/**
 * GOOZOOKAA — site settings and content.
 * Edit this file to change contact details, links and kits. No other file needs to change.
 */

export const SITE = {
  /** WhatsApp number in international format, digits only, e.g. '8801712345678'. Empty = the WhatsApp buttons scroll to the waitlist. */
  whatsapp: '',
  /** Optional URL that receives the waitlist form as JSON (Formspree, Google Apps Script, your own API). Empty = the form opens WhatsApp instead. */
  waitlistEndpoint: '',
  /** Messenger link, e.g. 'https://m.me/goozookaa'. Empty = hidden. */
  messenger: '',
  email: 'goozookaa.bd@gmail.com',
  /** Facebook page URL: confirm this matches the page's real address */
  facebook: 'https://www.facebook.com/goozookaa',
  instagram: 'https://www.instagram.com/goozookaa.bd',
  tiktok: 'https://www.tiktok.com/@goozookaa',
  youtube: 'https://www.youtube.com/@goozookaa',
  x: 'https://x.com/goozookaa',
  /** Master logo file (put it in /public, e.g. 'logo.svg'). Empty = the type wordmark is used. */
  logoSrc: '',
}

export interface Kit {
  id: string
  /** name on the box (\n = line break) */
  name: string
  /** short English skill label used for collections */
  skill: string
  color: string
  face: string
  age: string
  /** what the child practises — no claims */
  practises: string[]
  /** add later: product photo in /public/products, e.g. 'products/writing-kit.webp' */
  image?: string
  /** add later: price text from ABRAR, e.g. '৳ 1,250' */
  price?: string
}

/* Collections by skill. Product photos and prices are added later, when ABRAR confirms them. */
export const KITS: Kit[] = [
  { id: 'writing', name: 'Lekha\nShuru', skill: 'Writing', color: 'var(--sun)', face: 'var(--coral)', age: 'Age 3–6',
    practises: ['Pencil dhora', 'Line ar shape tana', 'Haat-er control'] },
  { id: 'letters', name: 'Bornomala\nMoja', skill: 'Letters', color: 'var(--sky)', face: 'var(--sun)', age: 'Age 3–6',
    practises: ['অ আ ক খ chena', 'ABC chena', 'Shobdo banano'] },
  { id: 'hands', name: 'Hands\nBusy', skill: 'Hands-busy play', color: 'var(--grass)', face: 'var(--sky)', age: 'Age 2–5',
    practises: ['Sorting', 'Stacking', 'Gona ar rong'] },
  { id: 'gifts', name: 'Gift\nBox', skill: 'Gifts', color: 'var(--coral)', face: 'var(--grass)', age: 'Age 2–6',
    practises: ['Jonmodin', 'Eid', 'Bidesh theke gift'] },
]

/* Age ranges: the only thing we ever ask about a child. */
export const AGES = [
  { id: '2', name: '2 bochhor', note: 'Prothom khela', c: 'var(--sun)' },
  { id: '3', name: '3 bochhor', note: 'Rong, shape', c: 'var(--coral)' },
  { id: '4', name: '4 bochhor', note: 'Bornomala', c: 'var(--sky)' },
  { id: '5–6', name: '5–6 bochhor', note: 'Lekha shuru', c: 'var(--grass)' },
]

export const waLink = (text: string) =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : ''
