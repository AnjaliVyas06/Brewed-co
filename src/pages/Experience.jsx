import { useState } from 'react'
import { ArrowRight, Blend, Droplets, Flame, Wind } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const coffees = [
  { id: 'bright', name: 'Bright & sunny', notes: 'Citrus · stone fruit · honey', description: 'Light, lively, and full of little surprises. Think orange blossom, ripe peach, and the kind of finish that makes you smile.', origin: 'Ethiopia · washed process', method: 'Pour over', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=1200&q=85', icon: <Wind size={17} /> },
  { id: 'cozy', name: 'Soft & cozy', notes: 'Milk chocolate · almond · caramel', description: 'The familiar one you come back to. Rounded sweetness, a little nuttiness, and a smooth finish that feels like your favorite sweater.', origin: 'Colombia · honey process', method: 'Espresso', image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=1200&q=85', icon: <Flame size={17} /> },
  { id: 'bold', name: 'Deep & bold', notes: 'Cocoa · molasses · toasted spice', description: 'A slow, satisfying cup with a little weight to it. Deep chocolate and warm spice keep you company all the way to the last sip.', origin: 'Guatemala · natural process', method: 'French press', image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85', icon: <Blend size={17} /> },
]

const methods = [
  { icon: <Droplets size={20} />, name: 'Pour over', time: '3–4 min', text: 'A slow, steady pour brings out a coffee’s brighter, more delicate side.' },
  { icon: <Flame size={20} />, name: 'Espresso', time: '30 sec', text: 'Pressure, precision, and a little magic. Concentrated and beautifully balanced.' },
  { icon: <Wind size={20} />, name: 'French press', time: '4 min', text: 'Immersion brewing keeps things rich and full-bodied, with nothing held back.' },
]

export default function Experience() {
  const [selectedId, setSelectedId] = useState(coffees[0].id)
  const selected = coffees.find((coffee) => coffee.id === selectedId)

  return (
    <>
      <section className="experience-hero"><div className="container"><span className="eyebrow">A little coffee curiosity</span><h1>Get to know<br /><em>your cup.</em></h1><p>There’s a whole world in every bean. Let’s find the flavors, rituals, and little details that make coffee yours.</p><a href="#coffee-selector" className="button button-cream">Start exploring <ArrowRight size={16} /></a></div><span className="experience-hero-mark" aria-hidden="true">B.</span></section>
      <section className="section coffee-selector-section container" id="coffee-selector">
        <SectionHeading eyebrow="First, what sounds good?" title={<>Pick a feeling.<br /><em>Find your flavor.</em></>} description="No tasting notes homework, promise. Just choose what sounds like you today." />
        <div className="coffee-selector">
          <div className="coffee-options" role="tablist" aria-label="Choose a coffee flavor">
            {coffees.map((coffee) => <button key={coffee.id} role="tab" aria-selected={selectedId === coffee.id} className={selectedId === coffee.id ? 'selected' : ''} onClick={() => setSelectedId(coffee.id)}><span className="option-icon">{coffee.icon}</span><span><strong>{coffee.name}</strong><small>{coffee.notes}</small></span><ArrowRight size={17} /></button>)}
            <div className="selector-fact"><span className="eyebrow">A little coffee fact</span><p>Coffee beans are actually seeds from a fruit called a coffee cherry. We’ll let that sink in over a cup.</p></div>
          </div>
          <div className="coffee-result" role="tabpanel">
            <img key={selected.image} src={selected.image} alt={`${selected.name} coffee style`} />
            <div className="coffee-result-caption"><span className="eyebrow">Your kind of cup</span><h3>{selected.name}</h3><div className="flavor-tags">{selected.notes.split(' · ').map((note) => <span key={note}>{note}</span>)}</div><p>{selected.description}</p><div className="coffee-meta"><span><small>Lovely from</small>{selected.origin}</span><span><small>Try it as</small>{selected.method}</span></div></div>
          </div>
        </div>
      </section>
      <section className="brewing-section"><div className="container"><SectionHeading eyebrow="A few ways to make it yours" title={<>The method makes<br /><em>the moment.</em></>} description="Same bean, different little rituals. Here are a few ways to get to know your coffee." /><div className="brewing-grid">{methods.map((method, index) => <article className="brewing-card" key={method.name}><span className="brewing-number">0{index + 1}</span><span className="brewing-icon">{method.icon}</span><span className="brewing-time">{method.time}</span><h3>{method.name}</h3><p>{method.text}</p></article>)}</div></div></section>
      <section className="coffee-fact container"><div className="fact-mark">“</div><div><span className="eyebrow">Take this with you</span><h2>There’s no wrong way<br />to <em>love your coffee.</em></h2><p>That’s not just a fun fact. It’s a Brew fact.</p></div><span className="fact-stamp">GOOD<br />TO KNOW</span></section>
    </>
  )
}
