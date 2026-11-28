import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, MessageCircle, Share2, ShieldCheck, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatTND } from '../components/ProductCard';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const { products, addToCart, wishlist, toggleWishlist, notify } = useApp();
  const product = products.find((item) => item.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  if (!product) return <main className="empty-state"><h1>Produit introuvable</h1><Link className="button gold" to="/shop">Retour à la boutique</Link></main>;

  const addQuantity = () => {
    for (let index = 0; index < quantity; index += 1) addToCart(product);
  };
  const similar = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <main className="detail-page">
      <div className="breadcrumb"><Link to="/">Accueil</Link> / <Link to="/shop">Boutique</Link> / {product.name}</div>
      <section className="detail-layout">
        <div className="gallery"><div className="main-image"><span className="product-badge">{product.badge || 'Sélection ClassicM'}</span><img src={product.image} alt={product.name} /></div><div className="thumbs"><img src={product.image} alt="" /><img src={product.image} alt="" /><img src={product.image} alt="" /></div></div>
        <div className="detail-info">
          <span className="brand-name">{product.brand}</span><h1>{product.name}</h1><div className="detail-rating">★ {product.rating} <span>{product.reviews} avis</span></div>
          <div className="detail-price"><strong>{formatTND(product.price)}</strong>{product.oldPrice && <del>{formatTND(product.oldPrice)}</del>}</div>
          <div className="stock-line"><span className={product.stock ? 'in-stock' : 'out-stock'} />{product.stock ? `En stock - ${product.stock} disponibles` : 'Rupture de stock'}</div>
          <p className="detail-description">{product.description}</p>
          <div className="quantity-row"><span>Quantité</span><div><button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><b>{quantity}</b><button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button></div></div>
          <div className="detail-actions"><button className="button gold" onClick={addQuantity} disabled={!product.stock}><ShoppingBag /> Ajouter au panier</button><button className="button dark" onClick={() => { addQuantity(); window.location.href = '/checkout'; }}>Acheter maintenant</button></div>
          <div className="detail-small-actions"><button onClick={() => toggleWishlist(product.id)}><Heart fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /> Favoris</button><button onClick={() => { navigator.clipboard?.writeText(window.location.href); notify('Lien du produit copié'); }}><Share2 /> Partager</button><button><MessageCircle /> Contacter le vendeur</button></div>
          <div className="service-box"><div><Truck /><span><b>Livraison</b><small>Partout en Tunisie</small></span></div><div><ShieldCheck /><span><b>Garantie</b><small>Authenticité contrôlée</small></span></div></div>
        </div>
      </section>
      <section className="spec-section"><h2>Caractéristiques</h2><div className="spec-grid">
        {[['Marque', product.brand], ['Modèle', product.model], ['Référence', product.reference], ['Mouvement', product.type], ['État', product.condition], ['Couleur du cadran', product.color], ['Vendeur', product.seller]].map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}
      </div></section>
      {similar.length > 0 && <section className="section"><div className="section-heading"><div><span className="eyebrow">VOUS AIMEREZ AUSSI</span><h2>Produits similaires</h2></div></div><div className="product-grid">{similar.map((item) => <ProductCard key={item.id} item={item} product={item} />)}</div></section>}
    </main>
  );
}
