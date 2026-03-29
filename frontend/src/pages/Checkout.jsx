import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { loadStripe } from '@stripe/stripe-js';
import { 
  Elements, 
  CardElement, 
  useStripe, 
  useElements 
} from '@stripe/react-stripe-js';
import { ShieldCheck, MapPin, CreditCard, CheckCircle, Loader2 } from 'lucide-react';

// Replace with your Stripe Public Key
const stripePromise = loadStripe('pk_test_placeholder');

const CheckoutForm = ({ cartItems, cartTotal, shippingAddress }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const { clearCart } = useCart();
  const navigate = useNavigate();
  
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);

    if (!stripe || !elements) return;

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      
      // 1. Create Payment Intent
      const { data: { clientSecret } } = await axios.post('/api/orders/create-payment-intent', { 
        amount: cartTotal 
      }, config);

      // 2. Confirm Payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: { name: user.name },
        },
      });

      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
      } else {
        if (result.paymentIntent.status === 'succeeded') {
          // 3. Create Order in Database
          const orderData = {
            orderItems: cartItems,
            shippingAddress,
            paymentMethod: 'Stripe',
            itemsPrice: cartTotal,
            totalPrice: cartTotal,
            paymentResult: {
              id: result.paymentIntent.id,
              status: result.paymentIntent.status,
              update_time: new Date().toISOString(),
              email_address: user.email,
            }
          };

          await axios.post('/api/orders', orderData, config);
          setSucceeded(true);
          setProcessing(false);
          clearCart();
          setTimeout(() => navigate('/'), 3000);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setProcessing(false);
    }
  };

  if (succeeded) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <CheckCircle size={80} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Payment Successful!</h2>
        <p style={{ color: 'var(--text-muted)' }}>Thank you for supporting our artisans. Redirecting to home...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '2rem' }}>
        <CardElement options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#fff',
              '::placeholder': { color: '#94a3b8' },
            },
            invalid: { color: '#ef4444' },
          },
        }} />
      </div>
      
      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}
      
      <button 
        className="btn btn-primary" 
        style={{ width: '100%', padding: '1rem' }} 
        disabled={processing || !stripe}
      >
        {processing ? <Loader2 className="animate-spin" /> : `Pay $${cartTotal.toFixed(2)}`}
      </button>
    </form>
  );
};

const Checkout = () => {
  const { cartItems, cartTotal } = useCart();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    if (cartItems.length === 0) navigate('/cart');
  }, [cartItems, navigate]);

  return (
    <div className="container" style={{ paddingBottom: '5rem', maxWidth: '900px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '4rem' }}>
        <div style={{ textAlign: 'center', color: step >= 1 ? 'var(--primary)' : 'var(--text-muted)' }}>
          <div style={{ 
            width: '40px', height: '40px', borderRadius: '50%', border: '2px solid', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem',
            background: step > 1 ? 'var(--primary)' : 'transparent', color: step > 1 ? 'white' : 'inherit'
          }}>{step > 1 ? '✓' : '1'}</div>
          <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Shipping</span>
        </div>
        <div style={{ width: '100px', height: '2px', background: 'var(--glass-border)', marginTop: '20px' }}></div>
        <div style={{ textAlign: 'center', color: step >= 2 ? 'var(--primary)' : 'var(--text-muted)' }}>
          <div style={{ 
            width: '40px', height: '40px', borderRadius: '50%', border: '2px solid', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem',
            background: step > 2 ? 'var(--primary)' : 'transparent', color: step > 2 ? 'white' : 'inherit'
          }}>{step > 2 ? '✓' : '2'}</div>
          <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Payment</span>
        </div>
      </div>

      <div className="glass" style={{ padding: '3rem' }}>
        {step === 1 ? (
          <div>
            <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <MapPin style={{ color: 'var(--primary)' }} /> Shipping Address
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
              <div className="input-group">
                <label>Street Address</label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required placeholder="123 Artisan Ln" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label>City</label>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required placeholder="Maker Town" />
                </div>
                <div className="input-group">
                  <label>Postal Code</label>
                  <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required placeholder="123456" />
                </div>
              </div>
              <div className="input-group" style={{ marginBottom: '2.5rem' }}>
                <label>Country</label>
                <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} required placeholder="Craftland" />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                Continue to Payment
              </button>
            </form>
          </div>
        ) : (
          <div>
            <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <CreditCard style={{ color: 'var(--primary)' }} /> Secure Payment
            </h2>
            <div className="glass" style={{ padding: '1.5rem', marginBottom: '2rem', background: 'rgba(255,255,255,0.02)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                 <span style={{ color: 'var(--text-muted)' }}>Order Total:</span>
                 <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>${cartTotal.toFixed(2)}</span>
               </div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.8rem' }}>
                 <ShieldCheck size={14} /> Encrypted by Stripe
               </div>
            </div>
            
            <Elements stripe={stripePromise}>
              <CheckoutForm 
                cartItems={cartItems} 
                cartTotal={cartTotal} 
                shippingAddress={{ address, city, postalCode, country }} 
              />
            </Elements>
            
            <button onClick={() => setStep(1)} style={{ background: 'transparent', color: 'var(--text-muted)', marginTop: '2rem', width: '100%' }}>
              Back to Shipping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
