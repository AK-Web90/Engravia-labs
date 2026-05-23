import { Link, useNavigate } from 'react-router-dom';
import { useCartStore, useAuthStore } from '../store';
import toast from 'react-hot-toast';

export default function Cart() {
  const { items, removeItem, updateQty, clearCart, totalPrice, totalItems } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const subtotal = typeof totalPrice === 'function' ? totalPrice() : 0;
  const shipping = subtotal >= 1999 ? 0 : 200;
  const tax = Math.round(subtotal * 0.18 * 100) / 100;
  const total = subtotal + shipping + tax;
  const count = typeof totalItems === 'function' ? totalItems() : items.length;

  if (items.length === 0) return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '120px' }}>
      <div className="text-center py-20 px-4">
        <div className="text-6xl mb-6 opacity-20">◈</div>
        <h2 className="font-cinzel text-2xl font-bold text-gold mb-3">Your Cart is Empty</h2>
        <p className="font-poppins text-sm text-white/40 mb-8">Discover our premium engravings and personalize your space</p>
        <Link to="/products" className="btn-gold px-10 py-3.5 text-[11px] inline-block">EXPLORE COLLECTION</Link>
      </div>
    </div>
  );

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      <div className="py-8" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <h1 className="font-cinzel text-2xl font-bold gold-text">Your Cart</h1>
          <span className="font-poppins text-xs text-white/30">{count} item{count !== 1 ? 's' : ''}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center pb-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
              <span className="font-cinzel text-xs tracking-widest text-gold/60 uppercase">Product</span>
              <div className="flex gap-16">
                <span className="font-cinzel text-xs tracking-widest text-gold/60 uppercase hidden sm:block">Price</span>
                <span className="font-cinzel text-xs tracking-widest text-gold/60 uppercase hidden sm:block">Qty</span>
                <span className="font-cinzel text-xs tracking-widest text-gold/60 uppercase">Total</span>
              </div>
            </div>

            {items.map(item => (
              <div key={item._id} className="flex items-center gap-4 py-5" style={{ borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
                <Link to={`/products/${item._id}`} className="flex-shrink-0">
                  <img
                    src={item.images?.[0] || `https://placehold.co/80x80/111111/D4AF37?text=P`}
                    alt={item.name}
                    className="w-20 h-20 object-cover"
                    style={{ border: '1px solid rgba(212,175,55,0.2)' }}
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item._id}`} className="font-cinzel text-sm text-white/80 hover:text-gold transition-colors line-clamp-2">{item.name}</Link>
                  {item.brand && <p className="font-poppins text-[10px] text-white/30 mt-0.5">{item.brand}</p>}
                  <p className="font-cinzel text-sm text-gold mt-1">₹{item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center" style={{ border: '1px solid rgba(212,175,55,0.25)' }}>
                  <button onClick={() => updateQty(item._id, item.quantity - 1)} className="w-8 h-8 text-gold/50 hover:text-gold transition-colors font-poppins">−</button>
                  <span className="w-8 text-center font-cinzel text-xs text-gold border-x" style={{ borderColor: 'rgba(212,175,55,0.2)' }}>{item.quantity}</span>
                  <button onClick={() => updateQty(item._id, item.quantity + 1)} className="w-8 h-8 text-gold/50 hover:text-gold transition-colors font-poppins">+</button>
                </div>
                <div className="text-right ml-4">
                  <p className="font-cinzel text-sm text-gold">₹{(item.price * item.quantity).toLocaleString()}</p>
                  <button onClick={() => { removeItem(item._id); toast.success('Removed'); }}
                    className="font-poppins text-[9px] text-red-400/50 hover:text-red-400 transition-colors mt-1">Remove</button>
                </div>
              </div>
            ))}

            <div className="flex justify-between pt-4">
              <Link to="/products" className="btn-gold-outline px-5 py-2 text-[10px]">← CONTINUE SHOPPING</Link>
              <button onClick={() => { clearCart(); toast.success('Cart cleared'); }} className="font-poppins text-xs text-red-400/50 hover:text-red-400 transition-colors">Clear All</button>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="sticky top-24 p-6" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
              {/* Corner ornaments */}
              <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.5)', borderLeft: '1px solid rgba(212,175,55,0.5)' }}/>
              <div className="absolute bottom-3 right-3 w-3 h-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.5)', borderRight: '1px solid rgba(212,175,55,0.5)' }}/>

              <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase mb-6">Order Summary</h2>

              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between">
                  <span className="font-poppins text-xs text-white/40">Subtotal ({count} items)</span>
                  <span className="font-cinzel text-xs text-white/70">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-poppins text-xs text-white/40">Shipping</span>
                  <span className={`font-cinzel text-xs ${shipping === 0 ? 'text-green-400' : 'text-white/70'}`}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="font-poppins text-[10px] text-gold/50 py-2 px-3" style={{ background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.15)' }}>
                    Add ₹{(1999 - subtotal).toLocaleString()} more for free shipping
                  </p>
                )}
                <div className="flex justify-between">
                  <span className="font-poppins text-xs text-white/40">Tax (18% GST)</span>
                  <span className="font-cinzel text-xs text-white/70">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-4" style={{ borderTop: '1px solid rgba(212,175,55,0.15)' }}>
                  <span className="font-cinzel text-sm text-gold tracking-wider">Total</span>
                  <span className="font-cinzel text-lg text-gold">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button onClick={() => isAuthenticated ? navigate('/checkout') : navigate('/login?redirect=/checkout')}
                className="btn-gold w-full py-3.5 text-[11px] rounded-sm mb-3">
                {isAuthenticated ? 'PROCEED TO CHECKOUT' : 'SIGN IN TO CHECKOUT'}
              </button>

              <div className="flex items-center justify-center gap-2 mt-4 font-poppins text-[9px] text-white/25">
                🔒 Secure checkout · All transactions encrypted
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
