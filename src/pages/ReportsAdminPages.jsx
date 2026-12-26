import React, { useState } from 'react';
import ChartCanvas from '../components/ChartCanvas';
import EmployeeAccessMatrix from '../components/EmployeeAccessMatrix';
import ShiftCompletionChart from '../components/ShiftCompletionChart';
import Icon from '../components/Icon';
import { MONTH_NAMES, PERMISSION_MODULES, downloadCsv, getInitials } from '../data/fullSeedData';

export function ReportsPage({ data, clockState, myAvatarUrl }) {
  const { employees, departments, attendanceLogs, leaves, candidates, payrollRuns } = data;
  const [deptFilter, setDeptFilter] = useState('');

  const filteredEmps = deptFilter ? employees.filter((e) => e.department === deptFilter) : employees;
  const deptCounts = departments.map((d) => ({ name: d.name, count: employees.filter((e) => e.department === d.name).length }));
  const stages = ['applied', 'screening', 'interview', 'offered', 'hired', 'rejected'];
  const stageCounts = stages.map((st) => candidates.filter((c) => c.stage === st).length);

  const deptChartData = {
    labels: deptCounts.map((d) => d.name),
    datasets: [{ label: 'Employees', data: deptCounts.map((d) => d.count), backgroundColor: '#2563eb', borderRadius: 7 }],
  };

  const pipelineChartData = {
    labels: stages.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
    datasets: [{ label: 'Candidates', data: stageCounts, backgroundColor: ['#64748b', '#0284c7', '#4f46e5', '#d97706', '#059669', '#e11d48'], borderRadius: 7 }],
  };

  const payrollSorted = [...payrollRuns].sort((a, b) => a.year * 100 + a.month - (b.year * 100 + b.month));
  const payrollChartData = {
    labels: payrollSorted.map((r) => `${MONTH_NAMES[(r.month - 1) % 12].slice(0, 3)} ${r.year}`),
    datasets: [
      { label: 'Gross Payroll', data: payrollSorted.map((r) => r.gross), borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.12)', fill: true, tension: 0.35 },
      { label: 'Net Payable', data: payrollSorted.map((r) => r.net), borderColor: '#059669', backgroundColor: 'rgba(5,150,105,0.08)', fill: true, tension: 0.35 },
    ],
  };

  const attPresent = attendanceLogs.filter((a) => a.status === 'present').length;
  const attLate = attendanceLogs.filter((a) => a.status === 'late').length;
  const attHalf = attendanceLogs.filter((a) => a.status === 'half_day').length;
  const attChartData = {
    labels: ['Present', 'Late', 'Half Day'],
    datasets: [{ data: [attPresent, attLate, attHalf], backgroundColor: ['#10b981', '#f59e0b', '#e11d48'], borderWidth: 0 }],
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card card-header no-print">
        <div className="card-title"><Icon name="bar-chart-3" size={17} style={{ color: 'var(--blue-600)' }} /> Reports &amp; Workforce Analytics</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <select className="select" style={{ width: 170, padding: '5px 9px' }} value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
            <option value="">All Departments</option>
            {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}><Icon name="printer" size={13} /> Print / PDF</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCsv('employees.csv', ['Code', 'Name', 'Email', 'Department', 'Role', 'Status'], filteredEmps.map((e) => [e.code, e.name, e.email, e.department, e.role, e.empStatus || 'active']))}><Icon name="download" size={13} /> Employees CSV</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCsv('attendance.csv', ['Employee', 'Date', 'In', 'Out', 'WorkMin', 'Status'], attendanceLogs.map((a) => [a.employee, a.date, a.clockIn, a.clockOut, a.workMin, a.status]))}>Attendance CSV</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCsv('leaves.csv', ['Employee', 'Type', 'Start', 'End', 'Days', 'Status'], leaves.map((l) => [l.employee, l.type, l.startDate, l.endDate, l.days, l.status]))}>Leave CSV</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCsv('payroll.csv', ['Month', 'Year', 'Gross', 'Net', 'Status'], payrollRuns.map((p) => [p.month, p.year, p.gross, p.net, p.status]))}>Payroll CSV</button>
        </div>
      </div>

      <div className="grid grid-4">
        <div className="card stat-card"><div><div className="stat-label">Headcount</div><div className="stat-val">{filteredEmps.length}</div></div><div className="stat-icon icon-blue"><Icon name="users" size={19} /></div></div>
        <div className="card stat-card"><div><div className="stat-label">IN Today</div><div className="stat-val" style={{ color: '#059669' }}>{filteredEmps.filter((e) => e.status === 'in').length}</div></div><div className="stat-icon icon-emerald"><Icon name="user-check" size={19} /></div></div>
        <div className="card stat-card"><div><div className="stat-label">Pending Leaves</div><div className="stat-val" style={{ color: '#d97706' }}>{leaves.filter((l) => l.status === 'pending').length}</div></div><div className="stat-icon icon-amber"><Icon name="calendar-days" size={19} /></div></div>
        <div className="card stat-card"><div><div className="stat-label">Finalized Payroll</div><div className="stat-val" style={{ fontSize: 21 }}>₹ {payrollRuns.filter((p) => p.status === 'finalized').reduce((a, b) => a + b.net, 0).toLocaleString('en-IN')}</div></div><div className="stat-icon icon-navy"><Icon name="wallet" size={19} /></div></div>
      </div>

      <ShiftCompletionChart
        employees={filteredEmps}
        attendanceLogs={attendanceLogs}
        clockState={clockState}
        myAvatarUrl={myAvatarUrl}
        targetMin={data.company?.shiftTargetMin || 510}
      />

      <div className="grid grid-2">
        <div className="card card-body">
          <div className="card-title" style={{ marginBottom: 14 }}>Department Headcount Distribution</div>
          <ChartCanvas type="bar" height={235} data={deptChartData} options={{ scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { precision: 0 } } } }} />
        </div>
        <div className="card card-body">
          <div className="card-title" style={{ marginBottom: 14 }}>Monthly Payroll Cost Trend (INR)</div>
          <ChartCanvas type="line" height={235} data={payrollChartData} options={{ scales: { x: { grid: { display: false } }, y: { beginAtZero: false } } }} />
        </div>
        <div className="card card-body">
          <div className="card-title" style={{ marginBottom: 14 }}>Attendance Log Breakdown</div>
          <ChartCanvas type="doughnut" height={225} data={attChartData} options={{ cutout: '62%', plugins: { legend: { position: 'bottom' } } }} />
        </div>
        <div className="card card-body">
          <div className="card-title" style={{ marginBottom: 14 }}>Recruitment Hiring Pipeline</div>
          <ChartCanvas type="bar" height={225} data={pipelineChartData} options={{ scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { precision: 0 } } } }} />
        </div>
      </div>
    </div>
  );
}

