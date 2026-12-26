import React, { useMemo, useState } from 'react';
import { getInitials } from '../data/fullSeedData';
import Icon from './Icon';

const BADGE_MAP = {
  in: { cls: 'b-success', dot: 'dot-in', label: 'In' },
  on_break: { cls: 'b-warning', dot: 'dot-break', label: 'On Break' },
  on_leave: { cls: 'b-danger', dot: 'dot-leave', label: 'On Leave' },
  out: { cls: 'b-info', dot: 'dot-out', label: 'Checked Out' },
  pending: { cls: 'b-neutral', dot: 'dot-pending', label: 'Yet to Check In' },
};

export default function PeersBoard({ employees, myAvatarUrl, compact = false }) {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const departments = useMemo(
    () => Array.from(new Set(employees.map((e) => e.department))).sort(),
    [employees]
  );

  const counts = useMemo(() => {
    const c = { total: employees.length, in: 0, on_break: 0, on_leave: 0, out: 0, pending: 0 };
    employees.forEach((e) => { if (c[e.status] !== undefined) c[e.status] += 1; });
    return c;
  }, [employees]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees.filter((e) => {
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      if (dept && e.department !== dept) return false;
      if (q && !`${e.name} ${e.code} ${e.role} ${e.department}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [employees, search, dept, statusFilter]);

  return (
    <div style={{ marginBottom: compact ? 20 : 0 }}>
      {!compact && (
        <div className="grid grid-6" style={{ marginBottom: 18 }}>
          <div className="card stat-card"><div><div className="stat-label">Total</div><div className="stat-val">{counts.total}</div></div><div className="stat-icon icon-navy"><Icon name="users" size={18} /></div></div>
          <div className="card stat-card"><div><div className="stat-label">IN / Working</div><div className="stat-val" style={{ color: '#059669' }}>{counts.in}</div></div><span className="dot dot-in" style={{ marginTop: 6 }} /></div>
          <div className="card stat-card"><div><div className="stat-label">On Break</div><div className="stat-val" style={{ color: '#d97706' }}>{counts.on_break}</div></div><span className="dot dot-break" style={{ marginTop: 6 }} /></div>
          <div className="card stat-card"><div><div className="stat-label">On Leave</div><div className="stat-val" style={{ color: '#e11d48' }}>{counts.on_leave}</div></div><span className="dot dot-leave" style={{ marginTop: 6 }} /></div>
          <div className="card stat-card"><div><div className="stat-label">OUT / Done</div><div className="stat-val" style={{ color: '#2563eb' }}>{counts.out}</div></div><span className="dot dot-out" style={{ marginTop: 6 }} /></div>
          <div className="card stat-card"><div><div className="stat-label">Not In Yet</div><div className="stat-val" style={{ color: '#64748b' }}>{counts.pending}</div></div><span className="dot dot-pending" style={{ marginTop: 6 }} /></div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">
              <Icon name="users-round" size={17} style={{ color: 'var(--blue-600)' }} />
              All Employees — Live In / Out / Leave Board
            </div>
            <div style={{ fontSize: 12, color: '#64748b' }}>Visible to all employees with real-time presence &amp; profile photos.</div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <div className="input-icon-wrap" style={{ width: 210 }}>
              <Icon name="search" size={14} />
              <input
                className="input"
                style={{ padding: '6px 10px 6px 32px' }}
                placeholder="Search name, role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="select"
              style={{ width: 175, padding: '6px 10px' }}
              value={dept}
              onChange={(e) => setDept(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div style={{ padding: '12px 20px', borderBottom: '1px solid #e5eaf2', background: '#f8fafd', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {[
            ['all', 'All', counts.total, null],
            ['in', 'In / Working', counts.in, 'dot-in'],
            ['on_break', 'On Break', counts.on_break, 'dot-break'],
            ['on_leave', 'On Leave', counts.on_leave, 'dot-leave'],
            ['out', 'Checked Out', counts.out, 'dot-out'],
            ['pending', 'Yet to Check In', counts.pending, 'dot-pending'],
          ].map(([key, label, count, dot]) => (
            <button
              key={key}
              type="button"
              className={`filter-pill ${statusFilter === key ? 'active' : ''}`}
              onClick={() => setStatusFilter(key)}
            >
              {dot && <span className={`dot ${dot}`} />}
              {label} ({count})
            </button>
          ))}
        </div>

        <div className="card-body">
          <div className="grid grid-4">
            {filtered.map((emp) => {
              const meta = BADGE_MAP[emp.status] || BADGE_MAP.pending;
              const photo = emp.isMe ? myAvatarUrl : emp.avatarUrl;
              return (
                <div key={emp.id} className="peer-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      {photo ? (
                        <img src={photo} alt={emp.name} className="avatar avatar-img" />
                      ) : (
                        <div className="avatar">{getInitials(emp.name)}</div>
                      )}
                      <span className={`peer-dot ${meta.dot}`} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: '#0f1d3f', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {emp.name} {emp.isMe && <span style={{ color: 'var(--blue-600)' }}>(You)</span>}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#64748b' }}>{emp.role}</div>
                      <div style={{ fontSize: 11, color: '#94a3b8' }}>{emp.department} &bull; {emp.code}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 10, borderTop: '1px solid #f1f5f9' }}>
                    <span className={`badge ${meta.cls}`}>{meta.label}</span>
                    <span style={{ fontSize: 11.5, color: '#64748b' }}>{emp.detail}</span>
                  </div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#64748b', padding: 24 }}>
                No employees match your filter.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
