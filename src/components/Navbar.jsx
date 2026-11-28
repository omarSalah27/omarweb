import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, User, Search, Menu, X, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { cart, wishlist, user, logout } = useApp();

  const search = (event) => {
    event.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-main">
        <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        <Link className="brand" to="/"><span>C</span>CLASSICM</Link>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <Link to="/" onClick={() => setOpen(false)}>Accueil</Link>
          <Link to="/shop" onClick={() => setOpen(false)}>Boutique</Link>
          <Link to="/shop?category=Vintage" onClick={() => setOpen(false)}>Vintage</Link>
          <Link to="/shop?category=Luxe" onClick={() => setOpen(false)}>Collections</Link>
          <Link to="/seller" onClick={() => setOpen(false)}>Devenir vendeur</Link>
        </nav>
        <div className="nav-actions">
          <Link className="nav-icon" to="/wishlist" aria-label="Favoris"><Heart /><b>{wishlist.length}</b></Link>
          <Link className="nav-icon" to="/cart" aria-label="Panier"><ShoppingBag /><b>{cart.reduce((sum, item) => sum + item.quantity, 0)}</b></Link>
          {user ? (
            <div className="user-menu">
              <Link className="nav-icon" to={user.role === 'seller' ? '/seller' : '/account'}><User /><b className="text-badge">{user.name.split(' ')[0]}</b></Link>
              <button className="icon-button" onClick={logout} title="Déconnexion"><LogOut /></button>
            </div>
          ) : <Link className="login-link" to="/login">Connexion</Link>}
        </div>
      </div>
      <form className="search-bar" onSubmit={search}>
        <Search />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher une marque, un modèle ou une montre..." />
        <button type="submit">Rechercher</button>
      </form>
    </header>
  );
}
