import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore, useAuthStore } from '../store';
import api from '../api';
import toast from 'react-hot-toast';

const STEPS = ['Shipping Details', 'Shipping Method', 'Payment Method'];

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({ name: user?.name || '', phone: '', street: '', city: '', state: '', zip: '', country: 'India' });

  const subtotal = typeof totalPrice === 'function' ? totalPrice() : 0;
  const shipping = subtotal >= 1999 ? 0 : 200;
  const tax = Math.round(subtotal * 0.18 * 100) / 100;
  const total = subtotal + shipping + tax;

  if (items.length === 0) { navigate('/cart'); return null; }

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const { data } = await api.post('/orders', {
        items: items.map(i => ({ product: i._id, quantity: i.quantity })),
        shippingAddress: address,
        paymentMethod: 'cod'
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to place order');
    } finally { setLoading(false); }
  };

  const Section = ({ children }) => (
    <div className="relative p-6 mb-4" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
      <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.5)', borderLeft: '1px solid rgba(212,175,55,0.5)' }}/>
      <div className="absolute bottom-3 right-3 w-3 h-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.5)', borderRight: '1px solid rgba(212,175,55,0.5)' }}/>
      {children}
    </div>
  );

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      <div className="py-8" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-cinzel text-2xl font-bold gold-text mb-6">Checkout</h1>
          {/* Stepper */}
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div className={`flex items-center gap-2 ${i <= step ? 'text-gold' : 'text-white/20'}`}>
                  <div className={`w-7 h-7 flex items-center justify-center font-cinzel text-xs border transition-all ${i < step ? 'bg-gold text-black border-gold' : i === step ? 'border-gold text-gold' : 'border-white/15 text-white/20'}`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className="font-cinzel text-[9px] tracking-wider uppercase hidden sm:block">{s}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-3 ${i < step ? 'bg-gold' : 'bg-white/10'}`}/>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">

            {/* Step 0 — Shipping Address */}
            {step === 0 && (
              <Section>
                <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase mb-6">Shipping Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', field: 'name', col: 2, placeholder: 'John Doe' },
                    { label: 'Phone Number', field: 'phone', col: 2, placeholder: '+91 98765 43210' },
                    { label: 'Street Address', field: 'street', col: 2, placeholder: '123, MG Road' },
                    { label: 'City', field: 'city', col: 1, placeholder: 'New Delhi' },
                    { label: 'State', field: 'state', col: 1, placeholder: 'Delhi' },
                    { label: 'ZIP Code', field: 'zip', col: 1, placeholder: '110001' },
                    { label: 'Country', field: 'country', col: 1, placeholder: 'India' },
                  ].map(({ label, field, col, placeholder }) => (
                    <div key={field} className={col === 2 ? 'sm:col-span-2' : ''}>
                      <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">{label} *</label>
                      <input required value={address[field]} onChange={e => setAddress(a => ({ ...a, [field]: e.target.value }))}
                        placeholder={placeholder} className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                    </div>
                  ))}
                </div>
                <button onClick={() => {
                  if (!address.name || !address.phone || !address.street || !address.city || !address.state || !address.zip) {
                    toast.error('Please fill all required fields'); return;
                  }
                  setStep(1);
                }} className="btn-gold mt-6 px-10 py-3 text-[11px] rounded-sm">
                  CONTINUE →
                </button>
              </Section>
            )}

            {/* Step 1 — Shipping Method */}
            {step === 1 && (
              <Section>
                <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase mb-6">Shipping Method</h2>
                <div className="space-y-3 mb-6">
                  {[
                    { label: 'Standard Delivery', sub: '5–7 business days', price: shipping === 0 ? 'FREE' : '₹200', selected: true },
                    { label: 'Express Delivery', sub: '2–3 business days', price: '₹399', selected: false },
                  ].map((opt, i) => (
                    <div key={i} className="flex items-center justify-between p-4 cursor-pointer transition-all"
                      style={{ border: opt.selected ? '1px solid #D4AF37' : '1px solid rgba(212,175,55,0.15)', background: opt.selected ? 'rgba(212,175,55,0.06)' : 'transparent' }}>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 flex items-center justify-center" style={{ border: '1px solid rgba(212,175,55,0.5)' }}>
                          {opt.selected && <div className="w-2 h-2" style={{ background: '#D4AF37' }}/>}
                        </div>
                        <div>
                          <p className="font-cinzel text-xs text-white/80">{opt.label}</p>
                          <p className="font-poppins text-[10px] text-white/30">{opt.sub}</p>
                        </div>
                      </div>
                      <span className={`font-cinzel text-sm ${opt.selected ? 'text-gold' : 'text-white/40'}`}>{opt.price}</span>
                    </div>
                  ))}
                </div>

                {/* Review items */}
                <div className="mb-6">
                  <h3 className="font-cinzel text-[10px] tracking-widest text-gold/60 uppercase mb-4">Order Items</h3>
                  <div className="space-y-3">
                    {items.map(item => (
                      <div key={item._id} className="flex items-center gap-4 py-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
                        <img src={item.images?.[0] || 'https://placehold.co/48x48/111/D4AF37?text=P'} alt={item.name}
                          className="w-12 h-12 object-cover" style={{ border: '1px solid rgba(212,175,55,0.2)' }}/>
                        <div className="flex-1">
                          <p className="font-cinzel text-xs text-white/70">{item.name}</p>
                          <p className="font-poppins text-[10px] text-white/30">Qty: {item.quantity}</p>
                        </div>
                        <span className="font-cinzel text-xs text-gold">₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="btn-gold-outline px-6 py-3 text-[11px] rounded-sm">← BACK</button>
                  <button onClick={() => setStep(2)} className="btn-gold flex-1 py-3 text-[11px] rounded-sm">CONTINUE →</button>
                </div>
              </Section>
            )}

            {/* Step 2 — Payment */}
            {step === 2 && (
              <Section>
                <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase mb-6">Payment Method</h2>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-4 p-4" style={{ border: '1px solid #D4AF37', background: 'rgba(212,175,55,0.06)' }}>
                    <div className="w-4 h-4 flex items-center justify-center" style={{ border: '1px solid #D4AF37' }}>
                      <div className="w-2 h-2" style={{ background: '#D4AF37' }}/>
                    </div>
                    <div className="flex-1">
                      <p className="font-cinzel text-xs text-gold">Cash on Delivery</p>
                      <p className="font-poppins text-[10px] text-white/30">Pay when your order arrives</p>
                    </div>
                    <span className="text-xl">💵</span>
                  </div>

                  <div className="flex items-center gap-4 p-4 opacity-40 cursor-not-allowed" style={{ border: '1px solid rgba(212,175,55,0.15)' }}>
                    <div className="w-4 h-4" style={{ border: '1px solid rgba(212,175,55,0.3)' }}/>
                    <div className="flex-1">
                      <p className="font-cinzel text-xs text-white/50">Credit / Debit Card</p>
                      <p className="font-poppins text-[10px] text-white/20">Visa, Mastercard, RuPay via Stripe</p>
                    </div>
                    <span className="font-cinzel text-[9px] px-2 py-1 text-gold/50" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>COMING SOON</span>
                  </div>

                  <div className="flex items-center gap-4 p-4 opacity-40 cursor-not-allowed" style={{ border: '1px solid rgba(212,175,55,0.15)' }}>
                    <div className="w-4 h-4" style={{ border: '1px solid rgba(212,175,55,0.3)' }}/>
                    <div className="flex-1">
                      <p className="font-cinzel text-xs text-white/50">UPI / RazorPay</p>
                      <p className="font-poppins text-[10px] text-white/20">PhonePe, GPay, Paytm</p>
                    </div>
                    <span className="font-cinzel text-[9px] px-2 py-1 text-gold/50" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>COMING SOON</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 mb-6" style={{ background: 'rgba(212,175,55,0.04)', border: '1px solid rgba(212,175,55,0.15)' }}>
                  <span className="text-gold text-base mt-0.5">🔒</span>
                  <p className="font-poppins text-[11px] text-white/40 leading-relaxed">Your order information is safe and secure. All transactions are processed through encrypted channels.</p>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-gold-outline px-6 py-3 text-[11px] rounded-sm">← BACK</button>
                  <button onClick={handlePlaceOrder} disabled={loading}
                    className="btn-gold flex-1 py-3 text-[11px] rounded-sm disabled:opacity-60">
                    {loading ? 'PLACING ORDER...' : `PLACE ORDER · ₹${total.toFixed(2)}`}
                  </button>
                </div>
              </Section>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="sticky top-24 relative p-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
              <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.5)', borderLeft: '1px solid rgba(212,175,55,0.5)' }}/>
              <div className="absolute bottom-3 right-3 w-3 h-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.5)', borderRight: '1px solid rgba(212,175,55,0.5)' }}/>

              <h3 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-5">Order Summary</h3>

              <div className="space-y-2 text-sm mb-4">
                {items.map(i => (
                  <div key={i._id} className="flex justify-between gap-2">
                    <span className="font-poppins text-[11px] text-white/40 truncate">{i.name} ×{i.quantity}</span>
                    <span className="font-cinzel text-[11px] text-white/60 flex-shrink-0">₹{(i.price * i.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', background: 'rgba(212,175,55,0.15)', marginBottom: '12px' }}/>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="font-poppins text-xs text-white/40">Subtotal</span>
                  <span className="font-cinzel text-xs text-white/60">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-poppins text-xs text-white/40">Shipping</span>
                  <span className={`font-cinzel text-xs ${shipping === 0 ? 'text-green-400' : 'text-white/60'}`}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-poppins text-xs text-white/40">Tax (GST 18%)</span>
                  <span className="font-cinzel text-xs text-white/60">₹{tax.toFixed(2)}</span>
                </div>
                <div style={{ height: '1px', background: 'rgba(212,175,55,0.15)', margin: '8px 0' }}/>
                <div className="flex justify-between">
                  <span className="font-cinzel text-sm text-gold">Total</span>
                  <span className="font-cinzel text-lg text-gold">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-5 pt-4" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="font-cinzel text-[9px] tracking-widest text-gold/40 uppercase mb-2">Shipping to</div>
                <p className="font-poppins text-[11px] text-white/40">{address.name || '—'}</p>
                {address.city && <p className="font-poppins text-[11px] text-white/30">{address.city}, {address.state}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
