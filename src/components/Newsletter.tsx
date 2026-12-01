import { useState, type FormEvent } from 'react'
import { INFO } from '../lib/data'
import { Words } from './ui'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setMsg('Please enter a valid email address, like name@example.com.')
    // No backend: hand the request to the visitor's email app instead of pretending to subscribe.
    setMsg(`Thank you! This site has no mailing-list server, so we’re opening an email to us. Press send to join, or write to ${INFO.email}.`)
    location.href = `mailto:${INFO.email}?subject=${encodeURIComponent('Add me to the Café Culture updates')}&body=${encodeURIComponent(`Please add ${v} to your newsletter.`)}`
  }

  return (
    <section className="nl">
      <div className="w">
        <span className="lb">Newsletter</span>
        <h2><Words text="Good things are brewing." /></h2>
        <p>Get updates about seasonal drinks, new menu items, and special café events.</p>
        <form onSubmit={submit} noValidate>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email address" autoComplete="email" />
          <button className="btn" type="submit">Subscribe</button>
        </form>
        <div id="msg" role="status">{msg}</div>
      </div>
    </section>
  )
}
