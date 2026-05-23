import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';

function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <defs><linearGradient id="gl" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#B8860B"/><stop offset="50%" stopColor="#D4AF37"/><stop offset="100%" stopColor="#B8860B"/></linearGradient></defs>
      <rect x="8" y="10" width="20" height="4" fill="url(#gl)"/>
      <rect x="8" y="20" width="15" height="4" fill="url(#gl)"/>
      <rect x="8" y="30" width="20" height="4" fill="url(#gl)"/>
      <rect x="34" y="10" width="4" height="28" fill="url(#gl)"/>
      <rect x="34" y="34" width="18" height="4" fill="url(#gl)"/>
      <rect x="2" y="2" width="56" height="56" rx="2" stroke="url(#gl)" strokeWidth="1" fill="none" opacity="0.4"/>
    </svg>
  );
}

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      setAuth(data.user, data.token);
      toast.success(`Welcome back, ${data.user.name}`);
      navigate(redirect, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative" style={{ background: '#0D0D0D' }}>
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)'
      }}/>
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(212,175,55,0.2) 60px, rgba(212,175,55,0.2) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(212,175,55,0.2) 60px, rgba(212,175,55,0.2) 61px)'
      }}/>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex flex-col items-center gap-2">
            <LogoMark size={48} />
            <div className="font-cinzel font-bold text-xl gold-text tracking-[0.2em]">ENGRAVIA LABS</div>
            <div className="font-cinzel text-[9px] tracking-[0.5em] text-gold/40 uppercase">Precision. Permanence. Art.</div>
          </Link>
        </div>

        {/* Card */}
        <div className="relative p-8" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.25)' }}>
          {/* Corner ornaments */}
          {[['top-3 left-3','1px 0 0 1px'],['top-3 right-3','1px 1px 0 0'],['bottom-3 left-3','0 0 1px 1px'],['bottom-3 right-3','0 1px 1px 0']].map(([pos, bw], i) => (
            <div key={i} className={`absolute ${pos} w-4 h-4`} style={{ borderColor: 'rgba(212,175,55,0.5)', borderStyle: 'solid', borderWidth: bw }}/>
          ))}

          <div className="text-center mb-8">
            <h1 className="font-cinzel text-xl font-bold text-white tracking-wider mb-1">Welcome Back</h1>
            <p className="font-poppins text-xs text-white/30">Sign in to your account to continue</p>
            <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', marginTop: '16px' }}/>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="font-cinzel text-[9px] tracking-widest text-gold/60 uppercase block mb-2">Email Address</label>
              <input type="email" required value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                className="luxury-input w-full px-4 py-3 text-sm rounded-sm"/>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-cinzel text-[9px] tracking-widest text-gold/60 uppercase">Password</label>
                <a href="#" className="font-poppins text-[10px] text-gold/50 hover:text-gold transition-colors">Forgot password?</a>
              </div>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} required value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  placeholder="Enter your password"
                  className="luxury-input w-full px-4 py-3 text-sm rounded-sm pr-12"/>
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-3 text-gold/30 hover:text-gold/60 transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {showPwd
                      ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                      : <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></>
                    }
                  </svg>
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-gold w-full py-3.5 rounded-sm text-[11px] mt-2 disabled:opacity-60">
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </button>
          </form>

          <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)', margin: '24px 0' }}/>

          <p className="text-center font-poppins text-xs text-white/30">
            Don't have an account?{' '}
            <Link to="/register" className="text-gold hover:text-gold/80 transition-colors font-medium">Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
