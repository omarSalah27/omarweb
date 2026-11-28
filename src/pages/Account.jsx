import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Heart, MessageCircle, User, MapPin, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatTND } from '../components/ProductCard';

export default function Account() {
  const { user, orders, wishlist, cart, notify } = useApp();
  const [tab, setTab] = useState('dashboard');
  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar"><div className="profile-avatar">{(user?.name || 'Client').charAt(0)}</div><b>{user?.name || 'Client'}</b><span>Compte ClassicM</span><nav>{[['dashboard','Tableau de bord',Package],['orders','Mes commandes',ShoppingBag],['wishlist','Mes favoris',Heart],['profile','Mon profil',User]].map(([key,label,Icon]) => <button key={key} className={tab === key ? 'active' : ''} onClick={() => setTab(key)}><Icon />{label}</button>)}</nav></aside>
      <section className="dashboard-content"><span className="eyebrow">ESPACE CLIENT</span><h1>{tab === 'dashboard' ? `Bonjour, ${user?.name?.split(' ')[0] || 'cher client'}` : tab === 'orders' ? 'Mes commandes' : tab === 'wishlist' ? 'Mes favoris' : 'Mon profil'}</h1>
        {tab === 'dashboard' && <><div className="stat-grid"><div><Package /><b>{orders.length}</b><span>Commandes</span></div><div><ShoppingBag /><b>{cart.length}</b><span>Dans le panier</span></div><div><Heart /><b>{wishlist.length}</b><span>Favoris</span></div><div><MessageCircle /><b>2</b><span>Messages</span></div></div><h2>Dernières commandes</h2><OrdersTable orders={orders} /></>}
        {tab === 'orders' && <OrdersTable orders={orders} />}
        {tab === 'wishlist' && <div className="account-empty"><Heart /><h3>{wishlist.length ? `${wishlist.length} montre(s) en favoris` : 'Votre liste est vide'}</h3><Link className="button gold" to="/shop">Explorer</Link></div>}
        {tab === 'profile' && <div className="profile-form"><label>Nom complet<input defaultValue={user?.name || ''} /></label><label>Email<input defaultValue={user?.email || ''} /></label><label>Téléphone<input placeholder="+216" /></label><label className="full-field"><MapPin /> Adresse de livraison<textarea /></label><button className="button gold" onClick={() => notify('Profil enregistré')}>Enregistrer</button></div>}
      </section>
    </main>
  );
}

function OrdersTable({ orders }) {
  return <div className="orders-table"><div className="orders-head"><span>Commande</span><span>Date</span><span>Paiement</span><span>Total</span><span>Statut</span></div>{orders.map((order) => <div className="orders-row" key={order.id}><b>{order.id}</b><span>{order.date}</span><span>{order.payment}</span><strong>{formatTND(order.total)}</strong><span className="status">{order.status}</span></div>)}</div>;
}
