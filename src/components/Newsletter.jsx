import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Pop in a valid email address and try again.')
      return
    }
    setError('')
    setSubscribed(true)
  }

  return (
    <section className="newsletter">
      <div className="newsletter-copy"><span className="eyebrow">A good thing in your inbox</span><h2>A little more<br /><em>good morning.</em></h2><p>Seasonal sips, café stories, and the occasional very good reason to get out of bed.</p></div>
      {subscribed ? (
        <div className="newsletter-success" role="status"><span><Check size={18} /></span><div><strong>You’re on the list.</strong><p>Keep an eye on your inbox for a little Brew goodness.</p></div></div>
      ) : (
        <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="newsletter-email">Your email address</label>
          <div className="newsletter-input"><input id="newsletter-email" type="email" placeholder="you@example.com" value={email} onChange={(event) => { setEmail(event.target.value); setError('') }} aria-describedby={error ? 'newsletter-error' : undefined} /><button type="submit" aria-label="Subscribe"><ArrowRight size={19} /></button></div>
          {error ? <span className="form-error" id="newsletter-error">{error}</span> : <span className="newsletter-privacy">Only the good stuff. Unsubscribe whenever.</span>}
        </form>
      )}
      <div className="newsletter-mark" aria-hidden="true">B</div>
    </section>
  )
}
