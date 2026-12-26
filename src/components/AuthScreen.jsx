import React, { useState } from 'react';
import Icon from './Icon';

export default function AuthScreen({ users = [], onLogin, onRegisterCompany }) {
  const [mode, setMode] = useState('login'); // login | forgot | reset | register | pricing
  const [email, setEmail] = useState('employee@peopleflow.local');
  const [password, setPassword] = useState('PeopleFlow@2026');
  const [authError, setAuthError] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [resetMsg, setResetMsg] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');

  const [regForm, setRegForm] = useState({
    companyName: '',
    code: '',
    adminName: '',
    adminEmail: '',
    password: '',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
  });

  const publicPlans = [
    { name: 'Starter', price: '₹0', desc: 'Up to 10 employees • 8:30hr live clock, Peers Live, Leave & Profile Photos', badge: 'Free Forever' },
    { name: 'Growth', price: '₹99', desc: 'Up to 100 employees • Payroll, ATS, OKRs, Expenses, Assets & CSV Exports', badge: 'Most Popular' },
    { name: 'Enterprise', price: '₹199', desc: 'Up to 1,000 seats • Multi-Entity SaaS, REST API v1, White-Label Domain & Audit', badge: 'Full Suite' },
  ];

  return (
    <div className="auth-split">
      <div className="auth-left">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 44 }}>
            <div className="brand-mark" style={{ width: 44, height: 44, fontSize: 16 }}>PF</div>
            <div>
              <strong style={{ fontSize: 20, display: 'block', lineHeight: 1.1 }}>PeopleFlow HRMS</strong>
              <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.09em', opacity: 0.6 }}>Enterprise Workforce Platform</span>
            </div>
          </div>

          <h1 style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.14, letterSpacing: '-0.03em', marginBottom: 16, maxWidth: 480 }}>
            Modern HR, Attendance &amp; Payroll built for growing enterprises.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 15, maxWidth: 470, marginBottom: 28 }}>
            Unified employee lifecycle, live 8:30hr clock ring, leave workflows, statutory payroll, ATS, OKRs, expenses, assets &amp; multi-tenant RBAC — all in React + JavaScript.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 460, marginBottom: 26 }}>
            <div className="auth-feature">
              <Icon name="shield-check" size={20} style={{ color: '#60a5fa', flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: 13.5 }}>2 Clear Roles: Super Admin &amp; Employee</div>
                <div style={{ fontSize: 12.2, color: 'rgba(255,255,255,0.68)' }}>Super Admin has full access to everything including shift timings &amp; target hours. Employees get clean self-service access.</div>
              </div>
            </div>
            <div className="auth-feature">
              <Icon name="layers" size={20} style={{ color: '#34d399', flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: 13.5 }}>Multi-Tenant SaaS Ready</div>
                <div style={{ fontSize: 12.2, color: 'rgba(255,255,255,0.68)' }}>Switch companies, configure custom domains &amp; branding, and enforce seat quotas live.</div>
              </div>
            </div>
          </div>

          <button type="button" className="btn btn-light btn-sm" onClick={() => setMode(mode === 'pricing' ? 'login' : 'pricing')}>
            <Icon name={mode === 'pricing' ? 'arrow-left' : 'sparkles'} size={14} />
            {mode === 'pricing' ? 'Back to Sign In' : 'View SaaS Plans & Pricing'}
          </button>
        </div>
        <div style={{ fontSize: 12, opacity: 0.55 }}>PeopleFlow HRMS &bull; React 18 + Vite + Lucide + Chart.js &bull; Multi-Tenant SaaS</div>
      </div>

      <div className="auth-right">
        {mode === 'pricing' && (
          <div className="auth-card" style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f1d3f' }}>Transparent SaaS Pricing</h2>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setMode('login')}>
                <Icon name="x" size={14} /> Close
              </button>
            </div>
            <p style={{ color: '#64748b', fontSize: 13, marginBottom: 16 }}>Per active employee / month. Switch anytime or start free with 10 seats.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
              {publicPlans.map((pl) => (
                <div key={pl.name} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <strong style={{ fontSize: 15, color: '#0f1d3f' }}>{pl.name}</strong>
                      <span className={`badge ${pl.name === 'Growth' ? 'b-info' : 'b-neutral'}`}>{pl.badge}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 3 }}>{pl.desc}</div>
                  </div>
                  <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <strong style={{ fontSize: 20, color: '#0f1d3f' }}>{pl.price}</strong>
                    <div style={{ fontSize: 10.5, color: '#64748b' }}>/emp/mo</div>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" className="btn btn-primary" style={{ width: '100%', padding: 11 }} onClick={() => setMode('register')}>
              <Icon name="building-2" size={15} /> Create Your Company Workspace
            </button>
          </div>
        )}

        {mode === 'forgot' && (
          <form
            className="auth-card"
            onSubmit={(e) => {
              e.preventDefault();
              setResetMsg(`Reset link prepared for ${email}. Click below to set a new password.`);
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f1d3f', marginBottom: 6 }}>Forgot password?</h2>
            <p style={{ color: '#64748b', fontSize: 13, marginBottom: 18 }}>Enter your work email address to receive a secure password reset link.</p>
            <div style={{ marginBottom: 14 }}>
              <label className="label">Work Email Address</label>
              <div className="input-icon-wrap">
                <Icon name="mail" size={15} />
                <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@company.com" />
              </div>
            </div>
            {resetMsg && (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#065f46', fontSize: 12.5, padding: 11, borderRadius: 10, marginBottom: 12 }}>
                {resetMsg}
                <div style={{ marginTop: 8 }}>
                  <button type="button" className="btn btn-success btn-sm" onClick={() => { setResetMsg(''); setMode('reset'); }}>
                    Open Reset Password Form &rarr;
                  </button>
                </div>
              </div>
            )}
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 11 }}>
              <Icon name="mail" size={15} /> Send Reset Link
            </button>
            <div style={{ textAlign: 'center', marginTop: 14 }}>
              <button type="button" onClick={() => setMode('login')} style={{ border: 0, background: 'transparent', color: 'var(--blue-600)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>
                &larr; Back to Sign In
              </button>
            </div>
          </form>
        )}

        {mode === 'reset' && (
          <form
            className="auth-card"
            onSubmit={(e) => {
              e.preventDefault();
              if (newPw.length < 8 || newPw !== confirmPw) return;
              setPassword(newPw);
              setMode('login');
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f1d3f', marginBottom: 6 }}>Reset your password</h2>
            <p style={{ color: '#64748b', fontSize: 13, marginBottom: 18 }}>Set a strong new password for <strong>{email}</strong>.</p>
            <div style={{ marginBottom: 12 }}>
              <label className="label">New Password</label>
              <input className="input" type="password" minLength={8} value={newPw} onChange={(e) => setNewPw(e.target.value)} required placeholder="Min. 8 characters" />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label className="label">Confirm New Password</label>
              <input className="input" type="password" minLength={8} value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} required placeholder="Repeat password" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 11 }}>
              <Icon name="check-circle-2" size={15} /> Update Password &amp; Sign In
            </button>
          </form>
        )}

        {mode === 'register' && (
          <form
            className="auth-card"
            style={{ maxWidth: 480 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!regForm.companyName.trim() || !regForm.adminEmail.trim()) return;
              onRegisterCompany(regForm);
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f1d3f', marginBottom: 4 }}>Register your company</h2>
            <p style={{ color: '#64748b', fontSize: 13, marginBottom: 16 }}>Launch an isolated multi-tenant HRMS workspace in seconds.</p>
            <div className="grid grid-2" style={{ gap: 10, marginBottom: 10 }}>
              <div><label className="label">Company Name *</label><input className="input" value={regForm.companyName} onChange={(e) => setRegForm({ ...regForm, companyName: e.target.value })} required placeholder="Nova Corp" /></div>
              <div><label className="label">Short Code</label><input className="input" value={regForm.code} onChange={(e) => setRegForm({ ...regForm, code: e.target.value })} placeholder="NOVA" /></div>
              <div><label className="label">Admin Full Name *</label><input className="input" value={regForm.adminName} onChange={(e) => setRegForm({ ...regForm, adminName: e.target.value })} required placeholder="Full Name" /></div>
              <div><label className="label">Work Email *</label><input type="email" className="input" value={regForm.adminEmail} onChange={(e) => setRegForm({ ...regForm, adminEmail: e.target.value })} required placeholder="admin@nova.io" /></div>
              <div><label className="label">Timezone</label><select className="select" value={regForm.timezone} onChange={(e) => setRegForm({ ...regForm, timezone: e.target.value })}>{['Asia/Kolkata', 'UTC', 'America/New_York', 'Europe/London', 'Asia/Dubai'].map((t) => <option key={t}>{t}</option>)}</select></div>
              <div><label className="label">Currency</label><select className="select" value={regForm.currency} onChange={(e) => setRegForm({ ...regForm, currency: e.target.value })}>{['INR', 'USD', 'EUR', 'GBP', 'AED'].map((c) => <option key={c}>{c}</option>)}</select></div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label className="label">Admin Password *</label>
              <input type="password" minLength={8} className="input" value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} required placeholder="Min. 8 characters" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 11 }}>
              <Icon name="building-2" size={15} /> Create Workspace &amp; Sign In
            </button>
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <button type="button" onClick={() => setMode('login')} style={{ border: 0, background: 'transparent', color: 'var(--blue-600)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>
                &larr; Already have an account? Sign In
              </button>
            </div>
          </form>
        )}

        {mode === 'login' && (
          <form className="auth-card" onSubmit={(e) => {
            e.preventDefault();
            setAuthError('');
            const res = onLogin({ email, password });
            if (res && res.ok === false) setAuthError(res.message || 'Login failed.');
          }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f1d3f', marginBottom: 6 }}>Sign in to your workspace</h2>
            <p style={{ color: '#64748b', fontSize: 13, marginBottom: 16 }}>Only Super Admin &amp; employees added by Super Admin can sign in.</p>
            {authError && (
              <div style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#be123c', fontSize: 12.5, padding: '10px 12px', borderRadius: 10, marginBottom: 14, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <Icon name="alert-circle" size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>{authError}</span>
              </div>
            )}
            <div style={{ marginBottom: 13 }}>
              <label className="label">Work Email Address</label>
              <div className="input-icon-wrap">
                <Icon name="mail" size={15} />
                <input className="input" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setAuthError(''); }} required placeholder="you@company.com" />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <label className="label" style={{ marginBottom: 0 }}>Password</label>
                <button type="button" onClick={() => setMode('forgot')} style={{ border: 0, background: 'transparent', color: 'var(--blue-600)', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                  Forgot password?
                </button>
              </div>
              <div className="input-group">
                <input className="input" type={showPw ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); setAuthError(''); }} required placeholder="Enter your password" />
                <button type="button" className="btn btn-outline" onClick={() => setShowPw((v) => !v)} aria-label="Toggle password">
                  <Icon name={showPw ? 'eye-off' : 'eye'} size={15} />
                </button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 11 }}>
              <Icon name="log-in" size={16} /> Sign In Securely
            </button>
            <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12.5, color: '#64748b' }}>
              Setting up a new organization?{' '}
              <button type="button" onClick={() => setMode('register')} style={{ border: 0, background: 'transparent', color: 'var(--blue-600)', fontWeight: 600, cursor: 'pointer' }}>
                Register Company
              </button>
            </div>

            <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 11.5, fontWeight: 600, color: '#64748b' }}>Registered Accounts (Quick Fill)</span>
                <span className="badge b-info">{users.filter((u) => u.status === 'active').length} Active</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(users.length > 0 ? users.filter((u) => u.status === 'active') : [{ id: 1, name: 'Super Admin', email: 'admin@peopleflow.local', password: 'PeopleFlow@2026', role: 'Super Admin' }]).map((u) => (
                  <button
                    key={u.email}
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => { setEmail(u.email); setPassword(u.password || 'PeopleFlow@2026'); setAuthError(''); }}
                  >
                    <Icon name={u.role === 'Super Admin' ? 'shield-check' : 'user-circle'} size={13} />
                    {u.name} ({u.role === 'Super Admin' ? 'Admin' : 'Emp'})
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 14, textAlign: 'center' }}>
              <button type="button" onClick={() => setMode('pricing')} style={{ border: 0, background: 'transparent', color: 'var(--blue-600)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>
                Compare Starter, Growth &amp; Enterprise Plans &rarr;
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
