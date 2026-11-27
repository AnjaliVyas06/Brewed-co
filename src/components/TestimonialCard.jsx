import { Star } from 'lucide-react'

export default function TestimonialCard({ quote, name, detail }) {
  return (
    <article className="testimonial-card">
      <div className="stars" aria-label="5 out of 5 stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} fill="currentColor" />)}</div>
      <blockquote>“{quote}”</blockquote>
      <div className="testimonial-person"><span className="avatar">{name.charAt(0)}</span><span><strong>{name}</strong><small>{detail}</small></span></div>
    </article>
  )
}
