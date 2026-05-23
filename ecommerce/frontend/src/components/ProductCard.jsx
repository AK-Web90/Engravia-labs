import { Link } from 'react-router-dom';
import { useCartStore, useWishlistStore } from '../store';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const addItem = useCartStore(s => s.addItem);
  const { toggle, has } = useWishlistStore();
  const inWishlist = has(product._id);

  const discount = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100) : 0;

  const handleAdd = e => {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };
  const handleWish = e => {
    e.preventDefault();
    toggle(product);
    toast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist', { icon: inWishlist ? '💔' : '❤️' });
  };

  return (
    <Link to={`/products/${product._id}`}
      className="group block relative"
      style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '2px', overflow: 'hidden' }}>

      {/* Image */}
      <div className="relative overflow-hidden aspect-square" style={{ background: '#0d0d0d' }}>
        <img
          src={product.images?.[0] || `https://placehold.co/400x400/111111/D4AF37?text=${encodeURIComponent(product.name)}`}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Gold overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'rgba(212,175,55,0.06)' }}/>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="font-cinzel text-[9px] tracking-wider px-2 py-1"
              style={{ background: '#D4AF37', color: '#0D0D0D', fontWeight: 700 }}>{discount}% OFF</span>
          )}
          {product.isFeatured && (
            <span className="font-cinzel text-[9px] tracking-wider px-2 py-1"
              style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.5)', color: '#D4AF37' }}>Featured</span>
          )}
          {product.stock === 0 && (
            <span className="font-cinzel text-[9px] tracking-wider px-2 py-1"
              style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}>Sold Out</span>
          )}
        </div>

        {/* Wishlist */}
        <button onClick={handleWish}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
          style={{ background: 'rgba(13,13,13,0.8)', border: '1px solid rgba(212,175,55,0.3)' }}>
          <svg className={`h-4 w-4 ${inWishlist ? 'text-gold fill-gold' : 'text-gold/70'}`} style={{ color: '#D4AF37', fill: inWishlist ? '#D4AF37' : 'none' }}
            stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>

        {/* Gold bottom line on hover */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
          style={{ background: 'linear-gradient(90deg, #B8860B, #D4AF37, #B8860B)' }}/>
      </div>

      {/* Info */}
      <div className="p-4" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
        <p className="font-cinzel text-[9px] tracking-[0.2em] text-gold/60 mb-1 uppercase">
          {product.brand || product.category?.name || 'Engravia Labs'}
        </p>
        <h3 className="font-cinzel text-sm text-white/90 group-hover:text-gold transition-colors duration-200 leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>

        {product.numReviews > 0 && (
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex">
              {[1,2,3,4,5].map(s => (
                <svg key={s} className="h-2.5 w-2.5" fill={s <= Math.round(product.rating) ? '#D4AF37' : 'none'}
                  stroke="#D4AF37" strokeWidth={1} viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <span className="font-poppins text-[9px] text-white/30">({product.numReviews})</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <span className="font-cinzel text-base text-gold font-semibold">₹{product.price.toLocaleString()}</span>
            {discount > 0 && <span className="font-poppins text-[10px] text-white/30 line-through ml-2">₹{product.comparePrice.toLocaleString()}</span>}
          </div>
          <button onClick={handleAdd} disabled={product.stock === 0}
            className="btn-gold px-3 py-1.5 rounded-sm text-[9px] disabled:opacity-40 disabled:cursor-not-allowed">
            {product.stock === 0 ? 'Sold Out' : 'Add'}
          </button>
        </div>
      </div>

      {/* Corner ornaments */}
      <div className="absolute top-0 left-0 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.5)', borderLeft: '1px solid rgba(212,175,55,0.5)' }}/>
      <div className="absolute bottom-0 right-0 w-3 h-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.5)', borderRight: '1px solid rgba(212,175,55,0.5)' }}/>
    </Link>
  );
}
