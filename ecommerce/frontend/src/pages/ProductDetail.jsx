import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useCartStore, useWishlistStore, useAuthStore } from '../store';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { toggle, has } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState('description');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [related, setRelated] = useState([]);
  const [personalization, setPersonalization] = useState({ houseNo: '', name: '', customText: '' });
  const [activeSize, setActiveSize] = useState(0);
  const [activeMaterial, setActiveMaterial] = useState(0);

  const SIZES = ['12 × 9 Inch', '14 × 10 Inch', '16 × 12 Inch'];
  const MATERIALS = ['Black Marble', 'White Marble'];

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data.product);
        setActiveImg(0);
        if (data.product.category?._id) {
          const rel = await api.get(`/products?category=${data.product.category._id}&limit=5`);
          setRelated(rel.data.products.filter(p => p._id !== id).slice(0, 4));
        }
      } catch { navigate('/products'); }
      finally { setLoading(false); }
    };
    load();
  }, [id]);

  const handleAddToCart = () => { addItem(product, qty); toast.success(`${product.name} added to cart!`); };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    setSubmitting(true);
    try {
      await api.post(`/reviews/${id}`, reviewForm);
      toast.success('Review submitted!');
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.product);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSubmitting(false); }
  };

  if (loading) return (
    <div style={{ background: '#0D0D0D', paddingTop: '88px', minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="aspect-square" style={{ background: '#111' }}/>
          <div className="space-y-4 pt-4">
            {[80,60,40,30].map((w,i) => <div key={i} style={{ height: '12px', width: `${w}%`, background: 'rgba(212,175,55,0.1)', borderRadius: '1px' }}/>)}
          </div>
        </div>
      </div>
    </div>
  );

  if (!product) return null;

  const discount = product.comparePrice > product.price ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100) : 0;
  const inWishlist = has(product._id);
  const images = product.images?.length > 0 ? product.images : [`https://placehold.co/600x600/111111/D4AF37?text=${encodeURIComponent(product.name)}`];

  return (
    <div style={{ background: '#0D0D0D', paddingTop: '88px' }}>

      {/* Breadcrumb */}
      <div className="py-4" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 font-poppins text-[10px] text-white/30">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-gold transition-colors">Collections</Link>
            {product.category && <><span>/</span><Link to={`/products?category=${product.category._id}`} className="hover:text-gold transition-colors">{product.category.name}</Link></>}
            <span>/</span>
            <span className="text-gold/60 truncate max-w-48">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">

          {/* Images */}
          <div>
            <div className="relative overflow-hidden mb-3" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)', aspectRatio: '1' }}>
              <img src={images[activeImg]} alt={product.name} className="w-full h-full object-cover"/>
              {/* Zoom icon */}
              <div className="absolute top-3 right-3 p-2" style={{ background: 'rgba(13,13,13,0.8)', border: '1px solid rgba(212,175,55,0.3)' }}>
                <svg className="h-3.5 w-3.5 text-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
              </div>
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className="w-16 h-16 overflow-hidden transition-all duration-200"
                    style={{ border: i === activeImg ? '1px solid #D4AF37' : '1px solid rgba(212,175,55,0.15)', background: '#111' }}>
                    <img src={img} alt="" className="w-full h-full object-cover"/>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-1 font-cinzel text-[10px] tracking-[0.3em] text-gold/50 uppercase">{product.brand || 'Engravia Labs'}</div>
            <h1 className="font-cinzel text-2xl font-bold text-white mb-3 leading-snug">{product.name}</h1>

            {product.numReviews > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className="h-3.5 w-3.5" fill={s <= Math.round(product.rating) ? '#D4AF37' : 'none'} stroke="#D4AF37" strokeWidth={1} viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <span className="font-poppins text-xs text-white/40">({product.numReviews} reviews)</span>
              </div>
            )}

            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-cinzel text-3xl font-bold gold-text">₹{product.price.toLocaleString()}</span>
              {discount > 0 && <>
                <span className="font-poppins text-sm text-white/30 line-through">₹{product.comparePrice.toLocaleString()}</span>
                <span className="font-cinzel text-[9px] px-2 py-1" style={{ background: '#D4AF37', color: '#0D0D0D', fontWeight: 700 }}>{discount}% OFF</span>
              </>}
            </div>
            <p className="font-poppins text-xs text-white/40 mb-1">Inclusive of all taxes</p>

            <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(212,175,55,0.3), transparent)', margin: '16px 0' }}/>

            {/* Size selector */}
            <div className="mb-5">
              <h4 className="font-cinzel text-[10px] tracking-widest text-gold/70 uppercase mb-3">Size</h4>
              <div className="flex gap-2">
                {SIZES.map((s, i) => (
                  <button key={s} onClick={() => setActiveSize(i)}
                    className="font-cinzel text-[9px] px-3 py-2 transition-all"
                    style={{ border: i === activeSize ? '1px solid #D4AF37' : '1px solid rgba(212,175,55,0.2)', color: i === activeSize ? '#D4AF37' : 'rgba(255,255,255,0.4)', background: i === activeSize ? 'rgba(212,175,55,0.08)' : 'transparent' }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Material selector */}
            <div className="mb-5">
              <h4 className="font-cinzel text-[10px] tracking-widest text-gold/70 uppercase mb-3">Material</h4>
              <div className="flex gap-2">
                {MATERIALS.map((m, i) => (
                  <button key={m} onClick={() => setActiveMaterial(i)}
                    className="font-cinzel text-[9px] px-3 py-2 transition-all"
                    style={{ border: i === activeMaterial ? '1px solid #D4AF37' : '1px solid rgba(212,175,55,0.2)', color: i === activeMaterial ? '#D4AF37' : 'rgba(255,255,255,0.4)', background: i === activeMaterial ? 'rgba(212,175,55,0.08)' : 'transparent' }}>
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(212,175,55,0.3), transparent)', margin: '16px 0' }}/>

            {/* Personalization */}
            <div className="mb-6">
              <h4 className="font-cinzel text-[10px] tracking-widest text-gold/70 uppercase mb-3">Personalization Detail</h4>
              <div className="space-y-3">
                {[
                  ['House No', 'houseNo', 'e.g. A-101'],
                  ['Name', 'name', 'e.g. The Sharma Family'],
                ].map(([label, field, placeholder]) => (
                  <div key={field} className="flex items-center gap-3">
                    <label className="font-poppins text-xs text-white/40 w-20 flex-shrink-0">{label}</label>
                    <input value={personalization[field]} onChange={e => setPersonalization(p => ({ ...p, [field]: e.target.value }))}
                      placeholder={placeholder}
                      className="luxury-input flex-1 px-3 py-2 text-xs rounded-sm"/>
                  </div>
                ))}
                <div>
                  <label className="font-poppins text-xs text-white/40 mb-1.5 block">Add your custom text (Optional)</label>
                  <input placeholder="e.g. Welcome to our home"
                    className="luxury-input w-full px-3 py-2 text-xs rounded-sm"
                    value={personalization.customText} onChange={e => setPersonalization(p => ({ ...p, customText: e.target.value }))}/>
                </div>
              </div>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-5">
              {product.stock > 0 ? <>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#22c55e' }}/>
                <span className="font-poppins text-xs text-green-400/80">In Stock ({product.stock} available)</span>
              </> : <>
                <div className="w-1.5 h-1.5 rounded-full bg-red-500"/>
                <span className="font-poppins text-xs text-red-400/80">Out of Stock</span>
              </>}
            </div>

            {/* Qty + CTA */}
            {product.stock > 0 && (
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center" style={{ border: '1px solid rgba(212,175,55,0.3)' }}>
                  <button onClick={() => setQty(q => Math.max(1, q-1))} className="w-10 h-10 text-gold/70 hover:text-gold transition-colors font-poppins text-lg">−</button>
                  <span className="w-10 text-center font-cinzel text-sm text-gold">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q+1))} className="w-10 h-10 text-gold/70 hover:text-gold transition-colors font-poppins text-lg">+</button>
                </div>
                <button onClick={handleAddToCart} className="btn-gold flex-1 py-3 rounded-sm text-[11px]">ADD TO CART</button>
              </div>
            )}

            <button onClick={() => { handleAddToCart(); navigate('/checkout'); }}
              disabled={product.stock === 0}
              className="w-full py-3 mb-5 font-cinzel text-[11px] tracking-widest disabled:opacity-40 transition-all"
              style={{ background: 'transparent', border: '1px solid rgba(212,175,55,0.5)', color: '#D4AF37' }}>
              BUY NOW
            </button>

            {/* Trust row */}
            <div className="flex gap-4 text-center py-4" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
              {[['📦','Secure Packaging'],['🚚','Pan India Delivery'],['↩','Easy Returns']].map(([icon,label]) => (
                <div key={label} className="flex-1">
                  <div className="text-base mb-1">{icon}</div>
                  <div className="font-poppins text-[9px] text-white/30">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ borderBottom: '1px solid rgba(212,175,55,0.15)' }} className="flex gap-8 mb-8">
          {['description','reviews'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`pb-4 font-cinzel text-[11px] tracking-widest uppercase border-b-2 -mb-px transition-all ${tab === t ? 'text-gold border-gold' : 'text-white/30 border-transparent hover:text-gold/60'}`}>
              {t} {t === 'reviews' && `(${product.numReviews})`}
            </button>
          ))}
        </div>

        {tab === 'description' && (
          <div className="max-w-3xl pb-16">
            <p className="font-poppins text-sm text-white/50 leading-relaxed">{product.description}</p>
            {product.attributes && Object.keys(product.attributes).length > 0 && (
              <div className="mt-8">
                <h4 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-4">Specifications</h4>
                <div style={{ border: '1px solid rgba(212,175,55,0.15)' }}>
                  {Object.entries(product.attributes).map(([k, v], i) => (
                    <div key={k} className="flex" style={{ borderBottom: i < Object.keys(product.attributes).length - 1 ? '1px solid rgba(212,175,55,0.1)' : 'none' }}>
                      <div className="w-40 px-4 py-3 font-poppins text-xs text-white/30" style={{ borderRight: '1px solid rgba(212,175,55,0.1)', background: 'rgba(212,175,55,0.03)' }}>{k}</div>
                      <div className="flex-1 px-4 py-3 font-poppins text-xs text-white/60">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'reviews' && (
          <div className="max-w-3xl pb-16">
            {isAuthenticated ? (
              <form onSubmit={handleReview} className="p-6 mb-8" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
                <h3 className="font-cinzel text-sm text-gold uppercase tracking-wider mb-5">Write a Review</h3>
                <div className="mb-4">
                  <label className="font-poppins text-xs text-white/40 mb-2 block">Rating</label>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(s => (
                      <button key={s} type="button" onClick={() => setReviewForm(r => ({ ...r, rating: s }))}
                        className="text-2xl transition-transform hover:scale-110">
                        <svg className="h-6 w-6" fill={s <= reviewForm.rating ? '#D4AF37' : 'none'} stroke="#D4AF37" strokeWidth={1} viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
                <textarea value={reviewForm.comment} onChange={e => setReviewForm(r => ({ ...r, comment: e.target.value }))}
                  placeholder="Share your experience..." rows={4} required
                  className="luxury-input w-full px-4 py-3 text-xs rounded-sm mb-4 resize-none"/>
                <button type="submit" disabled={submitting} className="btn-gold px-8 py-2.5 text-[10px]">
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="p-8 mb-8 text-center" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
                <p className="font-cinzel text-gold/50 text-xs uppercase tracking-widest mb-4">Sign in to write a review</p>
                <Link to="/login" className="btn-gold px-8 py-2.5 text-[10px] inline-block">Sign In</Link>
              </div>
            )}

            <div className="space-y-4">
              {product.reviews?.length === 0 && (
                <div className="text-center py-10">
                  <p className="font-cinzel text-white/20 text-xs uppercase tracking-widest">No reviews yet. Be the first!</p>
                </div>
              )}
              {product.reviews?.map(review => (
                <div key={review._id} className="p-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 flex items-center justify-center font-cinzel text-sm font-bold text-gold"
                        style={{ border: '1px solid rgba(212,175,55,0.3)', background: 'rgba(212,175,55,0.05)' }}>
                        {review.name[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-cinzel text-xs text-gold/80">{review.name}</p>
                        <div className="flex gap-0.5 mt-0.5">
                          {[1,2,3,4,5].map(s => <svg key={s} className="h-2.5 w-2.5" fill={s <= review.rating ? '#D4AF37' : 'none'} stroke="#D4AF37" strokeWidth={1} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
                        </div>
                      </div>
                    </div>
                    <span className="font-poppins text-[10px] text-white/25">{new Date(review.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </div>
                  <p className="font-poppins text-xs text-white/50 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="pt-12" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
            <div className="text-center mb-10">
              <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/50 uppercase mb-2">You May Also Like</p>
              <h2 className="font-cinzel text-2xl font-bold text-gold tracking-wider">Related Products</h2>
              <div className="flex items-center justify-center gap-3 mt-4">
                <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37)' }}/>
                <span className="text-gold/40 text-xs">✦</span>
                <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #D4AF37, transparent)' }}/>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-16">
              {related.map(p => <ProductCard key={p._id} product={p}/>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
