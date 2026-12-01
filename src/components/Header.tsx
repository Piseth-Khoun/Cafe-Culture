import { useEffect, useState } from 'react'
import { NAV } from '../lib/data'

const TEXT = 'GOOD COFFEE · GOOD PEOPLE · GOOD DAYS · FRESHLY BREWED EVERY DAY · '

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 40)
      let best = '', top = -Infinity
      NAV.forEach(n => {
        const y = document.getElementById(n.id)?.getBoundingClientRect().top
        if (y !== undefined && y <= innerHeight * 0.4 && y > top) { top = y; best = n.id }
      })
      setActive(best)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('mo', open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="mq" aria-hidden="true"><div>{TEXT.repeat(10)}</div></div>
      <header className={scrolled ? 'sc' : ''}>
        <div className="w">
          <a className="logo" href="#home">CAFÉ CULTURE</a>
          <nav className="links" aria-label="Main">
            {NAV.map(n => <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''}>{n.label}</a>)}
          </nav>
          <a className="btn hb" href="#contact">Find Us</a>
          <button className="bg" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
      </header>
      <nav className={`ov ${open ? 'open' : ''}`} aria-label="Mobile" onClick={() => setOpen(false)}>
        {NAV.map(n => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        <a className="btn" href="#contact">Find Us</a>
      </nav>
    </>
  )
}
