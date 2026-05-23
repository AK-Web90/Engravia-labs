import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore, useCartStore } from '../store';
import toast from 'react-hot-toast';

/* ─── SVG Logo (Engravia Labs "EL" mark) ──────────────────────── */
function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <defs>
        <linearGradient id="gld" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#B8860B"/>
          <stop offset="40%"  stopColor="#D4AF37"/>
          <stop offset="60%"  stopColor="#FFD700"/>
          <stop offset="100%" stopColor="#B8860B"/>
        </linearGradient>
      </defs>
      {/* E strokes */}
      <rect x="8"  y="10" width="20" height="4" fill="url(#gld)"/>
      <rect x="8"  y="20" width="15" height="4" fill="url(#gld)"/>
      <rect x="8"  y="30" width="20" height="4" fill="url(#gld)"/>
      {/* L strokes */}
      <rect x="34" y="10" width="4"  height="28" fill="url(#gld)"/>
      <rect x="34" y="34" width="18" height="4"  fill="url(#gld)"/>
      {/* border */}
      <rect x="2" y="2" width="56" height="56" rx="2" stroke="url(#gld)" strokeWidth="1" fill="none" opacity="0.4"/>
    </svg>
  );
}

const NAV_ITEMS = [
  { label: 'Home',         to: '/' },
  { label: 'Shop',         to: '/products' },
  { label: 'Collections',  to: '/products?featured=true' },
  { label: 'Custom Order', to: '/custom-order' },
  { label: 'About Us',     to: '/about' },
  { label: 'Contact',      to: '/contact' },
];

export default function Navbar() {
  const { isAuthenticated, user, logout, isAdmin } = useAuthStore();
  const totalItems = useCartStore(s => s.totalItems);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState('');
  const userRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  useEffect(() => {
    const handler = e => { if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = e => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  const handleLogout = () => { logout(); toast.success('Goodbye!'); navigate('/'); };

  const cartCount = typeof totalItems === 'function' ? totalItems() : 0;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0D0D0D]/98 backdrop-blur-sm shadow-lg shadow-black/50' : 'bg-[#0D0D0D]/90 backdrop-blur-sm'}`}
      style={{ borderBottom: '1px solid rgba(212,175,55,0.2)' }}>

      {/* Top bar */}
      <div className="text-center py-1.5 text-[10px] font-poppins tracking-widest text-gold/70"
        style={{ background: 'rgba(212,175,55,0.06)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        FREE PAN-INDIA SHIPPING ON ORDERS ABOVE ₹1999 &nbsp;|&nbsp; CUSTOM ENGRAVING AVAILABLE
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
            <LogoMark size={38} />
            <div className="hidden sm:block">
              <div className="font-cinzel font-bold text-lg leading-none gold-text tracking-wider">ENGRAVIA</div>
              <div className="font-cinzel text-[9px] tracking-[0.35em] text-gold/60 leading-none mt-0.5">LABS</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 mx-auto">
            {NAV_ITEMS.map(item => (
              <Link key={item.to} to={item.to}
                className={`font-cinzel text-[11px] tracking-widest px-3 py-2 transition-colors duration-200 uppercase
                  ${location.pathname === item.to ? 'text-gold' : 'text-white/70 hover:text-gold'}`}>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-1 ml-auto">

            {/* Search */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2 border border-gold/20 rounded px-3 py-1.5 hover:border-gold/50 transition-colors"
              style={{ background: 'rgba(212,175,55,0.04)' }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
                className="bg-transparent text-xs font-poppins text-white/80 placeholder-white/30 outline-none w-32" />
              <button type="submit">
                <svg className="h-3.5 w-3.5 text-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>
            </form>

            {/* Wishlist */}
            <Link to="/wishlist" className="p-2 text-white/60 hover:text-gold transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="relative" ref={userRef}>
                <button onClick={() => setUserOpen(!userOpen)} className="p-2 text-white/60 hover:text-gold transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </button>
                {userOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.3)' }}>
                    <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
                      <p className="font-cinzel text-xs text-gold">{user?.name}</p>
                      <p className="text-[10px] text-white/40 font-poppins truncate mt-0.5">{user?.email}</p>
                    </div>
                    {[
                      { to: '/profile', label: 'My Profile' },
                      { to: '/orders',  label: 'My Orders' },
                      { to: '/wishlist',label: 'Wishlist' },
                      ...(isAdmin() ? [{ to: '/admin', label: 'Admin Panel' }] : []),
                    ].map(item => (
                      <Link key={item.to} to={item.to} onClick={() => setUserOpen(false)}
                        className="block px-4 py-2.5 text-xs font-poppins text-white/70 hover:text-gold hover:bg-gold/5 transition-colors">
                        {item.label}
                      </Link>
                    ))}
                    <button onClick={handleLogout}
                      className="w-full text-left px-4 py-2.5 text-xs font-poppins text-red-400/80 hover:text-red-400 hover:bg-red-400/5 transition-colors"
                      style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="p-2 text-white/60 hover:text-gold transition-colors">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-white/60 hover:text-gold transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 btn-gold rounded-full h-4 w-4 flex items-center justify-center text-[9px] font-bold">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile toggle */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 text-white/60 hover:text-gold transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}/>
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden py-4" style={{ borderTop: '1px solid rgba(212,175,55,0.15)' }}>
            <form onSubmit={handleSearch} className="flex items-center gap-2 luxury-input rounded px-3 py-2 mb-3">
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search engravings..."
                className="bg-transparent text-xs font-poppins text-white/80 placeholder-white/30 outline-none flex-1"/>
              <button type="submit" className="text-gold/60"><svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg></button>
            </form>
            {NAV_ITEMS.map(item => (
              <Link key={item.to} to={item.to}
                className="block py-2.5 font-cinzel text-[11px] tracking-widest text-white/70 hover:text-gold transition-colors uppercase">
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
