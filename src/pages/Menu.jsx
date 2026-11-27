import { useMemo, useState } from 'react'
import { ArrowDown, Coffee } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories, products } from '../data/products.js'
import SectionHeading from '../components/SectionHeading.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const filteredProducts = useMemo(() => activeCategory === 'All' ? products : products.filter((product) => product.category === activeCategory), [activeCategory])

  return (
    <>
      <section className="menu-hero">
        <div className="menu-hero-content container"><div><span className="eyebrow">Made for your kind of day</span><h1>Something good<br /><em>is brewing.</em></h1><p>Classic comforts, new little favorites, and the good stuff in between. Made fresh, just how you like it.</p><a className="menu-jump" href="#menu-list">Meet the menu <ArrowDown size={15} /></a></div><div className="menu-hero-image"><img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85" alt="A cozy corner of the Brew café" /><div className="menu-image-note"><Coffee size={16} /><span>Good mornings<br />start somewhere.</span></div></div></div>
      </section>
      <section className="menu-list-section container" id="menu-list">
        <div className="menu-heading-row"><SectionHeading eyebrow="A little something for everyone" title={<>The Brew <em>menu.</em></>} description="All the familiar favorites, plus a few worth slowing down for." /><span className="menu-season-note">Made fresh, all day <span>·</span> All prices in USD</span></div>
        <div className="category-filters" role="group" aria-label="Filter menu by category">{categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category}>{category}</button>)}</div>
        <div className="product-grid menu-products">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        {filteredProducts.length === 0 && <p className="empty-filter">No drinks in this category just yet. Check back soon.</p>}
        <div className="menu-footnote"><span><Coffee size={16} /> Made with love, and really good coffee</span><span>Milk alternatives available · Just ask us</span></div>
      </section>
      <section className="menu-bottom-cta"><div className="container"><span className="eyebrow">There’s more to the story</span><h2>Not sure what you’re <em>in the mood for?</em></h2><p>Tell us the feeling, we’ll find the coffee.</p><Link to="/experience" className="button button-cream">Find your coffee <span>→</span></Link></div></section>
    </>
  )
}
