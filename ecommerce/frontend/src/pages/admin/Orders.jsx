import { useState, useEffect } from 'react';
import api from '../../api';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['pending','confirmed','processing','shipped','delivered','cancelled'];
const STATUS_COLORS = {
  pending:    { bg:'rgba(212,175,55,0.12)', text:'#D4AF37', border:'rgba(212,175,55,0.3)' },
  confirmed:  { bg:'rgba(59,130,246,0.1)',  text:'#60a5fa', border:'rgba(59,130,246,0.3)' },
  processing: { bg:'rgba(139,92,246,0.1)',  text:'#a78bfa', border:'rgba(139,92,246,0.3)' },
  shipped:    { bg:'rgba(99,102,241,0.1)',   text:'#818cf8', border:'rgba(99,102,241,0.3)' },
  delivered:  { bg:'rgba(34,197,94,0.1)',   text:'#4ade80', border:'rgba(34,197,94,0.3)'  },
  cancelled:  { bg:'rgba(239,68,68,0.1)',   text:'#f87171', border:'rgba(239,68,68,0.3)'  },
};

export default function AdminOrders() {
  const [orders, setOrders]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(1);
  const [pagination, setPagination] = useState({});
  const [selected, setSelected] = useState(null);
  const [updating, setUpdating] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/orders?limit=15&page=${page}`);
      setOrders(data.orders);
      setPagination({ total: data.total, pages: data.pages, hasPrev: page > 1, hasNext: page < data.pages });
    } catch { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [page]);

  const handleStatusUpdate = async (orderId, status) => {
    setUpdating(true);
    try {
      await api.patch(`/orders/${orderId}/status`, { status });
      toast.success(`Status updated to ${status}`);
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status } : o));
      if (selected?._id === orderId) setSelected(prev => ({ ...prev, status }));
    } catch { toast.error('Failed to update'); }
    finally { setUpdating(false); }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 pb-5" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/40 uppercase mb-1">Admin</p>
        <h1 className="font-cinzel text-2xl font-bold gold-text">Orders</h1>
        {!loading && <p className="font-poppins text-xs text-white/30 mt-1">{pagination.total || 0} total orders</p>}
      </div>

      {/* Table */}
      <div style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'rgba(212,175,55,0.04)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
                {['Order #','Customer','Date','Total','Payment','Status','Action'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-cinzel text-[9px] tracking-widest text-gold/40 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? Array(8).fill(0).map((_, i) => (
                <tr key={i}><td colSpan={7} className="px-5 py-4"><div className="h-4 rounded-sm" style={{ background: 'rgba(212,175,55,0.05)' }}/></td></tr>
              )) : orders.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-16 text-center">
                  <p className="font-cinzel text-white/20 text-xs uppercase tracking-widest">No orders yet</p>
                </td></tr>
              ) : orders.map(order => {
                const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending;
                return (
                  <tr key={order._id} style={{ borderBottom: '1px solid rgba(212,175,55,0.06)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.03)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td className="px-5 py-3 font-cinzel text-xs text-gold">{order.orderNumber}</td>
                    <td className="px-5 py-3">
                      <p className="font-poppins text-xs text-white/60">{order.user?.name || 'N/A'}</p>
                      <p className="font-poppins text-[9px] text-white/25 truncate max-w-28">{order.user?.email}</p>
                    </td>
                    <td className="px-5 py-3 font-poppins text-xs text-white/40">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-5 py-3 font-cinzel text-xs text-gold">₹{order.totalPrice?.toLocaleString()}</td>
                    <td className="px-5 py-3">
                      <span className="font-cinzel text-[8px] tracking-wider px-2 py-0.5"
                        style={{
                          background: order.isPaid ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
                          color:      order.isPaid ? '#4ade80' : '#f87171',
                          border:     `1px solid ${order.isPaid ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`
                        }}>
                        {order.isPaid ? 'Paid' : 'Unpaid'}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="font-cinzel text-[9px] tracking-wider px-2.5 py-1 capitalize"
                        style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <button onClick={() => setSelected(order)} className="btn-gold-outline px-3 py-1 text-[9px] rounded-sm">Manage</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {pagination.pages > 1 && (
          <div className="flex justify-center items-center gap-2 p-4" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
            <button onClick={() => setPage(p => p-1)} disabled={!pagination.hasPrev}
              className="btn-gold-outline px-4 py-1.5 text-[9px] rounded-sm disabled:opacity-30">← PREV</button>
            <span className="font-cinzel text-[10px] text-gold/50">Page {page} of {pagination.pages}</span>
            <button onClick={() => setPage(p => p+1)} disabled={!pagination.hasNext}
              className="btn-gold-outline px-4 py-1.5 text-[9px] rounded-sm disabled:opacity-30">NEXT →</button>
          </div>
        )}
      </div>

      {/* Order Detail / Status Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)' }}
          onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto relative"
            style={{ background: '#111', border: '1px solid rgba(212,175,55,0.3)' }}
            onClick={e => e.stopPropagation()}>
            {[['top-3 left-3','1px 0 0 1px'],['top-3 right-3','1px 1px 0 0'],['bottom-3 left-3','0 0 1px 1px'],['bottom-3 right-3','0 1px 1px 0']].map(([pos, bw], i) => (
              <div key={i} className={`absolute ${pos} w-4 h-4`} style={{ borderColor: 'rgba(212,175,55,0.5)', borderStyle: 'solid', borderWidth: bw }}/>
            ))}

            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
              <div>
                <h2 className="font-cinzel text-sm text-gold">{selected.orderNumber}</h2>
                <p className="font-poppins text-[10px] text-white/30">{new Date(selected.createdAt).toLocaleString('en-IN')}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-white/30 hover:text-gold transition-colors">✕</button>
            </div>

            <div className="p-6 space-y-5">
              {/* Customer */}
              <div>
                <h3 className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase mb-2">Customer</h3>
                <p className="font-poppins text-xs text-white/60">{selected.user?.name}</p>
                <p className="font-poppins text-[10px] text-white/30">{selected.user?.email}</p>
              </div>

              {/* Items */}
              <div>
                <h3 className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase mb-3">Items ({selected.items?.length})</h3>
                <div className="space-y-2">
                  {selected.items?.map(item => (
                    <div key={item._id} className="flex justify-between items-center text-xs">
                      <span className="font-poppins text-white/50 truncate max-w-48">{item.name} ×{item.quantity}</span>
                      <span className="font-cinzel text-gold">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping */}
              <div>
                <h3 className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase mb-2">Shipping Address</h3>
                <p className="font-poppins text-xs text-white/40 leading-relaxed">
                  {selected.shippingAddress?.street}, {selected.shippingAddress?.city}, {selected.shippingAddress?.state} - {selected.shippingAddress?.zip}
                </p>
                {selected.shippingAddress?.phone && <p className="font-poppins text-[10px] text-white/30 mt-1">📞 {selected.shippingAddress.phone}</p>}
              </div>

              {/* Totals */}
              <div className="p-4 space-y-2" style={{ background: 'rgba(212,175,55,0.04)', border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="flex justify-between text-xs"><span className="font-poppins text-white/40">Subtotal</span><span className="font-cinzel text-white/50">₹{selected.subtotal?.toLocaleString()}</span></div>
                <div className="flex justify-between text-xs"><span className="font-poppins text-white/40">Shipping</span><span className="font-cinzel text-white/50">{selected.shippingPrice === 0 ? 'FREE' : `₹${selected.shippingPrice}`}</span></div>
                <div className="flex justify-between text-xs"><span className="font-poppins text-white/40">Tax</span><span className="font-cinzel text-white/50">₹{selected.taxPrice?.toFixed(2)}</span></div>
                <div className="flex justify-between font-bold pt-2" style={{ borderTop: '1px solid rgba(212,175,55,0.15)' }}>
                  <span className="font-cinzel text-sm text-gold">Total</span>
                  <span className="font-cinzel text-sm text-gold">₹{selected.totalPrice?.toLocaleString()}</span>
                </div>
              </div>

              {/* Update Status */}
              <div>
                <h3 className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase mb-3">Update Status</h3>
                <div className="grid grid-cols-3 gap-2">
                  {STATUS_OPTIONS.map(status => {
                    const sc = STATUS_COLORS[status] || STATUS_COLORS.pending;
                    const isActive = selected.status === status;
                    return (
                      <button key={status} disabled={updating || isActive}
                        onClick={() => handleStatusUpdate(selected._id, status)}
                        className="py-2 px-3 font-cinzel text-[9px] tracking-wider capitalize transition-all disabled:cursor-not-allowed"
                        style={{
                          background: isActive ? sc.bg : 'transparent',
                          color:      isActive ? sc.text : 'rgba(255,255,255,0.3)',
                          border:     `1px solid ${isActive ? sc.border : 'rgba(255,255,255,0.1)'}`,
                          opacity:    updating && !isActive ? 0.5 : 1,
                        }}
                        onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = sc.border; e.currentTarget.style.color = sc.text; } }}
                        onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; } }}>
                        {status}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
