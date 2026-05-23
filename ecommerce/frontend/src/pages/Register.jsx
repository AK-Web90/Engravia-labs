import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';

function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <defs><linearGradient id="gr" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#B8860B"/><stop offset="50%" stopColor="#D4AF37"/><stop offset="100%" stopColor="#B8860B"/></linearGradient></defs>
      <rect x="8" y="10" width="20" height="4" fill="url(#gr)"/>
      <rect x="8" y="20" width="15" height="4" fill="url(#gr)"/>
      <rect x="8" y="30" width="20" height="4" fill="url(#gr)"/>
      <rect x="34" y="10" width="4" height="28" fill="url(#gr)"/>
      <rect x="34" y="34" width="18" height="4" fill="url(#gr)"/>
      <rect x="2" y="2" width="56" height="56" rx="2" stroke="url(#gr)" strokeWidth="1" fill="none" opacity="0.4"/>
    </svg>
  );
}

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', { name: form.name, email: form.email, password: form.password });
      setAuth(data.user, data.token);
      toast.success(`Welcome to Engravia Labs, ${data.user.name}!`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative" style={{ background: '#0D0D0D' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)' }}/>
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(212,175,55,0.2) 60px, rgba(212,175,55,0.2) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(212,175,55,0.2) 60px, rgba(212,175,55,0.2) 61px)' }}/>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex flex-col items-center gap-2">
            <LogoMark size={48}/>
            <div className="font-cinzel font-bold text-xl gold-text tracking-[0.2em]">ENGRAVIA LABS</div>
            <div className="font-cinzel text-[9px] tracking-[0.5em] text-gold/40 uppercase">Precision. Permanence. Art.</div>
          </Link>
        </div>

        <div className="relative p-8" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.25)' }}>
          {[['top-3 left-3','1px 0 0 1px'],['top-3 right-3','1px 1px 0 0'],['bottom-3 left-3','0 0 1px 1px'],['bottom-3 right-3','0 1px 1px 0']].map(([pos, bw], i) => (
            <div key={i} className={`absolute ${pos} w-4 h-4`} style={{ borderColor: 'rgba(212,175,55,0.5)', borderStyle: 'solid', borderWidth: bw }}/>
          ))}

          <div className="text-center mb-8">
            <h1 className="font-cinzel text-xl font-bold text-white tracking-wider mb-1">Create Account</h1>
            <p className="font-poppins text-xs text-white/30">Join thousands of happy customers</p>
            <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', marginTop: '16px' }}/>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: 'Full Name', field: 'name', type: 'text', placeholder: 'John Doe' },
              { label: 'Email Address', field: 'email', type: 'email', placeholder: 'you@example.com' },
              { label: 'Password', field: 'password', type: 'password', placeholder: 'Minimum 6 characters' },
              { label: 'Confirm Password', field: 'confirmPassword', type: 'password', placeholder: 'Re-enter your password' },
            ].map(({ label, field, type, placeholder }) => (
              <div key={field}>
                <label className="font-cinzel text-[9px] tracking-widest text-gold/60 uppercase block mb-2">{label}</label>
                <input type={type} required={field !== 'confirmPassword'} minLength={field === 'password' ? 6 : undefined}
                  value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                  placeholder={placeholder}
                  className="luxury-input w-full px-4 py-3 text-sm rounded-sm"/>
              </div>
            ))}

            <p className="font-poppins text-[10px] text-white/25 leading-relaxed">
              By creating an account you agree to our{' '}
              <a href="#" className="text-gold/50 hover:text-gold transition-colors">Terms of Service</a> and{' '}
              <a href="#" className="text-gold/50 hover:text-gold transition-colors">Privacy Policy</a>.
            </p>

            <button type="submit" disabled={loading} className="btn-gold w-full py-3.5 rounded-sm text-[11px] disabled:opacity-60">
              {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
            </button>
          </form>

          <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)', margin: '24px 0' }}/>
          <p className="text-center font-poppins text-xs text-white/30">
            Already have an account?{' '}
            <Link to="/login" className="text-gold hover:text-gold/80 transition-colors font-medium">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
