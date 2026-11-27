import { ArrowUpRight, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product, compact = false }) {
  const { addToCart, setIsCartOpen } = useCart()
  const handleAdd = () => {
    addToCart(product)
    setIsCartOpen(true)
  }

  return (
    <article className={`product-card${compact ? ' compact' : ''}`}>
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button className="product-add" aria-label={`Add ${product.name} to bag`} onClick={handleAdd}><Plus size={19} /></button>
      </div>
      <div className="product-details">
        <div><span className="product-category">{product.category}</span><h3>{product.name}</h3></div>
        <span className="product-price">${product.price.toFixed(2)}</span>
      </div>
      {!compact && <p className="product-description">{product.description}</p>}
      {!compact && <button className="text-link product-link" onClick={handleAdd}>Add to your bag <ArrowUpRight size={15} /></button>}
    </article>
  )
}
