import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const STATUS_COLORS = {
  pending:    { bg: 'rgba(234,179,8,0.12)',  text: '#D4AF37', border: 'rgba(212,175,55,0.3)' },
  confirmed:  { bg: 'rgba(59,130,246,0.1)',  text: '#60a5fa', border: 'rgba(59,130,246,0.3)' },
  processing: { bg: 'rgba(139,92,246,0.1)',  text: '#a78bfa', border: 'rgba(139,92,246,0.3)' },
  shipped:    { bg: 'rgba(99,102,241,0.1)',  text: '#818cf8', border: 'rgba(99,102,241,0.3)' },
  delivered:  { bg: 'rgba(34,197,94,0.1)',   text: '#4ade80', border: 'rgba(34,197,94,0.3)'  },
  cancelled:  { bg: 'rgba(239,68,68,0.1)',   text: '#f87171', border: 'rgba(239,68,68,0.3)'  },
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my').then(r => setOrders(r.data.orders)).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      <div className="py-8" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/40 uppercase mb-1">Account</p>
          <h1 className="font-cinzel text-2xl font-bold gold-text">My Orders</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="h-28 rounded-sm" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.1)', animation: 'pulse 2s infinite' }}/>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-6 opacity-10 font-cinzel text-gold">◈</div>
            <h2 className="font-cinzel text-xl font-bold text-gold/40 mb-3">No Orders Yet</h2>
            <p className="font-poppins text-xs text-white/25 mb-8">Start shopping to see your orders here</p>
            <Link to="/products" className="btn-gold px-10 py-3 text-[11px] inline-block">EXPLORE COLLECTION</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => {
              const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending;
              return (
                <Link key={order._id} to={`/orders/${order._id}`}
                  className="block group relative transition-all duration-200"
                  style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
                  {/* Gold hover line */}
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" style={{ background: '#D4AF37' }}/>

                  <div className="p-5 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-cinzel text-sm text-gold font-semibold">{order.orderNumber}</span>
                        <span className="font-cinzel text-[9px] tracking-wider px-2.5 py-1 capitalize"
                          style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
                          {order.status}
                        </span>
                      </div>
                      <p className="font-poppins text-[11px] text-white/30 mb-3">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      <div className="flex items-center gap-2">
                        {order.items?.slice(0, 3).map(item => (
                          <img key={item._id} src={item.image || 'https://placehold.co/36x36/111/D4AF37?text=P'} alt={item.name}
                            className="w-9 h-9 object-cover" style={{ border: '1px solid rgba(212,175,55,0.2)' }}/>
                        ))}
                        {order.items?.length > 3 && (
                          <span className="font-poppins text-[10px] text-white/30">+{order.items.length - 3}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-cinzel text-xl text-gold font-bold">₹{order.totalPrice?.toLocaleString()}</p>
                      <p className="font-poppins text-[10px] text-white/30 mt-0.5">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</p>
                      <span className="font-cinzel text-[10px] text-gold/50 group-hover:text-gold transition-colors mt-2 inline-block tracking-wider">VIEW DETAILS →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