export function CompaniesPage({ companies, activeCompanyId, onCreateCompany, onSwitchCompany }) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [tz, setTz] = useState('Asia/Kolkata');

  return (
    <div className="grid split-main-side" style={{ gap: 18 }}>
      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="globe" size={16} style={{ color: 'var(--blue-600)' }} /> Multi-Company SaaS Tenants ({companies.length})</div></div>
        <div className="table-wrap"><table className="tbl"><thead><tr><th>Company</th><th>Code</th><th>Locale</th><th>Plan</th><th>Status</th><th>Action</th></tr></thead><tbody>{companies.map((c) => <tr key={c.id}><td><strong>{c.name}</strong></td><td><code>{c.code}</code></td><td>{c.timezone} &bull; {c.currency}</td><td><span className="badge b-indigo" style={{ textTransform: 'capitalize' }}>{c.planId || 'enterprise'}</span></td><td><span className="badge b-success">{c.status}</span></td><td>{c.id === activeCompanyId ? <span className="badge b-info">Active</span> : <button type="button" className="btn btn-outline btn-sm" onClick={() => onSwitchCompany(c.id)}>Switch</button>}</td></tr>)}</tbody></table></div>
      </div>
      <div className="card" style={{ alignSelf: 'start' }}>
        <div className="card-header"><div className="card-title"><Icon name="plus" size={15} /> Provision New Tenant</div></div>
        <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!name) return; onCreateCompany({ name, code: (code || name.slice(0, 4)).toUpperCase(), timezone: tz, currency: 'INR', planId: 'starter' }); setName(''); setCode(''); }}>
          <input className="input" placeholder="Company name *" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="input" placeholder="Short code (e.g., NOVA)" value={code} onChange={(e) => setCode(e.target.value)} />
          <select className="select" value={tz} onChange={(e) => setTz(e.target.value)}>{['Asia/Kolkata', 'UTC', 'America/New_York', 'Europe/London'].map((z) => <option key={z}>{z}</option>)}</select>
          <button type="submit" className="btn btn-primary"><Icon name="building-2" size={14} /> Create Tenant</button>
        </form>
      </div>
    </div>
  );
}

