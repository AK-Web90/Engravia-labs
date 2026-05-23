import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';

const STATUS_COLORS = {
  pending:    { bg: 'rgba(212,175,55,0.12)', text: '#D4AF37', border: 'rgba(212,175,55,0.3)' },
  confirmed:  { bg: 'rgba(59,130,246,0.1)',  text: '#60a5fa', border: 'rgba(59,130,246,0.3)' },
  processing: { bg: 'rgba(139,92,246,0.1)',  text: '#a78bfa', border: 'rgba(139,92,246,0.3)' },
  shipped:    { bg: 'rgba(99,102,241,0.1)',  text: '#818cf8', border: 'rgba(99,102,241,0.3)' },
  delivered:  { bg: 'rgba(34,197,94,0.1)',   text: '#4ade80', border: 'rgba(34,197,94,0.3)'  },
  cancelled:  { bg: 'rgba(239,68,68,0.1)',   text: '#f87171', border: 'rgba(239,68,68,0.3)'  },
};

function StatCard({ label, value, sub, icon, color }) {
  const colors = {
    green:  { bg: 'rgba(34,197,94,0.08)',  border: 'rgba(34,197,94,0.2)',  text: '#4ade80' },
    blue:   { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', text: '#60a5fa' },
    purple: { bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)', text: '#a78bfa' },
    gold:   { bg: 'rgba(212,175,55,0.08)', border: 'rgba(212,175,55,0.2)', text: '#D4AF37' },
  };
  const c = colors[color] || colors.gold;
  return (
    <div className="relative p-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
      <div className="absolute top-2 left-2 w-2.5 h-2.5" style={{ borderTop: '1px solid rgba(212,175,55,0.4)', borderLeft: '1px solid rgba(212,175,55,0.4)' }}/>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-cinzel text-[9px] tracking-widest text-white/30 uppercase mb-2">{label}</p>
          <p className="font-cinzel text-2xl font-bold" style={{ color: c.text }}>{value}</p>
          {sub && <p className="font-poppins text-[10px] text-white/25 mt-1">{sub}</p>}
        </div>
        <div className="w-10 h-10 flex items-center justify-center text-xl"
          style={{ background: c.bg, border: `1px solid ${c.border}` }}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats]   = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          api.get('/orders?limit=6'),
          api.get('/products?limit=1')
        ]);
        const allOrders = ordersRes.data.orders || [];
        const revenue = allOrders.filter(o => o.isPaid).reduce((s, o) => s + (o.totalPrice || 0), 0);
        setOrders(allOrders);
        setStats({
          totalOrders:   ordersRes.data.total || 0,
          totalRevenue:  revenue,
          totalProducts: productsRes.data.pagination?.total || 0,
          pendingOrders: allOrders.filter(o => o.status === 'pending').length,
        });
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 pb-5" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/40 uppercase mb-1">Admin Panel</p>
        <h1 className="font-cinzel text-2xl font-bold gold-text">Dashboard</h1>
        <p className="font-poppins text-xs text-white/30 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {loading ? Array(4).fill(0).map((_, i) => (
          <div key={i} className="h-28 rounded-sm" style={{ background: '#111', animation: 'pulse 2s infinite' }}/>
        )) : (
          <>
            <StatCard label="Total Revenue"  value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`} icon="💰" sub="From paid orders"    color="green"  />
            <StatCard label="Total Orders"   value={stats?.totalOrders   || 0}  icon="◉" sub="All time"            color="blue"   />
            <StatCard label="Total Products" value={stats?.totalProducts || 0}  icon="◈" sub="Active listings"     color="purple" />
            <StatCard label="Pending Orders" value={stats?.pendingOrders || 0}  icon="✦" sub="Awaiting action"     color="gold"   />
          </>
        )}
      </div>

      {/* Recent Orders table */}
      <div style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }} className="mb-6">
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
          <h2 className="font-cinzel text-xs tracking-widest text-gold uppercase">Recent Orders</h2>
          <Link to="/admin/orders" className="font-cinzel text-[9px] tracking-widest text-gold/50 hover:text-gold transition-colors uppercase">
            View All →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'rgba(212,175,55,0.04)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
                {['Order #','Customer','Date','Amount','Status'].map(h => (
                  <th key={h} className="text-left px-6 py-3 font-cinzel text-[9px] tracking-widest text-gold/40 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? Array(4).fill(0).map((_, i) => (
                <tr key={i}><td colSpan={5} className="px-6 py-4"><div className="h-4 rounded-sm" style={{ background: 'rgba(212,175,55,0.05)' }}/></td></tr>
              )) : orders.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-12 text-center">
                  <p className="font-cinzel text-white/20 text-xs uppercase tracking-widest">No orders yet</p>
                </td></tr>
              ) : orders.map(order => {
                const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending;
                return (
                  <tr key={order._id} className="transition-colors" style={{ borderBottom: '1px solid rgba(212,175,55,0.06)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.03)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td className="px-6 py-3.5 font-cinzel text-xs text-gold">{order.orderNumber}</td>
                    <td className="px-6 py-3.5">
                      <p className="font-poppins text-xs text-white/60">{order.user?.name || 'N/A'}</p>
                      <p className="font-poppins text-[10px] text-white/25 truncate max-w-32">{order.user?.email}</p>
                    </td>
                    <td className="px-6 py-3.5 font-poppins text-xs text-white/40">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-6 py-3.5 font-cinzel text-xs text-gold">₹{order.totalPrice?.toLocaleString()}</td>
                    <td className="px-6 py-3.5">
                      <span className="font-cinzel text-[9px] tracking-wider px-2.5 py-1 capitalize"
                        style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Add New Product', icon: '◈', to: '/admin/products', desc: 'List a new engraving' },
          { label: 'Manage Orders',   icon: '✦', to: '/admin/orders',   desc: 'Process & track orders' },
          { label: 'View Store',      icon: '◉', to: '/',               desc: 'See live storefront' },
        ].map(a => (
          <Link key={a.label} to={a.to}
            className="flex items-center gap-4 p-5 group transition-all"
            style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.15)'}>
            <span className="text-2xl text-gold group-hover:scale-110 transition-transform inline-block">{a.icon}</span>
            <div>
              <p className="font-cinzel text-xs text-gold tracking-wide">{a.label}</p>
              <p className="font-poppins text-[10px] text-white/30 mt-0.5">{a.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
