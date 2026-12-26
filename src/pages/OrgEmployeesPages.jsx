import React, { useState } from 'react';
import { getInitials, formatMinutes, downloadCsv } from '../data/fullSeedData';
import EmployeeAccessMatrix from '../components/EmployeeAccessMatrix';
import Icon from '../components/Icon';

export function DepartmentsPage({ departments, locations, employees, onAddDept, onDeleteDept, onAddLocation }) {
  const [dName, setDName] = useState('');
  const [dCode, setDCode] = useState('');
  const [dDesc, setDDesc] = useState('');
  const [lName, setLName] = useState('');
  const [lCity, setLCity] = useState('');
  const [lIps, setLIps] = useState('Any');

  return (
    <div className="grid split-main-side" style={{ gap: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="building-2" size={16} style={{ color: 'var(--blue-600)' }} /> Departments ({departments.length})</div>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Name</th><th>Code</th><th>Headcount</th><th>Action</th></tr></thead>
              <tbody>
                {departments.map((d) => (
                  <tr key={d.id}>
                    <td><strong>{d.name}</strong><div style={{ fontSize: 11.5, color: '#64748b' }}>{d.description}</div></td>
                    <td><span className="badge b-neutral">{d.code || '—'}</span></td>
                    <td><span className="badge b-info">{employees.filter((e) => e.department === d.name).length} emp</span></td>
                    <td>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => onDeleteDept(d.id)}>
                        <Icon name="trash-2" size={13} /> Archive
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="map-pin" size={16} style={{ color: 'var(--blue-600)' }} /> Work Locations</div>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Location</th><th>City / Country</th><th>Allowed IPs</th></tr></thead>
              <tbody>
                {locations.map((l) => (
                  <tr key={l.id}><td><strong>{l.name}</strong></td><td>{l.city}, {l.country}</td><td><code>{l.allowedIps || 'Any'}</code></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="plus" size={16} /> Add Department</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!dName.trim()) return; onAddDept({ name: dName.trim(), code: dCode.toUpperCase(), description: dDesc }); setDName(''); setDCode(''); setDDesc(''); }}>
            <input className="input" placeholder="Department name *" value={dName} onChange={(e) => setDName(e.target.value)} required />
            <input className="input" placeholder="Code (e.g., MKT)" value={dCode} onChange={(e) => setDCode(e.target.value)} />
            <textarea className="textarea" rows={2} placeholder="Description" value={dDesc} onChange={(e) => setDDesc(e.target.value)} />
            <button type="submit" className="btn btn-primary"><Icon name="plus" size={14} /> Create Department</button>
          </form>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="map-pin" size={16} /> Add Work Location</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!lName.trim()) return; onAddLocation({ name: lName.trim(), city: lCity || 'Remote', country: 'India', allowedIps: lIps }); setLName(''); setLCity(''); }}>
            <input className="input" placeholder="Location name *" value={lName} onChange={(e) => setLName(e.target.value)} required />
            <input className="input" placeholder="City" value={lCity} onChange={(e) => setLCity(e.target.value)} />
            <input className="input" placeholder="Allowed IPs (optional)" value={lIps} onChange={(e) => setLIps(e.target.value)} />
            <button type="submit" className="btn btn-outline"><Icon name="plus" size={14} /> Add Location</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function DesignationsPage({ designations, departments, empTypes, employees, onAddDesig, onDeleteDesig }) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [grade, setGrade] = useState('L4');
  const [department, setDepartment] = useState(departments[0]?.name || 'Engineering');

  return (
    <div className="grid split-main-side" style={{ gap: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="badge-check" size={16} style={{ color: 'var(--blue-600)' }} /> Designations ({designations.length})</div></div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Title</th><th>Department</th><th>Grade</th><th>Employees</th><th>Action</th></tr></thead>
              <tbody>
                {designations.map((d) => (
                  <tr key={d.id}>
                    <td><strong>{d.name}</strong><div style={{ fontSize: 11, color: '#64748b' }}>{d.code}</div></td>
                    <td>{d.department}</td>
                    <td><span className="badge b-neutral">{d.grade}</span></td>
                    <td><span className="badge b-info">{employees.filter((e) => e.role === d.name).length}</span></td>
                    <td><button type="button" className="btn btn-outline btn-sm" onClick={() => onDeleteDesig(d.id)}><Icon name="trash-2" size={13} /> Archive</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="briefcase" size={16} style={{ color: 'var(--blue-600)' }} /> Employment Types</div></div>
          <div className="card-body" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {empTypes.map((t) => <span key={t} className="badge b-info" style={{ padding: '7px 14px' }}>{t}</span>)}
          </div>
        </div>
      </div>

      <div className="card" style={{ alignSelf: 'start' }}>
        <div className="card-header"><div className="card-title"><Icon name="plus" size={16} /> Add Designation</div></div>
        <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; onAddDesig({ name: name.trim(), code: code.toUpperCase(), department, grade }); setName(''); setCode(''); }}>
          <input className="input" placeholder="Designation title *" value={name} onChange={(e) => setName(e.target.value)} required />
          <div className="grid grid-2">
            <input className="input" placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} />
            <input className="input" placeholder="Grade (L4)" value={grade} onChange={(e) => setGrade(e.target.value)} />
          </div>
          <select className="select" value={department} onChange={(e) => setDepartment(e.target.value)}>
            {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
          <button type="submit" className="btn btn-primary"><Icon name="plus" size={14} /> Add Designation</button>
        </form>
      </div>
    </div>
  );
}

const EMP_TABS = [
  ['overview', 'Overview', 'layout-dashboard'],
  ['personal', 'Personal Details', 'user'],
  ['job', 'Job Details', 'briefcase'],
  ['attendance', 'Attendance', 'clock'],
  ['leave', 'Leave', 'calendar-days'],
  ['salary', 'Salary', 'wallet'],
  ['documents', 'Documents', 'file-text'],
  ['performance', 'Performance', 'trending-up'],
  ['assets', 'Assets', 'laptop'],
  ['history', 'History', 'history'],
  ['access', 'Access Control', 'key-round'],
];

export function EmployeesPage({ data, myAvatarUrl, isSuperAdmin = true, baseRolePerms = [], onAddEmployee, onUpdateEmployee, onUpdateEmployeeAccess, onAddSkill, onAddDoc, onArchiveEmployee }) {
  const { employees, departments, designations, locations, shifts = [], roles = [], empTypes = ['Full-Time', 'Part-Time', 'Contract', 'Intern'], attendanceLogs, leaves, goals, assets, company } = data;
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [tab, setTab] = useState('overview');
  const [skillInput, setSkillInput] = useState('');
  const [docTitle, setDocTitle] = useState('');
  const [docFile, setDocFile] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [addSection, setAddSection] = useState('account');
  const [showGenPw, setShowGenPw] = useState(false);
  const [createdCreds, setCreatedCreds] = useState(null);

  const emptyForm = () => ({
    code: `${company?.code || 'EMP'}-${String(employees.length + 1).padStart(4, '0')}`,
    name: '',
    email: '',
    password: 'Emp@' + Math.floor(1000 + Math.random() * 9000),
    assignedRole: 'Employee',
    canLogin: true,
    phone: '',
    dob: '',
    gender: 'Prefer not to say',
    bloodGroup: '',
    address: '',
    emergencyContact: '',
    department: departments[0]?.name || 'Engineering',
    role: designations[0]?.name || 'Senior Software Engineer',
    location: locations[0]?.name || 'Bengaluru HQ',
    empType: empTypes[0] || 'Full-Time',
    manager: 'Aarav Mehta',
    joiningDate: new Date().toISOString().slice(0, 10),
    confirmationDate: '',
    shift: shifts[0]?.name || 'General Day Shift',
    empStatus: 'active',
    ctc: 1200000,
    bankName: '',
    bankAcc: '',
    ifsc: '',
    pan: '',
    uan: '',
    skillsText: '',
    degree: '',
    institution: '',
    gradYear: '',
  });
  const [form, setForm] = useState(emptyForm);

  const openAddModal = () => {
    setForm(emptyForm());
    setAddSection('account');
    setShowAdd(true);
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#';
    let pw = 'PF@';
    for (let i = 0; i < 8; i += 1) pw += chars[Math.floor(Math.random() * chars.length)];
    setForm((f) => ({ ...f, password: pw }));
  };

  const fillDummyEmployee = () => {
    const pool = [
      { name: 'Arjun Kulkarni', gender: 'Male', blood: 'O+', city: 'Pune, Maharashtra', skills: 'Node.js, React, PostgreSQL, Docker', degree: 'B.Tech CSE', inst: 'COEP Pune', year: '2020' },
      { name: 'Sneha Reddy', gender: 'Female', blood: 'A+', city: 'Hyderabad, Telangana', skills: 'Python, FastAPI, SQL, AWS', degree: 'B.Tech IT', inst: 'IIIT Hyderabad', year: '2021' },
      { name: 'Raghav Menon', gender: 'Male', blood: 'B+', city: 'Kochi, Kerala', skills: 'Figma, CSS, React, Accessibility', degree: 'B.Des', inst: 'IIT Guwahati', year: '2022' },
      { name: 'Ishita Banerjee', gender: 'Female', blood: 'AB+', city: 'Kolkata, West Bengal', skills: 'QA Automation, Playwright, Jest', degree: 'MCA', inst: 'Jadavpur University', year: '2019' },
      { name: 'Dev Malhotra', gender: 'Male', blood: 'O-', city: 'Gurugram, Haryana', skills: 'Excel, Payroll, GST, Financial Analysis', degree: 'MBA Finance', inst: 'MDI Gurgaon', year: '2020' },
      { name: 'Tanvi Deshmukh', gender: 'Female', blood: 'B-', city: 'Mumbai, Maharashtra', skills: 'HR Ops, Recruitment, People Analytics', degree: 'MBA HR', inst: 'TISS Mumbai', year: '2021' },
    ];
    const pick = pool[employees.length % pool.length];
    const first = pick.name.split(' ')[0].toLowerCase();
    const num = String(employees.length + 1).padStart(4, '0');
    const ctcOptions = [850000, 1050000, 1250000, 1450000, 1700000];
    setForm({
      code: `${company?.code || 'EMP'}-${num}`,
      name: pick.name,
      email: `${first}.${employees.length + 1}@peopleflow.local`,
      password: 'PeopleFlow@2026',
      canLogin: true,
      phone: `+91 98${Math.floor(100 + Math.random() * 899)} ${Math.floor(10000 + Math.random() * 89999)}`,
      dob: `199${3 + (employees.length % 6)}-0${1 + (employees.length % 9)}-15`,
      gender: pick.gender,
      bloodGroup: pick.blood,
      address: `MG Road, ${pick.city}`,
      emergencyContact: `Family Contact (+91 98000 ${Math.floor(10000 + Math.random() * 89999)})`,
      department: departments[employees.length % Math.max(1, departments.length)]?.name || 'Engineering',
      role: designations[employees.length % Math.max(1, designations.length)]?.name || 'Senior Software Engineer',
      location: locations[employees.length % Math.max(1, locations.length)]?.name || 'Bengaluru HQ',
      empType: empTypes[employees.length % Math.max(1, empTypes.length)] || 'Full-Time',
      manager: 'Aarav Mehta',
      joiningDate: new Date().toISOString().slice(0, 10),
      confirmationDate: '',
      shift: shifts[employees.length % Math.max(1, shifts.length)]?.name || 'General Day Shift',
      empStatus: employees.length % 2 === 0 ? 'active' : 'probation',
      ctc: ctcOptions[employees.length % ctcOptions.length],
      bankName: ['HDFC Bank', 'ICICI Bank', 'Axis Bank', 'SBI'][employees.length % 4],
      bankAcc: `50100${Math.floor(100000 + Math.random() * 899999)}`,
      ifsc: 'HDFC0001234',
      pan: `ABCP${String.fromCharCode(65 + (employees.length % 26))}${Math.floor(1000 + Math.random() * 8999)}K`,
      uan: `1009${Math.floor(10000000 + Math.random() * 89999999)}`,
      skillsText: pick.skills,
      degree: pick.degree,
      institution: pick.inst,
      gradYear: pick.year,
    });
  };

  const selected = employees.find((e) => e.id === selectedId);
  if (selected) {
    const photo = selected.isMe ? myAvatarUrl : selected.avatarUrl;
    const empAtt = attendanceLogs.filter((a) => a.employee === selected.name);
    const empLeaves = leaves.filter((l) => l.employee === selected.name);
    const empGoals = goals.filter((g) => g.employee === selected.name);
    const empAssets = assets.filter((a) => a.assignedTo === selected.name);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {photo ? <img src={photo} alt={selected.name} className="avatar avatar-img" style={{ width: 68, height: 68, borderRadius: 18 }} /> : <div className="avatar" style={{ width: 68, height: 68, fontSize: 22, borderRadius: 18 }}>{getInitials(selected.name)}</div>}
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0f1d3f' }}>{selected.name}</h2>
                <div style={{ fontSize: 13, color: '#64748b' }}>{selected.role} &bull; {selected.department} &bull; <code>{selected.code}</code></div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                  <span className="badge b-success">{selected.empStatus || 'active'}</span>
                  <span className="badge b-neutral"><Icon name="map-pin" size={11} /> {selected.location || 'Office'}</span>
                  <span className="badge b-info">{selected.empType || 'Full-Time'}</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedId(null)}>
                <Icon name="arrow-left" size={14} /> Directory
              </button>
              <button type="button" className="btn btn-danger btn-sm" onClick={() => { onArchiveEmployee(selected.id); setSelectedId(null); }}>
                <Icon name="trash-2" size={14} /> Archive
              </button>
            </div>
          </div>
          <div className="tabs-bar">
            {EMP_TABS.map(([t, label, icon]) => (
              <button key={t} type="button" className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                <Icon name={icon} size={14} /> {label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'overview' && (
          <div className="grid grid-2">
            <div className="card card-body">
              <div className="card-title" style={{ marginBottom: 12 }}>Contact &amp; Job Snapshot</div>
              {[
                ['Email', selected.email],
                ['Phone', selected.phone || '—'],
                ['Reporting Manager', selected.manager || '—'],
                ['Joining Date', selected.joiningDate || '2024-07-01'],
                ['Confirmation Date', selected.confirmationDate || '—'],
                ['Annual CTC', `₹ ${(selected.ctc || 0).toLocaleString('en-IN')}`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f9', fontSize: 13 }}><span style={{ color: '#64748b' }}>{k}</span><strong>{v}</strong></div>
              ))}
            </div>
            <div className="card card-body">
              <div className="card-title" style={{ marginBottom: 12 }}>Skills &amp; Education</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                {(selected.skills || []).map((s) => <span key={s} className="badge b-info">{s}</span>)}
              </div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <input className="input" placeholder="Add skill (e.g., Docker)" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} />
                <button type="button" className="btn btn-outline btn-sm" onClick={() => { if (skillInput.trim()) { onAddSkill(selected.id, skillInput.trim()); setSkillInput(''); } }}>Add</button>
              </div>
              {(selected.education || []).map((ed, i) => <div key={i} style={{ fontSize: 13, padding: '6px 0' }}><strong>{ed.degree}</strong> — {ed.inst} ({ed.year})</div>)}
            </div>
          </div>
        )}

        {(tab === 'personal' || tab === 'job') && (
          <div className="card card-body">
            <div className="card-title" style={{ marginBottom: 14 }}>{tab === 'personal' ? 'Personal, Emergency & Bank Details' : 'Job Assignment & Status'}</div>
            <div className="grid grid-3" style={{ gap: 12 }}>
              <div><label className="label">Full Name</label><input className="input" defaultValue={selected.name} onBlur={(e) => onUpdateEmployee(selected.id, { name: e.target.value })} /></div>
              <div><label className="label">Phone</label><input className="input" defaultValue={selected.phone || ''} onBlur={(e) => onUpdateEmployee(selected.id, { phone: e.target.value })} /></div>
              <div><label className="label">Department</label><select className="select" value={selected.department} onChange={(e) => onUpdateEmployee(selected.id, { department: e.target.value })}>{departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}</select></div>
              <div><label className="label">Designation</label><select className="select" value={selected.role} onChange={(e) => onUpdateEmployee(selected.id, { role: e.target.value })}>{designations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}</select></div>
              <div><label className="label">Location</label><select className="select" value={selected.location || 'Bengaluru HQ'} onChange={(e) => onUpdateEmployee(selected.id, { location: e.target.value })}>{locations.map((l) => <option key={l.id} value={l.name}>{l.name}</option>)}</select></div>
              <div><label className="label">Employment Status</label><select className="select" value={selected.empStatus || 'active'} onChange={(e) => onUpdateEmployee(selected.id, { empStatus: e.target.value })}>{['active', 'probation', 'on_notice', 'resigned'].map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
              <div><label className="label">PAN</label><input className="input" defaultValue={selected.pan || ''} onBlur={(e) => onUpdateEmployee(selected.id, { pan: e.target.value })} /></div>
              <div><label className="label">UAN (PF)</label><input className="input" defaultValue={selected.uan || ''} onBlur={(e) => onUpdateEmployee(selected.id, { uan: e.target.value })} /></div>
              <div><label className="label">Date of Birth</label><input type="date" className="input" defaultValue={selected.dob || ''} onChange={(e) => onUpdateEmployee(selected.id, { dob: e.target.value })} /></div>
              <div><label className="label">Bank / Account</label><input className="input" defaultValue={`${selected.bankName || ''} ${selected.bankAcc || ''}`} onBlur={(e) => onUpdateEmployee(selected.id, { bankName: e.target.value })} /></div>
              <div><label className="label">Emergency Contact</label><input className="input" defaultValue={selected.emergencyContact || ''} onBlur={(e) => onUpdateEmployee(selected.id, { emergencyContact: e.target.value })} /></div>
              <div><label className="label">Address</label><input className="input" defaultValue={selected.address || ''} onBlur={(e) => onUpdateEmployee(selected.id, { address: e.target.value })} /></div>
            </div>
          </div>
        )}

        {tab === 'attendance' && (
          <div className="card table-wrap"><table className="tbl"><thead><tr><th>Date</th><th>In</th><th>Out</th><th>Work</th><th>Break</th><th>Status</th></tr></thead><tbody>{empAtt.map((a) => <tr key={a.id}><td>{a.date}</td><td>{a.clockIn}</td><td>{a.clockOut}</td><td>{formatMinutes(a.workMin)}</td><td>{formatMinutes(a.breakMin)}</td><td><span className={`badge ${a.status === 'late' ? 'b-warning' : 'b-info'}`}>{a.status}</span></td></tr>)}{empAtt.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>No attendance records yet.</td></tr>}</tbody></table></div>
        )}
        {tab === 'leave' && (
          <div className="card table-wrap"><table className="tbl"><thead><tr><th>Type</th><th>Dates</th><th>Days</th><th>Reason</th><th>Status</th></tr></thead><tbody>{empLeaves.map((l) => <tr key={l.id}><td>{l.type}</td><td>{l.startDate} &rarr; {l.endDate}</td><td>{l.days}</td><td>{l.reason}</td><td><span className={`badge ${l.status === 'approved' ? 'b-success' : l.status === 'rejected' ? 'b-danger' : 'b-warning'}`}>{l.status}</span></td></tr>)}{empLeaves.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>No leave applications.</td></tr>}</tbody></table></div>
        )}
        {tab === 'salary' && (
          <div className="card card-body"><div className="grid grid-4"><div><div className="stat-label">Annual CTC</div><div className="stat-val">₹ {(selected.ctc || 0).toLocaleString('en-IN')}</div></div><div><div className="stat-label">Monthly Gross</div><div className="stat-val">₹ {Math.round((selected.ctc || 0) / 12).toLocaleString('en-IN')}</div></div><div><div className="stat-label">Basic (45%)</div><div className="stat-val">₹ {Math.round(((selected.ctc || 0) / 12) * 0.45).toLocaleString('en-IN')}</div></div><div><div className="stat-label">HRA (22%)</div><div className="stat-val">₹ {Math.round(((selected.ctc || 0) / 12) * 0.22).toLocaleString('en-IN')}</div></div></div></div>
        )}
        {tab === 'documents' && (
          <div className="card card-body">
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
              <input className="input" style={{ maxWidth: 240 }} placeholder="Document title (e.g., ID Proof)" value={docTitle} onChange={(e) => setDocTitle(e.target.value)} />
              <input type="file" className="input" style={{ maxWidth: 260 }} onChange={(e) => setDocFile(e.target.files?.[0]?.name || null)} />
              <button type="button" className="btn btn-primary btn-sm" onClick={() => { if (docTitle.trim()) { onAddDoc(selected.id, { title: docTitle.trim(), file: docFile || 'document.pdf', date: new Date().toISOString().slice(0, 10) }); setDocTitle(''); setDocFile(null); } }}>
                <Icon name="upload" size={14} /> Upload to Vault
              </button>
            </div>
            {(selected.docs || []).map((d, i) => <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Icon name="file-text" size={15} style={{ color: 'var(--blue-600)' }} /> <strong>{d.title}</strong> ({d.file})</span><span style={{ color: '#64748b', fontSize: 12 }}>{d.date}</span></div>)}
            {(selected.docs || []).length === 0 && <div style={{ color: '#64748b', fontSize: 13 }}>No documents uploaded yet. Private vault keeps sensitive files isolated.</div>}
          </div>
        )}
        {tab === 'performance' && (
          <div className="card card-body">{empGoals.map((g) => <div key={g.id} style={{ marginBottom: 14 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><strong>{g.title}</strong><span>{g.progress}%</span></div><div className="progress-track"><div className="progress-fill" style={{ width: `${g.progress}%` }} /></div></div>)}{empGoals.length === 0 && <div style={{ color: '#64748b' }}>No goals assigned.</div>}</div>
        )}
        {tab === 'assets' && (
          <div className="card table-wrap"><table className="tbl"><thead><tr><th>Tag</th><th>Asset</th><th>Category</th><th>Condition</th></tr></thead><tbody>{empAssets.map((a) => <tr key={a.id}><td><code>{a.tag}</code></td><td>{a.name}</td><td>{a.category}</td><td><span className="badge b-success">{a.condition}</span></td></tr>)}{empAssets.length === 0 && <tr><td colSpan={4} style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>No assets assigned.</td></tr>}</tbody></table></div>
        )}
        {tab === 'history' && (
          <div className="card card-body"><div style={{ fontSize: 13 }}><strong>{selected.joiningDate || '2024-07-01'}</strong> — <span className="badge b-info">joined</span> Employee onboarded to {selected.department}.</div>{selected.confirmationDate && <div style={{ fontSize: 13, marginTop: 8 }}><strong>{selected.confirmationDate}</strong> — <span className="badge b-success">confirmed</span> Probation completed successfully.</div>}</div>
        )}
        {tab === 'access' && isSuperAdmin && onUpdateEmployeeAccess && (
          <EmployeeAccessMatrix
            employee={selected}
            baseRolePerms={baseRolePerms}
            onUpdateAccess={onUpdateEmployeeAccess}
          />
        )}
      </div>
    );
  }

  const filtered = employees.filter((e) => {
    const q = search.trim().toLowerCase();
    return (
      (!deptFilter || e.department === deptFilter) &&
      (!statusFilter || (e.empStatus || 'active') === statusFilter) &&
      (!q || `${e.name} ${e.code} ${e.email} ${e.role}`.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
            <div className="input-icon-wrap" style={{ maxWidth: 260, width: '100%' }}>
              <Icon name="search" size={14} />
              <input className="input" placeholder="Search name, code, email..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="select" style={{ maxWidth: 185 }} value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
              <option value="">All Departments</option>
              {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
            <select className="select" style={{ maxWidth: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="probation">Probation</option>
              <option value="on_notice">On Notice</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCsv('employees.csv', ['Code', 'Name', 'Email', 'Department', 'Role', 'Location', 'Status'], filtered.map((e) => [e.code, e.name, e.email, e.department, e.role, e.location, e.empStatus || 'active']))}>
              <Icon name="download" size={14} /> CSV
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={openAddModal}>
              <Icon name="user-plus" size={14} /> Add Employee
            </button>
          </div>
        </div>
        <div className="table-wrap">
          <table className="tbl">
            <thead><tr><th>Employee</th><th>Code</th><th>Department &amp; Role</th><th>Location</th><th>Status</th><th>Profile</th></tr></thead>
            <tbody>
              {filtered.map((e) => {
                const photo = e.isMe ? myAvatarUrl : e.avatarUrl;
                return (
                  <tr key={e.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {photo ? <img src={photo} alt={e.name} className="avatar avatar-sm avatar-img" /> : <div className="avatar avatar-sm">{getInitials(e.name)}</div>}
                        <div><strong>{e.name}</strong><div style={{ fontSize: 11.5, color: '#64748b' }}>{e.email}</div></div>
                      </div>
                    </td>
                    <td><code>{e.code}</code></td>
                    <td><div>{e.department}</div><div style={{ fontSize: 11.5, color: '#64748b' }}>{e.role}</div></td>
                    <td>{e.location || '—'}</td>
                    <td><span className="badge b-success">{e.empStatus || 'active'}</span></td>
                    <td>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => { setSelectedId(e.id); setTab('overview'); }}>
                        <Icon name="eye" size={13} /> 10-Tab Profile
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {createdCreds && (
        <div className="modal-backdrop" onClick={() => setCreatedCreds(null)}>
          <div className="modal-box" style={{ maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>
            <div className="card-header" style={{ background: '#ecfdf5', borderBottomColor: '#a7f3d0' }}>
              <div className="card-title" style={{ color: '#065f46' }}>
                <Icon name="check-circle-2" size={17} style={{ color: '#059669' }} /> Employee Account Created!
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setCreatedCreds(null)}><Icon name="x" size={14} /></button>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ fontSize: 13, color: '#475569' }}>
                <strong>{createdCreds.name}</strong> ({createdCreds.code}) has been added with full details and can now sign in using:
              </p>
              <div style={{ background: '#f8fafd', border: '1px solid var(--border)', borderRadius: 10, padding: 14, fontSize: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ color: '#64748b' }}>Login Email</span>
                  <code>{createdCreds.email}</code>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ color: '#64748b' }}>Password</span>
                  <code>{createdCreds.password}</code>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Login Access</span>
                  <span className={`badge ${createdCreds.canLogin ? 'b-success' : 'b-danger'}`}>{createdCreds.canLogin ? 'Active — Can Login' : 'Blocked'}</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    navigator.clipboard?.writeText(`Email: ${createdCreds.email}\nPassword: ${createdCreds.password}`);
                  }}
                >
                  Copy Credentials
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setCreatedCreds(null)}>Done</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
          <div className="modal-box" style={{ maxWidth: 820 }} onClick={(e) => e.stopPropagation()}>
            <div className="card-header">
              <div>
                <div className="card-title"><Icon name="user-plus" size={17} style={{ color: 'var(--blue-600)' }} /> Add New Employee (Full Profile &amp; Login Setup)</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>Only employees created here by Super Admin can sign in to the HRMS portal.</div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button type="button" className="btn btn-outline btn-sm" style={{ borderColor: '#bfdbfe', color: 'var(--blue-700)', background: '#eff6ff' }} onClick={fillDummyEmployee}>
                  <Icon name="sparkles" size={14} /> Fill Dummy Data
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowAdd(false)}><Icon name="x" size={14} /> Close</button>
              </div>
            </div>

            <div className="tabs-bar" style={{ background: '#f8fafd' }}>
              {[
                ['account', '1. Login & Access', 'key-round'],
                ['personal', '2. Personal', 'user'],
                ['job', '3. Job & Shift', 'briefcase'],
                ['salary', '4. Salary & Bank', 'wallet'],
                ['skills', '5. Skills & Edu', 'badge-check'],
              ].map(([id, label, icon]) => (
                <button key={id} type="button" className={`tab-btn ${addSection === id ? 'active' : ''}`} onClick={() => setAddSection(id)}>
                  <Icon name={icon} size={14} /> {label}
                </button>
              ))}
            </div>

            <form
              className="card-body"
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.name.trim() || !form.email.trim() || form.password.length < 6) {
                  setAddSection('account');
                  return;
                }
                const skills = form.skillsText.split(',').map((s) => s.trim()).filter(Boolean);
                const education = form.degree.trim() ? [{ degree: form.degree.trim(), inst: form.institution.trim() || '—', year: form.gradYear.trim() || '—' }] : [];
                const ok = onAddEmployee({
                  ...form,
                  name: form.name.trim(),
                  email: form.email.trim(),
                  ctc: Number(form.ctc) || 0,
                  skills,
                  education,
                });
                if (ok !== false) {
                  setCreatedCreds({ name: form.name.trim(), code: form.code, email: form.email.trim(), password: form.password, canLogin: form.canLogin });
                  setShowAdd(false);
                }
              }}
            >
              {addSection === 'account' && (
                <div className="grid grid-2" style={{ gap: 14 }}>
                  <div><label className="label">Full Name *</label><input className="input" placeholder="e.g., Rahul Sharma" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
                  <div><label className="label">Employee Code *</label><input className="input" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} required /></div>
                  <div><label className="label">Work Email (Login ID) *</label><input type="email" className="input" placeholder="rahul@company.local" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
                  <div>
                    <label className="label">Login Password (min 6 chars) *</label>
                    <div className="input-group">
                      <input type={showGenPw ? 'text' : 'password'} minLength={6} className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                      <button type="button" className="btn btn-outline" onClick={() => setShowGenPw((v) => !v)}><Icon name={showGenPw ? 'eye-off' : 'eye'} size={14} /></button>
                      <button type="button" className="btn btn-outline" onClick={generatePassword} title="Generate strong password"><Icon name="refresh-cw" size={14} /></button>
                    </div>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label className="label">Assigned Role (System or Custom Role)</label>
                    <select className="select" value={form.assignedRole} onChange={(e) => setForm({ ...form, assignedRole: e.target.value })}>
                      {(roles.length ? roles : [{ id: 1, name: 'Employee' }]).filter((r) => r.name !== 'Super Admin').map((r) => (
                        <option key={r.id} value={r.name}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ gridColumn: '1 / -1', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <strong style={{ fontSize: 13, color: '#1e3a8a' }}>Allow Portal Sign-In</strong>
                      <div style={{ fontSize: 11.5, color: '#475569' }}>When enabled, this employee can immediately log in using the email &amp; password above.</div>
                    </div>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 13, color: form.canLogin ? '#059669' : '#e11d48', cursor: 'pointer' }}>
                      <input type="checkbox" checked={form.canLogin} onChange={(e) => setForm({ ...form, canLogin: e.target.checked })} />
                      {form.canLogin ? 'Active (Can Login)' : 'Blocked'}
                    </label>
                  </div>
                </div>
              )}

              {addSection === 'personal' && (
                <div className="grid grid-3" style={{ gap: 12 }}>
                  <div><label className="label">Phone Number</label><input className="input" placeholder="+91 98000 00000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                  <div><label className="label">Date of Birth</label><input type="date" className="input" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} /></div>
                  <div><label className="label">Gender</label><select className="select" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>{['Female', 'Male', 'Non-Binary', 'Prefer not to say'].map((g) => <option key={g}>{g}</option>)}</select></div>
                  <div><label className="label">Blood Group</label><select className="select" value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}><option value="">Select</option>{['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((b) => <option key={b}>{b}</option>)}</select></div>
                  <div style={{ gridColumn: 'span 2' }}><label className="label">Emergency Contact (Name &amp; Phone)</label><input className="input" placeholder="Parent / Spouse (+91 ...)" value={form.emergencyContact} onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })} /></div>
                  <div style={{ gridColumn: '1 / -1' }}><label className="label">Full Residential Address</label><textarea className="textarea" rows={2} placeholder="Street, Area, City, State, Postal Code" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
                </div>
              )}

              {addSection === 'job' && (
                <div className="grid grid-3" style={{ gap: 12 }}>
                  <div><label className="label">Department *</label><select className="select" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>{departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}</select></div>
                  <div><label className="label">Designation *</label><select className="select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>{designations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}</select></div>
                  <div><label className="label">Work Location</label><select className="select" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>{locations.map((l) => <option key={l.id} value={l.name}>{l.name}</option>)}</select></div>
                  <div><label className="label">Employment Type</label><select className="select" value={form.empType} onChange={(e) => setForm({ ...form, empType: e.target.value })}>{empTypes.map((t) => <option key={t}>{t}</option>)}</select></div>
                  <div><label className="label">Reporting Manager</label><input className="input" value={form.manager} onChange={(e) => setForm({ ...form, manager: e.target.value })} /></div>
                  <div><label className="label">Assigned Shift</label><select className="select" value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value })}>{(shifts.length ? shifts : [{ id: 1, name: 'General Day Shift' }]).map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}</select></div>
                  <div><label className="label">Joining Date *</label><input type="date" className="input" value={form.joiningDate} onChange={(e) => setForm({ ...form, joiningDate: e.target.value })} required /></div>
                  <div><label className="label">Confirmation Date</label><input type="date" className="input" value={form.confirmationDate} onChange={(e) => setForm({ ...form, confirmationDate: e.target.value })} /></div>
                  <div><label className="label">Employment Status</label><select className="select" value={form.empStatus} onChange={(e) => setForm({ ...form, empStatus: e.target.value })}><option value="active">Active</option><option value="probation">Probation</option></select></div>
                </div>
              )}

              {addSection === 'salary' && (
                <div className="grid grid-3" style={{ gap: 12 }}>
                  <div>
                    <label className="label">Annual CTC ({company?.currency || 'INR'}) *</label>
                    <input type="number" className="input" value={form.ctc} onChange={(e) => setForm({ ...form, ctc: e.target.value })} required />
                    <div style={{ fontSize: 11, color: '#059669', marginTop: 3 }}>Est. Monthly Gross: ₹ {Math.round((Number(form.ctc) || 0) / 12).toLocaleString('en-IN')}</div>
                  </div>
                  <div><label className="label">Bank Name</label><input className="input" placeholder="HDFC / ICICI / SBI" value={form.bankName} onChange={(e) => setForm({ ...form, bankName: e.target.value })} /></div>
                  <div><label className="label">Account Number</label><input className="input" placeholder="50100..." value={form.bankAcc} onChange={(e) => setForm({ ...form, bankAcc: e.target.value })} /></div>
                  <div><label className="label">IFSC Code</label><input className="input" placeholder="HDFC0001234" value={form.ifsc} onChange={(e) => setForm({ ...form, ifsc: e.target.value.toUpperCase() })} /></div>
                  <div><label className="label">PAN Number</label><input className="input" placeholder="ABCDE1234F" value={form.pan} onChange={(e) => setForm({ ...form, pan: e.target.value.toUpperCase() })} /></div>
                  <div><label className="label">UAN (PF Number)</label><input className="input" placeholder="1009..." value={form.uan} onChange={(e) => setForm({ ...form, uan: e.target.value })} /></div>
                </div>
              )}

              {addSection === 'skills' && (
                <div className="grid grid-3" style={{ gap: 12 }}>
                  <div style={{ gridColumn: '1 / -1' }}><label className="label">Skills (comma-separated)</label><input className="input" placeholder="React, JavaScript, SQL, Node.js" value={form.skillsText} onChange={(e) => setForm({ ...form, skillsText: e.target.value })} /></div>
                  <div><label className="label">Highest Degree</label><input className="input" placeholder="B.Tech / MBA / MCA" value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} /></div>
                  <div><label className="label">Institution / University</label><input className="input" placeholder="College / University" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} /></div>
                  <div><label className="label">Graduation Year</label><input className="input" placeholder="2023" value={form.gradYear} onChange={(e) => setForm({ ...form, gradYear: e.target.value })} /></div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 22, paddingTop: 14, borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
                <div style={{ fontSize: 12, color: '#64748b' }}>
                  Fill Login &amp; Access (*) and optionally complete Personal, Job, Salary &amp; Skills.
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="btn btn-outline" onClick={() => setShowAdd(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">
                    <Icon name="check" size={15} /> Create Employee &amp; Enable Login
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