export function UsersPage({ users, roles, onAddUser, onUpdateUserRole, onToggleUser, onDeleteUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Employee');

  return (
    <div className="grid split-main-side" style={{ gap: 18 }}>
      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="user-cog" size={16} style={{ color: 'var(--blue-600)' }} /> User Accounts ({users.length})</div></div>
        <div className="table-wrap"><table className="tbl"><thead><tr><th>User</th><th>Assigned Role</th><th>Status</th><th>Last Login</th><th>Action</th></tr></thead><tbody>{users.map((u) => <tr key={u.id}><td><strong>{u.name}</strong><div style={{ fontSize: 11, color: '#64748b' }}>{u.email}</div></td><td>{onUpdateUserRole && u.role !== 'Super Admin' ? <select className="select" style={{ width: 160, padding: '4px 8px', fontSize: 12 }} value={u.role} onChange={(e) => onUpdateUserRole(u.id, e.target.value)}>{roles.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}</select> : <span className="badge b-info">{u.role}</span>}</td><td><span className={`badge ${u.status === 'active' ? 'b-success' : 'b-neutral'}`}>{u.status}</span></td><td>{u.lastLogin}</td><td><div style={{ display: 'flex', gap: 5 }}><button type="button" className="btn btn-outline btn-sm" onClick={() => onToggleUser(u.id)}>{u.status === 'active' ? 'Deactivate' : 'Activate'}</button>{onDeleteUser && u.role !== 'Super Admin' && <button type="button" className="btn btn-outline btn-sm" onClick={() => onDeleteUser(u.id)}><Icon name="trash-2" size={12} /></button>}</div></td></tr>)}</tbody></table></div>
      </div>
      <div className="card" style={{ alignSelf: 'start' }}>
        <div className="card-header"><div className="card-title"><Icon name="user-plus" size={15} /> Add User Account</div></div>
        <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!name || !email) return; onAddUser({ name, email, role, jobTitle: role }); setName(''); setEmail(''); }}>
          <input className="input" placeholder="Full name *" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="input" type="email" placeholder="Work email *" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <select className="select" value={role} onChange={(e) => setRole(e.target.value)}>{roles.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}</select>
          <button type="submit" className="btn btn-primary"><Icon name="plus" size={14} /> Create User</button>
        </form>
      </div>
    </div>
  );
}

