import React, { useState } from 'react';
import { MONTH_NAMES, computePayslip, downloadCsv } from '../data/fullSeedData';
import Icon from '../components/Icon';

export function PayrollPage({ runs, rules, employees, company, onRunPayroll, onTransitionRun, onAddRule, onDeleteRule }) {
  const [month, setMonth] = useState(12);
  const [year, setYear] = useState(2026);
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id || 1);
  const [showPayslip, setShowPayslip] = useState(false);
  const [salary, setSalary] = useState({ basic: 45000, hra: 22000, special: 30150, conv: 1600, med: 1250, tds: 5000, lopDays: 0, pfApplicable: true, esiApplicable: true, ptApplicable: true });
  const [rCode, setRCode] = useState('');
  const [rName, setRName] = useState('');
  const [rRate, setRRate] = useState('0');
  const [rFixed, setRFixed] = useState('0');

  const calc = computePayslip(salary, rules);
  const money = (n) => `${company.currency} ${Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  const selectedEmp = employees.find((e) => e.id === Number(selectedEmpId)) || employees[0] || { name: 'Employee', code: 'EMP-0001' };

  const nextMap = { draft: ['review', 'Submit Review'], review: ['approved', 'Approve'], approved: ['finalized', 'Finalize'] };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid split-side-main" style={{ gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="wallet" size={16} style={{ color: 'var(--blue-600)' }} /> Run Monthly Payroll</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); onRunPayroll({ month: Number(month), year: Number(year) }); }}>
            <div className="grid grid-2">
              <select className="select" value={month} onChange={(e) => setMonth(e.target.value)}>
                {MONTH_NAMES.map((mn, i) => <option key={mn} value={i + 1}>{mn}</option>)}
              </select>
              <input type="number" className="input" value={year} onChange={(e) => setYear(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary"><Icon name="play" size={14} /> Generate Draft Payroll ({employees.length} Emps)</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCsv('peopleflow_payroll.csv', ['Month', 'Year', 'Employees', 'Gross', 'Deductions', 'Net', 'Status'], runs.map((r) => [r.month, r.year, r.employees, r.gross, r.deductions, r.net, r.status]))}>
              <Icon name="download" size={13} /> Export Runs CSV
            </button>
          </form>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="clipboard-check" size={16} style={{ color: 'var(--blue-600)' }} /> Payroll Runs Workflow</div></div>
          <div className="table-wrap"><table className="tbl"><thead><tr><th>Period</th><th>Emps</th><th>Gross</th><th>Deductions</th><th>Net</th><th>Status</th><th>Action</th></tr></thead><tbody>{runs.map((r) => {
            const nxt = nextMap[r.status];
            return (
              <tr key={r.id}>
                <td><strong>{MONTH_NAMES[(r.month - 1) % 12]} {r.year}</strong></td>
                <td>{r.employees}</td>
                <td>{money(r.gross)}</td>
                <td style={{ color: '#e11d48' }}>{money(r.deductions)}</td>
                <td><strong style={{ color: '#059669' }}>{money(r.net)}</strong></td>
                <td><span className={`badge ${r.status === 'finalized' ? 'b-success' : r.status === 'approved' ? 'b-info' : 'b-warning'}`}>{r.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {nxt && <button type="button" className="btn btn-primary btn-sm" onClick={() => onTransitionRun(r.id, nxt[0])}>{nxt[1]}</button>}
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowPayslip(true)}>
                      <Icon name="file-text" size={13} /> Payslip
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}</tbody></table></div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="sliders" size={16} style={{ color: 'var(--blue-600)' }} /> Live Payslip Calculator</div>
            <button type="button" className="btn btn-primary btn-sm no-print" onClick={() => setShowPayslip(true)}>
              <Icon name="printer" size={13} /> Preview / PDF Payslip
            </button>
          </div>
          <div className="card-body">
            <div style={{ marginBottom: 10 }}>
              <label className="label">Employee</label>
              <select className="select" value={selectedEmpId} onChange={(e) => setSelectedEmpId(e.target.value)}>
                {employees.map((e) => <option key={e.id} value={e.id}>{e.name} ({e.code})</option>)}
              </select>
            </div>
            <div className="grid grid-3" style={{ gap: 8, marginBottom: 10 }}>
              <div><label className="label">Basic</label><input type="number" className="input" value={salary.basic} onChange={(e) => setSalary({ ...salary, basic: Number(e.target.value) })} /></div>
              <div><label className="label">HRA</label><input type="number" className="input" value={salary.hra} onChange={(e) => setSalary({ ...salary, hra: Number(e.target.value) })} /></div>
              <div><label className="label">Special Allow.</label><input type="number" className="input" value={salary.special} onChange={(e) => setSalary({ ...salary, special: Number(e.target.value) })} /></div>
              <div><label className="label">Conveyance</label><input type="number" className="input" value={salary.conv} onChange={(e) => setSalary({ ...salary, conv: Number(e.target.value) })} /></div>
              <div><label className="label">TDS (Tax)</label><input type="number" className="input" value={salary.tds} onChange={(e) => setSalary({ ...salary, tds: Number(e.target.value) })} /></div>
              <div><label className="label">LOP Days</label><input type="number" min="0" max="30" className="input" value={salary.lopDays} onChange={(e) => setSalary({ ...salary, lopDays: Number(e.target.value) })} /></div>
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 12.5, marginBottom: 12 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><input type="checkbox" checked={salary.pfApplicable} onChange={(e) => setSalary({ ...salary, pfApplicable: e.target.checked })} /> PF</label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><input type="checkbox" checked={salary.esiApplicable} onChange={(e) => setSalary({ ...salary, esiApplicable: e.target.checked })} /> ESI</label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><input type="checkbox" checked={salary.ptApplicable} onChange={(e) => setSalary({ ...salary, ptApplicable: e.target.checked })} /> PT</label>
            </div>
            <table className="tbl"><tbody>
              <tr><td>Gross ({calc.payable}/{calc.workingDays} payable days)</td><td style={{ textAlign: 'right', fontWeight: 700 }}>{money(calc.gross)}</td></tr>
              <tr><td>PF / ESI / PT / TDS</td><td style={{ textAlign: 'right', color: '#e11d48' }}>{money(calc.pf)} / {money(calc.esi)} / {money(calc.pt)} / {money(calc.tds)}</td></tr>
              <tr><td><strong>Net Salary Payable</strong></td><td style={{ textAlign: 'right', fontWeight: 800, fontSize: 18, color: '#059669' }}>{money(calc.net)}</td></tr>
            </tbody></table>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="settings" size={16} style={{ color: 'var(--blue-600)' }} /> Configurable Statutory Rules</div></div>
          <div className="table-wrap"><table className="tbl"><thead><tr><th>Code</th><th>Rate %</th><th>Fixed</th><th>Ceiling</th><th /></tr></thead><tbody>{rules.map((rl) => <tr key={rl.id}><td><code>{rl.code}</code><div style={{ fontSize: 11, color: '#64748b' }}>{rl.name}</div></td><td>{rl.rate}%</td><td>{rl.fixed}</td><td>{rl.ceiling ?? '—'}</td><td>{onDeleteRule && <button type="button" className="btn btn-outline btn-sm" onClick={() => onDeleteRule(rl.id)}><Icon name="trash-2" size={12} /></button>}</td></tr>)}</tbody></table></div>
          <form className="card-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 68px 68px auto', gap: 6, borderTop: '1px solid var(--border)' }} onSubmit={(e) => { e.preventDefault(); if (!rCode || !rName) return; onAddRule({ code: rCode.toUpperCase(), name: rName, rate: Number(rRate), fixed: Number(rFixed), ceiling: null, effectiveFrom: new Date().toISOString().slice(0, 10) }); setRCode(''); setRName(''); }}>
            <input className="input" placeholder="CODE" value={rCode} onChange={(e) => setRCode(e.target.value)} />
            <input className="input" placeholder="Rule Name" value={rName} onChange={(e) => setRName(e.target.value)} />
            <input className="input" type="number" step="0.01" placeholder="%" value={rRate} onChange={(e) => setRRate(e.target.value)} />
            <input className="input" type="number" placeholder="Fix" value={rFixed} onChange={(e) => setRFixed(e.target.value)} />
            <button type="submit" className="btn btn-outline btn-sm">Add</button>
          </form>
        </div>
      </div>

      {/* Full Printable Payslip Modal (exact parity with PHP payslip.php) */}
      {showPayslip && (
        <div className="modal-backdrop" onClick={() => setShowPayslip(false)}>
          <div className="modal-box" style={{ maxWidth: 820 }} onClick={(e) => e.stopPropagation()}>
            <div className="payslip-sheet">
              <div className="payslip-hdr">
                <div>
                  <h2 style={{ color: '#0f1d3f', fontSize: 22, fontWeight: 800 }}>{company.name}</h2>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{company.address}, {company.city} {company.state}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 800, fontSize: 15, color: '#0f1d3f' }}>PAYSLIP</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>Period: {MONTH_NAMES[(month - 1) % 12]} {year}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>PS-{year}{String(month).padStart(2, '0')}-{selectedEmp.code}</div>
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '8px 24px', fontSize: 12.5, marginBottom: 20 }}>
                <div><strong>Employee Name:</strong> {selectedEmp.name}</div>
                <div><strong>Employee Code:</strong> {selectedEmp.code}</div>
                <div><strong>Department:</strong> {selectedEmp.department || '—'}</div>
                <div><strong>Designation:</strong> {selectedEmp.role || '—'}</div>
                <div><strong>Bank / Account:</strong> {selectedEmp.bankName || '—'} {selectedEmp.bankAcc || ''}</div>
                <div><strong>PAN / UAN:</strong> {selectedEmp.pan || '—'} / {selectedEmp.uan || '—'}</div>
                <div><strong>Payable Days:</strong> {calc.payable} / {calc.workingDays} (LOP: {salary.lopDays})</div>
                <div><strong>Pay Currency:</strong> {company.currency}</div>
              </div>

              <div className="grid grid-2" style={{ gap: 20 }}>
                <table className="tbl">
                  <thead><tr><th>Earnings</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
                  <tbody>
                    <tr><td>Basic Salary</td><td style={{ textAlign: 'right' }}>{money(calc.earnedBasic)}</td></tr>
                    <tr><td>House Rent Allowance</td><td style={{ textAlign: 'right' }}>{money(calc.earnedHra)}</td></tr>
                    <tr><td>Special Allowance</td><td style={{ textAlign: 'right' }}>{money(calc.earnedSpecial)}</td></tr>
                    <tr><td>Conveyance Allowance</td><td style={{ textAlign: 'right' }}>{money(calc.earnedConv)}</td></tr>
                    <tr><td>Medical Allowance</td><td style={{ textAlign: 'right' }}>{money(calc.earnedMed)}</td></tr>
                    <tr><td><strong>Gross Earnings</strong></td><td style={{ textAlign: 'right' }}><strong>{money(calc.gross)}</strong></td></tr>
                  </tbody>
                </table>
                <table className="tbl">
                  <thead><tr><th>Deductions</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
                  <tbody>
                    <tr><td>Provident Fund (PF)</td><td style={{ textAlign: 'right' }}>{money(calc.pf)}</td></tr>
                    <tr><td>ESI Contribution</td><td style={{ textAlign: 'right' }}>{money(calc.esi)}</td></tr>
                    <tr><td>Professional Tax (PT)</td><td style={{ textAlign: 'right' }}>{money(calc.pt)}</td></tr>
                    <tr><td>TDS (Income Tax)</td><td style={{ textAlign: 'right' }}>{money(calc.tds)}</td></tr>
                    <tr><td><strong>Total Deductions</strong></td><td style={{ textAlign: 'right', color: '#e11d48' }}><strong>{money(calc.totalDed)}</strong></td></tr>
                  </tbody>
                </table>
              </div>

              <div className="payslip-net-box">
                <div>
                  <div style={{ fontSize: 12, color: '#1e40af', fontWeight: 700 }}>NET SALARY PAYABLE</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Status: GENERATED</div>
                </div>
                <div style={{ fontSize: 26, fontWeight: 800, color: '#0f1d3f' }}>{money(calc.net)}</div>
              </div>
              <p style={{ fontSize: 11, color: '#94a3b8', textAlign: 'center', marginTop: 22 }}>
                This is a computer-generated payslip from PeopleFlow HRMS and does not require a physical signature.
              </p>
              <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 18 }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowPayslip(false)}>Close</button>
                <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                  <Icon name="printer" size={14} /> Download / Print PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function RecruitmentPage({ jobs, candidates, interviews, departments, employees, onAddJob, onAddCandidate, onStageChange, onConvertCandidate, onScheduleInterview }) {
  const [jTitle, setJTitle] = useState('');
  const [jDept, setJDept] = useState(departments[0]?.name || 'Engineering');
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cJob, setCJob] = useState(jobs[0]?.title || '');
  const [cResume, setCResume] = useState('');
  const [ivCand, setIvCand] = useState(candidates[0]?.name || '');
  const [ivInterviewer, setIvInterviewer] = useState(employees[0]?.name || '');
  const [ivRound, setIvRound] = useState('Technical Round');
  const [ivTime, setIvTime] = useState('2026-12-29 11:00 AM');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="briefcase" size={16} style={{ color: 'var(--blue-600)' }} /> Publish Job Opening</div></div>
          <form className="card-body" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} onSubmit={(e) => { e.preventDefault(); if (!jTitle) return; onAddJob({ title: jTitle, department: jDept, location: 'Hybrid', openings: 1, range: '12–18 LPA', status: 'open' }); setJTitle(''); }}>
            <input className="input" style={{ flex: 2 }} placeholder="Job title *" value={jTitle} onChange={(e) => setJTitle(e.target.value)} required />
            <select className="select" style={{ flex: 1 }} value={jDept} onChange={(e) => setJDept(e.target.value)}>{departments.map((d) => <option key={d.id}>{d.name}</option>)}</select>
            <button type="submit" className="btn btn-primary btn-sm"><Icon name="plus" size={13} /> Publish</button>
          </form>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="user-plus" size={16} style={{ color: 'var(--blue-600)' }} /> Add Candidate</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }} onSubmit={(e) => { e.preventDefault(); if (!cName || !cEmail) return; onAddCandidate({ name: cName, email: cEmail, jobTitle: cJob || jobs[0]?.title || 'Role', exp: 3, expectedCtc: 1400000, resumeName: cResume || 'resume.pdf', stage: 'applied', convertedId: null }); setCName(''); setCEmail(''); setCResume(''); }}>
            <div className="grid grid-2" style={{ gap: 8 }}>
              <input className="input" placeholder="Candidate name *" value={cName} onChange={(e) => setCName(e.target.value)} required />
              <input className="input" type="email" placeholder="Email *" value={cEmail} onChange={(e) => setCEmail(e.target.value)} required />
            </div>
            <div className="grid grid-2" style={{ gap: 8 }}>
              <select className="select" value={cJob} onChange={(e) => setCJob(e.target.value)}>{jobs.map((j) => <option key={j.id}>{j.title}</option>)}</select>
              <input type="file" className="input" accept=".pdf,.doc,.docx" onChange={(e) => setCResume(e.target.files?.[0]?.name || '')} />
            </div>
            <button type="submit" className="btn btn-outline btn-sm"><Icon name="upload" size={13} /> Add Candidate</button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="users" size={16} style={{ color: 'var(--blue-600)' }} /> Candidate Pipeline ({candidates.length})</div></div>
        <div className="table-wrap"><table className="tbl"><thead><tr><th>Candidate</th><th>Job</th><th>Exp / Resume</th><th>Stage</th><th>Hire Action</th></tr></thead><tbody>{candidates.map((c) => <tr key={c.id}>
          <td><strong>{c.name}</strong><div style={{ fontSize: 11.5, color: '#64748b' }}>{c.email}</div></td>
          <td>{c.jobTitle}</td>
          <td>{c.exp} yrs<div style={{ fontSize: 11, color: '#64748b' }}>{c.resumeName || 'resume.pdf'}</div></td>
          <td><select className="select" style={{ width: 130, padding: '4px 8px' }} value={c.stage} onChange={(e) => onStageChange(c.id, e.target.value)}>{['applied', 'screening', 'interview', 'offered', 'hired', 'rejected'].map((s) => <option key={s} value={s}>{s}</option>)}</select></td>
          <td>{!c.convertedId && ['interview', 'offered', 'hired'].includes(c.stage) ? <button type="button" className="btn btn-success btn-sm" onClick={() => onConvertCandidate(c.id)}><Icon name="user-check" size={13} /> Convert to Employee</button> : c.convertedId ? <span className="badge b-success">Hired ✓</span> : null}</td>
        </tr>)}</tbody></table></div>
      </div>

      <div className="grid split-main-side" style={{ gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="calendar" size={16} style={{ color: 'var(--blue-600)' }} /> Scheduled Interviews ({interviews.length})</div></div>
          <div className="table-wrap"><table className="tbl"><thead><tr><th>Candidate</th><th>Interviewer</th><th>Round</th><th>Scheduled</th><th>Status</th></tr></thead><tbody>{interviews.map((iv) => <tr key={iv.id}><td><strong>{iv.candidate}</strong></td><td>{iv.interviewer}</td><td>{iv.round}</td><td>{iv.scheduledAt}</td><td><span className="badge b-info">{iv.status}</span></td></tr>)}</tbody></table></div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="plus" size={15} /> Schedule Interview</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }} onSubmit={(e) => { e.preventDefault(); if (!onScheduleInterview || !ivCand) return; onScheduleInterview({ candidate: ivCand, interviewer: ivInterviewer, round: ivRound, scheduledAt: ivTime, status: 'scheduled' }); }}>
            <select className="select" value={ivCand} onChange={(e) => setIvCand(e.target.value)}>{candidates.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}</select>
            <select className="select" value={ivInterviewer} onChange={(e) => setIvInterviewer(e.target.value)}>{employees.map((e) => <option key={e.id} value={e.name}>{e.name}</option>)}</select>
            <input className="input" placeholder="Round name" value={ivRound} onChange={(e) => setIvRound(e.target.value)} />
            <input className="input" placeholder="Date & Time" value={ivTime} onChange={(e) => setIvTime(e.target.value)} />
            <button type="submit" className="btn btn-primary btn-sm"><Icon name="calendar" size={13} /> Schedule</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function OnboardingPage({ checklists, resignations, employees, company, onToggleTask, onAddTask, onSubmitResignation, onApproveResignation }) {
  const [emp, setEmp] = useState(employees[0]?.name || '');
  const [reason, setReason] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskType, setTaskType] = useState('onboarding');
  const [filterType, setFilterType] = useState('all');
  const [letterEmp, setLetterEmp] = useState(null);

  const visibleTasks = checklists.filter((t) => filterType === 'all' || t.type === filterType);
  const doneCount = checklists.filter((t) => t.done).length;
  const pct = checklists.length ? Math.round((doneCount / checklists.length) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
          <strong>Overall Onboarding &amp; Exit Completion</strong>
          <span style={{ color: 'var(--blue-600)', fontWeight: 700 }}>{doneCount} / {checklists.length} tasks ({pct}%)</span>
        </div>
        <div className="progress-track"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
      </div>

      <div className="grid split-main-side" style={{ gap: 18 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Icon name="clipboard-check" size={16} style={{ color: 'var(--blue-600)' }} /> Onboarding &amp; Exit Checklists</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['all', 'onboarding', 'offboarding'].map((ft) => (
                <button key={ft} type="button" className={`filter-pill ${filterType === ft ? 'active' : ''}`} onClick={() => setFilterType(ft)} style={{ textTransform: 'capitalize' }}>
                  {ft}
                </button>
              ))}
            </div>
          </div>
          <form style={{ display: 'flex', gap: 8, padding: '12px 18px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }} onSubmit={(e) => { e.preventDefault(); if (!taskTitle.trim() || !onAddTask) return; onAddTask({ employee: emp, type: taskType, title: taskTitle.trim(), done: false }); setTaskTitle(''); }}>
            <input className="input" style={{ flex: 2 }} placeholder="Add checklist task..." value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} />
            <select className="select" style={{ width: 130 }} value={taskType} onChange={(e) => setTaskType(e.target.value)}>
              <option value="onboarding">Onboarding</option>
              <option value="offboarding">Offboarding</option>
            </select>
            <button type="submit" className="btn btn-outline btn-sm"><Icon name="plus" size={13} /> Add</button>
          </form>
          <div className="table-wrap"><table className="tbl"><thead><tr><th>Employee</th><th>Type</th><th>Task</th><th>Status</th></tr></thead><tbody>{visibleTasks.map((t) => <tr key={t.id}><td><strong>{t.employee}</strong></td><td><span className={`badge ${t.type === 'onboarding' ? 'b-info' : 'b-warning'}`}>{t.type}</span></td><td style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? '#94a3b8' : '#0f172a' }}>{t.title}</td><td><button type="button" className={`btn btn-sm ${t.done ? 'btn-success' : 'btn-outline'}`} onClick={() => onToggleTask(t.id)}>{t.done ? 'Done' : 'Mark Done'}</button></td></tr>)}</tbody></table></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card">
            <div className="card-header"><div className="card-title"><Icon name="log-out" size={15} style={{ color: 'var(--rose-600)' }} /> Record Resignation</div></div>
            <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!reason.trim()) return; onSubmitResignation({ employee: emp, reason }); setReason(''); }}>
              <select className="select" value={emp} onChange={(e) => setEmp(e.target.value)}>{employees.map((e) => <option key={e.id} value={e.name}>{e.name}</option>)}</select>
              <textarea className="textarea" rows={2} placeholder="Reason *" value={reason} onChange={(e) => setReason(e.target.value)} required />
              <button type="submit" className="btn btn-primary">Submit Resignation</button>
            </form>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title"><Icon name="file-text" size={15} style={{ color: 'var(--blue-600)' }} /> Resignations &amp; Letters</div></div>
            <div className="card-body">
              {resignations.map((r) => <div key={r.id} style={{ padding: '8px 0', borderBottom: '1px solid #f1f5f9', fontSize: 13 }}><strong>{r.employee}</strong> <span className="badge b-warning">{r.status}</span><div style={{ display: 'flex', gap: 6, marginTop: 6 }}>{r.status === 'pending' && <button type="button" className="btn btn-success btn-sm" onClick={() => onApproveResignation(r.id)}>Approve</button>}<button type="button" className="btn btn-outline btn-sm" onClick={() => setLetterEmp(employees.find((e) => e.name === r.employee) || { name: r.employee })}>Experience Letter</button></div></div>)}
              {resignations.length === 0 && <button type="button" className="btn btn-outline btn-sm" onClick={() => setLetterEmp(employees[0])}><Icon name="file-text" size={13} /> Preview Sample Experience Letter</button>}
            </div>
          </div>
        </div>
      </div>

      {letterEmp && (
        <div className="modal-backdrop" onClick={() => setLetterEmp(null)}>
          <div className="modal-box" style={{ padding: 40, fontFamily: 'Georgia, serif' }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#0f1d3f' }}>{company.name}</h2>
            <p style={{ fontSize: 12, color: '#64748b', marginBottom: 24 }}>{company.address}, {company.city}</p>
            <h3 style={{ textAlign: 'center', textDecoration: 'underline', marginBottom: 20 }}>TO WHOMSOEVER IT MAY CONCERN</h3>
            <p style={{ lineHeight: 1.7 }}>This is to certify that <strong>{letterEmp.name}</strong> ({letterEmp.code || 'EMP'}) worked with <strong>{company.name}</strong> as <strong>{letterEmp.role || 'Team Member'}</strong> in <strong>{letterEmp.department || 'Operations'}</strong> since <strong>{letterEmp.joiningDate || '2024-07-01'}</strong>.</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 28 }} className="no-print">
              <button type="button" className="btn btn-outline" onClick={() => setLetterEmp(null)}>Close</button>
              <button type="button" className="btn btn-primary" onClick={() => window.print()}><Icon name="printer" size={14} /> Print / Save PDF</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
