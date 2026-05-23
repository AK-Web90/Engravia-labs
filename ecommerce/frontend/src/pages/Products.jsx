import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api';
import ProductCard from '../components/ProductCard';

const SORTS = [
  { value: 'default',    label: 'Best Selling' },
  { value: 'newest',     label: 'Newest First' },
  { value: 'popular',    label: 'Most Popular' },
  { value: 'rating',     label: 'Top Rated' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const PRICE_RANGES = [
  { label: '₹0 - ₹1000',    min: 0,    max: 1000 },
  { label: '₹1000 - ₹3000', min: 1000, max: 3000 },
  { label: '₹3000 - ₹5000', min: 3000, max: 5000 },
  { label: '₹5000 & Above', min: 5000, max: '' },
];

function SkelCard() {
  return <div style={{ background: '#111', border: '1px solid rgba(212,175,55,0.1)', borderRadius: '2px' }}>
    <div className="aspect-square" style={{ background: '#0d0d0d' }}/>
    <div className="p-4 space-y-2">
      <div style={{ height: '8px', width: '40%', background: 'rgba(212,175,55,0.08)', borderRadius: '1px' }}/>
      <div style={{ height: '12px', width: '80%', background: 'rgba(255,255,255,0.04)', borderRadius: '1px' }}/>
    </div>
  </div>;
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [mobileFilters, setMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    search:   searchParams.get('search')   || '',
    category: searchParams.get('category') || '',
    sort:     searchParams.get('sort')     || 'default',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    page:     parseInt(searchParams.get('page')) || 1
  });

  useEffect(() => { api.get('/categories').then(r => setCategories(r.data.categories)).catch(() => {}); }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
      const { data } = await api.get(`/products?${params}&limit=12`);
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [filters]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const updateFilter = (key, value) => {
    const next = { ...filters, [key]: value, page: key !== 'page' ? 1 : value };
    setFilters(next);
    const params = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => { if (v && v !== 'default' && v !== 1) params.set(k, v); });
    setSearchParams(params);
  };

  const clearFilters = () => {
    const next = { search: '', category: '', sort: 'default', minPrice: '', maxPrice: '', page: 1 };
    setFilters(next); setSearchParams({});
  };

  const hasFilters = filters.category || filters.minPrice || filters.maxPrice;

  const FilterContent = () => (
    <div className="space-y-7">
      {/* Categories */}
      <div>
        <h4 className="font-cinzel text-[10px] tracking-[0.3em] text-gold uppercase mb-4">Categories</h4>
        <div className="space-y-1">
          <button onClick={() => updateFilter('category', '')}
            className={`w-full text-left font-poppins text-xs py-2 px-3 transition-all duration-200 ${!filters.category ? 'text-gold' : 'text-white/40 hover:text-gold/70'}`}
            style={{ background: !filters.category ? 'rgba(212,175,55,0.08)' : 'transparent', borderLeft: !filters.category ? '2px solid #D4AF37' : '2px solid transparent' }}>
            All Products
          </button>
          {categories.map(cat => (
            <button key={cat._id} onClick={() => updateFilter('category', cat._id)}
              className={`w-full text-left font-poppins text-xs py-2 px-3 transition-all duration-200 ${filters.category === cat._id ? 'text-gold' : 'text-white/40 hover:text-gold/70'}`}
              style={{ background: filters.category === cat._id ? 'rgba(212,175,55,0.08)' : 'transparent', borderLeft: filters.category === cat._id ? '2px solid #D4AF37' : '2px solid transparent' }}>
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(212,175,55,0.3), transparent)' }}/>

      {/* Filter by Material (placeholder) */}
      <div>
        <h4 className="font-cinzel text-[10px] tracking-[0.3em] text-gold uppercase mb-4">Material</h4>
        {['Marble', 'Granite', 'Sandstone'].map(m => (
          <label key={m} className="flex items-center gap-2.5 py-1.5 cursor-pointer group">
            <div className="w-3.5 h-3.5 flex-shrink-0" style={{ border: '1px solid rgba(212,175,55,0.3)' }}/>
            <span className="font-poppins text-xs text-white/40 group-hover:text-white/60 transition-colors">{m}</span>
          </label>
        ))}
      </div>

      <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(212,175,55,0.3), transparent)' }}/>

      {/* Price */}
      <div>
        <h4 className="font-cinzel text-[10px] tracking-[0.3em] text-gold uppercase mb-4">Price</h4>
        <div className="space-y-1">
          {PRICE_RANGES.map(r => (
            <button key={r.label} onClick={() => { updateFilter('minPrice', r.min); updateFilter('maxPrice', r.max); }}
              className={`w-full text-left font-poppins text-xs py-1.5 px-3 transition-all duration-200 ${filters.minPrice == r.min && filters.maxPrice == r.max ? 'text-gold' : 'text-white/40 hover:text-gold/70'}`}
              style={{ borderLeft: filters.minPrice == r.min ? '2px solid #D4AF37' : '2px solid transparent' }}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button onClick={clearFilters} className="w-full py-2 font-cinzel text-[10px] tracking-widest text-red-400/60 hover:text-red-400 transition-colors uppercase"
          style={{ border: '1px solid rgba(239,68,68,0.2)', borderRadius: '2px' }}>
          Clear Filters
        </button>
      )}
    </div>
  );

  return (
    <div style={{ background: '#0D0D0D', paddingTop: '88px', minHeight: '100vh' }}>
      {/* Page header */}
      <div className="py-10" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/50 uppercase mb-2">
            Home / {filters.search ? 'Search Results' : 'Collections'}
            {filters.search && ` / "${filters.search}"`}
          </p>
          <h1 className="font-cinzel text-3xl font-bold gold-text tracking-wide">
            {filters.search ? `Search: "${filters.search}"` : 'Stone Scriptures'}
          </h1>
          {!loading && <p className="font-poppins text-xs text-white/30 mt-2">Showing 1–{Math.min(products.length, 12)} of {pagination.total || 0} results</p>}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">

          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-24 p-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
              <h3 className="font-cinzel text-xs tracking-widest text-white mb-5 uppercase">Filter By</h3>
              <FilterContent />
            </div>
          </aside>

          {/* Mobile filter drawer */}
          {mobileFilters && (
            <div className="lg:hidden fixed inset-0 z-50" style={{ background: 'rgba(0,0,0,0.8)' }} onClick={() => setMobileFilters(false)}>
              <div className="absolute left-0 top-0 h-full w-72 p-6 overflow-y-auto" style={{ background: '#111', borderRight: '1px solid rgba(212,175,55,0.3)' }} onClick={e => e.stopPropagation()}>
                <div className="flex justify-between mb-6">
                  <span className="font-cinzel text-xs tracking-widest text-gold uppercase">Filters</span>
                  <button onClick={() => setMobileFilters(false)} className="text-white/40 hover:text-gold">✕</button>
                </div>
                <FilterContent />
              </div>
            </div>
          )}

          {/* Product area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
              <button onClick={() => setMobileFilters(true)} className="lg:hidden flex items-center gap-2 btn-gold-outline px-4 py-2 text-[10px]">
                ⚙ Filters {hasFilters && '●'}
              </button>
              <div className="flex items-center gap-3 ml-auto">
                <span className="font-poppins text-xs text-white/30 hidden sm:block">Sort by:</span>
                <select value={filters.sort} onChange={e => updateFilter('sort', e.target.value)}
                  className="luxury-input px-3 py-1.5 text-xs font-poppins rounded-sm"
                  style={{ background: '#111' }}>
                  {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Array(9).fill(0).map((_, i) => <SkelCard key={i}/>)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-cinzel text-4xl text-gold/10 mb-4">✦</p>
                <h3 className="font-cinzel text-lg text-gold/40 mb-2">No Products Found</h3>
                <p className="font-poppins text-xs text-white/25 mb-6">Try adjusting your filters or search term</p>
                <button onClick={clearFilters} className="btn-gold px-6 py-2.5 text-[10px]">Clear Filters</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
                  {products.map(p => <ProductCard key={p._id} product={p}/>)}
                </div>

                {/* Pagination */}
                {pagination.pages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-12">
                    <button onClick={() => updateFilter('page', filters.page - 1)} disabled={!pagination.hasPrev}
                      className="btn-gold-outline px-5 py-2 text-[10px] disabled:opacity-30">← PREV</button>
                    <div className="flex gap-1">
                      {Array.from({ length: Math.min(pagination.pages, 5) }, (_, i) => i + 1).map(p => (
                        <button key={p} onClick={() => updateFilter('page', p)}
                          className={`w-9 h-9 font-cinzel text-xs transition-all ${p === filters.page ? 'btn-gold' : 'btn-gold-outline'}`}>
                          {p}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => updateFilter('page', filters.page + 1)} disabled={!pagination.hasNext}
                      className="btn-gold-outline px-5 py-2 text-[10px] disabled:opacity-30">NEXT →</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
