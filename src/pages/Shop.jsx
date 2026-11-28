import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const { products } = useApp();
  const [params] = useSearchParams();
  const [filters, setFilters] = useState({
    category: params.get('category') || '',
    brand: '',
    condition: '',
    max: 20000000,
    sort: 'popular',
  });
  const [showFilters, setShowFilters] = useState(false);
  const query = (params.get('q') || '').toLowerCase();

  const filtered = useMemo(() => {
    let list = products.filter((product) => (!query || `${product.name} ${product.brand} ${product.model} ${product.seller}`.toLowerCase().includes(query))
      && (!filters.category || product.category === filters.category)
      && (!filters.brand || product.brand === filters.brand)
      && (!filters.condition || product.condition === filters.condition)
      && product.price <= Number(filters.max));
    if (filters.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (filters.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (filters.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (filters.sort === 'new') list = [...list].sort((a, b) => b.id - a.id);
    return list;
  }, [products, query, filters]);
  const brands = [...new Set(products.map((product) => product.brand))];

  return (
    <main className="shop-page">
      <div className="shop-header"><div><span className="eyebrow">BOUTIQUE CLASSICM</span><h1>{query ? `Résultats pour "${params.get('q')}"` : 'Toutes les montres'}</h1></div><button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal /> Filtres</button></div>
      <div className="shop-layout">
        <aside className={showFilters ? 'filters open' : 'filters'}>
          <h3>Filtres</h3>
          <label>Catégorie<select value={filters.category} onChange={(event) => setFilters({ ...filters, category: event.target.value })}><option value="">Toutes</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label>Marque<select value={filters.brand} onChange={(event) => setFilters({ ...filters, brand: event.target.value })}><option value="">Toutes</option>{brands.map((brand) => <option key={brand}>{brand}</option>)}</select></label>
          <label>État<select value={filters.condition} onChange={(event) => setFilters({ ...filters, condition: event.target.value })}><option value="">Tous</option><option>Neuf</option><option>Occasion</option><option>Vintage</option></select></label>
          <label>Prix maximum <strong>{Number(filters.max).toLocaleString('fr-FR')} DT</strong><input type="range" min="500000" max="20000000" step="100000" value={filters.max} onChange={(event) => setFilters({ ...filters, max: event.target.value })} /></label>
          <button className="clear-button" onClick={() => setFilters({ category: '', brand: '', condition: '', max: 20000000, sort: 'popular' })}>Réinitialiser</button>
        </aside>
        <div className="shop-content">
          <div className="shop-toolbar"><span>{filtered.length} produits</span><select value={filters.sort} onChange={(event) => setFilters({ ...filters, sort: event.target.value })}><option value="popular">Meilleures ventes</option><option value="low">Prix croissant</option><option value="high">Prix décroissant</option><option value="new">Nouveautés</option><option value="rating">Meilleures évaluations</option></select></div>
          {filtered.length ? <div className="product-grid shop-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>Aucune montre trouvée</h2><p>Modifiez vos filtres pour élargir votre recherche.</p></div>}
        </div>
      </div>
    </main>
  );
}
