import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import { GALLERY, INFO } from '../lib/data'
import { Photo, Reveal, Words } from './ui'

const bean = (v: CSSProperties & Record<string, string | number>) => v as CSSProperties

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="blob" style={{ width: 420, height: 420, right: -80, top: 60 }} />
      <span className="bn" style={bean({ '--r': '30deg', left: '46%', top: 150 })} />
      <span className="bn" style={bean({ '--r': '-40deg', left: '4%', bottom: 90, animationDelay: '-2s' })} />
      <div className="w hg">
        <div>
          <h1>{['Good coffee.', 'Better', 'Moments.'].map((l, i) => <span key={l}><Words text={l} delay={i * 0.25} /></span>)}</h1>
          <Reveal delay={0.5}><p>More than just coffee. A place to slow down, connect, and enjoy the little things. Discover thoughtfully crafted coffee, fresh pastries, and a welcoming atmosphere.</p></Reveal>
          <Reveal delay={0.65} className="cta">
            <a className="btn" href="#menu">Explore Our Menu</a>
            <a className="btn o" href="#contact">Visit Our Café</a>
            <svg className="ar" width="90" height="50" viewBox="0 0 90 50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 40C30 6 60 4 84 22M84 22l-4-12M84 22l-13 3" /></svg>
          </Reveal>
          <Reveal delay={0.8} className="loc lb">✦ Street 240, Phnom Penh — open daily from 7 AM</Reveal>
        </div>
        <div className="hp">
          <motion.div initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2 }}>
            <Photo p={0} label="Espresso pour" />
          </motion.div>
          <svg className="bdg" viewBox="0 0 120 120" role="img" aria-label="Brewed with love">
            <defs><path id="bc" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
            <text fontSize="10.5" fontFamily="Space Mono" fontWeight="700"><textPath href="#bc" textLength="268">BREWED WITH LOVE · BREWED WITH LOVE · </textPath></text>
            <text x="60" y="69" textAnchor="middle" fontSize="26">✦</text>
          </svg>
        </div>
      </div>
    </section>
  )
}

export function Story() {
  return (
    <section id="story">
      <div className="w sg">
        <Reveal className="imgs"><Photo p={5} label="Café interior" /><Photo p={1} label="Latte" className="sm" /></Reveal>
        <div>
          <span className="lb">Our Story</span>
          <h2><Words text="A little coffee. A lot of love." /></h2>
          <Reveal><p>We believe coffee is more than a daily routine. It’s a moment to pause, a reason to connect, and an experience worth enjoying. At Café Culture, every cup is prepared with care, quality ingredients, and passion.</p></Reveal>
          <Reveal className="stats">
            <span><b>100%</b>Passion</span><span><b>Daily</b>Freshly brewed</span><span><b>Only</b>Quality ingredients</span>
          </Reveal>
          <Reveal><a className="btn" href="#craft">Discover Our Story</a></Reveal>
        </div>
      </div>
    </section>
  )
}

const FEATURES = [
  ['Carefully Selected Beans', 'Quality beans sourced for exceptional flavor.'],
  ['Crafted by Baristas', 'Every drink prepared with attention and passion.'],
  ['Fresh Every Day', 'Fresh ingredients and carefully prepared products.'],
]

export function Signature() {
  return (
    <section className="dk" id="craft">
      <span className="sp" aria-hidden="true">✦</span>
      <span className="bn" style={bean({ '--r': '20deg', left: '6%', top: 120, background: '#8a5a30' })} />
      <div className="w">
        <span className="lb">Signature Experience</span>
        <h2><Words text="The art of a perfect cup." /></h2>
        <Reveal><p style={{ maxWidth: 560 }}>From carefully selected beans to the final pour, every detail matters. Experience the craft behind every cup.</p></Reveal>
        <Photo reveal p={3} label="Photo or video — the pour" className="big" />
        <div className="ft3">
          {FEATURES.map(([t, d], i) => <Reveal key={t} delay={i * 0.1}><h3>{t}</h3>{d}</Reveal>)}
        </div>
      </div>
    </section>
  )
}

export function Gallery() {
  return (
    <section id="gallery">
      <div className="w">
        <span className="lb">Coffee Moments</span>
        <h2><Words text="Life looks better with coffee." /></h2>
        <div className="g">{GALLERY.map(g => <Photo reveal key={g.label} p={g.p} ar={g.ar} label={g.label} />)}</div>
        <p className="text-center mt-9"><a className="btn" href={INFO.instagram} target="_blank" rel="noopener">Follow Our Daily Brews</a></p>
      </div>
    </section>
  )
}

export function Visit() {
  return (
    <section id="contact">
      <div className="w vg">
        <Photo reveal p={5} label="Our café" />
        <div>
          <span className="lb">Visit Our Café</span>
          <h2><Words text="Your next coffee stop." /></h2>
          <Reveal><p>Come by, grab your favorite drink, and enjoy a little moment for yourself. We’d love to see you.</p></Reveal>
          <Reveal className="hrs">
            <div><span>Monday – Friday</span><b>7:00 AM – 8:00 PM</b></div>
            <div><span>Saturday – Sunday</span><b>8:00 AM – 9:00 PM</b></div>
          </Reveal>
          <p>{INFO.address}<br /><a href={`tel:${INFO.phone.replace(/\s/g, '')}`}>{INFO.phone}</a> · <a href={`mailto:${INFO.email}`}>{INFO.email}</a></p>
          <div className="cta" style={{ marginTop: 22 }}>
            <a className="btn" href={INFO.map} target="_blank" rel="noopener">Get Directions</a>
            <a className="btn o" href={`mailto:${INFO.email}`}>Contact Us</a>
            <a className="btn o" href={INFO.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }}>{children}</svg>
)

export function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="wm">CAFÉ CULTURE</div>
        <div className="fg">
          <div><p>An independent specialty coffee shop in Phnom Penh. Good coffee, good people, good days.</p></div>
          <div><h3>Explore</h3><a href="#menu">Menu</a><a href="#story">Our Story</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div>
          <div><h3>Follow</h3>
            <a href={INFO.instagram} target="_blank" rel="noopener"><Svg><rect width="20" height="20" x="2" y="2" rx="5" /><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z" /><path d="M17.5 6.5h.01" /></Svg>Instagram</a>
            <a href={INFO.facebook} target="_blank" rel="noopener"><Svg><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></Svg>Facebook</a>
            <a href={INFO.map} target="_blank" rel="noopener"><Svg><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></Svg>Find us on the map</a>
          </div>
          <div><h3>Hours</h3>Mon–Fri 7 AM – 8 PM<br />Sat–Sun 8 AM – 9 PM<br /><a href={`mailto:${INFO.email}`}>{INFO.email}</a></div>
        </div>
        <div className="fb"><span>Made with passion. Brewed with love.</span><span>© 2026 Café Culture. All rights reserved.</span></div>
      </div>
    </footer>
  )
}
