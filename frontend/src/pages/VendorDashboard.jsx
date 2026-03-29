import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, Trash2, Package, DollarSign, ShoppingCart, 
  TrendingUp, Loader2, X, Image as ImageIcon, LayoutGrid, List, ChevronRight
} from 'lucide-react';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, 
  PointElement, LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { ThemeContext } from '../App';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const VendorDashboard = () => {
  const { user } = useAuth();
  const { theme } = useContext(ThemeContext);
  const [products, setProducts] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New Product State
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCat, setNewCat] = useState('Ceramics');
  const [newStock, setNewStock] = useState('');
  const [newImage, setNewImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const [prodRes, analyticRes] = await Promise.all([
        axios.get('/api/products/vendor/me', config),
        axios.get('/api/orders/analytics', config)
      ]);
      setProducts(prodRes.data);
      setAnalytics(analyticRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('name', newName);
      formData.append('price', newPrice);
      formData.append('description', newDesc);
      formData.append('category', newCat);
      formData.append('stock', newStock);
      formData.append('image', newImage);

      const config = {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}` 
        }
      };

      await axios.post('/api/products', formData, config);
      setShowAddModal(false);
      fetchData();
      // Reset form
      setNewName(''); setNewPrice(''); setNewDesc(''); setNewStock(''); setNewImage(null);
    } catch (error) {
       console.error('Upload Error:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Delete this masterpiece? This action cannot be undone.')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`/api/products/${id}`, config);
        fetchData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const chartData = {
    labels: analytics?.orders?.map(o => new Date(o.createdAt).toLocaleDateString()) || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Earnings',
      data: analytics?.orders?.map(o => o.totalPrice * 0.95) || [120, 150, 180, 240, 210, 300, 450],
      borderColor: theme === 'dark' ? '#fff' : '#000',
      backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
      borderWidth: 3,
      pointRadius: 0,
      tension: 0.4,
      fill: true
    }]
  };

  if (loading && !products.length) return <div style={{ textAlign: 'center', padding: '15rem', fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-main)' }}>LOADING DASHBOARD...</div>;

  return (
    <div className="container section-padding animate-reveal" style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      {/* Header Area */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem', borderBottom: '1.5px solid var(--border)', paddingBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '900', textTransform: 'uppercase', color: 'var(--text-main)' }}>Vendor Studio</h1>
          <p style={{ color: 'var(--text-muted)', fontWeight: '700', fontSize: '1rem', marginTop: '0.4rem' }}>Artisan: {user.storeName || user.name}</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-black btn" style={{ borderRadius: '4px', textTransform: 'uppercase', fontWeight: '900' }}>
          <Plus size={20} /> New Creation
        </button>
      </div>

      {/* Hero Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
        {[
          { label: "Your Earnings (95%)", value: `$${analytics?.vendorEarnings?.toFixed(2) || '1,240.00'}`, icon: TrendingUp, color: 'var(--accent)' },
          { label: "Net Sales", value: `$${analytics?.totalSales?.toFixed(2) || '1,305.26'}`, icon: DollarSign, color: 'var(--text-main)' },
          { label: "Active Orders", value: analytics?.totalOrders || 8, icon: ShoppingCart, color: 'var(--text-main)' },
          { label: "Studio Inventory", value: products.length || 12, icon: Package, color: 'var(--text-main)' }
        ].map((stat, i) => (
           <div key={i} style={{ background: 'var(--bg-secondary)', padding: '2.5rem', border: '1.5px solid var(--border)', borderRadius: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                 <p style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '0.85rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>{stat.label}</p>
                 <stat.icon size={22} color={stat.color} />
              </div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--text-main)', letterSpacing: '-1.5px' }}>{stat.value}</h2>
           </div>
        ))}
      </div>

      {/* Analytics Chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1rem', marginBottom: '1rem' }}>
         <div style={{ background: 'var(--bg-main)', padding: '2.5rem', border: '1.5px solid var(--border)', borderRadius: '4px' }}>
            <h3 style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '1rem', marginBottom: '2rem' }}>Earnings Overview</h3>
            <div style={{ height: '350px' }}>
               <Line 
                 data={chartData} 
                 options={{ 
                    responsive: true, 
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                       x: { grid: { display: false }, ticks: { color: theme === 'dark' ? '#555' : '#aaa' } },
                       y: { grid: { color: theme === 'dark' ? '#111' : '#f5f5f5' }, ticks: { color: theme === 'dark' ? '#555' : '#aaa' } }
                    }
                 }} 
               />
            </div>
         </div>
         
         <div style={{ background: 'var(--bg-secondary)', padding: '2.5rem', border: '1.5px solid var(--border)', borderRadius: '4px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '1rem', marginBottom: '2rem' }}>Actions</h3>
            {['View Full Reports', 'Update Billing', 'Manage Orders', 'Customer Reviews'].map(act => (
               <button key={act} style={{ textAlign: 'left', fontWeight: '800', fontSize: '1rem', padding: '1rem 0', borderBottom: '1px solid var(--border)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between' }}>
                  {act} <ChevronRight size={18} />
               </button>
            ))}
         </div>
      </div>

      {/* Inventory Management */}
      <div style={{ background: 'var(--bg-main)', padding: '2.5rem', border: '1.5px solid var(--border)', borderRadius: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
           <h3 style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '1.2rem' }}>Active Creations</h3>
           <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="theme-toggle"><LayoutGrid size={18} /></button>
              <button className="theme-toggle"><List size={18} /></button>
           </div>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1.5px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: '900' }}>
                <th style={{ padding: '1.5rem 1rem' }}>Item Image</th>
                <th style={{ padding: '1.5rem 1rem' }}>Name</th>
                <th style={{ padding: '1.5rem 1rem' }}>Category</th>
                <th style={{ padding: '1.5rem 1rem' }}>Price</th>
                <th style={{ padding: '1.5rem 1rem' }}>Stock Status</th>
                <th style={{ padding: '1.5rem 1rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id} style={{ borderBottom: '1px solid var(--border)', transition: 'var(--transition)' }}>
                  <td style={{ padding: '1.5rem 1rem' }}>
                    <div style={{ width: '60px', height: '60px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
                       <img src={p.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </td>
                  <td style={{ padding: '1.5rem 1rem', fontWeight: '700', fontSize: '1.05rem' }}>{p.name}</td>
                  <td style={{ padding: '1.5rem 1rem', fontWeight: '600', color: 'var(--text-muted)' }}>{p.category}</td>
                  <td style={{ padding: '1.5rem 1rem', fontWeight: '800' }}>${p.price.toFixed(2)}</td>
                  <td style={{ padding: '1.5rem 1rem' }}>
                     <span style={{ 
                       padding: '0.4rem 0.8rem', 
                       borderRadius: '2px', 
                       fontSize: '0.75rem',
                       fontWeight: '900',
                       textTransform: 'uppercase',
                       background: p.stock > 5 ? 'rgba(0,0,0,0.05)' : 'rgba(239, 68, 68, 0.1)',
                       color: p.stock > 5 ? 'var(--text-main)' : '#ef4444',
                       border: `1px solid ${p.stock > 5 ? 'var(--border)' : '#ef4444'}`
                     }}>
                       {p.stock} Units
                     </span>
                  </td>
                  <td style={{ padding: '1.5rem 1rem' }}>
                    <button onClick={() => handleDeleteProduct(p._id)} style={{ color: '#ef4444', transition: '0.2s', padding: '0.5rem', borderRadius: '50%' }}>
                      <Trash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
             <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-muted)', fontWeight: '700' }}>
                 Your studio is empty. Bring your first creation to life.
             </div>
          )}
        </div>
      </div>

      {/* Add Product Nike Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 3000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
          <div className="animate-reveal" style={{ width: '100%', maxWidth: '700px', background: 'var(--bg-main)', padding: '4rem', maxHeight: '90vh', overflowY: 'auto', borderRadius: '4px', border: '1.5px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', alignItems: 'flex-start' }}>
              <div>
                 <h2 style={{ fontSize: '2rem', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '-1.5px' }}>New Creation</h2>
                 <p style={{ color: 'var(--text-muted)', fontWeight: '600', marginTop: '0.5rem' }}>Detail your craft for the world.</p>
              </div>
              <button onClick={() => setShowAddModal(false)} style={{ color: 'var(--text-main)', padding: '0.5rem' }}><X size={28} /></button>
            </div>

            <form onSubmit={handleCreateProduct}>
              <div style={{ marginBottom: '1.8rem' }}>
                <label style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.8rem', display: 'block' }}>Creation Name</label>
                <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} required placeholder="Ex: Limited Edition Ceramic" style={{ background: 'var(--bg-main)' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.8rem' }}>
                <div>
                  <label style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.8rem', display: 'block' }}>Price (USD)</label>
                  <input type="number" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} required placeholder="49.00" style={{ background: 'var(--bg-main)' }} />
                </div>
                <div>
                  <label style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.8rem', display: 'block' }}>Initial Inventory</label>
                  <input type="number" value={newStock} onChange={(e) => setNewStock(e.target.value)} required placeholder="10" style={{ background: 'var(--bg-main)' }} />
                </div>
              </div>

              <div style={{ marginBottom: '1.8rem' }}>
                <label style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.8rem', display: 'block' }}>Category</label>
                <select value={newCat} onChange={(e) => setNewCat(e.target.value)} style={{ background: 'var(--bg-main)' }}>
                  {['Ceramics', 'Fashion', 'Art', 'Jewelry', 'Home Decor', 'Accessories'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div style={{ marginBottom: '1.8rem' }}>
                <label style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.8rem', display: 'block' }}>The Story (Description)</label>
                <textarea rows="5" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} required placeholder="Describe the materials and the journey..." style={{ background: 'var(--bg-main)', resize: 'none' }}></textarea>
              </div>

              <div style={{ marginBottom: '3rem' }}>
                <label style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.8rem', display: 'block' }}>Visuals</label>
                <div style={{ 
                  border: '2px dashed var(--border)', 
                  padding: '3rem', 
                  textAlign: 'center',
                  background: 'var(--bg-secondary)',
                  cursor: 'pointer',
                  borderRadius: '4px'
                }} onClick={() => document.getElementById('imageInput').click()}>
                  <ImageIcon size={36} color="var(--text-main)" style={{ marginBottom: '1rem', opacity: 0.6 }} />
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: '800' }}>
                    {newImage ? newImage.name : 'UPLOAD HIGH-RES IMAGE'}
                  </p>
                  <input 
                    type="file" 
                    id="imageInput" 
                    hidden 
                    onChange={(e) => setNewImage(e.target.files[0])}
                    accept="image/*"
                  />
                </div>
              </div>

              <button type="submit" className="btn-black btn" style={{ width: '100%', padding: '1.4rem', borderRadius: '50px', textTransform: 'uppercase', fontWeight: '900' }} disabled={uploading}>
                {uploading ? <Loader2 className="animate-spin" /> : 'Confirm & Publish'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorDashboard;