const ROLE_TEMPLATES = [
  {
    name: 'HR Manager',
    desc: 'Manages employees, attendance, leave approvals, hiring, onboarding & HR requests.',
    perms: ['dashboard.employee', 'employees.view', 'employees.create', 'employees.edit', 'employees.export', 'departments.view', 'departments.create', 'designations.view', 'designations.create', 'attendance.view', 'attendance.create', 'attendance.approve', 'attendance.export', 'leave.view', 'leave.create', 'leave.approve', 'leave.configure', 'leave.export', 'shifts.view', 'shifts.create', 'shifts.edit', 'timesheets.view', 'recruitment.view', 'recruitment.create', 'recruitment.edit', 'recruitment.approve', 'onboarding.view', 'onboarding.create', 'onboarding.edit', 'onboarding.approve', 'performance.view', 'performance.create', 'performance.approve', 'assets.view', 'announcements.view', 'announcements.create', 'requests.view', 'requests.approve', 'reports.view', 'reports.export'],
  },
  {
    name: 'Payroll Manager',
    desc: 'Manages salary structures, monthly payroll runs, statutory rules & payroll reports.',
    perms: ['dashboard.employee', 'employees.view', 'attendance.view', 'leave.view', 'payroll.view', 'payroll.create', 'payroll.approve', 'payroll.configure', 'payroll.export', 'expenses.view', 'reports.view', 'reports.export', 'announcements.view', 'requests.view'],
  },
  {
    name: 'Department Manager',
    desc: 'Approves team leave, attendance corrections, timesheets, expenses & reviews.',
    perms: ['dashboard.employee', 'employees.view', 'attendance.view', 'attendance.create', 'attendance.approve', 'leave.view', 'leave.create', 'leave.approve', 'shifts.view', 'timesheets.view', 'timesheets.approve', 'expenses.view', 'expenses.approve', 'performance.view', 'performance.create', 'performance.approve', 'announcements.view', 'requests.view'],
  },
  {
    name: 'Finance Manager',
    desc: 'Approves expense claims, reimbursements, payroll cost & financial reports.',
    perms: ['dashboard.employee', 'payroll.view', 'payroll.approve', 'expenses.view', 'expenses.approve', 'assets.view', 'reports.view', 'reports.export', 'announcements.view', 'requests.view'],
  },
  {
    name: 'Recruiter',
    desc: 'Manages job openings, candidates, interview scheduling & onboarding handoff.',
    perms: ['dashboard.employee', 'employees.view', 'recruitment.view', 'recruitment.create', 'recruitment.edit', 'recruitment.approve', 'onboarding.view', 'announcements.view', 'requests.view'],
  },
  {
    name: 'Team Leader',
    desc: 'Monitors team attendance, approves timesheets & supports daily operations.',
    perms: ['dashboard.employee', 'attendance.view', 'attendance.create', 'leave.view', 'leave.create', 'shifts.view', 'timesheets.view', 'timesheets.approve', 'announcements.view', 'requests.view'],
  },
];

