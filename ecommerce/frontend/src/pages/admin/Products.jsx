import { useState, useEffect } from 'react';
import api from '../../api';
import toast from 'react-hot-toast';

const EMPTY = { name:'', description:'', price:'', comparePrice:'', category:'', brand:'', stock:'', sku:'', images:'', tags:'', isFeatured:false };

export default function AdminProducts() {
  const [products, setProducts]     = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [showModal, setShowModal]   = useState(false);
  const [editing, setEditing]       = useState(null);
  const [form, setForm]             = useState(EMPTY);
  const [saving, setSaving]         = useState(false);
  const [search, setSearch]         = useState('');
  const [page, setPage]             = useState(1);
  const [pagination, setPagination] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([
        api.get(`/products?limit=10&page=${page}${search ? `&search=${search}` : ''}`),
        api.get('/categories')
      ]);
      setProducts(pRes.data.products);
      setPagination(pRes.data.pagination);
      setCategories(cRes.data.categories);
    } catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [page, search]);

  const openAdd = () => { setEditing(null); setForm(EMPTY); setShowModal(true); };
  const openEdit = (p) => {
    setEditing(p._id);
    setForm({ name:p.name, description:p.description, price:p.price, comparePrice:p.comparePrice||'', category:p.category?._id||'', brand:p.brand||'', stock:p.stock, sku:p.sku||'', images:p.images?.join(', ')||'', tags:p.tags?.join(', ')||'', isFeatured:p.isFeatured||false });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const payload = { ...form, price:Number(form.price), comparePrice:Number(form.comparePrice)||0, stock:Number(form.stock),
        images: form.images ? form.images.split(',').map(s=>s.trim()).filter(Boolean) : [],
        tags:   form.tags   ? form.tags.split(',').map(s=>s.trim()).filter(Boolean) : [] };
      editing ? await api.put(`/products/${editing}`, payload) : await api.post('/products', payload);
      toast.success(editing ? 'Product updated!' : 'Product created!');
      setShowModal(false); load();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Deactivate "${name}"?`)) return;
    try { await api.delete(`/products/${id}`); toast.success('Deactivated'); load(); }
    catch { toast.error('Failed'); }
  };

  const LuxInput = ({ label, children }) => (
    <div>
      <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">{label}</label>
      {children}
    </div>
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-5" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div>
          <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/40 uppercase mb-1">Admin</p>
          <h1 className="font-cinzel text-2xl font-bold gold-text">Products</h1>
          {!loading && <p className="font-poppins text-xs text-white/30 mt-1">{pagination.total || 0} total products</p>}
        </div>
        <button onClick={openAdd} className="btn-gold px-6 py-2.5 rounded-sm text-[10px] flex items-center gap-2">
          <span className="text-base font-bold leading-none">+</span> ADD PRODUCT
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-sm">
        <input type="text" placeholder="Search products..." value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="luxury-input w-full pl-9 pr-4 py-2.5 text-sm rounded-sm"/>
        <svg className="absolute left-3 top-2.5 h-4 w-4 text-gold/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </div>

      {/* Table */}
      <div style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'rgba(212,175,55,0.04)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
                {['Product','Category','Price','Stock','Status','Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-cinzel text-[9px] tracking-widest text-gold/40 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? Array(5).fill(0).map((_, i) => (
                <tr key={i}><td colSpan={6} className="px-5 py-4"><div className="h-4 rounded-sm" style={{ background: 'rgba(212,175,55,0.05)' }}/></td></tr>
              )) : products.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-16 text-center">
                  <p className="font-cinzel text-white/20 text-xs uppercase tracking-widest">No products found</p>
                </td></tr>
              ) : products.map(p => (
                <tr key={p._id} style={{ borderBottom: '1px solid rgba(212,175,55,0.06)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.03)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.images?.[0] || 'https://placehold.co/40x40/111/D4AF37?text=P'} alt={p.name}
                        className="w-10 h-10 object-cover flex-shrink-0" style={{ border: '1px solid rgba(212,175,55,0.2)' }}/>
                      <div>
                        <p className="font-cinzel text-xs text-white/70 truncate max-w-36">{p.name}</p>
                        {p.sku && <p className="font-poppins text-[9px] text-white/25 mt-0.5">{p.sku}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-poppins text-xs text-white/40">{p.category?.name || '—'}</td>
                  <td className="px-5 py-3 font-cinzel text-xs text-gold">₹{p.price.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <span className="font-cinzel text-[9px] tracking-wider px-2 py-1"
                      style={{
                        background: p.stock === 0 ? 'rgba(239,68,68,0.1)' : p.stock < 10 ? 'rgba(234,179,8,0.1)' : 'rgba(34,197,94,0.08)',
                        color:      p.stock === 0 ? '#f87171'              : p.stock < 10 ? '#fbbf24'             : '#4ade80',
                        border:     `1px solid ${p.stock === 0 ? 'rgba(239,68,68,0.3)' : p.stock < 10 ? 'rgba(234,179,8,0.3)' : 'rgba(34,197,94,0.2)'}`
                      }}>
                      {p.stock === 0 ? 'Out of Stock' : `${p.stock} left`}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1.5 flex-wrap">
                      {p.isFeatured && <span className="font-cinzel text-[8px] px-2 py-0.5" style={{ background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37' }}>Featured</span>}
                      <span className="font-cinzel text-[8px] px-2 py-0.5" style={{ background: p.isActive ? 'rgba(34,197,94,0.08)' : 'rgba(255,255,255,0.04)', border: `1px solid ${p.isActive ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.1)'}`, color: p.isActive ? '#4ade80' : '#fff4' }}>
                        {p.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="btn-gold-outline px-3 py-1 text-[9px] rounded-sm">Edit</button>
                      <button onClick={() => handleDelete(p._id, p.name)}
                        className="px-3 py-1 font-cinzel text-[9px] tracking-wider text-red-400/60 hover:text-red-400 transition-colors rounded-sm"
                        style={{ border: '1px solid rgba(239,68,68,0.2)' }}>Del</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {pagination.pages > 1 && (
          <div className="flex justify-center items-center gap-2 p-4" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={!pagination.hasPrev}
              className="btn-gold-outline px-4 py-1.5 text-[9px] rounded-sm disabled:opacity-30">← PREV</button>
            <span className="font-cinzel text-[10px] text-gold/50">Page {page} of {pagination.pages}</span>
            <button onClick={() => setPage(p => p+1)} disabled={!pagination.hasNext}
              className="btn-gold-outline px-4 py-1.5 text-[9px] rounded-sm disabled:opacity-30">NEXT →</button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)' }}
          onClick={() => setShowModal(false)}>
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
            style={{ background: '#111', border: '1px solid rgba(212,175,55,0.3)' }}
            onClick={e => e.stopPropagation()}>
            {/* Modal corners */}
            {[['top-3 left-3','1px 0 0 1px'],['top-3 right-3','1px 1px 0 0'],['bottom-3 left-3','0 0 1px 1px'],['bottom-3 right-3','0 1px 1px 0']].map(([pos, bw], i) => (
              <div key={i} className={`absolute ${pos} w-4 h-4`} style={{ borderColor: 'rgba(212,175,55,0.5)', borderStyle: 'solid', borderWidth: bw }}/>
            ))}

            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
              <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase">
                {editing ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-white/30 hover:text-gold transition-colors text-lg">✕</button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <LuxInput label="Product Name *">
                    <input required value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))}
                      placeholder="e.g. Black Marble Name Plate" className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                  </LuxInput>
                </div>
                <div className="sm:col-span-2">
                  <LuxInput label="Description *">
                    <textarea required rows={3} value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))}
                      placeholder="Describe the product..." className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm resize-none"/>
                  </LuxInput>
                </div>
                <LuxInput label="Price (₹) *">
                  <input required type="number" min="0" step="0.01" value={form.price} onChange={e => setForm(f=>({...f,price:e.target.value}))}
                    placeholder="2499" className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                </LuxInput>
                <LuxInput label="Compare Price (₹)">
                  <input type="number" min="0" step="0.01" value={form.comparePrice} onChange={e => setForm(f=>({...f,comparePrice:e.target.value}))}
                    placeholder="2999 (for discount badge)" className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                </LuxInput>
                <LuxInput label="Category *">
                  <select required value={form.category} onChange={e => setForm(f=>({...f,category:e.target.value}))}
                    className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm" style={{ background: '#0D0D0D' }}>
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </LuxInput>
                <LuxInput label="Brand">
                  <input value={form.brand} onChange={e => setForm(f=>({...f,brand:e.target.value}))}
                    placeholder="e.g. Engravia Labs" className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                </LuxInput>
                <LuxInput label="Stock *">
                  <input required type="number" min="0" value={form.stock} onChange={e => setForm(f=>({...f,stock:e.target.value}))}
                    placeholder="100" className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                </LuxInput>
                <LuxInput label="SKU">
                  <input value={form.sku} onChange={e => setForm(f=>({...f,sku:e.target.value}))}
                    placeholder="EL-BM-001" className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                </LuxInput>
                <div className="sm:col-span-2">
                  <LuxInput label="Image URLs (comma-separated)">
                    <input value={form.images} onChange={e => setForm(f=>({...f,images:e.target.value}))}
                      placeholder="https://..." className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                  </LuxInput>
                </div>
                <div className="sm:col-span-2">
                  <LuxInput label="Tags (comma-separated)">
                    <input value={form.tags} onChange={e => setForm(f=>({...f,tags:e.target.value}))}
                      placeholder="nameplate, marble, custom" className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                  </LuxInput>
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 flex items-center justify-center transition-all"
                      style={{ border: '1px solid rgba(212,175,55,0.4)', background: form.isFeatured ? 'rgba(212,175,55,0.2)' : 'transparent' }}
                      onClick={() => setForm(f=>({...f,isFeatured:!f.isFeatured}))}>
                      {form.isFeatured && <span className="text-gold text-xs font-bold">✓</span>}
                    </div>
                    <input type="checkbox" checked={form.isFeatured} onChange={e => setForm(f=>({...f,isFeatured:e.target.checked}))} className="hidden"/>
                    <span className="font-cinzel text-[10px] tracking-widest text-gold/60 uppercase">Mark as Featured Product</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn-gold-outline px-6 py-2.5 text-[10px] rounded-sm">Cancel</button>
                <button type="submit" disabled={saving} className="btn-gold px-8 py-2.5 text-[10px] rounded-sm disabled:opacity-60">
                  {saving ? 'SAVING...' : editing ? 'UPDATE PRODUCT' : 'ADD PRODUCT'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
