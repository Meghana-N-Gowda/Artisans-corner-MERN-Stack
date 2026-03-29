import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, ArrowLeft, Shield, Truck, RotateCcw, Heart, Share2 } from 'lucide-react';
import { ThemeContext } from '../App';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { theme } = useContext(ThemeContext);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '15rem 0', fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-main)' }}>LOADING...</div>;
  if (!product) return <div style={{ textAlign: 'center', padding: '15rem 0', fontSize: '1.2rem', color: 'var(--text-main)' }}>Product not found.</div>;

  const fallbackImage = `https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop`;

  return (
    <div className="container section-padding animate-reveal" style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 0.7fr)', gap: '5rem', alignItems: 'start' }}>
        
        {/* Left: Gallery (Nike Style) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
           <div style={{ gridColumn: 'span 2', background: 'var(--bg-secondary)', aspectRatio: '1/1', overflow: 'hidden' }}>
              <img 
                src={imgError ? fallbackImage : product.image} 
                alt={product.name} 
                onError={() => setImgError(true)}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
           </div>
           {/* Placeholders */}
           <div style={{ background: 'var(--bg-secondary)', aspectRatio: '1/1' }}></div>
           <div style={{ background: 'var(--bg-secondary)', aspectRatio: '1/1' }}></div>
        </div>

        {/* Right: Info Area */}
        <div style={{ position: 'sticky', top: '120px', padding: '0 1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <span style={{ fontSize: '1.1rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--accent)' }}>{product.category}</span>
            <h1 style={{ fontSize: '3rem', fontWeight: '900', lineHeight: '1.05', margin: '0.8rem 0', color: 'var(--text-main)' }}>{product.name}</h1>
            <p style={{ fontSize: '1.2rem', fontWeight: '700', margin: '0.5rem 0 2.5rem', color: 'var(--text-main)' }}>MRP : ${product.price.toFixed(2)}</p>
          </div>

          <div style={{ marginBottom: '2rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
             <p style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '0.8rem', fontWeight: '600' }}>incl. of all taxes</p>
             <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-main)', fontWeight: '500' }}>
               {product.description}
             </p>
          </div>

          {/* Qty Selector (Nike Grid Style) */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
               <span style={{ fontWeight: '900', textTransform: 'uppercase', fontSize: '0.9rem', color: 'var(--text-main)' }}>Select Quantity</span>
               <span style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Inventory: {product.stock}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.8rem' }}>
               {[1, 2, 3, 4, 5, 6, 7, 8].map(q => (
                 <button 
                  key={q}
                  onClick={() => setQty(q)}
                  style={{ 
                    padding: '1rem', 
                    border: qty === q ? '2px solid var(--text-main)' : '1px solid var(--border)', 
                    background: qty === q ? 'var(--text-main)' : 'var(--bg-main)',
                    color: qty === q ? 'var(--bg-main)' : 'var(--text-main)',
                    borderRadius: '4px',
                    fontWeight: '700',
                    transition: 'all 0.15s ease',
                    cursor: product.stock >= q ? 'pointer' : 'not-allowed',
                    opacity: product.stock >= q ? 1 : 0.3
                  }}
                  disabled={product.stock < q}
                 >
                   {q}
                 </button>
               ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '4rem' }}>
            <button 
              className="btn btn-black" 
              style={{ width: '100%', padding: '1.4rem', borderRadius: '50px', fontWeight: '900', fontSize: '1rem', textTransform: 'uppercase', background: 'var(--text-main)', color: 'var(--bg-main)' }}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
            </button>
            <button 
              className="btn btn-outline" 
              style={{ width: '100%', padding: '1.4rem', borderRadius: '50px', fontWeight: '900', fontSize: '1rem', display: 'flex', gap: '0.8rem', border: '1.8px solid var(--border)', color: 'var(--text-main)', textTransform: 'uppercase' }}
            >
              Favourite <Heart size={20} />
            </button>
          </div>

          {/* Product Badges (Nike Look) */}
          <div style={{ marginTop: '4rem', borderTop: '1.5px solid var(--border)', paddingTop: '2.5rem' }}>
             <p style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.2rem', fontWeight: '600' }}>
                <Truck size={22} color="var(--text-main)" /> <span>Free Shipping & Delivery</span>
             </p>
             <p style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.2rem', fontWeight: '600' }}>
                <RotateCcw size={22} color="var(--text-main)" /> <span>30 Day Returns Protection</span>
             </p>
          </div>

          {/* Branded Artisan Spotlight */}
          <div style={{ marginTop: '4rem', background: 'var(--bg-secondary)', padding: '2.5rem', borderRadius: '4px', border: '1.5px solid var(--border)' }}>
             <p style={{ fontSize: '0.8rem', fontWeight: '900', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.8rem', letterSpacing: '1px' }}>Meet the Artisan</p>
             <h4 style={{ fontSize: '1.6rem', fontWeight: '900', letterSpacing: '-1px', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{product.vendor?.storeName || 'Independent Creator'}</h4>
             <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6', fontWeight: '500' }}>
                "Every creation is a reflection of my journey. By supporting this piece, you sustain local craftsmanship."
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
