import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [imgError, setImgError] = useState(false);

  // Fallback image if the product image fails to load
  const fallbackImage = `https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop`;

  return (
    <div className="nike-card animate-reveal">
      <div className="nike-card-img" style={{ position: 'relative' }}>
        <Link to={`/product/${product._id}`} style={{ width: '100%', height: '100%' }}>
          <img 
            src={imgError ? fallbackImage : product.image} 
            alt={product.name} 
            onError={() => setImgError(true)}
            style={{ 
              opacity: imgError ? 0.7 : 1, 
              filter: imgError ? 'grayscale(100%)' : 'none',
              transition: 'all 0.4s ease'
            }}
          />
          {imgError && (
             <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'var(--accent)', color: 'white', padding: '0.2rem 0.6rem', fontSize: '0.65rem', fontWeight: '900', borderRadius: '2px', textTransform: 'uppercase' }}>
               Handmade
             </div>
          )}
        </Link>
        <button 
          className="theme-toggle"
          style={{ 
            position: 'absolute', 
            top: '1rem', 
            right: '1rem', 
            background: 'var(--bg-main)', 
            boxShadow: 'var(--card-shadow)',
            width: '40px',
            height: '40px'
          }}
        >
          <Heart size={20} />
        </button>
      </div>
      
      <div className="nike-card-info">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ maxWidth: '75%' }}>
            <Link to={`/product/${product._id}`}>
              <h3 className="nike-card-title">{product.name}</h3>
            </Link>
            <span className="nike-card-category">{product.category}</span>
          </div>
          <span className="nike-card-price" style={{ color: 'var(--text-main)' }}>${product.price.toFixed(2)}</span>
        </div>
        
        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
           <div style={{ display: 'flex', gap: '2px' }}>
              {[1,2,3,4,5].map(s => <Star key={s} size={12} fill={s <= (product.ratings || 4) ? "var(--text-main)" : "var(--border)"} color={s <= (product.ratings || 4) ? "var(--text-main)" : "var(--border)"} />)}
           </div>
           <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '700' }}>({product.numReviews || 0})</span>
        </div>

        <button 
          onClick={() => addToCart(product, 1)}
          className="btn-black btn" 
          style={{ 
            width: '100%', 
            marginTop: '1.5rem', 
            borderRadius: '4px',
            fontSize: '0.85rem',
            padding: '0.8rem',
            textTransform: 'uppercase',
            fontWeight: '900'
          }}
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
