import { ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const { products } = useApp();
  const popular = [...products].sort((a, b) => b.sales - a.sales).slice(0, 8);
  const latest = [...products].sort((a, b) => b.id - a.id).slice(0, 4);
  const categoryImages = [
    '1524805444758-089113d48a6d','1524592094714-0f0654e20314','1548171915-e79a380a2a4b','1539874754764-5a96559165b0',
    '1508057198894-247b23fe5ade','1523170335258-f5ed11844a47','1526045431048-f857369baa09','1495856458515-0637185db551',
  ];

  return (
    <main>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow">COLLECTION 2026</span>
          <h1>TIMELESS<br /><em>ELEGANCE</em></h1>
          <p>Découvrez des montres classiques conçues pour traverser les générations.</p>
          <div className="hero-actions"><Link className="button gold" to="/shop">Découvrir la collection <ArrowRight /></Link><Link className="button ghost" to="/seller">Vendre sur ClassicM</Link></div>
        </div>
      </section>

      <section className="trust-strip">
        <div><ShieldCheck /><span><b>Paiement sécurisé</b><small>Transactions protégées</small></span></div>
        <div><Truck /><span><b>Livraison partout en Tunisie</b><small>Suivi disponible</small></span></div>
        <div><RefreshCw /><span><b>Retours sous 14 jours</b><small>Achat en toute confiance</small></span></div>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">EXPLOREZ</span><h2>Nos catégories</h2></div><Link to="/shop">Voir tout <ArrowRight /></Link></div>
        <div className="category-grid">{categories.map((category, index) => (
          <Link className="category-card" key={category} to={`/shop?category=${encodeURIComponent(category)}`}>
            <img src={`https://images.unsplash.com/photo-${categoryImages[index]}?auto=format&fit=crop&w=500&q=82`} alt={category} />
            <span>{category}</span>
          </Link>
        ))}</div>
      </section>

      <section className="section warm">
        <div className="section-heading"><div><span className="eyebrow">LES FAVORIS</span><h2>Produits populaires</h2></div><Link to="/shop">Toute la boutique <ArrowRight /></Link></div>
        <div className="product-grid">{popular.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="promo-banner">
        <div><span className="eyebrow">COLLECTION VINTAGE</span><h2>L'histoire au poignet</h2><p>Des pièces sélectionnées pour leur caractère, leur authenticité et leur héritage.</p><Link className="button light" to="/shop?category=Vintage">Explorer le vintage</Link></div>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">ARRIVAGES</span><h2>Les nouveautés</h2></div></div>
        <div className="product-grid">{latest.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="seller-banner"><div><span>CLASSICM SELLER</span><h2>Développez votre boutique horlogère</h2><p>Rejoignez une communauté de passionnés et présentez vos montres à toute la Tunisie.</p></div><Link className="button gold" to="/seller">Devenir vendeur <ArrowRight /></Link></section>

      <section className="newsletter"><div><span className="eyebrow">NEWSLETTER</span><h2>Le temps est précieux.</h2><p>Recevez nos nouveautés, éditions limitées et conseils horlogers.</p></div><form onSubmit={(event) => event.preventDefault()}><input type="email" required placeholder="Votre adresse email" /><button>Je m'abonne</button></form></section>
    </main>
  );
}
