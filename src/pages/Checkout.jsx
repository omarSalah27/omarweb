import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CreditCard, Banknote, PackageCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatTND } from '../components/ProductCard';

export default function Checkout() {
  const { cart, placeOrder } = useApp();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ name: '', phone: '', address: '', city: '', postal: '' });
  const [shipping, setShipping] = useState('standard');
  const [payment, setPayment] = useState('D17');
  const [complete, setComplete] = useState(false);
  const [orderId, setOrderId] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = shipping === 'express' ? 25000 : subtotal >= 3000000 ? 0 : 12000;

  const confirm = () => {
    const id = `CM-${Date.now().toString().slice(-6)}`;
    placeOrder({ id, date: new Date().toLocaleDateString('fr-FR'), total: subtotal + shippingCost, status: 'En attente', payment, items: cart.map((item) => ({ id: item.id, name: item.name, quantity: item.quantity, price: item.price })) });
    setOrderId(id);
    setComplete(true);
  };

  if (!cart.length && !complete) return <main className="empty-state"><h1>Votre panier est vide</h1><Link className="button gold" to="/shop">Voir la boutique</Link></main>;
  if (complete) return <main className="success-page"><div className="success-icon"><Check /></div><span className="eyebrow">COMMANDE CONFIRMÉE</span><h1>Merci pour votre confiance</h1><p>Votre commande <b>{orderId}</b> a été enregistrée avec succès.</p><Link className="button gold" to="/account">Voir mes commandes</Link></main>;

  return (
    <main className="checkout-page">
      <div className="checkout-steps">{['Adresse', 'Livraison', 'Paiement', 'Confirmation'].map((label, index) => <div key={label} className={step >= index + 1 ? 'active' : ''}><span>{step > index + 1 ? <Check /> : index + 1}</span><b>{label}</b></div>)}</div>
      <div className="checkout-layout"><div className="checkout-card">
        {step === 1 && <><h2>Adresse de livraison</h2><div className="form-grid">{[['name','Nom complet'],['phone','Téléphone'],['address','Adresse'],['city','Ville'],['postal','Code postal']].map(([key, label]) => <label key={key} className={key === 'address' ? 'full-field' : ''}>{label}<input value={address[key]} required onChange={(event) => setAddress({ ...address, [key]: event.target.value })} /></label>)}</div><button className="button gold" onClick={() => setStep(2)} disabled={!address.name || !address.phone || !address.address}>Continuer</button></>}
        {step === 2 && <><h2>Mode de livraison</h2><div className="choice-grid"><button className={shipping === 'standard' ? 'choice active' : 'choice'} onClick={() => setShipping('standard')}><PackageCheck /><div><b>Livraison standard</b><span>2 à 4 jours ouvrés</span></div><strong>{shippingCost === 0 ? 'Gratuite' : '12,000 DT'}</strong></button><button className={shipping === 'express' ? 'choice active' : 'choice'} onClick={() => setShipping('express')}><PackageCheck /><div><b>Livraison express</b><span>24 à 48 heures</span></div><strong>25,000 DT</strong></button></div><button className="button gold" onClick={() => setStep(3)}>Continuer</button></>}
        {step === 3 && <><h2>Moyen de paiement</h2><div className="payment-grid">{['Mastercard','Visa','D17','Paiement à la livraison'].map((method) => <button key={method} className={payment === method ? 'payment-choice active' : 'payment-choice'} onClick={() => setPayment(method)}><CreditCard /><b>{method}</b></button>)}</div>{(payment === 'Visa' || payment === 'Mastercard') && <div className="form-grid card-form"><label className="full-field">Numéro de carte<input placeholder="•••• •••• •••• ••••" /></label><label>Titulaire<input /></label><label>Expiration<input placeholder="MM/AA" /></label></div>}<div className="notice"><Banknote /> Aucun paiement réel n'est effectué. Les données bancaires ne sont pas conservées.</div><button className="button gold" onClick={() => setStep(4)}>Continuer</button></>}
        {step === 4 && <><h2>Confirmer la commande</h2><div className="order-summary"><p><span>Livraison</span><b>{address.name}, {address.address}, {address.city}</b></p><p><span>Paiement</span><b>{payment}</b></p>{cart.map((item) => <p key={item.id}><span>{item.name} × {item.quantity}</span><b>{formatTND(item.price * item.quantity)}</b></p>)}</div><div className="summary-total"><span>Total à payer</span><b>{formatTND(subtotal + shippingCost)}</b></div><button className="button gold" onClick={confirm}>Confirmer la commande</button></>}
      </div><aside className="cart-summary"><h3>Votre commande</h3>{cart.map((item) => <div className="mini-line" key={item.id}><img src={item.image} alt="" /><span>{item.name}<small>× {item.quantity}</small></span><b>{formatTND(item.price * item.quantity)}</b></div>)}<hr /><div className="summary-total"><span>Total</span><b>{formatTND(subtotal + shippingCost)}</b></div></aside></div>
    </main>
  );
}
