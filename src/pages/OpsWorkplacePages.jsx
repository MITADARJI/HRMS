import React, { useState } from 'react';
import Icon from '../components/Icon';

export function PerformancePage({ goals, reviews, employees, onAddGoal, onUpdateGoal, onAddReview }) {
  const [title, setTitle] = useState('');
  const [emp, setEmp] = useState(employees[0]?.name || '');
  const [selfR, setSelfR] = useState('4.5');
  const [mgrR, setMgrR] = useState('4.6');

  return (
    <div className="grid grid-2" style={{ gap: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="trending-up" size={16} style={{ color: 'var(--blue-600)' }} /> Add Goal / OKR</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!title) return; onAddGoal({ employee: emp, cycle: 'Annual Review 2026', title, target: '100%', progress: 25 }); setTitle(''); }}>
            <select className="select" value={emp} onChange={(e) => setEmp(e.target.value)}>{employees.map((e) => <option key={e.id}>{e.name}</option>)}</select>
            <input className="input" placeholder="Goal title *" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <button type="submit" className="btn btn-primary"><Icon name="plus" size={14} /> Save Goal</button>
          </form>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="clipboard-check" size={16} style={{ color: 'var(--blue-600)' }} /> Submit Performance Assessment</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); const final = (Number(selfR) * 0.3 + Number(mgrR) * 0.7).toFixed(1); onAddReview({ employee: emp, cycle: 'Annual Review 2026', selfRating: Number(selfR), managerRating: Number(mgrR), finalRating: Number(final), status: 'completed' }); }}>
            <div className="grid grid-2">
              <div><label className="label">Self Rating (1–5)</label><input className="input" type="number" step="0.1" min="1" max="5" value={selfR} onChange={(e) => setSelfR(e.target.value)} /></div>
              <div><label className="label">Manager Rating (1–5)</label><input className="input" type="number" step="0.1" min="1" max="5" value={mgrR} onChange={(e) => setMgrR(e.target.value)} /></div>
            </div>
            <button type="submit" className="btn btn-outline">Save Weighted Review (30% / 70%)</button>
          </form>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="activity" size={16} style={{ color: 'var(--blue-600)' }} /> Active Goals &amp; OKRs</div></div>
          <div className="card-body">
            {goals.map((g) => (
              <div key={g.id} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}><strong>{g.title}</strong><span>{g.employee} &bull; <strong>{g.progress}%</strong></span></div>
                <input type="range" min="0" max="100" value={g.progress} onChange={(e) => onUpdateGoal(g.id, Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="badge-check" size={16} style={{ color: 'var(--emerald-600)' }} /> Completed Reviews</div></div>
          <div className="table-wrap"><table className="tbl"><thead><tr><th>Employee</th><th>Self</th><th>Manager</th><th>Final</th></tr></thead><tbody>{reviews.map((r) => <tr key={r.id}><td><strong>{r.employee}</strong></td><td>{r.selfRating}</td><td>{r.managerRating}</td><td><strong style={{ color: 'var(--blue-600)' }}>{r.finalRating} / 5</strong></td></tr>)}</tbody></table></div>
        </div>
      </div>
    </div>
  );
}

export function ExpensesPage({ expenses, user, onAddExpense, onDecideExpense }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Travel');
  const [amount, setAmount] = useState('');
  const [receiptName, setReceiptName] = useState('');

  return (
    <div className="grid split-side-main" style={{ gap: 18 }}>
      <div className="card" style={{ alignSelf: 'start' }}>
        <div className="card-header"><div className="card-title"><Icon name="receipt" size={16} style={{ color: 'var(--blue-600)' }} /> Submit Expense Claim</div></div>
        <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!title || !amount) return; onAddExpense({ employee: user.name, title, category, date: new Date().toISOString().slice(0, 10), amount: Number(amount), currency: 'INR', receiptName: receiptName || 'receipt.pdf', status: 'submitted' }); setTitle(''); setAmount(''); setReceiptName(''); }}>
          <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>{['Travel', 'Food & Meals', 'Accommodation', 'Transport', 'Office Supplies'].map((c) => <option key={c}>{c}</option>)}</select>
          <input className="input" placeholder="Claim title *" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <input className="input" type="number" step="0.01" placeholder="Amount (INR) *" value={amount} onChange={(e) => setAmount(e.target.value)} required />
          <input className="input" type="file" onChange={(e) => setReceiptName(e.target.files?.[0]?.name || '')} />
          <button type="submit" className="btn btn-primary"><Icon name="upload" size={14} /> Submit Claim</button>
        </form>
      </div>
      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="wallet" size={16} style={{ color: 'var(--blue-600)' }} /> Expense Claims ({expenses.length})</div></div>
        <div className="table-wrap"><table className="tbl"><thead><tr><th>Employee</th><th>Claim</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>{expenses.map((ex) => <tr key={ex.id}><td><strong>{ex.employee}</strong></td><td>{ex.title}<div style={{ fontSize: 11, color: '#64748b' }}>{ex.category} &bull; {ex.receiptName}</div></td><td><strong>₹ {ex.amount.toLocaleString('en-IN')}</strong></td><td><span className={`badge ${['approved', 'paid'].includes(ex.status) ? 'b-success' : ex.status === 'rejected' ? 'b-danger' : 'b-warning'}`}>{ex.status}</span></td><td><div style={{ display: 'flex', gap: 5 }}>{ex.status === 'submitted' && <><button type="button" className="btn btn-success btn-sm" onClick={() => onDecideExpense(ex.id, 'approved')}>Approve</button><button type="button" className="btn btn-outline btn-sm" onClick={() => onDecideExpense(ex.id, 'rejected')}>Reject</button></>}{ex.status === 'approved' && <button type="button" className="btn btn-primary btn-sm" onClick={() => onDecideExpense(ex.id, 'paid')}>Mark Paid</button>}</div></td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}

export function AssetsPage({ assets, employees, onAddAsset, onAllocateAsset }) {
  const [tag, setTag] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Laptop');
  const [filterCat, setFilterCat] = useState('');

  const filtered = assets.filter((a) => !filterCat || a.category === filterCat);

  return (
    <div className="grid split-side-main" style={{ gap: 18 }}>
      <div className="card" style={{ alignSelf: 'start' }}>
        <div className="card-header"><div className="card-title"><Icon name="plus" size={16} style={{ color: 'var(--blue-600)' }} /> Add Asset</div></div>
        <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!tag || !name) return; onAddAsset({ tag: tag.toUpperCase(), name, category, model: '', condition: 'new', status: 'available', assignedTo: '' }); setTag(''); setName(''); }}>
          <input className="input" placeholder="Tag (e.g., AST-1003) *" value={tag} onChange={(e) => setTag(e.target.value)} required />
          <input className="input" placeholder="Asset name *" value={name} onChange={(e) => setName(e.target.value)} required />
          <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>{['Laptop', 'Desktop', 'Monitor', 'Mobile', 'ID Card'].map((c) => <option key={c}>{c}</option>)}</select>
          <button type="submit" className="btn btn-primary"><Icon name="plus" size={14} /> Add Asset</button>
        </form>
      </div>
      <div className="card">
        <div className="card-header">
          <div className="card-title"><Icon name="laptop" size={16} style={{ color: 'var(--blue-600)' }} /> Inventory &amp; Allocation ({filtered.length})</div>
          <select className="select" style={{ width: 150, padding: '5px 8px' }} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
            <option value="">All Categories</option>
            {['Laptop', 'Desktop', 'Monitor', 'Mobile', 'ID Card'].map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="table-wrap"><table className="tbl"><thead><tr><th>Tag</th><th>Asset</th><th>Assigned To</th><th>Status</th><th>Reassign</th></tr></thead><tbody>{filtered.map((a) => <tr key={a.id}><td><code>{a.tag}</code></td><td><strong>{a.name}</strong><div style={{ fontSize: 11, color: '#64748b' }}>{a.category}</div></td><td>{a.assignedTo || 'Unassigned'}</td><td><span className={`badge ${a.status === 'available' ? 'b-success' : 'b-info'}`}>{a.status}</span></td><td><select className="select" style={{ width: 150, padding: '4px 8px' }} value={a.assignedTo} onChange={(e) => onAllocateAsset(a.id, e.target.value)}><option value="">Return / Free</option>{employees.map((e) => <option key={e.id} value={e.name}>{e.name}</option>)}</select></td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}

export function AnnouncementsPage({ announcements, employees, onPublish }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('company');
  const [pinned, setPinned] = useState(false);

  return (
    <div className="grid split-main-side" style={{ gap: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {announcements.map((a) => (
          <div key={a.id} className="card card-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ display: 'flex', gap: 6 }}><span className="badge b-info">{a.category}</span>{a.pinned && <span className="badge b-warning"><Icon name="pin" size={11} /> Pinned</span>}</div>
              <span style={{ fontSize: 11.5, color: '#64748b' }}>{a.date}</span>
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0f1d3f', marginBottom: 4 }}>{a.title}</h3>
            <p style={{ fontSize: 13.5, color: '#475569' }}>{a.body}</p>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="megaphone" size={16} style={{ color: 'var(--blue-600)' }} /> Publish Announcement</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!title || !body) return; onPublish({ title, body, category, pinned }); setTitle(''); setBody(''); setPinned(false); }}>
            <input className="input" placeholder="Headline *" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>{['company', 'department', 'event', 'holiday', 'policy'].map((c) => <option key={c}>{c}</option>)}</select>
            <textarea className="textarea" rows={3} placeholder="Message *" value={body} onChange={(e) => setBody(e.target.value)} required />
            <label style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}><input type="checkbox" checked={pinned} onChange={(e) => setPinned(e.target.checked)} /> Pin to top</label>
            <button type="submit" className="btn btn-primary"><Icon name="bell" size={14} /> Publish &amp; Notify Team</button>
          </form>
        </div>
        <div className="card card-body">
          <div className="card-title" style={{ marginBottom: 10 }}><Icon name="sparkles" size={15} style={{ color: 'var(--amber-600)' }} /> Birthdays &amp; Work Anniversaries</div>
          {employees.slice(0, 5).map((e) => <div key={e.id} style={{ fontSize: 12.5, padding: '7px 0', borderBottom: '1px solid #f1f5f9' }}><strong>{e.name}</strong> &middot; <span style={{ color: '#64748b' }}>Joined {e.joiningDate}</span></div>)}
        </div>
      </div>
    </div>
  );
}

export function NotificationsPage({ notifications, onMarkAllRead, go }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title"><Icon name="bell" size={16} style={{ color: 'var(--blue-600)' }} /> Notifications ({notifications.filter((n) => !n.read).length} unread)</div>
        <button type="button" className="btn btn-outline btn-sm" onClick={onMarkAllRead}>
          <Icon name="check-circle-2" size={13} /> Mark All Read
        </button>
      </div>
      <div>
        {notifications.map((n) => (
          <div key={n.id} style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9', background: n.read ? '#fff' : '#f8fbff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div><strong>{n.title}</strong> {!n.read && <span className="badge b-info" style={{ marginLeft: 4 }}>New</span>}<div style={{ fontSize: 12.5, color: '#64748b' }}>{n.message}</div><div style={{ fontSize: 11, color: '#94a3b8' }}>{n.date}</div></div>
            {n.target && <button type="button" className="btn btn-outline btn-sm" onClick={() => go(n.target)}>Open &rarr;</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RequestsPage({ requests, user, onCreateRequest, onUpdateStatus, onAddComment }) {
  const [type, setType] = useState('hr_support');
  const [priority, setPriority] = useState('medium');
  const [subject, setSubject] = useState('');
  const [desc, setDesc] = useState('');
  const [commentMap, setCommentMap] = useState({});

  return (
    <div className="grid split-side-main" style={{ gap: 18 }}>
      <div className="card" style={{ alignSelf: 'start' }}>
        <div className="card-header"><div className="card-title"><Icon name="life-buoy" size={16} style={{ color: 'var(--blue-600)' }} /> Raise HR Request</div></div>
        <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!subject) return; onCreateRequest({ employee: user.name, type, priority, subject, description: desc, comments: [] }); setSubject(''); setDesc(''); }}>
          <select className="select" value={type} onChange={(e) => setType(e.target.value)}>{['document', 'profile_update', 'attendance_correction', 'payroll_query', 'hr_support', 'it_support', 'general'].map((t) => <option key={t} value={t}>{t.replace('_', ' ')}</option>)}</select>
          <select className="select" value={priority} onChange={(e) => setPriority(e.target.value)}>{['low', 'medium', 'high', 'urgent'].map((p) => <option key={p}>{p}</option>)}</select>
          <input className="input" placeholder="Subject *" value={subject} onChange={(e) => setSubject(e.target.value)} required />
          <textarea className="textarea" rows={3} placeholder="Details" value={desc} onChange={(e) => setDesc(e.target.value)} />
          <button type="submit" className="btn btn-primary"><Icon name="plus" size={14} /> Submit Ticket</button>
        </form>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {requests.map((r) => (
          <div key={r.id} className="card card-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <code>{r.ticket}</code>
                <strong style={{ color: '#0f1d3f' }}>{r.subject}</strong>
                <span className="badge b-warning">{r.priority}</span>
              </div>
              <select className="select" style={{ width: 130, padding: '4px 8px' }} value={r.status} onChange={(e) => onUpdateStatus(r.id, e.target.value)}>
                {['open', 'in_progress', 'resolved', 'closed'].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ fontSize: 12.5, color: '#64748b', marginBottom: 8 }}>{r.employee} &bull; {r.type.replace('_', ' ')} — {r.description}</div>
            {(r.comments || []).map((c, idx) => (
              <div key={idx} style={{ background: '#f8fafd', border: '1px solid var(--border)', borderRadius: 8, padding: '7px 11px', fontSize: 12, marginBottom: 5 }}>
                <strong>{c.by}:</strong> {c.text} <span style={{ color: '#94a3b8', marginLeft: 6 }}>{c.at}</span>
              </div>
            ))}
            {onAddComment && (
              <form style={{ display: 'flex', gap: 6, marginTop: 8 }} onSubmit={(e) => { e.preventDefault(); const txt = (commentMap[r.id] || '').trim(); if (!txt) return; onAddComment(r.id, txt); setCommentMap((m) => ({ ...m, [r.id]: '' })); }}>
                <input className="input" style={{ padding: '5px 10px', fontSize: 12.5 }} placeholder="Add comment..." value={commentMap[r.id] || ''} onChange={(e) => setCommentMap((m) => ({ ...m, [r.id]: e.target.value }))} />
                <button type="submit" className="btn btn-outline btn-sm">Reply</button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