export function RolesPage({ roles, employees = [], onAddRole, onDeleteRole, onTogglePermission, onUpdateEmployeeAccess }) {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedEmpId, setSelectedEmpId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [rName, setRName] = useState('');
  const [rDesc, setRDesc] = useState('');
  const [rPerms, setRPerms] = useState(['dashboard.employee', 'attendance.view', 'leave.view']);
  const selected = roles.find((r) => r.id === selectedId);
  const empRole = roles.find((r) => r.slug === 'employee');
  const selectedEmp = employees.find((e) => e.id === selectedEmpId);

  const toggleTemplatePerm = (slug) => {
    setRPerms((prev) => (prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug]));
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!rName.trim() || !onAddRole) return;
    const createdId = onAddRole({ name: rName.trim(), description: rDesc.trim() || 'Custom company role.', permissions: rPerms });
    setRName('');
    setRDesc('');
    setRPerms(['dashboard.employee', 'attendance.view', 'leave.view']);
    setShowCreate(false);
    if (createdId) setSelectedId(createdId);
  };

  if (selectedEmp && onUpdateEmployeeAccess) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0f1d3f' }}>Per-Employee Access: {selectedEmp.name}</h2>
            <div style={{ fontSize: 12.5, color: '#64748b' }}>{selectedEmp.role} &bull; {selectedEmp.department} &bull; <code>{selectedEmp.code}</code></div>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedEmpId(null)}>
            <Icon name="arrow-left" size={14} /> Back to Roles &amp; People
          </button>
        </div>
        <EmployeeAccessMatrix
          employee={selectedEmp}
          baseRolePerms={empRole?.permissions || []}
          onUpdateAccess={onUpdateEmployeeAccess}
        />
      </div>
    );
  }

  if (selected) {
    const locked = selected.slug === 'super_admin';
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div><h2 style={{ fontSize: 19, fontWeight: 800, color: '#0f1d3f' }}>Permission Matrix: {selected.name}</h2><div style={{ fontSize: 12.5, color: '#64748b' }}>{selected.description}</div></div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedId(null)}><Icon name="arrow-left" size={14} /> Back to Roles</button>
        </div>
        <div className="grid grid-3">
          {Object.entries(PERMISSION_MODULES).map(([mod, actions]) => (
            <div key={mod} className="card card-body">
              <div className="card-title" style={{ textTransform: 'capitalize', marginBottom: 10 }}>{mod}</div>
              {actions.map((act) => {
                const slug = `${mod}.${act}`;
                const checked = locked || selected.permissions.includes(slug);
                return (
                  <label key={slug} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, marginBottom: 6, cursor: locked ? 'not-allowed' : 'pointer' }}>
                    <input type="checkbox" checked={checked} disabled={locked} onChange={() => onTogglePermission(selected.id, slug)} />
                    <span>{act}</span> <code>{slug}</code>
                  </label>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card card-body" style={{ background: '#eff6ff', borderColor: '#bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icon name="shield-check" size={18} style={{ flexShrink: 0 }} />
          <div><strong>Flexible Role Management:</strong> Starts clean with <strong>Super Admin</strong> &amp; <strong>Employee</strong>. Add custom roles like <strong>HR Manager</strong>, <strong>Payroll Manager</strong>, <strong>Recruiter</strong>, or any custom role anytime!</div>
        </div>
        {onAddRole && (
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowCreate(true)}>
            <Icon name="plus" size={14} /> Add Custom Role
          </button>
        )}
      </div>

      {/* Quick Add Templates Bar */}
      {onAddRole && (
        <div className="card card-body" style={{ padding: '14px 18px' }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 8, letterSpacing: '0.05em' }}>
            1-Click Role Templates (Click to Prefill &amp; Customize)
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {ROLE_TEMPLATES.map((tpl) => {
              const exists = roles.some((r) => r.name.toLowerCase() === tpl.name.toLowerCase());
              return (
                <button
                  key={tpl.name}
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={exists}
                  onClick={() => {
                    setRName(tpl.name);
                    setRDesc(tpl.desc);
                    setRPerms(tpl.perms);
                    setShowCreate(true);
                  }}
                >
                  <Icon name={exists ? 'check-circle-2' : 'plus'} size={13} style={{ color: exists ? '#059669' : 'var(--blue-600)' }} />
                  {tpl.name}{exists ? ' (Added)' : ''}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-3">
        {roles.map((r) => (
          <div key={r.id} className="card card-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12, border: r.slug === 'super_admin' ? '1px solid #bfdbfe' : undefined }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <strong style={{ fontSize: 15.5, color: '#0f1d3f' }}>{r.name}</strong>
                <span className={`badge ${r.slug === 'super_admin' ? 'b-info' : r.isSystem ? 'b-neutral' : 'b-indigo'}`}>
                  {r.slug === 'super_admin' ? 'Full Access' : r.isSystem ? 'System' : 'Custom'}
                </span>
              </div>
              <div style={{ fontSize: 12.2, color: '#64748b', marginTop: 6 }}>{r.description}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <span className="badge b-success">{r.permissions.length} perms</span>
              <div style={{ display: 'flex', gap: 5 }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedId(r.id)}>
                  <Icon name="key-round" size={13} /> {r.slug === 'super_admin' ? 'View' : 'Matrix'}
                </button>
                {!r.isSystem && onDeleteRole && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => onDeleteRole(r.id)} title="Delete custom role">
                    <Icon name="trash-2" size={13} style={{ color: '#e11d48' }} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Custom Role Modal */}
      {showCreate && (
        <div className="modal-backdrop" onClick={() => setShowCreate(false)}>
          <div className="modal-box" style={{ maxWidth: 780 }} onClick={(e) => e.stopPropagation()}>
            <div className="card-header">
              <div>
                <div className="card-title"><Icon name="key-round" size={16} style={{ color: 'var(--blue-600)' }} /> Create Custom Role</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>Name your role (e.g., HR Manager, Payroll Manager) and choose its exact permissions.</div>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowCreate(false)}><Icon name="x" size={14} /></button>
            </div>
            <form className="card-body" onSubmit={handleCreateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="grid grid-2" style={{ gap: 12 }}>
                <div>
                  <label className="label">Role Name *</label>
                  <input className="input" placeholder="e.g., HR Manager" value={rName} onChange={(e) => setRName(e.target.value)} required />
                </div>
                <div>
                  <label className="label">Description</label>
                  <input className="input" placeholder="Short summary of responsibilities" value={rDesc} onChange={(e) => setRDesc(e.target.value)} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <label className="label" style={{ marginBottom: 0 }}>Permissions ({rPerms.length} selected)</label>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setRPerms(Object.entries(PERMISSION_MODULES).flatMap(([m, acts]) => acts.map((a) => `${m}.${a}`)))}>Select All</button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setRPerms(['dashboard.employee'])}>Clear</button>
                  </div>
                </div>
                <div className="grid grid-3" style={{ gap: 10, maxHeight: 320, overflowY: 'auto', padding: 2 }}>
                  {Object.entries(PERMISSION_MODULES).map(([mod, actions]) => (
                    <div key={mod} style={{ border: '1px solid var(--border)', borderRadius: 10, padding: 10, background: '#f8fafd' }}>
                      <div style={{ fontWeight: 700, fontSize: 12, textTransform: 'capitalize', color: '#0f1d3f', marginBottom: 6 }}>{mod}</div>
                      {actions.map((act) => {
                        const slug = `${mod}.${act}`;
                        return (
                          <label key={slug} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, marginBottom: 4, cursor: 'pointer' }}>
                            <input type="checkbox" checked={rPerms.includes(slug)} onChange={() => toggleTemplatePerm(slug)} />
                            <span style={{ textTransform: 'capitalize' }}>{act}</span>
                          </label>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary"><Icon name="check" size={14} /> Create Role</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {employees.length > 0 && onUpdateEmployeeAccess && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title"><Icon name="users" size={16} style={{ color: 'var(--blue-600)' }} /> Individual Employee Access Overrides</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>Give extra access (or block specific actions) for <strong>one specific employee</strong> without affecting anyone else.</div>
            </div>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Employee</th><th>Department</th><th>Custom Overrides</th><th>Manage</th></tr></thead>
              <tbody>
                {employees.map((e) => {
                  const extra = e.extraPermissions?.length || 0;
                  const rev = e.revokedPermissions?.length || 0;
                  return (
                    <tr key={e.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div className="avatar avatar-sm">{getInitials(e.name)}</div>
                          <div><strong>{e.name}</strong><div style={{ fontSize: 11, color: '#64748b' }}>{e.email}</div></div>
                        </div>
                      </td>
                      <td>{e.department}</td>
                      <td>
                        {extra === 0 && rev === 0 ? (
                          <span className="badge b-neutral">Default Employee Access</span>
                        ) : (
                          <div style={{ display: 'flex', gap: 5 }}>
                            {extra > 0 && <span className="badge b-success">+{extra} granted</span>}
                            {rev > 0 && <span className="badge b-danger">-{rev} blocked</span>}
                          </div>
                        )}
                      </td>
                      <td>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => setSelectedEmpId(e.id)}>
                          <Icon name="key-round" size={13} /> Manage Access
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export function SessionsPage({ sessions, onRevoke }) {
  return (
    <div className="card">
      <div className="card-header"><div className="card-title"><Icon name="monitor-smartphone" size={16} style={{ color: 'var(--blue-600)' }} /> Active Sessions ({sessions.length})</div></div>
      <div className="table-wrap"><table className="tbl"><thead><tr><th>User</th><th>IP</th><th>Client</th><th>Last Active</th><th>Action</th></tr></thead><tbody>{sessions.map((s) => <tr key={s.id}><td><strong>{s.user}</strong> {s.current && <span className="badge b-success">This Device</span>}<div style={{ fontSize: 11, color: '#64748b' }}>{s.email}</div></td><td><code>{s.ip}</code></td><td>{s.client}</td><td>{s.lastActive}</td><td>{!s.current && <button type="button" className="btn btn-danger btn-sm" onClick={() => onRevoke(s.id)}>Revoke</button>}</td></tr>)}</tbody></table></div>
    </div>
  );
}

export function LoginHistoryPage({ loginHistory }) {
  const [status, setStatus] = useState('');
  const rows = loginHistory.filter((r) => !status || r.status === status);
  return (
    <div className="card">
      <div className="card-header"><div className="card-title"><Icon name="history" size={16} style={{ color: 'var(--blue-600)' }} /> Login History</div><select className="select" style={{ width: 160 }} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All Outcomes</option><option value="success">Success</option><option value="failure">Failure</option><option value="blocked">Blocked</option></select></div>
      <div className="table-wrap"><table className="tbl"><thead><tr><th>Time</th><th>Email</th><th>Event</th><th>Status</th><th>Reason</th><th>IP</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id}><td>{r.time}</td><td><strong>{r.email}</strong></td><td><span className="badge b-neutral">{r.event}</span></td><td><span className={`badge ${r.status === 'success' ? 'b-success' : r.status === 'blocked' ? 'b-warning' : 'b-danger'}`}>{r.status}</span></td><td>{r.reason}</td><td><code>{r.ip}</code></td></tr>)}</tbody></table></div>
    </div>
  );
}

export function AuditLogsPage({ auditLogs }) {
  const [mod, setMod] = useState('');
  const modules = Array.from(new Set(auditLogs.map((a) => a.module))).sort();
  const rows = auditLogs.filter((a) => !mod || a.module === mod);
  return (
    <div className="card">
      <div className="card-header"><div className="card-title"><Icon name="scroll-text" size={16} style={{ color: 'var(--blue-600)' }} /> Immutable Audit Logs</div><select className="select" style={{ width: 160 }} value={mod} onChange={(e) => setMod(e.target.value)}><option value="">All Modules</option>{modules.map((m) => <option key={m}>{m}</option>)}</select></div>
      <div className="table-wrap"><table className="tbl"><thead><tr><th>Time</th><th>Actor</th><th>Module</th><th>Action</th><th>Description</th></tr></thead><tbody>{rows.map((a) => <tr key={a.id}><td style={{ whiteSpace: 'nowrap' }}>{a.time}</td><td><strong>{a.actor}</strong></td><td><span className="badge b-neutral">{a.module}</span></td><td><span className="badge b-info">{a.action}</span></td><td>{a.description}{a.payload && <details style={{ marginTop: 4 }}><summary style={{ color: 'var(--blue-600)', fontSize: 11.5, cursor: 'pointer' }}>JSON payload</summary><pre style={{ fontSize: 10.5, background: '#f8fafc', padding: 6, borderRadius: 6 }}>{JSON.stringify(a.payload, null, 2)}</pre></details>}</td></tr>)}</tbody></table></div>
    </div>
  );
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function SettingsPage({ company, onSave }) {
  const curMin = company.shiftTargetMin || 510;
  const [form, setForm] = useState({
    ...company,
    workingDays: company.workingDays || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    targetHrs: Math.floor(curMin / 60),
    targetMins: curMin % 60,
  });
  const toggleDay = (d) => {
    setForm((prev) => ({
      ...prev,
      workingDays: prev.workingDays.includes(d)
        ? prev.workingDays.filter((x) => x !== d)
        : [...prev.workingDays, d],
    }));
  };

  return (
    <form className="grid split-main-side" style={{ gap: 18 }} onSubmit={(e) => { e.preventDefault(); const shiftTargetMin = Math.max(30, (Number(form.targetHrs) || 0) * 60 + (Number(form.targetMins) || 0)); onSave({ ...form, shiftTargetMin }); }}>
      <div className="card card-body">
        <div className="card-title" style={{ marginBottom: 14 }}><Icon name="building-2" size={16} style={{ color: 'var(--blue-600)' }} /> Organization Profile</div>
        <div className="grid grid-2" style={{ gap: 12 }}>
          <div><label className="label">Company Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          <div><label className="label">Legal Name</label><input className="input" value={form.legalName || ''} onChange={(e) => setForm({ ...form, legalName: e.target.value })} /></div>
          <div><label className="label">HR Email</label><input className="input" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><label className="label">Phone</label><input className="input" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><label className="label">Website</label><input className="input" value={form.website || ''} onChange={(e) => setForm({ ...form, website: e.target.value })} /></div>
          <div><label className="label">Currency</label><select className="select" value={form.currency || 'INR'} onChange={(e) => setForm({ ...form, currency: e.target.value })}>{['INR', 'USD', 'EUR', 'GBP', 'AED'].map((c) => <option key={c}>{c}</option>)}</select></div>
          <div style={{ gridColumn: '1 / -1' }}><label className="label">Address</label><input className="input" value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
        </div>
        <div style={{ marginTop: 16 }}>
          <label className="label">Working Days</label>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
            {WEEK_DAYS.map((d) => (
              <button key={d} type="button" className={`filter-pill ${form.workingDays.includes(d) ? 'active' : ''}`} onClick={() => toggleDay(d)}>
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="card card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12, alignSelf: 'start' }}>
        <div className="card-title"><Icon name="settings" size={16} style={{ color: 'var(--blue-600)' }} /> Locale &amp; Work Schedule</div>
        <div><label className="label">Timezone</label><select className="select" value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })}>{['Asia/Kolkata', 'UTC', 'America/New_York', 'Europe/London', 'Asia/Dubai'].map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="grid grid-2">
          <div><label className="label">Office Start</label><input type="time" className="input" value={form.officeStart} onChange={(e) => setForm({ ...form, officeStart: e.target.value })} /></div>
          <div><label className="label">Office End</label><input type="time" className="input" value={form.officeEnd} onChange={(e) => setForm({ ...form, officeEnd: e.target.value })} /></div>
        </div>
        <div className="grid grid-2">
          <div><label className="label">Daily Target Hours</label><input type="number" min="1" max="20" className="input" value={form.targetHrs} onChange={(e) => setForm({ ...form, targetHrs: e.target.value })} /></div>
          <div><label className="label">Target Minutes</label><input type="number" min="0" max="59" className="input" value={form.targetMins} onChange={(e) => setForm({ ...form, targetMins: e.target.value })} /></div>
        </div>
        <div><label className="label">Grace Period (min)</label><input type="number" className="input" value={form.graceMinutes} onChange={(e) => setForm({ ...form, graceMinutes: Number(e.target.value) })} /></div>
        <button className="btn btn-primary" type="submit"><Icon name="check" size={14} /> Save Company Settings</button>
      </div>
    </form>
  );
}
