import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative" style={{ background: '#0D0D0D' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)' }}/>
      <div className="text-center relative z-10">
        <div className="font-cinzel font-bold text-9xl gold-text opacity-10 select-none leading-none mb-4">404</div>
        <h1 className="font-cinzel text-3xl font-bold text-white mb-3">Page Not Found</h1>
        <div className="flex items-center justify-center gap-3 mb-5">
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37)' }}/>
          <span className="text-gold/40 text-xs">✦</span>
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #D4AF37, transparent)' }}/>
        </div>
        <p className="font-poppins text-sm text-white/40 mb-8 max-w-sm mx-auto">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/" className="btn-gold px-8 py-3 text-[11px] inline-block rounded-sm">GO HOME</Link>
          <Link to="/products" className="btn-gold-outline px-8 py-3 text-[11px] inline-block rounded-sm">BROWSE PRODUCTS</Link>
        </div>
      </div>
    </div>
  );
}
