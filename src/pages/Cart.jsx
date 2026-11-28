import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatTND } from '../components/ProductCard';

export default function Cart() {
  const { cart, updateCart, removeFromCart } = useApp();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cart.length ? (subtotal >= 3000000 ? 0 : 12000) : 0;

  if (!cart.length) return <main className="empty-state cart-empty"><h1>Votre panier est vide</h1><p>Découvrez notre sélection de montres classiques.</p><Link className="button gold" to="/shop">Découvrir la boutique <ArrowRight /></Link></main>;

  return (
    <main className="cart-page">
      <div className="shop-header"><div><span className="eyebrow">VOTRE SELECTION</span><h1>Mon panier</h1></div></div>
      <div className="cart-layout">
        <div className="cart-items">{cart.map((item) => (
          <article className="cart-item" key={item.id}><Link to={`/product/${item.id}`}><img src={item.image} alt={item.name} /></Link><div className="cart-item-info"><span>{item.brand}</span><Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link><small>Vendu par {item.seller}</small></div><div className="cart-quantity"><button onClick={() => updateCart(item.id, item.quantity - 1)}><Minus /></button><b>{item.quantity}</b><button onClick={() => updateCart(item.id, item.quantity + 1)}><Plus /></button></div><strong>{formatTND(item.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)} aria-label="Supprimer"><Trash2 /></button></article>
        ))}</div>
        <aside className="cart-summary"><h3>Récapitulatif</h3><div><span>Sous-total</span><b>{formatTND(subtotal)}</b></div><div><span>Livraison</span><b>{shipping ? formatTND(shipping) : 'Gratuite'}</b></div><hr /><div className="summary-total"><span>Total</span><b>{formatTND(subtotal + shipping)}</b></div>{subtotal < 3000000 && <p className="free-shipping">Plus que {formatTND(3000000 - subtotal)} pour la livraison gratuite.</p>}<Link className="button gold full" to="/checkout">Passer la commande <ArrowRight /></Link></aside>
      </div>
    </main>
  );
}
