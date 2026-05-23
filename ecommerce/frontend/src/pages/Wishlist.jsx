import { Link } from 'react-router-dom';
import { useWishlistStore, useCartStore } from '../store';
import toast from 'react-hot-toast';

export default function Wishlist() {
  const { items, toggle } = useWishlistStore();
  const addItem = useCartStore(s => s.addItem);

  if (items.length === 0) return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '120px' }}>
      <div className="text-center py-20 px-4">
        <div className="font-cinzel text-6xl text-gold/10 mb-6">♡</div>
        <h2 className="font-cinzel text-2xl font-bold text-gold/40 mb-3">Your Wishlist is Empty</h2>
        <p className="font-poppins text-sm text-white/25 mb-8">Save pieces you love for later</p>
        <Link to="/products" className="btn-gold px-10 py-3.5 text-[11px] inline-block">BROWSE COLLECTION</Link>
      </div>
    </div>
  );

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      <div className="py-8" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/40 uppercase mb-1">Account</p>
          <h1 className="font-cinzel text-2xl font-bold gold-text">My Wishlist ({items.length})</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(item => (
            <div key={item._id} className="flex gap-4 relative group"
              style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)', padding: '16px' }}>
              <div className="absolute top-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}/>
              <Link to={`/products/${item._id}`} className="flex-shrink-0">
                <img src={item.images?.[0] || 'https://placehold.co/80x80/111/D4AF37?text=P'} alt={item.name}
                  className="w-20 h-20 object-cover" style={{ border: '1px solid rgba(212,175,55,0.2)' }}/>
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/products/${item._id}`} className="font-cinzel text-sm text-white/80 hover:text-gold transition-colors line-clamp-2 block">
                  {item.name}
                </Link>
                <p className="font-cinzel text-base text-gold font-bold mt-1">₹{item.price?.toLocaleString()}</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => { addItem(item); toast.success('Added to cart!'); }}
                    className="btn-gold px-3 py-1.5 text-[9px] rounded-sm flex-1">ADD TO CART</button>
                  <button onClick={() => { toggle(item); toast('Removed from wishlist', { icon: '💔' }); }}
                    className="w-8 h-8 flex items-center justify-center text-gold/30 hover:text-red-400 transition-colors"
                    style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
