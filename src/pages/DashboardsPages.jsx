import React from 'react';
import ChartCanvas from '../components/ChartCanvas';
import ClockWidget from '../components/ClockWidget';
import PeersBoard from '../components/PeersBoard';
import ShiftCompletionChart from '../components/ShiftCompletionChart';
import Icon from '../components/Icon';
import { formatMinutes, formatTargetHM, getInitials } from '../data/fullSeedData';

export function AdminDashboard({ data, clockState, myAvatarUrl, go }) {
  const { users, employees, roles, sessions, loginHistory, auditLogs, company, companies, leaves, requests } = data;
  const activeUsers = users.filter((u) => u.status === 'active').length;
  const failed24 = loginHistory.filter((l) => l.status !== 'success').length;
  const pendingLeaves = leaves.filter((l) => l.status === 'pending').length;
  const openTickets = requests.filter((r) => r.status !== 'resolved' && r.status !== 'closed').length;

  const authChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Successful Logins',
        data: [4, 6, 5, 7, 6, 2, users.length],
        backgroundColor: '#2563eb',
        borderRadius: 6,
      },
      {
        label: 'Failed / Blocked',
        data: [0, 1, 0, 0, 1, 0, failed24],
        backgroundColor: '#f43f5e',
        borderRadius: 6,
      },
    ],
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="hero" style={{ marginBottom: 0 }}>
        <div className="hero-left">
          <div className="hero-avatar" style={{ background: 'linear-gradient(135deg, #0f1d3f, #2563eb)' }}>
            <Icon name="shield-check" size={26} />
          </div>
          <div>
            <div className="hero-eye">
              <Icon name="shield" size={12} /> Super Admin Console &bull; Full Access
            </div>
            <h2>{company.name} Command Center</h2>
            <div className="hero-meta-row">
              <span className="hero-chip"><Icon name="globe" size={12} /> {company.timezone}</span>
              <span className="hero-chip"><Icon name="wallet" size={12} /> {company.currency}</span>
              <span className="hero-chip"><Icon name="clock" size={12} /> Shift {company.officeStart || '09:30'}–{company.officeEnd || '18:00'} ({formatTargetHM(company.shiftTargetMin || 510)}h)</span>
              <span className="hero-chip"><Icon name="building-2" size={12} /> {companies.length} Tenant{companies.length === 1 ? '' : 's'}</span>
            </div>
          </div>
        </div>
        <div className="hero-actions">
          <button type="button" className="btn btn-light btn-sm" onClick={() => go('shifts')}>
            <Icon name="calendar-clock" size={14} /> Edit Shift Time
          </button>
          <button type="button" className="btn btn-outline-light btn-sm" onClick={() => go('users')}>
            <Icon name="user-cog" size={14} /> Users
          </button>
          <button type="button" className="btn btn-outline-light btn-sm" onClick={() => go('roles')}>
            <Icon name="key-round" size={14} /> Permissions
          </button>
        </div>
      </div>

      <div className="grid grid-4">
        <div className="card stat-card">
          <div>
            <div className="stat-label">User Accounts</div>
            <div className="stat-val">{users.length}</div>
            <div className="stat-sub" style={{ color: '#059669' }}>{activeUsers} active accounts</div>
          </div>
          <div className="stat-icon icon-blue"><Icon name="user-cog" size={20} /></div>
        </div>
        <div className="card stat-card">
          <div>
            <div className="stat-label">Employees</div>
            <div className="stat-val">{employees.length}</div>
            <div className="stat-sub">{pendingLeaves} pending leaves</div>
          </div>
          <div className="stat-icon icon-emerald"><Icon name="users" size={20} /></div>
        </div>
        <div className="card stat-card">
          <div>
            <div className="stat-label">Active Sessions</div>
            <div className="stat-val">{sessions.length}</div>
            <div className="stat-sub">{roles.length} RBAC roles</div>
          </div>
          <div className="stat-icon icon-navy"><Icon name="monitor-smartphone" size={20} /></div>
        </div>
        <div className="card stat-card">
          <div>
            <div className="stat-label">Failed Logins / Tickets</div>
            <div className="stat-val" style={{ color: failed24 > 0 ? '#e11d48' : '#0f1d3f' }}>{failed24} / {openTickets}</div>
            <div className="stat-sub">Rate-limit guarded</div>
          </div>
          <div className="stat-icon icon-rose"><Icon name="shield-alert" size={20} /></div>
        </div>
      </div>

      <div className="grid split-main-side" style={{ gap: 18 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="bar-chart-3" size={16} style={{ color: 'var(--blue-600)' }} /> Authentication Activity (7 Days)</div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => go('login-history')}>
              <Icon name="history" size={13} /> View Log
            </button>
          </div>
          <div className="card-body">
            <ChartCanvas
              type="bar"
              height={225}
              data={authChartData}
              options={{
                scales: {
                  x: { grid: { display: false } },
                  y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: '#f1f5f9' } },
                },
              }}
            />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="key-round" size={16} style={{ color: 'var(--blue-600)' }} /> Role Distribution</div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => go('roles')}>Configure</button>
          </div>
          <div style={{ maxHeight: 265, overflowY: 'auto' }}>
            {roles.map((r) => (
              <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 18px', borderBottom: '1px solid #f1f5f9', fontSize: 12.5 }}>
                <div><strong>{r.name}</strong><div style={{ fontSize: 11, color: '#64748b' }}>{r.permissions.length} permissions</div></div>
                <span className="badge b-info">{users.filter((u) => u.role === r.name).length}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ShiftCompletionChart
        employees={employees}
        attendanceLogs={data.attendanceLogs}
        clockState={clockState}
        myAvatarUrl={myAvatarUrl}
        targetMin={company?.shiftTargetMin || 510}
        compact
      />

      <div className="card">
        <div className="card-header">
          <div className="card-title"><Icon name="scroll-text" size={16} style={{ color: 'var(--blue-600)' }} /> Recent System Audit Trail</div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => go('audit-logs')}>All Audit Logs</button>
        </div>
        <div className="table-wrap">
          <table className="tbl">
            <thead><tr><th>Time</th><th>Actor</th><th>Module</th><th>Action</th><th>Description</th></tr></thead>
            <tbody>
              {auditLogs.slice(0, 6).map((a) => (
                <tr key={a.id}>
                  <td style={{ color: '#64748b', whiteSpace: 'nowrap' }}>{a.time}</td>
                  <td><strong>{a.actor}</strong></td>
                  <td><span className="badge b-neutral">{a.module}</span></td>
                  <td><span className="badge b-info">{a.action}</span></td>
                  <td>{a.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function HrDashboard({ data, clockState, myAvatarUrl, go, onDecideLeave }) {
  const { employees, leaves, jobs, auditLogs, onboarding } = data;
  const inCount = employees.filter((e) => e.status === 'in').length;
  const breakCount = employees.filter((e) => e.status === 'on_break').length;
  const leaveCount = employees.filter((e) => e.status === 'on_leave').length;
  const outCount = employees.filter((e) => e.status === 'out').length;
  const pendingCount = employees.filter((e) => e.status === 'pending').length;
  const present = inCount + breakCount + outCount;
  const pending = leaves.filter((l) => l.status === 'pending');

  const presenceData = {
    labels: ['Working In', 'On Break', 'On Leave', 'Checked Out', 'Not In Yet'],
    datasets: [
      {
        data: [inCount, breakCount, leaveCount, outCount, pendingCount],
        backgroundColor: ['#10b981', '#f59e0b', '#e11d48', '#2563eb', '#cbd5e1'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid grid-4">
        <div className="card stat-card">
          <div><div className="stat-label">Total Employees</div><div className="stat-val">{employees.length}</div><div className="stat-sub"><button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 4 }} onClick={() => go('employees')}>Directory &rarr;</button></div></div>
          <div className="stat-icon icon-blue"><Icon name="users" size={20} /></div>
        </div>
        <div className="card stat-card">
          <div><div className="stat-label">Present / Active</div><div className="stat-val" style={{ color: '#059669' }}>{present}</div><div className="stat-sub"><button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 4 }} onClick={() => go('peers')}>Live Board &rarr;</button></div></div>
          <div className="stat-icon icon-emerald"><Icon name="user-check" size={20} /></div>
        </div>
        <div className="card stat-card">
          <div><div className="stat-label">Pending Leaves</div><div className="stat-val" style={{ color: '#d97706' }}>{pending.length}</div><div className="stat-sub"><button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 4 }} onClick={() => go('leave')}>Review Queue &rarr;</button></div></div>
          <div className="stat-icon icon-amber"><Icon name="calendar-days" size={20} /></div>
        </div>
        <div className="card stat-card">
          <div><div className="stat-label">Open Positions</div><div className="stat-val">{jobs.filter((j) => j.status === 'open').length}</div><div className="stat-sub"><button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 4 }} onClick={() => go('recruitment')}>ATS Pipeline &rarr;</button></div></div>
          <div className="stat-icon icon-navy"><Icon name="user-plus" size={20} /></div>
        </div>
      </div>

      <div className="grid split-main-side" style={{ gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="calendar-days" size={16} style={{ color: 'var(--amber-600)' }} /> Pending Leave Approvals</div></div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Employee</th><th>Type</th><th>Dates</th><th>Action</th></tr></thead>
              <tbody>
                {pending.map((pl) => (
                  <tr key={pl.id}>
                    <td><strong>{pl.employee}</strong></td>
                    <td>{pl.type}</td>
                    <td>{pl.startDate} ({pl.days}d)</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className="btn btn-success btn-sm" onClick={() => onDecideLeave(pl.id, 'approved')}>
                          <Icon name="check" size={13} /> Approve
                        </button>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => onDecideLeave(pl.id, 'rejected')}>Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {pending.length === 0 && <tr><td colSpan={4} style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>No pending leave requests.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="activity" size={16} style={{ color: 'var(--emerald-600)' }} /> Live Workforce Presence</div></div>
          <div className="card-body">
            <ChartCanvas type="doughnut" height={210} data={presenceData} options={{ cutout: '65%', plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>
      </div>

      <ShiftCompletionChart
        employees={employees}
        attendanceLogs={data.attendanceLogs}
        clockState={clockState}
        myAvatarUrl={myAvatarUrl}
        compact
      />

      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="history" size={16} style={{ color: 'var(--blue-600)' }} /> Recent HR Activity</div></div>
        <div>
          {auditLogs.slice(0, 6).map((row) => (
            <div key={row.id} style={{ padding: '12px 18px', borderBottom: '1px solid #f1f5f9', fontSize: 13 }}>
              <strong>{row.description}</strong>
              <div style={{ fontSize: 11.5, color: '#64748b' }}>{row.time} &bull; {row.module} &bull; {row.actor}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ManagerDashboard({ data, clockState, myAvatarUrl, go }) {
  const counts = [
    ['Leave Approvals', data.leaves.filter((l) => l.status === 'pending').length, 'leave', '#d97706', 'calendar-days', 'icon-amber'],
    ['Attendance Fixes', data.corrections.filter((c) => c.status === 'pending').length, 'attendance', '#2563eb', 'clock', 'icon-blue'],
    ['Timesheets', data.timesheets.filter((t) => t.status === 'submitted').length, 'timesheets', '#059669', 'timer', 'icon-emerald'],
    ['Expense Claims', data.expenses.filter((e) => e.status === 'submitted').length, 'expenses', '#e11d48', 'receipt', 'icon-rose'],
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="hero" style={{ marginBottom: 0 }}>
        <div>
          <div className="hero-eye">Manager Hub</div>
          <h2>Team Approvals &amp; Performance Oversight</h2>
          <p>Click any approval queue below to review and take action immediately.</p>
        </div>
        <button type="button" className="btn btn-light btn-sm" onClick={() => go('peers')}>
          <Icon name="users-round" size={14} /> View Team Live
        </button>
      </div>

      <div className="grid grid-4">
        {counts.map(([label, val, target, color, icon, boxCls]) => (
          <button key={label} type="button" className="card stat-card" style={{ cursor: 'pointer', textAlign: 'left', width: '100%' }} onClick={() => go(target)}>
            <div>
              <div className="stat-label">{label}</div>
              <div className="stat-val" style={{ color }}>{val}</div>
              <div className="stat-sub" style={{ color: 'var(--blue-600)', fontWeight: 600 }}>Open queue &rarr;</div>
            </div>
            <div className={`stat-icon ${boxCls}`}><Icon name={icon} size={20} /></div>
          </button>
        ))}
      </div>

      <ShiftCompletionChart
        employees={data.employees}
        attendanceLogs={data.attendanceLogs}
        clockState={clockState}
        myAvatarUrl={myAvatarUrl}
        compact
      />

      <PeersBoard employees={data.employees} myAvatarUrl={myAvatarUrl} compact />
    </div>
  );
}

export function EmployeeDashboard({ data, me, company, myAvatarUrl, clockState, clockHandlers, go }) {
  const myAtt = data.attendanceLogs.filter((a) => a.employee === me.name).slice(0, 5);
  const myAssetsCount = data.assets.filter((a) => a.assignedTo === me.name).length;
  const targetMin = company?.shiftTargetMin || 510;
  const shiftLabel = `General Shift (${company?.officeStart || '09:30'}–${company?.officeEnd || '18:00'})`;
  const hr = new Date().getHours();
  const greeting = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  const statusDot = clockState.state === 'clocked_in' ? 'dot-in' : clockState.state === 'on_break' ? 'dot-break' : clockState.state === 'clocked_out' ? 'dot-out' : 'dot-pending';

  return (
    <div>
      <div className="hero">
        <div className="hero-left">
          <div className="hero-avatar-wrap">
            {myAvatarUrl ? (
              <img src={myAvatarUrl} alt={me.name} className="hero-avatar" />
            ) : (
              <div className="hero-avatar">{getInitials(me.name)}</div>
            )}
            <span className={`peer-dot ${statusDot}`} style={{ width: 14, height: 14, borderWidth: 3 }} />
          </div>
          <div>
            <div className="hero-eye">
              <Icon name="sparkles" size={12} /> {greeting} &bull; Employee Portal
            </div>
            <h2>Welcome back, {me.name.split(' ')[0]}!</h2>
            <div className="hero-meta-row">
              <span className="hero-chip"><Icon name="briefcase" size={12} style={{ color: 'var(--blue-600)' }} /> {me.role}</span>
              <span className="hero-chip"><Icon name="building-2" size={12} style={{ color: 'var(--blue-600)' }} /> {me.department}</span>
              <span className="hero-chip"><Icon name="clock" size={12} style={{ color: '#059669' }} /> {company?.officeStart || '09:30'}–{company?.officeEnd || '18:00'} ({formatTargetHM(targetMin)}h)</span>
              <span className="hero-chip"><Icon name="map-pin" size={12} style={{ color: '#64748b' }} /> {company?.timezone || 'Asia/Kolkata'}</span>
            </div>
          </div>
        </div>
        <div className="hero-actions">
          <button type="button" className="btn btn-light btn-sm" onClick={() => go('leave')}>
            <Icon name="calendar-days" size={14} /> Apply Leave
          </button>
          <button type="button" className="btn btn-outline-light btn-sm" onClick={() => go('peers')}>
            <span className="dot dot-in" style={{ width: 7, height: 7 }} /> Peers (Live)
          </button>
          <button type="button" className="btn btn-outline-light btn-sm" onClick={() => go('profile')}>
            <Icon name="camera" size={14} /> My Photo
          </button>
        </div>
      </div>

      <ClockWidget
        state={clockState.state}
        workSec={clockState.workSec}
        breakSec={clockState.breakSec}
        punchInTime={clockState.punchInTime}
        targetMin={targetMin}
        shiftLabel={shiftLabel}
        {...clockHandlers}
      />

      <PeersBoard employees={data.employees} myAvatarUrl={myAvatarUrl} compact />

      <div className="grid grid-2" style={{ marginBottom: 18 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="calendar-days" size={16} style={{ color: 'var(--blue-600)' }} /> My Leave Balances (2026)</div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => go('leave')}>Apply</button>
          </div>
          <div className="card-body">
            <div className="grid grid-2" style={{ gap: 10 }}>
              {data.leaveBalances.map((b) => {
                const avail = Math.max(0, b.allocated - b.used - b.pending);
                return (
                  <div key={b.code} style={{ padding: 14, borderRadius: 11, border: '1px solid var(--border)', background: '#f8fafd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: '#0f1d3f' }}>{b.name}</div>
                      <div style={{ fontSize: 11.5, color: '#64748b' }}>Used: {b.used} &bull; Pending: {b.pending}</div>
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: b.color }}>{avail}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="megaphone" size={16} style={{ color: 'var(--blue-600)' }} /> Company Announcements</div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => go('announcements')}>View all</button>
          </div>
          <div>
            {data.announcements.slice(0, 4).map((ann) => (
              <div key={ann.id} style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                  <strong style={{ fontSize: 13.5, color: '#0f1d3f' }}>{ann.title}</strong>
                  {ann.pinned && <span className="badge b-warning"><Icon name="pin" size={11} /> Pinned</span>}
                </div>
                <div style={{ fontSize: 12.5, color: '#64748b' }}>{ann.body.slice(0, 120)}...</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid split-main-side" style={{ gap: 18 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="clock" size={16} style={{ color: 'var(--blue-600)' }} /> Recent Attendance History</div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => go('attendance')}>Full Log</button>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Date</th><th>Clock In</th><th>Clock Out</th><th>Work</th><th>Break</th><th>Status</th></tr></thead>
              <tbody>
                {myAtt.length === 0 ? (
                  <tr><td colSpan={6} style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>No attendance entries yet. Click <strong>Clock In</strong> above to start tracking!</td></tr>
                ) : (
                  myAtt.map((r) => (
                    <tr key={r.id}>
                      <td><strong>{r.date}</strong></td>
                      <td>{r.clockIn}</td>
                      <td>{r.clockOut}</td>
                      <td>{formatMinutes(r.workMin)}</td>
                      <td style={{ color: '#64748b' }}>{formatMinutes(r.breakMin)}</td>
                      <td><span className={`badge ${r.status === 'late' ? 'b-warning' : 'b-info'}`}>{r.status}</span></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="sparkles" size={16} style={{ color: 'var(--blue-600)' }} /> Quick Self-Service</div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              ['timesheets', 'timer', 'Submit Timesheets'],
              ['payroll', 'wallet', 'My Payslips'],
              ['expenses', 'receipt', 'Submit Expense'],
              ['assets', 'laptop', `My Assets (${myAssetsCount})`],
              ['requests', 'life-buoy', 'HR Request Desk'],
            ].map(([target, icon, label]) => (
              <button key={target} type="button" className="btn btn-outline" style={{ justifyContent: 'space-between', width: '100%' }} onClick={() => go(target)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Icon name={icon} size={15} style={{ color: 'var(--blue-600)' }} /> {label}
                </span>
                <Icon name="arrow-right" size={14} style={{ color: '#94a3b8' }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
