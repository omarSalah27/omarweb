import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { products, wishlist } = useApp();
  const items = products.filter((product) => wishlist.includes(product.id));
  return <main className="section"><div className="section-heading"><div><span className="eyebrow">MES FAVORIS</span><h1>Ma wishlist</h1></div></div>{items.length ? <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><Heart /><h2>Aucune montre dans vos favoris</h2><Link className="button gold" to="/shop">Découvrir</Link></div>}</main>;
}
