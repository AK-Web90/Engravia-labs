import { Link } from 'react-router-dom';

function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <defs><linearGradient id="gf" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#B8860B"/><stop offset="50%" stopColor="#D4AF37"/><stop offset="100%" stopColor="#B8860B"/></linearGradient></defs>
      <rect x="8" y="10" width="20" height="4" fill="url(#gf)"/>
      <rect x="8" y="20" width="15" height="4" fill="url(#gf)"/>
      <rect x="8" y="30" width="20" height="4" fill="url(#gf)"/>
      <rect x="34" y="10" width="4" height="28" fill="url(#gf)"/>
      <rect x="34" y="34" width="18" height="4" fill="url(#gf)"/>
      <rect x="2" y="2" width="56" height="56" rx="2" stroke="url(#gf)" strokeWidth="1" fill="none" opacity="0.4"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer style={{ background: '#0A0A0A', borderTop: '1px solid rgba(212,175,55,0.2)' }}>
      {/* Gold top bar */}
      <div style={{ height: '2px', background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}/>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <LogoMark size={40}/>
              <div>
                <div className="font-cinzel font-bold text-lg gold-text tracking-wider">ENGRAVIA</div>
                <div className="font-cinzel text-[9px] tracking-[0.4em] text-gold/50">LABS</div>
              </div>
            </div>
            <p className="font-poppins text-xs text-white/40 leading-relaxed mb-5">
              Premium stone & metal engraving décor for your home & office. Crafted with detail, designed to last a lifetime.
            </p>
            <div className="font-cinzel text-[9px] tracking-[0.25em] text-gold/40 italic">
              Precision. Permanence. Art.
            </div>
            <div style={{ height: '1px', background: 'linear-gradient(90deg, #D4AF37, transparent)', marginTop: '16px', width: '80px' }}/>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cinzel text-xs tracking-widest text-gold mb-5 uppercase">Quick Links</h4>
            <ul className="space-y-2.5">
              {[['Home','/'],['Shop','/products'],['Collections','/products?featured=true'],['Custom Order','/custom-order'],['About Us','/about'],['Contact','/contact']].map(([l,t]) => (
                <li key={t}><Link to={t} className="font-poppins text-xs text-white/40 hover:text-gold transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-cinzel text-xs tracking-widest text-gold mb-5 uppercase">Customer Service</h4>
            <ul className="space-y-2.5">
              {[['FAQ','#'],['Shipping Policy','#'],['Returns & Refunds','#'],['Privacy Policy','#'],['Terms & Conditions','#']].map(([l,t]) => (
                <li key={l}><a href={t} className="font-poppins text-xs text-white/40 hover:text-gold transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-cinzel text-xs tracking-widest text-gold mb-5 uppercase">Newsletter</h4>
            <p className="font-poppins text-xs text-white/40 mb-4 leading-relaxed">Subscribe to get updates on new arrivals & offers.</p>
            <div className="flex gap-0">
              <input type="email" placeholder="Enter your email"
                className="luxury-input flex-1 px-3 py-2.5 text-xs rounded-l" style={{ borderRight: 'none' }}/>
              <button className="btn-gold px-4 py-2.5 rounded-r text-[10px]">GO</button>
            </div>
            <div className="mt-6">
              <h4 className="font-cinzel text-xs tracking-widest text-gold/60 mb-3 uppercase">Follow Us</h4>
              <div className="flex gap-3">
                {['IG','FB','YT','TW'].map(s => (
                  <a key={s} href="#" className="w-8 h-8 flex items-center justify-center font-cinzel text-[9px] text-gold/50 hover:text-gold transition-colors"
                    style={{ border: '1px solid rgba(212,175,55,0.2)', borderRadius: '2px' }}>
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-10" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
          {[
            ['⬛','Premium Quality','Finest Materials'],
            ['📦','Secure Packaging','Safe & Assured'],
            ['↩','Easy Returns','Hassle-free'],
            ['🚚','Pan-India Shipping','Delivered to Your Door'],
          ].map(([icon, title, sub]) => (
            <div key={title} className="flex items-center gap-3">
              <span className="text-gold text-xl">{icon}</span>
              <div>
                <p className="font-cinzel text-[10px] text-gold tracking-wide">{title}</p>
                <p className="font-poppins text-[9px] text-white/30">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
          <p className="font-poppins text-[10px] text-white/25">© {new Date().getFullYear()} Engravia Labs. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span className="font-poppins text-[10px] text-white/25">Visa</span>
            <span className="font-poppins text-[10px] text-white/25">Mastercard</span>
            <span className="font-poppins text-[10px] text-white/25">RazorPay</span>
            <span className="font-poppins text-[10px] text-white/25">UPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
