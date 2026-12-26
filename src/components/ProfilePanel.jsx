import React, { useRef, useState } from 'react';
import { getInitials } from '../data/fullSeedData';
import Icon from './Icon';

export default function ProfilePanel({ user, role, company, sessions = [], onUploadAvatar, onRemoveAvatar, onChangePassword, onRevokeOtherSessions, notify }) {
  const fileRef = useRef(null);
  const [curPw, setCurPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      if (notify) notify('Please select a JPG, PNG, or WEBP image.', 'error');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      if (notify) notify('Maximum photo size is 3 MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onUploadAvatar(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handlePwSubmit = (e) => {
    e.preventDefault();
    if (newPw.length < 8) {
      if (notify) notify('New password must be at least 8 characters.', 'error');
      return;
    }
    if (newPw !== confirmPw) {
      if (notify) notify('New password and confirmation do not match.', 'error');
      return;
    }
    if (onChangePassword) onChangePassword(curPw, newPw);
    if (onRevokeOtherSessions) onRevokeOtherSessions();
    setCurPw('');
    setNewPw('');
    setConfirmPw('');
  };

  return (
    <div className="grid split-side-main" style={{ gap: 20 }}>
      <div className="card" style={{ alignSelf: 'start' }}>
        <div className="card-body" style={{ textAlign: 'center', padding: 30 }}>
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name} className="avatar avatar-lg avatar-img" style={{ margin: '0 auto 14px' }} />
          ) : (
            <div className="avatar avatar-lg" style={{ margin: '0 auto 14px' }}>{getInitials(user.name)}</div>
          )}
          <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0f1d3f' }}>{user.name}</h3>
          <p style={{ color: '#64748b', fontSize: 13, marginBottom: 14 }}>
            {user.role} &bull; {user.department} &bull; <code>{user.employeeCode}</code>
          </p>

          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={handleFile} />
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => fileRef.current?.click()}>
              <Icon name="camera" size={14} /> Choose Photo
            </button>
            {user.avatarUrl && (
              <button type="button" className="btn btn-danger btn-sm" onClick={onRemoveAvatar}>
                <Icon name="trash-2" size={14} /> Remove
              </button>
            )}
          </div>
          <div style={{ fontSize: 11.5, color: '#94a3b8', marginBottom: 16 }}>
            JPG, PNG, or WEBP &middot; Max 3 MB &middot; Syncs to Topbar &amp; Peers Board
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
            <span className="badge b-info"><Icon name="shield" size={12} /> {role?.name || user.role}</span>
            <span className="badge b-success">{company?.name || 'Organization'}</span>
          </div>

          <div style={{ textAlign: 'left', borderTop: '1px solid var(--border)', paddingTop: 12, fontSize: 13 }}>
            {[
              ['Email', user.email || '—'],
              ['Timezone', company?.timezone || 'Asia/Kolkata'],
              ['Work Location', user.location || 'Bengaluru HQ'],
              ['Last Sign-In', 'Today, Active Session'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b' }}>{k}</span>
                <strong style={{ color: '#0f1d3f' }}>{v}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="lock" size={16} style={{ color: 'var(--blue-600)' }} /> Change Password</div>
          </div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }} onSubmit={handlePwSubmit}>
            <div>
              <label className="label">Current Password</label>
              <div className="input-group">
                <input type={showPw ? 'text' : 'password'} className="input" value={curPw} onChange={(e) => setCurPw(e.target.value)} required placeholder="Enter current password" />
                <button type="button" className="btn btn-outline" onClick={() => setShowPw((v) => !v)} aria-label="Toggle password">
                  <Icon name={showPw ? 'eye-off' : 'eye'} size={15} />
                </button>
              </div>
            </div>
            <div className="grid grid-2" style={{ gap: 12 }}>
              <div>
                <label className="label">New Password</label>
                <input type={showPw ? 'text' : 'password'} className="input" minLength={8} value={newPw} onChange={(e) => setNewPw(e.target.value)} required placeholder="Min. 8 characters" />
              </div>
              <div>
                <label className="label">Confirm New Password</label>
                <input type={showPw ? 'text' : 'password'} className="input" minLength={8} value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} required placeholder="Repeat password" />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary">
                <Icon name="shield-check" size={15} /> Update Password
              </button>
              <span style={{ fontSize: 12, color: '#64748b' }}>Signs out all other active devices automatically.</span>
            </div>
          </form>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="monitor-smartphone" size={16} style={{ color: 'var(--blue-600)' }} /> My Active Sessions</div>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>IP</th><th>Client</th><th>Last Active</th></tr></thead>
              <tbody>
                {sessions.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <code>{s.ip}</code>{' '}
                      {s.current && <span className="badge b-success" style={{ marginLeft: 4 }}>Current</span>}
                    </td>
                    <td style={{ color: '#64748b' }}>{s.client}</td>
                    <td style={{ color: '#64748b', whiteSpace: 'nowrap' }}>{s.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
