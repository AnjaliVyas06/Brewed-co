import { ArrowUpRight, Camera, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand footer-logo" to="/"><span className="brand-icon">b</span><span>brew<span className="brand-period">.</span></span></Link>
            <p>A neighborhood kind of coffee.<br />Made with care, served with a smile.</p>
            <a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Camera size={17} /> Follow along <ArrowUpRight size={14} /></a>
          </div>
          <div className="footer-column"><span className="footer-label">Find your way</span><Link to="/menu">The menu</Link><Link to="/about">Our story</Link><Link to="/experience">Coffee notes</Link><Link to="/contact">Get in touch</Link></div>
          <div className="footer-column"><span className="footer-label">Come say hello</span><span>14 Cedar Lane</span><span>Portland, OR 97205</span><span>Daily, 7am — 6pm</span><a href="mailto:hello@brew.coffee">hello@brew.coffee</a></div>
          <div className="footer-note"><span className="footer-label">A little note</span><p>Take a breath. Your coffee is on its way.</p><span className="footer-location"><MapPin size={15} /> Made for slow mornings</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Brew Coffee Co. Made with care.</span><span>Thoughtfully sourced. Happily poured.</span></div>
      </div>
    </footer>
  )
}
