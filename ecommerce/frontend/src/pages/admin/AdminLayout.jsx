import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store';
import toast from 'react-hot-toast';

function LogoMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <defs><linearGradient id="gla" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#B8860B"/><stop offset="50%" stopColor="#D4AF37"/><stop offset="100%" stopColor="#B8860B"/></linearGradient></defs>
      <rect x="8" y="10" width="20" height="4" fill="url(#gla)"/>
      <rect x="8" y="20" width="15" height="4" fill="url(#gla)"/>
      <rect x="8" y="30" width="20" height="4" fill="url(#gla)"/>
      <rect x="34" y="10" width="4" height="28" fill="url(#gla)"/>
      <rect x="34" y="34" width="18" height="4" fill="url(#gla)"/>
      <rect x="2" y="2" width="56" height="56" rx="2" stroke="url(#gla)" strokeWidth="1" fill="none" opacity="0.4"/>
    </svg>
  );
}

const NAV = [
  { to: '/admin',          label: 'Dashboard', icon: '◈', end: true },
  { to: '/admin/products', label: 'Products',  icon: '◉' },
  { to: '/admin/orders',   label: 'Orders',    icon: '✦' },
];

export default function AdminLayout() {
  const { logout, user } = useAuthStore();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => { logout(); toast.success('Goodbye!'); navigate('/'); };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0D0D' }}>
      {/* Sidebar */}
      <aside
        className="fixed top-0 left-0 h-full flex flex-col z-50 transition-all duration-300"
        style={{
          width: collapsed ? '60px' : '200px',
          background: '#0A0A0A',
          borderRight: '1px solid rgba(212,175,55,0.2)',
        }}
      >
        {/* Top gold bar */}
        <div style={{ height: '2px', background: 'linear-gradient(90deg, #B8860B, #D4AF37, #B8860B)' }}/>

        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
          <LogoMark size={28} />
          {!collapsed && (
            <div>
              <div className="font-cinzel font-bold text-xs gold-text tracking-widest">ENGRAVIA</div>
              <div className="font-cinzel text-[7px] tracking-[0.4em] text-gold/40">ADMIN</div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto text-gold/30 hover:text-gold transition-colors text-xs"
          >
            {collapsed ? '▶' : '◀'}
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 p-2 space-y-1 pt-4">
          {NAV.map(item => (
            <NavLink
              key={item.to} to={item.to} end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 transition-all duration-200 group relative ${isActive ? 'text-gold' : 'text-white/30 hover:text-gold/70'}`
              }
              style={({ isActive }) => ({
                background: isActive ? 'rgba(212,175,55,0.08)' : 'transparent',
                borderLeft: isActive ? '2px solid #D4AF37' : '2px solid transparent',
              })}
            >
              <span className="text-base flex-shrink-0">{item.icon}</span>
              {!collapsed && <span className="font-cinzel text-[10px] tracking-widest uppercase">{item.label}</span>}
              {collapsed && (
                <div className="absolute left-14 px-3 py-1.5 rounded-sm text-[10px] font-cinzel tracking-widest uppercase pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50"
                  style={{ background: '#1a1a1a', border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37' }}>
                  {item.label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-2 space-y-1" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
          {!collapsed && (
            <div className="px-3 py-2">
              <p className="font-cinzel text-[9px] text-gold/50 truncate">{user?.name}</p>
              <p className="font-poppins text-[8px] text-white/20 truncate">{user?.email}</p>
            </div>
          )}
          <NavLink to="/"
            className="flex items-center gap-3 px-3 py-2 text-white/30 hover:text-gold/70 transition-colors"
            style={{ borderLeft: '2px solid transparent' }}>
            <span className="text-sm flex-shrink-0">🏠</span>
            {!collapsed && <span className="font-cinzel text-[10px] tracking-widest uppercase">View Store</span>}
          </NavLink>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-red-400/40 hover:text-red-400 transition-colors"
            style={{ borderLeft: '2px solid transparent' }}>
            <span className="text-sm flex-shrink-0">⬡</span>
            {!collapsed && <span className="font-cinzel text-[10px] tracking-widest uppercase">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main
        className="flex-1 min-h-screen transition-all duration-300"
        style={{ marginLeft: collapsed ? '60px' : '200px', background: '#0D0D0D' }}
      >
        <Outlet />
      </main>
    </div>
  );
}
