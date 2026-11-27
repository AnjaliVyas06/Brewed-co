import { ArrowUpRight, CircleCheck, Coffee, HandHeart, Leaf, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'

const values = [
  { icon: <Leaf size={20} />, title: 'Good, honest sourcing', text: 'We know the people behind our beans and believe good coffee should do good, too.' },
  { icon: <HandHeart size={20} />, title: 'Care in every detail', text: 'From the first hello to the last sip, we make the little things matter.' },
  { icon: <Sparkles size={20} />, title: 'Room for everyone', text: 'A good café is a shared space. There’s always a seat, and there’s always time.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero about-hero">
        <div className="container page-hero-content"><span className="eyebrow">A little about us</span><h1>A place to pause.<br /><em>A reason to stay.</em></h1><p>Brew began with one simple thought: what if your neighborhood coffee shop felt a little more like your favorite place?</p></div>
        <div className="page-hero-photo"><img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1800&q=85" alt="Sunlit tables in a welcoming neighborhood café" /></div>
      </section>
      <section className="section story-section container">
        <div className="story-label"><span className="eyebrow">The beginning</span><span className="story-year">A small idea, 2018</span></div>
        <div className="story-copy"><h2>It started with a <em>slow morning.</em></h2><p>Our founder, Sam, had spent years rushing through coffee on the way to somewhere else. One rainy Portland morning, tucked into a tiny café with nowhere to be, something clicked. Coffee wasn’t just the thing that woke you up. It was an invitation to slow down.</p><p>So we made a place for that feeling. A little neighborhood café with thoughtfully sourced beans, a familiar face behind the counter, and a chair you could stay in all morning. That was the beginning of Brew.</p><Link className="text-link" to="/menu">Meet your next favorite cup <ArrowUpRight size={15} /></Link></div>
        <div className="story-image"><img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1100&q=85" alt="Barista preparing espresso by hand" loading="lazy" /><span>Good things take the time they take.</span></div>
      </section>
      <section className="process-section">
        <div className="container process-layout"><div className="process-image"><img src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=85" alt="Carefully poured fresh coffee" loading="lazy" /><span className="image-note">From the first pour to the final sip</span></div><div className="process-copy"><SectionHeading eyebrow="From farm to favorite mug" title={<>A little more<br /><em>thought goes in.</em></>} description="Coffee has a long way to travel before it reaches your hands. We think the journey deserves a little care." /><div className="process-steps"><div><span>01</span><p><strong>We start with good people.</strong> Partnering with growers who nurture the land and their communities.</p></div><div><span>02</span><p><strong>We roast in small batches.</strong> Bringing out what makes every origin feel like its own little story.</p></div><div><span>03</span><p><strong>We make it just for you.</strong> Thoughtful hands, a tuned-in palate, and never an empty cup.</p></div></div></div></div>
      </section>
      <section className="section values-section container"><SectionHeading eyebrow="The things we come back to" title={<>Our kind of <em>good.</em></>} centered /><div className="about-values">{values.map((value) => <article key={value.title} className="about-value"><span className="about-value-icon">{value.icon}</span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div></section>
      <section className="about-end container"><div className="about-end-icon"><Coffee size={23} /></div><div><span className="eyebrow">Pull up a chair</span><h2>We saved you <em>a seat.</em></h2></div><Link className="button button-dark" to="/contact">Come visit <ArrowUpRight size={15} /></Link><CircleCheck className="about-check" size={22} /></section>
    </>
  )
}
