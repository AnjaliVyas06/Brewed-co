import { ArrowDown, ArrowRight, ArrowUpRight, Coffee, Heart, Leaf, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import SectionHeading from '../components/SectionHeading.jsx'
import ProductCard from '../components/ProductCard.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import Newsletter from '../components/Newsletter.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
        <img className="hero-image" src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2200&q=90" alt="Freshly brewed coffee on a cozy café table" />
        <div className="hero-shade" />
        <div className="hero-content container">
          <span className="hero-kicker"><span /> Your neighborhood coffee house</span>
          <h1>A Little More<br />Coffee, A Little<br /><em>More Comfort.</em></h1>
          <p>Thoughtfully sourced coffee, made slowly and shared generously. Your favorite corner of the day starts here.</p>
          <div className="hero-actions"><Link className="button button-cream" to="/menu">Explore our menu <ArrowUpRight size={16} /></Link><Link className="hero-story-link" to="/about">A little about us <ArrowRight size={15} /></Link></div>
        </div>
        <div className="hero-bottom container"><span><MapPin size={14} /> Portland, Oregon · Since 2018</span><span className="hero-scroll"><ArrowDown size={14} /> Scroll to slow down</span></div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner"><span className="eyebrow">A café for every kind of day</span><p>Start somewhere good.</p><span className="intro-stamp"><Coffee size={17} /> Always freshly brewed</span></div>
      </section>

      <section className="section featured-section container">
        <div className="section-topline"><SectionHeading eyebrow="A few house favorites" title={<>The usual, or<br /><em>something new?</em></>} description="Good things, made with good coffee. Find your new favorite in the mix." /><Link className="text-link" to="/menu">See everything <ArrowUpRight size={15} /></Link></div>
        <div className="product-grid home-products">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} compact />)}</div>
      </section>

      <section className="home-feature">
        <div className="home-feature-image"><img src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85" alt="Warm light falling across a welcoming neighborhood café" loading="lazy" /></div>
        <div className="home-feature-copy"><span className="eyebrow">Not just a cup of coffee</span><h2>Make room<br />for <em>the moment.</em></h2><p>We believe the best things happen when you take your time. When the coffee is good, the seat is yours, and there’s nowhere else you need to be.</p><Link className="button button-dark" to="/experience">Find your coffee moment <ArrowUpRight size={15} /></Link><span className="feature-note"><Heart size={15} /> Poured with care, every single time</span></div>
      </section>

      <section className="section bestseller-section container">
        <SectionHeading eyebrow="Good words from good people" title={<>A little love <em>goes a long way.</em></>} description="A few things our neighbors have said about their favorite place to pause." centered />
        <div className="testimonial-grid">
          <TestimonialCard quote="The honey latte is my little Friday ritual. The people are lovely, the light is perfect, and I always end up staying longer than I planned." name="Maya R." detail="Neighbor since 2021" />
          <TestimonialCard quote="It feels like someone made a café exactly for the kind of morning I want to have. Nothing rushed, everything considered." name="Elliot P." detail="Regular, occasional poet" />
          <TestimonialCard quote="Best coffee in the neighborhood, hands down. The oat cappuccino alone is worth taking the long way to work." name="Nina S." detail="Oat cappuccino enthusiast" />
        </div>
      </section>

      <section className="values-band">
        <div className="container values-inner"><div className="values-intro"><span className="eyebrow">Good coffee feels good</span><h2>Made with care.<br /><em>And it shows.</em></h2></div><div className="value-item"><span><Leaf size={19} /></span><h3>Thoughtfully sourced</h3><p>Good relationships make better coffee. We work with growers who care as much as we do.</p></div><div className="value-item"><span><Coffee size={19} /></span><h3>Made fresh, always</h3><p>Small batches, dialed-in espresso, and a little patience. That’s our recipe.</p></div></div>
      </section>

      <section className="visit-cta container"><div><span className="eyebrow">Your table is waiting</span><h2>Come on in.<br /><em>Stay a while.</em></h2></div><div className="visit-cta-info"><p>Find us tucked into the neighborhood, right where Cedar meets 14th. We’ll put the kettle on.</p><Link className="button button-dark" to="/contact">Plan your visit <ArrowUpRight size={15} /></Link><span><MapPin size={15} /> 14 Cedar Lane, Portland, OR</span></div><div className="visit-doodle" aria-hidden="true">☕</div></section>
      <Newsletter />
    </>
  )
}
