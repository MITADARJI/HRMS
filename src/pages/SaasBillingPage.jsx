import React, { useState } from 'react';
import Icon from '../components/Icon';

const PLANS = [
  { id: 'starter', name: 'Starter', desc: 'Essential HR, 8:30hr clock & Peers Live board.', price: 0, seats: 10, storage: '0.5 GB', features: ['Live 8:30hr Clock Gauge', 'Peers Live Board', 'Leave & Holidays', 'Profile Photos'] },
  { id: 'growth', name: 'Growth', desc: 'Full workforce ops, payroll, ATS, OKRs & CSV exports.', price: 99, seats: 100, storage: '5 GB', features: ['Everything in Starter', 'Payroll & Statutory Rules', 'Recruitment (ATS)', 'Expenses & Assets', 'Reports & Exports'] },
  { id: 'enterprise', name: 'Enterprise', desc: 'Unlimited scale, white-label domain, REST API v1 & audit.', price: 199, seats: 1000, storage: '50 GB', features: ['Everything in Growth', 'REST API v1 & Biometric', 'White-Label Domain', 'Full Audit & Sessions', 'Multi-Entity SaaS'] },
];

export default function SaasBillingPage({ data, company, onSwitchPlan, onSaveBranding }) {
  const [cycle, setCycle] = useState('monthly');
  const [domain, setDomain] = useState(company.customDomain || `${company.code.toLowerCase()}.peopleflow.app`);
  const [brandColor, setBrandColor] = useState(company.brandColor || '#2563eb');
  const [tagline, setTagline] = useState(company.tagline || `Welcome to ${company.name} Portal`);
  const [previewInvoice, setPreviewInvoice] = useState(null);

  const activePlanId = company.planId || 'enterprise';
  const activePlan = PLANS.find((p) => p.id === activePlanId) || PLANS[2];
  const seatsUsed = data.employees.length;
  const seatPct = Math.min(100, Math.round((seatsUsed / activePlan.seats) * 100));
  const mrr = data.companies.reduce((sum, c) => {
    const pl = PLANS.find((p) => p.id === (c.planId || 'enterprise')) || PLANS[2];
    const emps = data.employees.filter((e) => (e.companyId || 1) === c.id).length || 1;
    return sum + pl.price * emps;
  }, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="hero" style={{ marginBottom: 0 }}>
        <div>
          <div className="hero-eye">Commercial Multi-Tenant SaaS &bull; Billing</div>
          <h2>{company.name} — {activePlan.name} Plan</h2>
          <p>Seat quotas, plan upgrades, GST-ready invoices, MRR analytics &amp; white-label tenant branding.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className={`btn btn-sm ${cycle === 'monthly' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setCycle('monthly')}>Monthly</button>
          <button type="button" className={`btn btn-sm ${cycle === 'annual' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setCycle('annual')}>Annual (Save 17%)</button>
        </div>
      </div>

      <div className="grid grid-4">
        <div className="card stat-card"><div><div className="stat-label">Platform MRR</div><div className="stat-val" style={{ color: '#059669' }}>₹ {mrr.toLocaleString('en-IN')}</div></div><div className="stat-icon icon-emerald"><Icon name="wallet" size={19} /></div></div>
        <div className="card stat-card"><div><div className="stat-label">Active Tenants</div><div className="stat-val">{data.companies.length}</div></div><div className="stat-icon icon-blue"><Icon name="globe" size={19} /></div></div>
        <div className="card stat-card"><div><div className="stat-label">Seats Used</div><div className="stat-val">{seatsUsed} / {activePlan.seats}</div></div><div className="stat-icon icon-navy"><Icon name="users" size={19} /></div></div>
        <div className="card stat-card"><div><div className="stat-label">Vault Storage</div><div className="stat-val">{activePlan.storage}</div></div><div className="stat-icon icon-amber"><Icon name="layers" size={19} /></div></div>
      </div>

      <div className="card card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
          <strong>Employee Seat Quota Utilization</strong>
          <span style={{ color: 'var(--blue-600)', fontWeight: 700 }}>{seatsUsed} of {activePlan.seats} seats ({seatPct}%)</span>
        </div>
        <div className="progress-track"><div className="progress-fill" style={{ width: `${seatPct}%` }} /></div>
      </div>

      <div className="grid grid-3">
        {PLANS.map((pl) => {
          const isCur = pl.id === activePlanId;
          const displayPrice = cycle === 'annual' ? Math.round(pl.price * 0.83) : pl.price;
          return (
            <div key={pl.id} className="card card-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: isCur ? '2px solid var(--blue-600)' : undefined }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <h3 style={{ fontSize: 19, fontWeight: 800, color: '#0f1d3f' }}>{pl.name}</h3>
                  {isCur && <span className="badge b-info">Current</span>}
                </div>
                <p style={{ fontSize: 12.5, color: '#64748b', marginBottom: 14 }}>{pl.desc}</p>
                <div style={{ marginBottom: 14 }}>
                  <strong style={{ fontSize: 30, color: '#0f1d3f' }}>₹{displayPrice}</strong>
                  <span style={{ color: '#64748b', fontSize: 12 }}> / employee / mo</span>
                  <div style={{ fontSize: 11.5, color: '#059669', marginTop: 2 }}>Up to {pl.seats} seats &bull; {pl.storage}</div>
                </div>
                <ul style={{ listStyle: 'none', fontSize: 12.5, color: '#334155', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
                  {pl.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Icon name="check" size={14} style={{ color: '#059669' }} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <button type="button" className={`btn ${isCur ? 'btn-outline' : 'btn-primary'}`} onClick={() => onSwitchPlan(pl, cycle, displayPrice)}>
                {isCur ? `Renew ${pl.name}` : `Switch to ${pl.name}`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="grid split-main-side" style={{ gap: 18 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="credit-card" size={16} style={{ color: 'var(--blue-600)' }} /> Billing Invoices</div>
          </div>
          <div className="table-wrap"><table className="tbl"><thead><tr><th>Invoice #</th><th>Plan / Period</th><th>Seats</th><th>Total (INR)</th><th>Status</th><th /></tr></thead><tbody>
            {(data.invoices || []).map((inv) => (
              <tr key={inv.id}>
                <td><code>{inv.number}</code></td>
                <td>{inv.label}</td>
                <td>{inv.seats}</td>
                <td><strong>₹ {inv.total.toLocaleString('en-IN')}</strong></td>
                <td><span className="badge b-success">{inv.status}</span></td>
                <td><button type="button" className="btn btn-outline btn-sm" onClick={() => setPreviewInvoice(inv)}><Icon name="printer" size={12} /> PDF</button></td>
              </tr>
            ))}
          </tbody></table></div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="palette" size={16} style={{ color: 'var(--blue-600)' }} /> White-Label Domain &amp; Branding</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); onSaveBranding({ customDomain: domain, brandColor, tagline }); }}>
            <div><label className="label">Custom Domain</label><input className="input" value={domain} onChange={(e) => setDomain(e.target.value)} /></div>
            <div><label className="label">Brand Accent Color</label><input type="color" className="input" style={{ height: 40, padding: 4 }} value={brandColor} onChange={(e) => setBrandColor(e.target.value)} /></div>
            <div><label className="label">Portal Tagline</label><input className="input" value={tagline} onChange={(e) => setTagline(e.target.value)} /></div>
            <button type="submit" className="btn btn-primary"><Icon name="check" size={14} /> Save White-Label Branding</button>
          </form>
        </div>
      </div>

      {previewInvoice && (
        <div className="modal-backdrop" onClick={() => setPreviewInvoice(null)}>
          <div className="modal-box" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
            <div className="payslip-sheet">
              <div className="payslip-hdr">
                <div>
                  <h2 style={{ color: '#0f1d3f' }}>PeopleFlow SaaS</h2>
                  <div style={{ fontSize: 12, color: '#64748b' }}>Tax Invoice (GST 18%)</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong>{previewInvoice.number}</strong>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{previewInvoice.issuedAt}</div>
                </div>
              </div>
              <div style={{ marginBottom: 18, fontSize: 13 }}>
                <div><strong>Billed To:</strong> {company.legalName || company.name}</div>
                <div style={{ color: '#64748b' }}>{company.address}, {company.city}</div>
              </div>
              <table className="tbl">
                <thead><tr><th>Description</th><th style={{ textAlign: 'right' }}>Amount (INR)</th></tr></thead>
                <tbody>
                  <tr><td>{previewInvoice.label} ({previewInvoice.seats} seats)</td><td style={{ textAlign: 'right' }}>₹ {previewInvoice.subtotal.toLocaleString('en-IN')}</td></tr>
                  <tr><td>GST (18%)</td><td style={{ textAlign: 'right' }}>₹ {previewInvoice.tax.toLocaleString('en-IN')}</td></tr>
                  <tr><td><strong>Total Paid</strong></td><td style={{ textAlign: 'right' }}><strong>₹ {previewInvoice.total.toLocaleString('en-IN')}</strong></td></tr>
                </tbody>
              </table>
              <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 20 }}>
                <button type="button" className="btn btn-outline" onClick={() => setPreviewInvoice(null)}>Close</button>
                <button type="button" className="btn btn-primary" onClick={() => window.print()}><Icon name="printer" size={14} /> Print / PDF</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
