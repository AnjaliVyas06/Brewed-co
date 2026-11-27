import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Coffee, Menu as MenuIcon, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'Our story' },
  { to: '/menu', label: 'The menu' },
  { to: '/experience', label: 'Coffee notes' },
  { to: '/contact', label: 'Visit us' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { itemCount, setIsCartOpen } = useCart()

  const closeMenu = () => setMobileOpen(false)

  return (
    <header className="site-header">
      <div className="announcement"><span>Good coffee, good company.</span><span className="announcement-hours">Open daily · 7am — 6pm</span></div>
      <nav className="navbar container" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Brew home">
          <span className="brand-icon"><Coffee size={20} strokeWidth={1.8} /></span>
          <span>brew<span className="brand-period">.</span></span>
        </Link>
        <div className={`nav-links${mobileOpen ? ' open' : ''}`}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
          <button className="mobile-cart-link" onClick={() => { setIsCartOpen(true); closeMenu() }}>
            Your bag <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="nav-actions">
          <button className="cart-button" onClick={() => setIsCartOpen(true)} aria-label={`Open bag, ${itemCount} items`}>
            <ShoppingBag size={19} strokeWidth={1.7} /><span>Bag</span><span className="cart-count">{itemCount}</span>
          </button>
          <Link className="nav-cta" to="/menu">Find your cup <ArrowUpRight size={15} /></Link>
          <button className="menu-toggle" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={23} /> : <MenuIcon size={23} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
