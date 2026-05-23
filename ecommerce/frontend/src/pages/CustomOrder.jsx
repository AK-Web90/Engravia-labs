import { useState } from 'react';
import toast from 'react-hot-toast';

export default function CustomOrder() {
  const [form, setForm] = useState({ productType: '', material: '', size: '', description: '', name: '', email: '', phone: '' });
  const [uploading, setUploading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Your custom order request has been submitted! We will contact you within 24 hours.');
    setForm({ productType: '', material: '', size: '', description: '', name: '', email: '', phone: '' });
  };

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      {/* Hero */}
      <div className="relative py-16" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)' }}/>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-cinzel text-[10px] tracking-[0.5em] text-gold/50 uppercase mb-4">Bespoke Creations</p>
            <h1 className="font-cinzel text-4xl font-bold text-white leading-tight mb-5">
              Bring Your<br/><span className="gold-text">Vision to Life</span>
            </h1>
            <p className="font-poppins text-sm text-white/40 leading-relaxed mb-6">
              Share your idea with us and we will create a custom masterpiece just for you.
            </p>
            <div className="space-y-3">
              {['100% Personalized', 'Premium Quality Materials', 'Expert Craftsmanship', 'Timely Delivery'].map(f => (
                <div key={f} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-sm flex-shrink-0" style={{ background: '#D4AF37' }}/>
                  <span className="font-poppins text-xs text-white/50">{f}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Decorative engraving visual */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-72 h-64 flex items-center justify-center"
              style={{ background: '#0D0D0D', border: '1px solid rgba(212,175,55,0.3)' }}>
              {[['top-4 left-4','1px 0 0 1px'],['top-4 right-4','1px 1px 0 0'],['bottom-4 left-4','0 0 1px 1px'],['bottom-4 right-4','0 1px 1px 0']].map(([pos, bw], i) => (
                <div key={i} className={`absolute ${pos} w-5 h-5`} style={{ borderColor: '#D4AF37', borderStyle: 'solid', borderWidth: bw }}/>
              ))}
              <div className="text-center">
                <div className="font-cinzel text-[9px] tracking-[0.5em] text-gold/40 mb-3">YOUR CUSTOM TEXT</div>
                <div className="font-cinzel text-2xl font-bold gold-text mb-1">WELCOME HOME</div>
                <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', margin: '8px 0' }}/>
                <div className="font-cinzel text-xs text-gold/50">The Verma Family</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative p-8" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
              {[['top-3 left-3','1px 0 0 1px'],['bottom-3 right-3','0 1px 1px 0']].map(([pos, bw], i) => (
                <div key={i} className={`absolute ${pos} w-4 h-4`} style={{ borderColor: 'rgba(212,175,55,0.5)', borderStyle: 'solid', borderWidth: bw }}/>
              ))}

              <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase mb-6">Tell Us About Your Requirement</h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">Product Type</label>
                  <select required value={form.productType} onChange={e => setForm(f => ({ ...f, productType: e.target.value }))}
                    className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"
                    style={{ background: '#0D0D0D' }}>
                    <option value="">Select Product Type</option>
                    <option>Name Plate</option>
                    <option>Stone Scripture</option>
                    <option>Metal Wall Art</option>
                    <option>Memorial Stone</option>
                    <option>Pooja Décor</option>
                    <option>Corporate Gift</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">Material</label>
                    <select value={form.material} onChange={e => setForm(f => ({ ...f, material: e.target.value }))}
                      className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm" style={{ background: '#0D0D0D' }}>
                      <option value="">Select Material</option>
                      <option>Black Marble</option>
                      <option>White Marble</option>
                      <option>Granite</option>
                      <option>Sandstone</option>
                      <option>Brass</option>
                      <option>Stainless Steel</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">Size</label>
                    <select value={form.size} onChange={e => setForm(f => ({ ...f, size: e.target.value }))}
                      className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm" style={{ background: '#0D0D0D' }}>
                      <option value="">Select Size</option>
                      <option>12 × 9 Inch</option>
                      <option>14 × 10 Inch</option>
                      <option>16 × 12 Inch</option>
                      <option>18 × 14 Inch</option>
                      <option>Custom Size</option>
                    </select>
                  </div>
                </div>

                {/* Upload area */}
                <div>
                  <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">Upload Reference (Optional)</label>
                  <div className="flex items-center justify-center py-10 cursor-pointer transition-all"
                    style={{ border: '1px dashed rgba(212,175,55,0.3)', background: 'rgba(212,175,55,0.02)' }}
                    onClick={() => document.getElementById('file-input').click()}>
                    <input id="file-input" type="file" accept=".jpg,.png,.pdf" className="hidden"/>
                    <div className="text-center">
                      <div className="text-gold/30 text-3xl mb-2">⬆</div>
                      <p className="font-cinzel text-[9px] tracking-wider text-gold/40 uppercase">Click to upload or drag and drop</p>
                      <p className="font-poppins text-[10px] text-white/20 mt-1">JPG, PNG, PDF (Max 10MB)</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">Your Requirements / Description</label>
                  <textarea required value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={4}
                    placeholder="Please share your ideas, text, design, or any special instructions..."
                    className="luxury-input w-full px-4 py-3 text-sm rounded-sm resize-none"/>
                </div>

                <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(212,175,55,0.3), transparent)' }}/>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Your Name', field: 'name', type: 'text', placeholder: 'Full Name' },
                    { label: 'Email', field: 'email', type: 'email', placeholder: 'you@example.com' },
                    { label: 'Phone', field: 'phone', type: 'tel', placeholder: '+91 98765 43210' },
                  ].map(({ label, field, type, placeholder }) => (
                    <div key={field}>
                      <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">{label}</label>
                      <input type={type} required value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                        placeholder={placeholder} className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                    </div>
                  ))}
                </div>

                <button type="submit" className="btn-gold w-full py-3.5 text-[11px] rounded-sm mt-2">SUBMIT REQUEST</button>
              </form>
            </div>
          </div>

          {/* Sidebar info */}
          <div className="space-y-5">
            {[
              { icon: '◈', title: 'How It Works', steps: ['Submit your request', 'We'll contact you in 24h', 'Approve the design proof', 'We craft & deliver'] },
            ].map(({ icon, title, steps }) => (
              <div key={title} className="p-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
                <h3 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-4">{title}</h3>
                <ol className="space-y-3">
                  {steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-cinzel text-xs text-gold/40 mt-0.5 flex-shrink-0">{i + 1}.</span>
                      <span className="font-poppins text-xs text-white/40">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}

            <div className="p-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
              <h3 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-4">Need Help?</h3>
              <div className="space-y-3">
                <a href="tel:+918765432100" className="flex items-center gap-2 font-poppins text-xs text-white/40 hover:text-gold transition-colors">
                  <span className="text-gold">📞</span> +91 87654 32100
                </a>
                <a href="mailto:hello@engravia.com" className="flex items-center gap-2 font-poppins text-xs text-white/40 hover:text-gold transition-colors">
                  <span className="text-gold">✉</span> hello@engravia.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
