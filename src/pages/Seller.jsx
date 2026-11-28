import { useState } from 'react';
import { LayoutDashboard, Package, PlusCircle, ShoppingBag, MessageCircle, BarChart3, Store, Settings, LogOut } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useApp } from '../context/AppContext';

export default function Seller() {
  const { products, setProducts, orders, notify, logout } = useApp();
  const [tab, setTab] = useState('dashboard');
  const sellerProducts = products.filter((product) => product.sellerId === 's3');
  const [form, setForm] = useState({ name: '', brand: '', model: '', price: '', stock: '', category: 'Hommes', description: '' });

  const publish = (event) => {
    event.preventDefault();
    if (!form.name || !form.brand || !form.price) return;
    const product = { id: Date.now(), name: form.name, brand: form.brand, model: form.model || 'Édition ClassicM', reference: `CM-${Date.now().toString().slice(-6)}`, price: Number(form.price), category: form.category, type: 'Automatique', condition: 'Neuf', color: 'Noir', stock: Number(form.stock || 1), rating: 5, reviews: 0, seller: 'Swiss Heritage', sellerId: 's3', badge: 'Nouveau', views: 0, sales: 0, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a47?auto=format&fit=crop&w=900&q=86', description: form.description || 'Nouvelle montre publiée sur ClassicM.' };
    setProducts((items) => [product, ...items]);
    setForm({ name: '', brand: '', model: '', price: '', stock: '', category: 'Hommes', description: '' });
    notify('Produit publié avec succès');
    setTab('products');
  };
  const remove = (id) => { if (window.confirm('Supprimer ce produit ?')) setProducts((items) => items.filter((item) => item.id !== id)); };

  const nav = [['dashboard','Dashboard',LayoutDashboard],['products','Mes produits',Package],['add','Ajouter',PlusCircle],['orders','Commandes',ShoppingBag],['messages','Messages',MessageCircle],['stats','Statistiques',BarChart3],['profile','Profil boutique',Store],['settings','Paramètres',Settings]];
  const chartData = [{name:'Jan',sales:18,revenue:42},{name:'Fév',sales:24,revenue:58},{name:'Mar',sales:21,revenue:51},{name:'Avr',sales:32,revenue:76},{name:'Mai',sales:38,revenue:84},{name:'Jun',sales:46,revenue:112}];

  return (
    <main className="seller-layout"><aside className="seller-sidebar"><div className="seller-brand"><div>S</div><span><b>Swiss Heritage</b><small>Boutique vérifiée</small></span></div><nav>{nav.map(([key,label,Icon]) => <button key={key} className={tab === key ? 'active' : ''} onClick={() => setTab(key)}><Icon />{label}</button>)}</nav><button className="logout" onClick={() => { logout(); window.location.href = '/'; }}><LogOut />Déconnexion</button></aside>
      <section className="seller-content"><div className="seller-heading"><div><span className="eyebrow">ESPACE VENDEUR</span><h1>{tab === 'dashboard' ? 'Tableau de bord' : nav.find((item) => item[0] === tab)?.[1]}</h1></div><button className="button gold" onClick={() => setTab('add')}><PlusCircle /> Nouveau produit</button></div>
        {tab === 'dashboard' && <><div className="seller-stats"><div><span>Chiffre d'affaires</span><b>28 450 DT</b><small>+18% ce mois</small></div><div><span>Ventes</span><b>248</b><small>+12 cette semaine</small></div><div><span>Produits</span><b>{sellerProducts.length}</b><small>{sellerProducts.filter((item) => item.stock).length} en stock</small></div><div><span>Commandes en attente</span><b>{orders.filter((item) => item.status === 'En attente').length}</b><small>À traiter</small></div></div><div className="charts-grid"><div><h3>Ventes mensuelles</h3><ResponsiveContainer width="100%" height={250}><AreaChart data={chartData}><XAxis dataKey="name" /><YAxis /><Tooltip /><Area type="monotone" dataKey="sales" stroke="#c6a15b" fill="#dcc18a" /></AreaChart></ResponsiveContainer></div><div><h3>Produits les plus vendus</h3><ResponsiveContainer width="100%" height={250}><BarChart data={chartData}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#111111" radius={[4,4,0,0]} /></BarChart></ResponsiveContainer></div></div></>}
        {tab === 'products' && <div className="seller-products">{sellerProducts.map((product) => <article key={product.id}><img src={product.image} alt={product.name} /><div><b>{product.name}</b><span>{product.brand} · Stock: {product.stock}</span></div><strong>{product.price.toLocaleString('fr-FR')} DT</strong><button onClick={() => remove(product.id)}>Supprimer</button></article>)}</div>}
        {tab === 'add' && <form className="product-form" onSubmit={publish}><h2>Informations générales</h2><div className="form-grid"><label>Nom du produit<input value={form.name} onChange={(event) => setForm({...form,name:event.target.value})} required /></label><label>Marque<input value={form.brand} onChange={(event) => setForm({...form,brand:event.target.value})} required /></label><label>Modèle<input value={form.model} onChange={(event) => setForm({...form,model:event.target.value})} /></label><label>Catégorie<select value={form.category} onChange={(event) => setForm({...form,category:event.target.value})}><option>Hommes</option><option>Femmes</option><option>Vintage</option><option>Luxe</option><option>Automatiques</option></select></label><label>Prix (DT)<input type="number" value={form.price} onChange={(event) => setForm({...form,price:event.target.value})} required /></label><label>Stock<input type="number" value={form.stock} onChange={(event) => setForm({...form,stock:event.target.value})} /></label><label className="full-field">Description<textarea value={form.description} onChange={(event) => setForm({...form,description:event.target.value})} /></label></div><button className="button gold" type="submit">Publier mon produit</button></form>}
        {tab === 'orders' && <div className="orders-table"><div className="orders-head"><span>Commande</span><span>Client</span><span>Total</span><span>Statut</span></div>{orders.map((order) => <div className="orders-row" key={order.id}><b>{order.id}</b><span>Omar Trabelsi</span><strong>{order.total.toLocaleString('fr-FR')} DT</strong><span className="status">{order.status}</span></div>)}</div>}
        {(tab === 'messages' || tab === 'profile' || tab === 'stats' || tab === 'settings') && <div className="account-empty"><Store /><h3>{tab === 'messages' ? 'Aucun nouveau message' : tab === 'stats' ? 'Vos statistiques détaillées sont disponibles dans le tableau de bord.' : tab === 'profile' ? 'Swiss Heritage - Boutique vérifiée' : 'Paramètres enregistrés automatiquement.'}</h3></div>}
      </section>
    </main>
  );
}
