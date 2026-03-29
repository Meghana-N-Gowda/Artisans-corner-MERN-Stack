import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, Heart, Share2 } from 'lucide-react';
import { ThemeContext } from '../App';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  const checkoutHandler = () => {
    navigate('/login?redirect=checkout');
  };

  return (
    <div className="container section-padding animate-reveal" style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: cartItems.length === 0 ? '1fr' : '1fr 420px', gap: '6rem' }}>
        
        {/* Bag Content Area (Nike Clean) */}
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '3rem', textTransform: 'uppercase', letterSpacing: '-1.5px', color: 'var(--text-main)' }}>
            Bag
          </h1>

          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '10rem 0', background: 'var(--bg-secondary)', borderRadius: '4px', border: '1.5px solid var(--border)' }}>
              <p style={{ fontSize: '1.3rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '3rem' }}>There are no items in your bag.</p>
              <Link to="/shop" className="btn-black btn">Start Shopping</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {cartItems.map((item) => (
                <div key={item.product} style={{ 
                  display: 'flex', 
                  gap: '2.5rem', 
                  padding: '3rem 0',
                  borderBottom: '1.5px solid var(--border)'
                }}>
                  <div style={{ width: '150px', height: '150px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '1.2rem', fontWeight: '800', textTransform: 'uppercase', color: 'var(--text-main)' }}>{item.name}</h4>
                      <p style={{ fontWeight: '800', fontSize: '1.15rem', color: 'var(--text-main)' }}>MRP: ${(item.price * item.qty).toFixed(2)}</p>
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '700' }}>{item.category}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: '600' }}>Artisan: {item.vendor?.storeName || 'Independent Maker'}</p>
                    
                    <div style={{ display: 'flex', gap: '2.5rem', marginTop: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                           <span style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)' }}>Qty</span>
                           <select 
                             value={item.qty} 
                             onChange={(e) => addToCart(item, Number(e.target.value))}
                             style={{ padding: '0 0.5rem', border: 'none', background: 'transparent', fontWeight: '900', cursor: 'pointer', fontSize: '1.05rem', width: 'auto' }}
                           >
                             {[...Array(Math.max(10, item.stock)).keys()].map(x => (
                               <option key={x + 1} value={x + 1} style={{ background: 'var(--bg-main)' }}>{x + 1}</option>
                             ))}
                           </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem' }}>
                       <button 
                        style={{ background: 'transparent', textDecoration: 'underline', fontWeight: '800', fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-main)' }} 
                        onClick={() => removeFromCart(item.product)}
                       >
                         Remove
                       </button>
                       <button style={{ background: 'transparent', textDecoration: 'underline', fontWeight: '800', fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-main)' }}>
                         Move to Favorites
                       </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary (Nike Box Look) Area */}
        {cartItems.length > 0 && (
          <div style={{ position: 'sticky', top: '120px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '3rem', textTransform: 'uppercase', color: 'var(--text-main)' }}>Summary</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>Subtotal</span>
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>${cartTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>Shipping & Handling</span>
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>Free</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>Estimated Tax</span>
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>—</span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '2rem 0', 
                margin: '2rem 0', 
                borderTop: '1.5px solid var(--border)', 
                borderBottom: '1.5px solid var(--border)',
                fontWeight: '900',
                fontSize: '1.2rem',
                color: 'var(--text-main)'
              }}>
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

              <button 
                className="btn-black btn" 
                style={{ width: '100%', padding: '1.5rem', fontSize: '1rem', textTransform: 'uppercase', fontWeight: '900', borderRadius: '50px' }}
                onClick={checkoutHandler}
              >
                Checkout
              </button>
              
              <button 
                className="btn-white btn" 
                style={{ width: '100%', padding: '1.5rem', fontSize: '1rem', textTransform: 'uppercase', fontWeight: '900', borderRadius: '50px', marginTop: '1rem', display: 'flex', gap: '0.5rem' }}
              >
                PayPal <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" style={{ height: '22px', marginLeft: '0.5rem', filter: theme === 'dark' ? 'invert(1)' : 'none' }} />
              </button>
            </div>

            <div style={{ marginTop: '4rem' }}>
               <p style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Shipping Restrictions</p>
               <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', fontWeight: '600' }}>
                 Handmade goods are shipped directly from artisanal workshops. Delivery times may vary based on crafting complexity.
               </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
