import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const formatTND = (value) => `${new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 }).format(value)} DT`;

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const liked = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <Link className="product-image" to={`/product/${product.id}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <button className={liked ? 'heart liked' : 'heart'} onClick={() => toggleWishlist(product.id)} aria-label="Favori"><Heart fill={liked ? 'currentColor' : 'none'} /></button>
      <div className="product-info">
        <div className="brand-name">{product.brand}</div>
        <Link className="product-name" to={`/product/${product.id}`}>{product.name}</Link>
        <div className="rating"><Star fill="currentColor" /> <b>{product.rating}</b> <span>({product.reviews})</span></div>
        <div className="price-row">
          <div><strong>{formatTND(product.price)}</strong>{product.oldPrice && <del>{formatTND(product.oldPrice)}</del>}</div>
          <button className="add-button" onClick={() => addToCart(product)} disabled={product.stock === 0} aria-label="Ajouter au panier"><ShoppingBag /></button>
        </div>
        <div className="seller-name">par {product.seller}</div>
      </div>
    </article>
  );
}
