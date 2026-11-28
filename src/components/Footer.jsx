import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div><Link className="brand footer-brand" to="/"><span>C</span>CLASSICM</Link><p>Le temps n'a pas d'âge. Découvrez des montres classiques sélectionnées avec exigence.</p></div>
        <div><h4>Découvrir</h4><Link to="/shop">Boutique</Link><Link to="/shop?category=Vintage">Vintage</Link><Link to="/shop?category=Luxe">Collections</Link></div>
        <div><h4>Service client</h4><Link to="/account">Mes commandes</Link><Link to="/account">Livraison</Link><Link to="/account">Nous contacter</Link></div>
        <div><h4>À propos</h4><Link to="/seller">Devenir vendeur</Link><span>À propos</span><span>Mentions légales</span></div>
      </div>
      <div className="footer-bottom">© 2026 ClassicM. Tous droits réservés.</div>
    </footer>
  );
}
