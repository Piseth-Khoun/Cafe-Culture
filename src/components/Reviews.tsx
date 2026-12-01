import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { REVIEWS } from '../lib/data'
import { Words } from './ui'

export default function Reviews() {
  const ref = useRef<HTMLDivElement>(null)
  const go = (dir: number) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * ((el.firstElementChild as HTMLElement).offsetWidth + 20), behavior: 'smooth' })
  }
  return (
    <section id="reviews" style={{ background: 'var(--card)' }}>
      <div className="w">
        <span className="lb">Reviews</span>
        <h2><Words text="Kind words. Good coffee." /></h2>
        <div className="sl" ref={ref} tabIndex={0} aria-label="Customer reviews">
          {REVIEWS.map(r => (
            <figure className="rc" key={r.by}>
              <div className="st" role="img" aria-label="5 out of 5 stars">★★★★★</div>
              <p>{r.text}</p><figcaption className="lb">— {r.by}</figcaption>
            </figure>
          ))}
        </div>
        <div className="ar2">
          <button aria-label="Previous review" onClick={() => go(-1)}><ArrowLeft size={20} /></button>
          <button aria-label="Next review" onClick={() => go(1)}><ArrowRight size={20} /></button>
        </div>
      </div>
    </section>
  )
}
