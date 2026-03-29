import React, { useEffect, useState, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { Search, Filter, Loader2, ChevronDown, Check } from 'lucide-react';
import { ThemeContext } from '../App';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const { theme } = useContext(ThemeContext);

  const categories = ['All', 'Ceramics', 'Fashion', 'Art', 'Jewelry', 'Home Decor', 'Accessories'];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = '/api/products';
        const params = new URLSearchParams();
        if (category && category !== 'All') params.append('category', category);
        if (search) params.append('search', search);
        
        const { data } = await axios.get(`${url}?${params.toString()}`);
        setProducts(data);
      } catch (error) {
        console.error('Shop Page error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category, search]);

  useEffect(() => {
    const cat = searchParams.get('category') || 'All';
    const s = searchParams.get('search') || '';
    setCategory(cat);
    setSearch(s);
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container section-padding animate-reveal" style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      {/* Sticky Top Filter Area (Nike Look) */}
      <div style={{ 
          position: 'sticky', 
          top: 'var(--header-height)', 
          background: 'var(--bg-main)', 
          zIndex: 100, 
          padding: '1.5rem 0', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '3rem',
          borderBottom: '1px solid var(--border)' 
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '900', textTransform: 'uppercase' }}>
          {category === 'All' ? 'All Items' : category} <span style={{ opacity: 0.5, marginLeft: '0.4rem', fontWeight: '400' }}>({products.length})</span>
        </h1>
        
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-main)', fontWeight: '700', fontSize: '1rem' }}>
            Show Filters <Filter size={20} />
          </button>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', cursor: 'pointer', fontWeight: '700', fontSize: '1rem' }}>
             <span>Sort By</span>
             <ChevronDown size={20} style={{ marginLeft: '0.5rem' }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '4rem', alignItems: 'start' }}>
        {/* Sidebar (Nike Minimalist) */}
        <div style={{ width: '260px', flexShrink: 0, position: 'sticky', top: '160px' }}>
           <div style={{ marginBottom: '3.5rem' }}>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {categories.map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => handleCategoryChange(cat)}
                      style={{ 
                        background: 'transparent', 
                        fontSize: '1.05rem', 
                        fontWeight: category === cat ? '900' : '600',
                        color: category === cat ? 'var(--text-main)' : 'var(--text-muted)',
                        textAlign: 'left',
                        padding: '0.2rem 0',
                        transition: 'var(--transition)'
                      }}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
           </div>

           <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2.5rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '900', marginBottom: '1.8rem' }}>Price</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 {['Under $50', '$50 - $100', '$100 - $150', 'Over $150'].map(p => (
                   <label key={p} style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', color: 'var(--text-main)', fontWeight: '600' }}>
                      <input type="checkbox" style={{ width: '22px', height: '22px', accentColor: 'var(--text-main)', border: '1.5px solid var(--border)', borderRadius: '4px' }} /> {p}
                   </label>
                 ))}
              </div>
           </div>
        </div>

        {/* Product Grid Area */}
        <div style={{ flex: 1 }}>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '10rem 0' }}>
              <Loader2 size={44} className="animate-spin" style={{ color: 'var(--text-main)' }} />
            </div>
          ) : (
            <>
              {products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '10rem 0', background: 'var(--bg-secondary)', borderRadius: '4px' }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '900', marginBottom: '1rem' }}>We couldn't find any results.</h2>
                  <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>Try searching something else or clearing your filters.</p>
                  <button onClick={() => { setSearch(''); setCategory('All'); setSearchParams({}); }} className="btn-black btn" style={{ marginTop: '2.5rem' }}>Clear All</button>
                </div>
              ) : (
                <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
                  {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
