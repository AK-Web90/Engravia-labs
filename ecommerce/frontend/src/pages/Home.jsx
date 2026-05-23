import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import ProductCard from '../components/ProductCard';

const COLLECTIONS = [
  { name: 'Name Plates',       slug: 'name-plates',     emoji: '🪧', desc: 'Personalized for your home' },
  { name: 'Stone Scriptures',  slug: 'stone-scriptures', emoji: '📿', desc: 'Sacred & spiritual' },
  { name: 'Metal Wall Art',    slug: 'metal-wall-art',   emoji: '⚜️', desc: 'Bold & lasting' },
  { name: 'Custom Gifts',      slug: 'custom-gifts',     emoji: '🎁', desc: 'Unique & memorable' },
];

const TRUST = [
  { icon: '◈', title: 'Premium Quality', sub: 'Finest Materials' },
  { icon: '✦', title: 'Custom Engraving', sub: 'Personalized for You' },
  { icon: '◉', title: 'Secure Packaging', sub: 'Safe & Assured' },
  { icon: '➣', title: 'Pan India Shipping', sub: 'Delivered to Your Door' },
];

function SectionHeading({ pre, title, sub }) {
  return (
    <div className="text-center mb-12">
      {pre && <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/60 uppercase mb-3">{pre}</p>}
      <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-gold tracking-wider uppercase">{title}</h2>
      <div className="flex items-center justify-center gap-3 mt-4">
        <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37)' }}/>
        <span className="text-gold/40 text-xs">✦</span>
        <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #D4AF37, transparent)' }}/>
      </div>
      {sub && <p className="font-poppins text-xs text-white/40 mt-3 tracking-wide">{sub}</p>}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)', borderRadius: '2px' }}>
      <div className="aspect-square" style={{ background: '#0d0d0d', animation: 'pulse 2s infinite' }}/>
      <div className="p-4 space-y-2">
        <div style={{ height: '8px', width: '40%', background: 'rgba(212,175,55,0.1)', borderRadius: '1px' }}/>
        <div style={{ height: '12px', width: '80%', background: 'rgba(255,255,255,0.05)', borderRadius: '1px' }}/>
        <div style={{ height: '10px', width: '30%', background: 'rgba(212,175,55,0.08)', borderRadius: '1px' }}/>
      </div>
    </div>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [bestsellers, setBestsellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [f, b] = await Promise.all([
          api.get('/products?featured=true&limit=4'),
          api.get('/products?sort=popular&limit=4'),
        ]);
        setFeatured(f.data.products);
        setBestsellers(b.data.products);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  return (
    <div style={{ background: '#0D0D0D', paddingTop: '80px' }}>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)',
        }}/>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(212,175,55,0.15) 40px, rgba(212,175,55,0.15) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(212,175,55,0.15) 40px, rgba(212,175,55,0.15) 41px)'
        }}/>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left copy */}
            <div className="animate-fade-up">
              <div className="flex items-center gap-3 mb-6">
                <div style={{ width: '32px', height: '1px', background: '#D4AF37' }}/>
                <span className="font-cinzel text-[10px] tracking-[0.4em] text-gold/70 uppercase">Premium Stone & Metal</span>
              </div>
              <h1 className="font-cinzel font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-white mb-6">
                Timeless<br/>
                <span className="gold-text">Engravings,</span><br/>
                <span className="text-white/80">Meaningful Spaces.</span>
              </h1>
              <p className="font-poppins text-sm text-white/50 leading-relaxed mb-10 max-w-sm">
                Premium Stone & Metal Engraving Décor for Your Home & Office. Crafted with precision, designed to last a lifetime.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-gold px-8 py-3.5 rounded-sm text-[11px] inline-block">
                  SHOP NOW
                </Link>
                <Link to="/custom-order" className="btn-gold-outline px-8 py-3.5 rounded-sm text-[11px] inline-block">
                  CUSTOM ORDER
                </Link>
              </div>

              {/* Trust row */}
              <div className="flex flex-wrap gap-6 mt-12 pt-8" style={{ borderTop: '1px solid rgba(212,175,55,0.15)' }}>
                {TRUST.map(t => (
                  <div key={t.title} className="flex items-center gap-2">
                    <span className="text-gold text-sm">{t.icon}</span>
                    <div>
                      <p className="font-cinzel text-[9px] text-gold/80 tracking-wide uppercase">{t.title}</p>
                      <p className="font-poppins text-[8px] text-white/30">{t.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — hero product mockup */}
            <div className="hidden lg:flex justify-center items-center relative">
              <div className="relative" style={{
                width: '420px', height: '380px',
                background: 'linear-gradient(135deg, #1a1a1a 0%, #111 100%)',
                border: '1px solid rgba(212,175,55,0.25)',
                borderRadius: '2px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column',
              }}>
                {/* Decorative corners */}
                {[['top-3 left-3','top right',''],['top-3 right-3','top left',''],
                  ['bottom-3 left-3','bottom right',''],['bottom-3 right-3','bottom left','']].map(([pos,,],i) => (
                  <div key={i} className={`absolute ${pos} w-6 h-6`}
                    style={{ borderColor: 'rgba(212,175,55,0.6)', borderStyle: 'solid',
                      borderWidth: i < 2 ? (i === 0 ? '1px 0 0 1px' : '1px 1px 0 0') : (i === 2 ? '0 0 1px 1px' : '0 1px 1px 0') }}/>
                ))}

                {/* Sample engraving mockup */}
                <div className="text-center px-8">
                  <div className="font-cinzel text-[10px] tracking-[0.4em] text-gold/40 mb-4">A-101</div>
                  <div className="font-cinzel text-3xl font-bold gold-text leading-tight mb-2">THE SHARMA</div>
                  <div className="font-cinzel text-xl text-gold/80 mb-6">FAMILY</div>
                  <div className="flex justify-center gap-2 mb-6">
                    <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37)' }}/>
                    <div style={{ width: '4px', height: '4px', background: '#D4AF37', borderRadius: '50%', marginTop: '-1.5px' }}/>
                    <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #D4AF37, transparent)' }}/>
                  </div>
                  <p className="font-cinzel text-[8px] tracking-[0.3em] text-gold/30 uppercase">Black Marble Name Plate</p>
                </div>

                {/* Glow */}
                <div className="absolute inset-0 pointer-events-none" style={{
                  background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%)',
                  borderRadius: '2px'
                }}/>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 px-4 py-3"
                style={{ background: '#D4AF37', borderRadius: '2px' }}>
                <p className="font-cinzel text-[9px] text-[#0D0D0D] font-bold tracking-wider">PREMIUM QUALITY</p>
                <p className="font-poppins text-[8px] text-[#0D0D0D]/70">Finest Materials</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <section className="py-20" style={{ background: '#111', borderTop: '1px solid rgba(212,175,55,0.15)', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading pre="Crafted with detail" title="Explore Our Collections" sub="Designed to last a lifetime" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {COLLECTIONS.map((col, i) => (
              <Link key={col.slug} to={`/products?search=${col.name}`}
                className="group relative p-6 text-center transition-all duration-300"
                style={{
                  background: '#0D0D0D',
                  border: '1px solid rgba(212,175,55,0.2)',
                  animationDelay: `${i * 0.1}s`
                }}>
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{col.emoji}</div>
                <h3 className="font-cinzel text-xs tracking-wider text-gold mb-1 group-hover:text-gold-bright transition-colors uppercase">{col.name}</h3>
                <p className="font-poppins text-[9px] text-white/30">{col.desc}</p>
                <div className="mt-4 font-cinzel text-[9px] text-gold/50 tracking-widest group-hover:text-gold transition-colors uppercase">Shop Now →</div>

                <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}/>

                {/* Corner marks */}
                <div className="absolute top-2 left-2 w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ borderTop: '1px solid #D4AF37', borderLeft: '1px solid #D4AF37' }}/>
                <div className="absolute bottom-2 right-2 w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ borderBottom: '1px solid #D4AF37', borderRight: '1px solid #D4AF37' }}/>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading pre="Most Loved" title="Best Sellers" sub="Our most popular engravings" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {loading ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i}/>) :
              bestsellers.map(p => <ProductCard key={p._id} product={p}/>)}
          </div>
          {!loading && bestsellers.length === 0 && (
            <div className="text-center py-16">
              <p className="font-cinzel text-gold/30 text-sm">Products coming soon</p>
            </div>
          )}
        </div>
      </section>

      {/* ── FEATURED / PROMO BANNER ── */}
      <section className="py-16" style={{ background: '#111', borderTop: '1px solid rgba(212,175,55,0.15)', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden px-8 sm:px-16 py-14 text-center"
            style={{ background: '#0D0D0D', border: '1px solid rgba(212,175,55,0.3)' }}>
            {/* Decorative corners */}
            {[['top-4 left-4','top right'],['top-4 right-4','top left'],['bottom-4 left-4','bottom right'],['bottom-4 right-4','bottom left']].map(([pos],i) => (
              <div key={i} className={`absolute ${pos} w-8 h-8`}
                style={{ borderColor: '#D4AF37', borderStyle: 'solid',
                  borderWidth: i===0?'1px 0 0 1px':i===1?'1px 1px 0 0':i===2?'0 0 1px 1px':'0 1px 1px 0' }}/>
            ))}
            <p className="font-cinzel text-[10px] tracking-[0.5em] text-gold/60 uppercase mb-4">Limited Time Offer</p>
            <h3 className="font-cinzel text-3xl sm:text-4xl font-bold gold-text mb-3">20% OFF Your First Order</h3>
            <p className="font-poppins text-sm text-white/50 mb-2">Use code <span className="font-cinzel text-gold font-semibold">WELCOME20</span> at checkout</p>
            <p className="font-poppins text-xs text-white/30 mb-8">Valid on all custom engravings and premium collections</p>
            <Link to="/products" className="btn-gold px-10 py-3.5 rounded-sm text-[11px] inline-block">
              CLAIM OFFER
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <SectionHeading pre="Handpicked" title="Featured Products" />
            <Link to="/products?featured=true" className="btn-gold-outline px-5 py-2 text-[10px] mb-4">
              VIEW ALL →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {loading ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i}/>) :
              featured.map(p => <ProductCard key={p._id} product={p}/>)}
          </div>
        </div>
      </section>

      {/* ── ABOUT STRIP ── */}
      <section className="py-16" style={{ background: '#111', borderTop: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/60 uppercase mb-3">Our Story</p>
              <h2 className="font-cinzel text-3xl font-bold text-white mb-5 leading-tight">
                Crafting Emotions<br/><span className="gold-text">in Stone & Metal</span>
              </h2>
              <p className="font-poppins text-sm text-white/50 leading-relaxed mb-6">
                At Engravia Labs, we believe every space has a story. Our mission is to create timeless engravings that honour those stories and make your moments last forever.
              </p>
              <Link to="/about" className="btn-gold-outline px-7 py-3 rounded-sm text-[11px] inline-block">
                KNOW MORE
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ['5000+', 'Happy Customers'],
                ['10000+', 'Orders Delivered'],
                ['50+', 'Premium Designs'],
                ['5★', 'Customer Rating'],
              ].map(([val, lbl]) => (
                <div key={lbl} className="p-6 text-center"
                  style={{ background: '#0D0D0D', border: '1px solid rgba(212,175,55,0.2)' }}>
                  <div className="font-cinzel text-2xl font-bold gold-text mb-1">{val}</div>
                  <div className="font-poppins text-[10px] text-white/40 tracking-wide">{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading pre="Why Engravia" title="Crafted to Perfection" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: '◈', title: 'Premium Materials', desc: 'We use the finest quality stone & metals.' },
              { icon: '✦', title: 'Expert Craftsmanship', desc: 'Skilled artisans with precision & care.' },
              { icon: '◉', title: 'Personalized for You', desc: 'Every piece is unique and custom made.' },
              { icon: '⬡', title: 'Trust & Quality', desc: 'Quality you can trust, service you can rely on.' },
            ].map(f => (
              <div key={f.title} className="p-6 text-center group"
                style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
                <div className="text-3xl text-gold mb-4 group-hover:scale-110 transition-transform">{f.icon}</div>
                <h4 className="font-cinzel text-xs tracking-wide text-gold mb-2 uppercase">{f.title}</h4>
                <p className="font-poppins text-[11px] text-white/40 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
