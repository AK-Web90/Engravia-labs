import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

const STATUS_STEPS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];
const STATUS_COLORS = {
  pending:    { bg: 'rgba(234,179,8,0.12)',  text: '#D4AF37', border: 'rgba(212,175,55,0.3)' },
  confirmed:  { bg: 'rgba(59,130,246,0.1)',  text: '#60a5fa', border: 'rgba(59,130,246,0.3)' },
  processing: { bg: 'rgba(139,92,246,0.1)',  text: '#a78bfa', border: 'rgba(139,92,246,0.3)' },
  shipped:    { bg: 'rgba(99,102,241,0.1)',  text: '#818cf8', border: 'rgba(99,102,241,0.3)'  },
  delivered:  { bg: 'rgba(34,197,94,0.1)',   text: '#4ade80', border: 'rgba(34,197,94,0.3)'   },
  cancelled:  { bg: 'rgba(239,68,68,0.1)',   text: '#f87171', border: 'rgba(239,68,68,0.3)'   },
};

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/orders/${id}`).then(r => setOrder(r.data.order)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '120px' }}>
      <div className="max-w-4xl mx-auto px-4"><div className="h-96 rounded-sm" style={{ background: '#111', animation: 'pulse 2s infinite' }}/></div>
    </div>
  );

  if (!order) return null;

  const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending;
  const currentStep = STATUS_STEPS.indexOf(order.status);

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      <div className="py-8" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 flex-wrap">
            <Link to="/orders" className="font-poppins text-xs text-white/30 hover:text-gold transition-colors">← My Orders</Link>
            <span className="text-white/15">/</span>
            <span className="font-cinzel text-sm text-gold font-bold">{order.orderNumber}</span>
            <span className="font-cinzel text-[9px] tracking-wider px-2.5 py-1 capitalize"
              style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
              {order.status}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Progress tracker */}
        {!['cancelled', 'refunded'].includes(order.status) && (
          <div className="relative p-6 mb-6" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
            <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.5)', borderLeft: '1px solid rgba(212,175,55,0.5)' }}/>
            <div className="absolute bottom-3 right-3 w-3 h-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.5)', borderRight: '1px solid rgba(212,175,55,0.5)' }}/>
            <h2 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-6">Order Progress</h2>
            <div className="flex items-center">
              {STATUS_STEPS.map((s, i) => (
                <div key={s} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-8 h-8 flex items-center justify-center font-cinzel text-xs border transition-all ${i < currentStep ? 'bg-gold border-gold text-black' : i === currentStep ? 'border-gold text-gold' : 'border-white/15 text-white/20'}`}>
                      {i < currentStep ? '✓' : i + 1}
                    </div>
                    <span className={`font-cinzel text-[9px] tracking-wider capitalize hidden sm:block ${i <= currentStep ? 'text-gold/70' : 'text-white/20'}`}>{s}</span>
                  </div>
                  {i < STATUS_STEPS.length - 1 && (
                    <div className="flex-1 h-px mx-2 mb-5 transition-all" style={{ background: i < currentStep ? '#D4AF37' : 'rgba(255,255,255,0.1)' }}/>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Items + Address */}
          <div className="md:col-span-2 space-y-5">
            <div className="relative p-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
              <h2 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-5">Order Items</h2>
              <div className="space-y-4">
                {order.items.map(item => (
                  <div key={item._id} className="flex items-center gap-4 pb-4" style={{ borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
                    <img src={item.image || 'https://placehold.co/56x56/111/D4AF37?text=P'} alt={item.name}
                      className="w-14 h-14 object-cover flex-shrink-0" style={{ border: '1px solid rgba(212,175,55,0.2)' }}/>
                    <div className="flex-1 min-w-0">
                      <p className="font-cinzel text-xs text-white/80 line-clamp-1">{item.name}</p>
                      <p className="font-poppins text-[10px] text-white/30 mt-0.5">Qty: {item.quantity} × ₹{item.price.toLocaleString()}</p>
                    </div>
                    <span className="font-cinzel text-sm text-gold">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
              <h2 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-4">Shipping Address</h2>
              <div className="font-poppins text-xs space-y-1">
                <p className="text-white/70 font-medium">{order.shippingAddress?.name}</p>
                <p className="text-white/40">{order.shippingAddress?.street}</p>
                <p className="text-white/40">{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.zip}</p>
                <p className="text-white/40">{order.shippingAddress?.country}</p>
                {order.shippingAddress?.phone && <p className="text-white/40 mt-1">📞 {order.shippingAddress.phone}</p>}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="relative p-5 h-fit" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
            <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.5)', borderLeft: '1px solid rgba(212,175,55,0.5)' }}/>
            <div className="absolute bottom-3 right-3 w-3 h-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.5)', borderRight: '1px solid rgba(212,175,55,0.5)' }}/>
            <h2 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-5">Order Summary</h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between"><span className="font-poppins text-xs text-white/40">Subtotal</span><span className="font-cinzel text-xs text-white/60">₹{order.subtotal?.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="font-poppins text-xs text-white/40">Shipping</span><span className="font-cinzel text-xs text-white/60">{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}</span></div>
              <div className="flex justify-between"><span className="font-poppins text-xs text-white/40">Tax</span><span className="font-cinzel text-xs text-white/60">₹{order.taxPrice?.toFixed(2)}</span></div>
              <div className="flex justify-between pt-3" style={{ borderTop: '1px solid rgba(212,175,55,0.15)' }}>
                <span className="font-cinzel text-sm text-gold">Total</span>
                <span className="font-cinzel text-lg text-gold">₹{order.totalPrice?.toLocaleString()}</span>
              </div>
            </div>
            <div className="mt-5 pt-4 space-y-2" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
              <div className="flex justify-between"><span className="font-poppins text-[10px] text-white/30">Payment</span><span className="font-cinzel text-[10px] text-white/50 capitalize">{order.paymentMethod}</span></div>
              <div className="flex justify-between">
                <span className="font-poppins text-[10px] text-white/30">Paid</span>
                <span className={`font-cinzel text-[10px] ${order.isPaid ? 'text-green-400' : 'text-red-400/70'}`}>{order.isPaid ? 'Yes' : 'Pending'}</span>
              </div>
              <div className="flex justify-between"><span className="font-poppins text-[10px] text-white/30">Date</span><span className="font-cinzel text-[10px] text-white/50">{new Date(order.createdAt).toLocaleDateString('en-IN')}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
