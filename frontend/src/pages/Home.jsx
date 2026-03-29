import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { ShoppingBag, ArrowRight, ShieldCheck, Heart, Zap, Play, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ThemeContext } from '../App';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get('/api/products');
        setProducts(data.slice(0, 8)); // Show up to 8 products
      } catch (error) {
        console.error('Home Page error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="animate-reveal">
      {/* Top Messenger Banner */}
      <div style={{ 
          background: 'var(--bg-secondary)', 
          padding: '0.8rem 0', 
          textAlign: 'center', 
          fontSize: '0.8rem', 
          fontWeight: '700', 
          textTransform: 'uppercase', 
          letterSpacing: '0.5px',
          borderBottom: '1.5px solid var(--border)' 
      }}>
         Artisans' Corner: <span style={{ opacity: 0.6 }}>The fusion of art & technology.</span> <Link to="/shop" style={{ textDecoration: 'underline' }}>Shop the New Collection</Link>
      </div>

      {/* Nike-Style Dynamic Hero */}
      <section className="hero-nike" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <p style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '1.1rem', letterSpacing: '4px', marginBottom: '1rem', color: 'var(--accent)' }}>New Arrival</p>
          <h1 className="bold-text">JUST CRAFT IT</h1>
          <p style={{ maxWidth: '600px', margin: '0.5rem auto 3rem', fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-main)', opacity: 0.8 }}>
             Elevate your space with items handcrafted by world-class artisans. Precision engineering meets timeless art.
          </p>
          <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center' }}>
            <Link to="/shop" className="btn btn-black">Shop Now</Link>
            <Link to="/register" className="btn btn-outline" style={{ border: '1.8px solid var(--text-main)' }}>Become An Artisan</Link>
          </div>
        </div>
        
        {/* Subtle Background Text or Decoration */}
        <div style={{ position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)', opacity: 0.03, fontSize: '15vw', fontWeight: '900', whiteSpace: 'nowrap', pointerEvents: 'none', color: 'var(--text-main)' }}>
           HANDMADE 2024
        </div>
      </section>

      {/* Featured Row - Clean Horizontal Look */}
      <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '900' }}>The Latest Drops</h2>
            <Link to="/shop" style={{ fontWeight: '700', fontSize: '0.9rem', textDecoration: 'underline' }}>View All Items</Link>
          </div>

          {loading ? (
             <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
               <Loader2 className="animate-spin" size={40} color="var(--text-main)" />
             </div>
          ) : (
             <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
               {products.length > 0 ? products.map(product => (
                 <ProductCard key={product._id} product={product} />
               )) : (
                 <div style={{ padding: '4rem', gridColumn: '1/-1', textAlign: 'center', background: 'var(--bg-secondary)', borderRadius: '4px' }}>
                    <p style={{ fontWeight: 700 }}>No products found yet. Start listing as a vendor!</p>
                 </div>
               )}
             </div>
          )}
        </div>
      </section>

      {/* Big Branded Banner */}
      <section style={{ padding: '0 4rem', marginBottom: '6rem' }}>
         <div style={{ 
            height: '85vh', 
            background: 'var(--text-main)', 
            borderRadius: '4px', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '4rem',
            textAlign: 'center',
            color: 'var(--bg-main)',
            position: 'relative',
            overflow: 'hidden'
         }}>
            {/* Dark/Light Context Logic for Banner Content */}
            <h2 style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--bg-main)', marginBottom: '1.5rem', fontWeight: '900' }}>BEYOND TRADITION</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--bg-main)', opacity: 0.8, maxWidth: '650px', marginBottom: '3rem', fontWeight: '600' }}>
              We collaborate with the most talented creators to bring you pieces that aren't just bought—they're collected.
            </p>
            <Link to="/shop" className="btn btn-white" style={{ background: 'var(--bg-main)', color: 'var(--text-main)' }}>Explore The Collection</Link>

            {/* Inverted Branded BG Image (Abstract) */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.15, pointerEvents: 'none' }}>
                <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2000&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: theme === 'dark' ? 'invert(1)' : 'none' }} />
            </div>
         </div>
      </section>

      {/* Category Selection Grid - Super Clean Icons */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.5rem', fontWeight: '900', marginBottom: '4rem', textTransform: 'uppercase' }}>Shop By Category</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '1rem' }}>
             <Link to="/shop?category=Art" className="nike-card" style={{ height: '600px', overflow: 'hidden' }}>
                <div className="nike-card-img" style={{ height: '100%', margin: 0 }}>
                   <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1000&auto=format&fit=crop" alt="Category Art" />
                </div>
                <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', zIndex: 10 }}>
                   <span className="btn btn-white" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>Original Art</span>
                </div>
             </Link>
             <Link to="/shop?category=Home Decor" className="nike-card" style={{ height: '600px', overflow: 'hidden' }}>
                <div className="nike-card-img" style={{ height: '100%', margin: 0 }}>
                   <img src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1000&auto=format&fit=crop" alt="Category Decor" />
                </div>
                <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', zIndex: 10 }}>
                   <span className="btn btn-white" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>Modern Ceramics</span>
                </div>
             </Link>
             <Link to="/shop?category=Fashion" className="nike-card" style={{ height: '600px', overflow: 'hidden', gridColumn: 'span 1' }}>
                <div className="nike-card-img" style={{ height: '100%', margin: 0 }}>
                   <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop" alt="Category Fashion" />
                </div>
                <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', zIndex: 10 }}>
                   <span className="btn btn-white" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>Artisan Apparel</span>
                </div>
             </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges - Minimalist Nike Look */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', textAlign: 'center' }}>
             {[
               { icon: ShieldCheck, title: "Verified Artisans", desc: "Every vendor is hand-picked for quality." },
               { icon: Heart, title: "Pure Handmade", desc: "No mass production. Only human touch." },
               { icon: Zap, title: "Trackable Shipments", desc: "Real-time updates directly from the maker." }
             ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem' }}>
                   <item.icon size={44} strokeWidth={1.5} color="var(--text-main)" />
                   <h4 style={{ fontSize: '1.1rem', fontWeight: '900' }}>{item.title}</h4>
                   <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: '500', maxWidth: '250px' }}>{item.desc}</p>
                </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
