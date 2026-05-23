import { useState } from 'react';
import { useAuthStore } from '../store';
import api from '../api';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [pwdLoading, setPwdLoading] = useState(false);
  const [tab, setTab] = useState('profile');

  const handleProfile = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const { data } = await api.put('/auth/profile', form);
      updateUser(data.user); toast.success('Profile updated!');
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setLoading(false); }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (pwdForm.newPassword !== pwdForm.confirmPassword) { toast.error('Passwords do not match'); return; }
    setPwdLoading(true);
    try {
      await api.put('/auth/password', { currentPassword: pwdForm.currentPassword, newPassword: pwdForm.newPassword });
      toast.success('Password updated!'); setPwdForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setPwdLoading(false); }
  };

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', paddingTop: '88px' }}>
      <div className="py-8" style={{ background: '#111', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold/40 uppercase mb-1">Account</p>
          <h1 className="font-cinzel text-2xl font-bold gold-text">My Profile</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Avatar card */}
        <div className="relative p-6 mb-6 flex items-center gap-5" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
          <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.5)', borderLeft: '1px solid rgba(212,175,55,0.5)' }}/>
          <div className="w-16 h-16 flex items-center justify-center font-cinzel text-2xl font-bold text-gold flex-shrink-0"
            style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.3)' }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 className="font-cinzel text-lg text-white font-semibold">{user?.name}</h2>
            <p className="font-poppins text-xs text-white/40 mt-0.5">{user?.email}</p>
            <span className="mt-2 inline-block font-cinzel text-[9px] tracking-wider px-2.5 py-1 capitalize"
              style={{ background: user?.role === 'admin' ? 'rgba(139,92,246,0.15)' : 'rgba(212,175,55,0.1)', color: user?.role === 'admin' ? '#a78bfa' : '#D4AF37', border: user?.role === 'admin' ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(212,175,55,0.3)' }}>
              {user?.role}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 mb-6" style={{ borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
          {[['profile', '👤 Profile Info'], ['security', '🔒 Security']].map(([t, label]) => (
            <button key={t} onClick={() => setTab(t)}
              className={`pb-4 mr-8 font-cinzel text-[10px] tracking-widest uppercase border-b-2 -mb-px transition-all ${tab === t ? 'text-gold border-gold' : 'text-white/30 border-transparent hover:text-gold/50'}`}>
              {label}
            </button>
          ))}
        </div>

        {tab === 'profile' && (
          <div className="relative p-6" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
            <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.4)', borderLeft: '1px solid rgba(212,175,55,0.4)' }}/>
            <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase mb-6">Personal Information</h2>
            <form onSubmit={handleProfile} className="space-y-4">
              {[
                { label: 'Full Name', field: 'name', type: 'text' },
                { label: 'Phone Number', field: 'phone', type: 'tel' },
              ].map(({ label, field, type }) => (
                <div key={field}>
                  <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">{label}</label>
                  <input type={type} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                </div>
              ))}
              <div>
                <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">Email Address</label>
                <input type="email" value={user?.email} disabled className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm opacity-40 cursor-not-allowed"/>
                <p className="font-poppins text-[10px] text-white/25 mt-1">Email cannot be changed</p>
              </div>
              <button type="submit" disabled={loading} className="btn-gold px-8 py-3 text-[11px] rounded-sm mt-2">
                {loading ? 'SAVING...' : 'SAVE CHANGES'}
              </button>
            </form>
          </div>
        )}

        {tab === 'security' && (
          <div className="relative p-6" style={{ background: '#111', border: '1px solid rgba(212,175,55,0.2)' }}>
            <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: '1px solid rgba(212,175,55,0.4)', borderLeft: '1px solid rgba(212,175,55,0.4)' }}/>
            <h2 className="font-cinzel text-sm tracking-widest text-gold uppercase mb-6">Change Password</h2>
            <form onSubmit={handlePassword} className="space-y-4">
              {[
                { label: 'Current Password', field: 'currentPassword' },
                { label: 'New Password', field: 'newPassword' },
                { label: 'Confirm New Password', field: 'confirmPassword' },
              ].map(({ label, field }) => (
                <div key={field}>
                  <label className="font-cinzel text-[9px] tracking-widest text-gold/50 uppercase block mb-2">{label}</label>
                  <input type="password" required minLength={field !== 'currentPassword' ? 6 : undefined}
                    value={pwdForm[field]} onChange={e => setPwdForm(f => ({ ...f, [field]: e.target.value }))}
                    className="luxury-input w-full px-4 py-2.5 text-sm rounded-sm"/>
                </div>
              ))}
              <button type="submit" disabled={pwdLoading} className="btn-gold px-8 py-3 text-[11px] rounded-sm mt-2">
                {pwdLoading ? 'UPDATING...' : 'UPDATE PASSWORD'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
