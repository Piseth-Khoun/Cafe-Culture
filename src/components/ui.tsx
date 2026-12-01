import { motion } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'
import { PAL } from '../lib/data'

const inView = {
  initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
}

/** Fade-and-rise on scroll. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} {...inView} transition={{ duration: 0.8, delay }}>{children}</motion.div>
}

/** Staggered word-by-word headline reveal with a small hover displacement. */
export function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: delay + i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
            whileHover={{ x: -3, y: -5, rotate: -2, transition: { duration: 0.2 } }}
          >{w}</motion.span>{' '}
        </span>
      ))}
    </>
  )
}

/** Styled photo slot. Replace the inner div with an <img> when real photos are available. */
export function Photo({ p, label, ar, caption = true, reveal = false, className = '' }: {
  p: number; label: string; ar?: string; caption?: boolean; reveal?: boolean; className?: string
}) {
  const c = PAL[p]
  return (
    <motion.div className={`im ${className}`} style={ar ? { aspectRatio: ar } : undefined} {...(reveal ? { ...inView, transition: { duration: 0.8 } } : {})}>
      <div className="ph" role="img" aria-label={label} data-l={caption ? label : ''}
        style={{ '--a': c[0], '--b': c[1], '--c': c[2], '--d': c[3] } as CSSProperties} />
    </motion.div>
  )
}
