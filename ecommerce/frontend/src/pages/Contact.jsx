import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      <div className="py-14" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="font-cinzel text-[10px] tracking-[0.5em] text-gold/50 uppercase mb-4">Get In Touch</p>
          <h1 className="font-cinzel text-4xl font-bold gold-text mb-3">Contact Us</h1>
          <div className="flex items-center justify-center gap-3">
            <div style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37)' }}/>
            <span className="text-gold/40">✦</span>
            <div style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, #D4AF37, transparent)' }}/>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact form */}
          <div className="relative p-8" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
            {[['top-3 left-3','1px 0 0 1px'],['bottom-3 right-3','0 1px 1px 0']].map(([pos, bw], i) => (
              <div key={i} className={`absolute ${pos} w-4 h-4`} style={{ borderColor: 'rgba(212,175,55,0.5)', borderStyle: 'solid', borderWidth: bw }}/>
            ))}
            <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: 'Name', field: 'name', type: 'text', placeholder: 'Your full name' },
                { label: 'Email', field: 'email', type: 'email', placeholder: 'you@example.com' },
              ].map(({ label, field, type, placeholder }) => (
                <div key={field}>
                  <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">{label}</label>
                  <input type={type} required value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    placeholder={placeholder} className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                </div>
              ))}
              <div>
                <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">Message</label>
                <textarea required rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="How can we help you?" className="luxury-input w-full px-4 py-3 text-sm rounded-sm resize-none"/>
              </div>
              <button type="submit" className="btn-gold w-full py-3.5 text-[11px] rounded-sm">SEND MESSAGE</button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-5">
            <div className="p-6" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
              <h3 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-5">Get In Touch</h3>
              <div className="space-y-4">
                {[
                  ['📞', 'Phone', '+91 87654 32100', 'tel:+918765432100'],
                  ['✉', 'Email', 'hello@engravia.com', 'mailto:hello@engravia.com'],
                  ['📍', 'Address', '123 Décor Street, New Delhi, India - 110003', null],
                ].map(([icon, label, value, href]) => (
                  <div key={label} className="flex items-start gap-4">
                    <span className="text-gold text-base flex-shrink-0 mt-0.5">{icon}</span>
                    <div>
                      <p className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase mb-1">{label}</p>
                      {href
                        ? <a href={href} className="font-poppins text-xs text-white/50 hover:text-gold transition-colors">{value}</a>
                        : <p className="font-poppins text-xs text-white/50">{value}</p>
                      }
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
              <h3 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-4">Business Hours</h3>
              <div className="space-y-2">
                {[['Monday - Friday', '9:00 AM – 6:00 PM'],['Saturday', '10:00 AM – 4:00 PM'],['Sunday', 'Closed']].map(([day, time]) => (
                  <div key={day} className="flex justify-between">
                    <span className="font-poppins text-xs text-white/40">{day}</span>
                    <span className="font-cinzel text-[10px] text-gold/60">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.15)' }}>
              <h3 className="font-cinzel text-xs tracking-widest text-gold uppercase mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {['Instagram','Facebook','YouTube','Twitter'].map(s => (
                  <a key={s} href="#"
                    className="flex-1 py-2 text-center font-cinzel text-[9px] tracking-wider text-gold/40 hover:text-gold transition-colors"
                    style={{ border: '1px solid rgba(212,175,55,0.2)', borderRadius: '2px' }}>
                    {s.slice(0,2).toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
