import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function CartDrawer() {
  const { items, total, isCartOpen, setIsCartOpen, changeQuantity, removeFromCart } = useCart()
  const [checkoutNotice, setCheckoutNotice] = useState(false)

  useEffect(() => {
    if (!isCartOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsCartOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('drawer-open')
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('drawer-open')
    }
  }, [isCartOpen, setIsCartOpen])

  useEffect(() => {
    if (!isCartOpen) setCheckoutNotice(false)
  }, [isCartOpen])

  if (!isCartOpen) return null

  return (
    <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsCartOpen(false) }}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-heading"><div><span className="eyebrow">Your little coffee break</span><h2 id="cart-title">Your bag <span>({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h2></div><button className="icon-button" onClick={() => setIsCartOpen(false)} aria-label="Close bag"><X size={21} /></button></div>
        {items.length === 0 ? (
          <div className="empty-cart"><span className="empty-cart-icon"><ShoppingBag size={24} /></span><h3>Nothing brewing just yet.</h3><p>There’s always room for a little coffee.</p><Link className="button button-dark" to="/menu" onClick={() => setIsCartOpen(false)}>Explore the menu</Link></div>
        ) : (
          <>
            <div className="cart-items">{items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt="" />
                <div className="cart-item-info"><span>{item.category}</span><h3>{item.name}</h3><strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  <div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => changeQuantity(item.id, -1)}><Minus size={13} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => changeQuantity(item.id, 1)}><Plus size={13} /></button></div>
                </div>
                <button className="remove-item" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button>
              </article>
            ))}</div>
            <div className="cart-summary"><div className="subtotal"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><p>Made fresh, just for you. Taxes calculated at the counter.</p>{checkoutNotice && <p className="checkout-notice" role="status">Online checkout isn’t available here yet. Bring your bag to 14 Cedar Lane and we’ll make it fresh.</p>}<button className="button button-dark checkout-button" onClick={() => checkoutNotice ? setIsCartOpen(false) : setCheckoutNotice(true)}>{checkoutNotice ? 'Got it, keep browsing' : <>Place pickup order <span>·</span> ${total.toFixed(2)}</>}</button></div>
          </>
        )}
      </aside>
    </div>
  )
}
