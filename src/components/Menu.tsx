import { useState } from 'react'
import { CATS, MENU, type Cat } from '../lib/data'
import { Photo, Reveal, Words } from './ui'

export default function Menu() {
  const [cat, setCat] = useState<Cat>('All')
  const items = MENU.filter(m => cat === 'All' || m.cat === cat)
  return (
    <section id="menu" style={{ background: 'var(--card)' }}>
      <div className="w">
        <span className="lb">The Menu</span>
        <h2><Words text="Made fresh. Served with love." /></h2>
        <Reveal><p>Explore our selection of specialty coffee, refreshing drinks, and freshly prepared treats.</p></Reveal>
        <div className="ft" role="group" aria-label="Filter menu">
          {CATS.map(c => <button key={c} className={c === cat ? 'on' : ''} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="mg">
          {items.map((m, i) => (
            <article key={m.name} className="cd" style={{ '--d': `${i * 0.07}s` } as React.CSSProperties}>
              <Photo p={m.p} label={m.name} caption={false} />
              <div className="t"><span className="lb">{m.cat}</span><span className="pr">${m.price}</span></div>
              <h3>{m.name}</h3><p>{m.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
