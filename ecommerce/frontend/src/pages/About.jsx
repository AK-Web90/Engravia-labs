import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      {/* Hero */}
      <div className="relative py-20" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%)' }}/>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="font-cinzel text-[10px] tracking-[0.5em] text-gold/50 uppercase mb-4">Our Story</p>
          <h1 className="font-cinzel text-4xl sm:text-5xl font-bold leading-tight text-white mb-5">
            Crafting Emotions<br/><span className="gold-text">in Stone & Metal</span>
          </h1>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37)' }}/>
            <span className="text-gold/40">✦</span>
            <div style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, #D4AF37, transparent)' }}/>
          </div>
          <p className="font-poppins text-sm text-white/50 leading-relaxed max-w-2xl mx-auto">
            At Engravia Labs, we believe every space has a story. Our mission is to create timeless engravings that honour those stories and make your moments last forever.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="py-14" style={{ background: '#0D0D0D', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[['5000+','Happy Customers'],['10000+','Orders Delivered'],['50+','Premium Designs'],['5★','Customer Rating']].map(([val, lbl]) => (
            <div key={lbl} className="text-center py-8" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
              <div className="font-cinzel text-3xl font-bold gold-text mb-1">{val}</div>
              <div className="font-poppins text-[10px] text-white/30 tracking-wide">{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 flex items-center justify-center" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
            {[['top-4 left-4','1px 0 0 1px'],['top-4 right-4','1px 1px 0 0'],['bottom-4 left-4','0 0 1px 1px'],['bottom-4 right-4','0 1px 1px 0']].map(([pos, bw], i) => (
              <div key={i} className={`absolute ${pos} w-6 h-6`} style={{ borderColor: '#D4AF37', borderStyle: 'solid', borderWidth: bw }}/>
            ))}
            <div className="text-center px-10">
              <div className="font-cinzel text-[9px] tracking-[0.5em] text-gold/40 mb-3">EST. 2020</div>
              <div className="font-cinzel text-2xl font-bold gold-text mb-3">ENGRAVIA LABS</div>
              <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', margin: '12px 0' }}/>
              <div className="font-cinzel text-[10px] tracking-[0.3em] text-gold/40">Precision. Permanence. Art.</div>
            </div>
          </div>
          <div>
            <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/50 uppercase mb-3">Our Mission</p>
            <h2 className="font-cinzel text-2xl font-bold text-white mb-4 leading-tight">Every Piece Tells <span className="gold-text">a Story</span></h2>
            <p className="font-poppins text-sm text-white/40 leading-relaxed mb-4">Founded in 2020, Engravia Labs was born from a passion for preserving memories in the most permanent way possible — engraved in stone and metal.</p>
            <p className="font-poppins text-sm text-white/40 leading-relaxed mb-6">We combine traditional craftsmanship with modern precision engraving technology to create pieces that are not just decorative, but deeply personal.</p>
            <Link to="/products" className="btn-gold px-8 py-3 text-[11px] rounded-sm inline-block">EXPLORE COLLECTION</Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16" style={{ background: '#111', borderTop: '1px solid rgba(212,175,55,0.1)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/50 uppercase mb-2">What Drives Us</p>
            <h2 className="font-cinzel text-2xl font-bold text-gold">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: '◈', title: 'Premium Materials', desc: 'We source only the finest quality stone and metals, ensuring every piece is built to last generations.' },
              { icon: '✦', title: 'Expert Craftsmanship', desc: 'Our skilled artisans bring decades of experience to every engraving, ensuring flawless precision.' },
              { icon: '◉', title: 'Personalized for You', desc: 'Every piece we create is unique. No two engravings are alike because no two stories are the same.' },
              { icon: '⬡', title: 'Trust & Quality', desc: 'Over 5000 happy customers trust us. We back every piece with our quality guarantee.' },
            ].map(v => (
              <div key={v.title} className="p-6 text-center group" style={{ background: '#0D0D0D', border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="text-3xl text-gold mb-4 group-hover:scale-110 transition-transform">{v.icon}</div>
                <h4 className="font-cinzel text-xs tracking-wide text-gold mb-3 uppercase">{v.title}</h4>
                <p className="font-poppins text-[11px] text-white/35 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
