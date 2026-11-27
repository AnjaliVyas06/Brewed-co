import { useState } from 'react'
import { ArrowUpRight, Camera, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || form.message.trim().length < 10) {
      setError('Please add your name, a valid email, and a message of at least 10 characters.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setError('')
  }

  return (
    <>
      <section className="contact-hero"><div className="container"><span className="eyebrow">We’d love to hear from you</span><h1>Say hello.<br /><em>Or come on in.</em></h1><p>Questions, kind words, coffee recommendations? Our door—and inbox—are open.</p></div><div className="contact-hero-image"><img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=85" alt="Brew's bright, welcoming café interior" /></div></section>
      <section className="contact-main container">
        <div className="contact-details"><SectionHeading eyebrow="Find your way to us" title={<>The kettle’s <em>on.</em></>} description="We’re right in the neighborhood. Look for the little brown awning and follow the smell of something good." /><div className="contact-info-list"><div><span className="contact-icon"><MapPin size={18} /></span><p><strong>Come by</strong><span>14 Cedar Lane<br />Portland, OR 97205</span><a href="https://maps.google.com/?q=14+Cedar+Lane+Portland+OR" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a></p></div><div><span className="contact-icon"><Clock3 size={18} /></span><p><strong>We’re here</strong><span>Monday – Sunday<br />7:00 am – 6:00 pm</span></p></div><div><span className="contact-icon"><Mail size={18} /></span><p><strong>Drop a note</strong><a href="mailto:hello@brew.coffee">hello@brew.coffee</a></p></div><div><span className="contact-icon"><Phone size={18} /></span><p><strong>Give us a ring</strong><a href="tel:+15035550148">(503) 555-0148</a></p></div></div><a className="contact-social" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Camera size={17} /> Follow our little corner <ArrowUpRight size={14} /></a></div>
        <div className="contact-form-card"><span className="eyebrow">A note to Brew</span><h2>What’s on your <em>mind?</em></h2>{submitted ? <div className="contact-success" role="status"><span>✓</span><h3>Thanks for reaching out, {form.name.split(' ')[0]}.</h3><p>Your note is safely with us. We’ll get back to you over a good cup soon.</p><button className="text-link" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}>Send another note <ArrowUpRight size={14} /></button></div> : <form onSubmit={handleSubmit} noValidate><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" value={form.name} onChange={updateField} placeholder="What should we call you?" autoComplete="name" /><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" autoComplete="email" /><label htmlFor="contact-message">Your message</label><textarea id="contact-message" name="message" rows="4" value={form.message} onChange={updateField} placeholder="Tell us what’s on your mind..." />{error && <span className="form-error" role="alert">{error}</span>}<button className="button button-dark" type="submit">Send your note <ArrowUpRight size={15} /></button><small>We’ll get back to you as soon as the coffee’s poured.</small></form>}</div>
      </section>
    </>
  )
}
