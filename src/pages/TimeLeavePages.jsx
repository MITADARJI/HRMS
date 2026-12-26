import React, { useMemo, useState } from 'react';
import ClockWidget from '../components/ClockWidget';
import PeersBoard from '../components/PeersBoard';
import ShiftCompletionChart from '../components/ShiftCompletionChart';
import Icon from '../components/Icon';
import { MONTH_NAMES, buildMonthCalendar, diffShiftMinutes, downloadCsv, formatMinutes, formatTargetHM } from '../data/fullSeedData';

function LeaveDurationBar({ dayPart = 'full', color = '#2563eb', days = 1, compact = false }) {
  const safePart = dayPart === 'first_half' || dayPart === 'second_half' ? dayPart : 'full';
  const label = safePart === 'first_half' ? 'First Half' : safePart === 'second_half' ? 'Second Half' : 'Full Day';
  return (
    <div className="leave-bar-wrap" style={compact ? { minWidth: 0, width: '100%' } : undefined}>
      <div className="leave-bar-track" style={compact ? { height: 7 } : undefined} title={`${label} (${days}d)`}>
        <div className={`leave-bar-fill ${safePart}`} style={{ background: color }} />
      </div>
      {!compact && (
        <div className="leave-bar-meta">
          <span>{label}</span>
          <strong style={{ color }}>{days}d</strong>
        </div>
      )}
    </div>
  );
}

export function AttendancePage({ clockState, handlers, data, me, isSuperAdmin, myAvatarUrl, onRequestCorrection, onDecideCorrection }) {
  const targetMin = data.company?.shiftTargetMin || 510;
  const shiftLabel = `General Shift (${data.company?.officeStart || '09:30'}–${data.company?.officeEnd || '18:00'})`;
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [inTime, setInTime] = useState(data.company?.officeStart || '09:30');
  const [outTime, setOutTime] = useState(data.company?.officeEnd || '18:00');
  const [reason, setReason] = useState('');
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [selectedEmpName, setSelectedEmpName] = useState(me.name);
  const [selectedDay, setSelectedDay] = useState(null);

  // Strict phase separation:
  // Employee phase ONLY ever sees their own calendar, own logs, own corrections.
  // Super Admin phase sees employee selector (only actual employees) + completion chart + approval queue.
  const activeCalendarEmp = isSuperAdmin
    ? (data.employees.find((e) => e.name === selectedEmpName)?.name || me.name)
    : me.name;

  const visibleLogs = useMemo(
    () => (isSuperAdmin ? data.attendanceLogs : data.attendanceLogs.filter((a) => a.employee === me.name)),
    [isSuperAdmin, data.attendanceLogs, me.name]
  );

  const visibleCorrections = useMemo(
    () => (isSuperAdmin ? data.corrections : data.corrections.filter((c) => c.employee === me.name)),
    [isSuperAdmin, data.corrections, me.name]
  );

  const calCells = useMemo(
    () => buildMonthCalendar(calYear, calMonth, activeCalendarEmp, data.attendanceLogs, data.leaves, data.holidays),
    [calYear, calMonth, activeCalendarEmp, data.attendanceLogs, data.leaves, data.holidays]
  );

  const monthStats = useMemo(() => {
    const workedCells = calCells.filter((c) => !c.empty && c.hasLog);
    const totalMin = workedCells.reduce((s, c) => s + c.workMin, 0);
    const targetHit = workedCells.filter((c) => c.workMin >= targetMin).length;
    const lateDays = workedCells.filter((c) => c.status === 'late').length;
    const leaveDays = calCells.filter((c) => !c.empty && c.status === 'leave').length;
    const otMin = workedCells.reduce((s, c) => s + Math.max(0, c.workMin - targetMin), 0);
    return { daysWorked: workedCells.length, totalMin, targetHit, lateDays, leaveDays, otMin };
  }, [calCells, targetMin]);

  const shiftMonth = (delta) => {
    const dt = new Date(calYear, calMonth + delta, 1);
    setCalYear(dt.getFullYear());
    setCalMonth(dt.getMonth());
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Live Clock Widget belongs to Employee self-service phase */}
      {!isSuperAdmin && (
        <ClockWidget
          state={clockState.state}
          workSec={clockState.workSec}
          breakSec={clockState.breakSec}
          punchInTime={clockState.punchInTime}
          targetMin={targetMin}
          shiftLabel={shiftLabel}
          {...handlers}
        />
      )}

      {/* Super Admin sees Shift Completion Chart for all employees */}
      {isSuperAdmin && (
        <ShiftCompletionChart
          employees={data.employees}
          attendanceLogs={data.attendanceLogs}
          clockState={clockState}
          myAvatarUrl={myAvatarUrl}
          targetMin={targetMin}
        />
      )}

      {/* Monthly Attendance Calendar — strictly shows Employee records only */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">
              <Icon name="calendar" size={16} style={{ color: 'var(--blue-600)' }} />
              Monthly Attendance Calendar — {MONTH_NAMES[calMonth]} {calYear}
            </div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
              Showing employee: <strong style={{ color: '#0f1d3f' }}>{activeCalendarEmp}</strong>
              {!isSuperAdmin && ' (My Attendance Only)'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            {isSuperAdmin && data.employees.length > 0 && (
              <select
                className="select"
                style={{ width: 175, padding: '5px 9px', fontSize: 12.5 }}
                value={activeCalendarEmp}
                onChange={(e) => setSelectedEmpName(e.target.value)}
              >
                {data.employees.map((e) => (
                  <option key={e.id} value={e.name}>{e.name} ({e.code})</option>
                ))}
              </select>
            )}
            <div style={{ display: 'flex', gap: 6, fontSize: 11.5 }}>
              <span className="badge b-success">Present</span>
              <span className="badge b-warning">Late</span>
              <span className="badge b-danger">Leave</span>
              <span className="badge b-indigo">Holiday</span>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => shiftMonth(-1)}>
              <Icon name="chevron-left" size={14} />
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => shiftMonth(1)}>
              <Icon name="chevron-right" size={14} />
            </button>
          </div>
        </div>
        <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', background: '#f8fafd', display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center', fontSize: 12.5 }}>
          <span>Days Worked: <strong style={{ color: '#0f1d3f' }}>{monthStats.daysWorked}</strong></span>
          <span>Total Hours: <strong style={{ color: 'var(--blue-600)' }}>{formatMinutes(monthStats.totalMin)}</strong></span>
          <span>Target Met ({formatTargetHM(targetMin)}+): <strong style={{ color: '#059669' }}>{monthStats.targetHit} days</strong></span>
          <span>Late: <strong style={{ color: '#d97706' }}>{monthStats.lateDays}</strong></span>
          <span>Leave: <strong style={{ color: '#e11d48' }}>{monthStats.leaveDays}</strong></span>
          <span>Overtime: <strong style={{ color: '#059669' }}>+{formatMinutes(monthStats.otMin)}</strong></span>
        </div>
        <div className="card-body">
          <div className="att-cal-grid">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="att-cal-head">{d}</div>
            ))}
            {calCells.map((c) => {
              if (c.empty) return <div key={c.key} className="att-cal-cell empty" />;
              const hitTarget = c.hasLog && c.workMin >= targetMin;
              return (
                <div
                  key={c.key}
                  className={`att-cal-cell clickable ${c.status} ${c.isToday ? 'today' : ''}`}
                  onClick={() => setSelectedDay(c)}
                  title={`${c.dateStr}${c.hasLog ? ` — ${c.clockIn} to ${c.clockOut} (${formatMinutes(c.workMin)})` : ''}`}
                >
                  <div className="att-cal-top">
                    <strong style={{ fontSize: 12.5, color: '#0f1d3f' }}>{c.day}</strong>
                    {c.label && (
                      <span style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', opacity: 0.85, maxWidth: '68%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {c.label}
                      </span>
                    )}
                  </div>
                  {c.hasLog ? (
                    <>
                      <div className="att-cal-time">{c.clockIn} – {c.clockOut}</div>
                      <div className="att-cal-hrs" style={{ color: hitTarget ? '#059669' : '#d97706' }}>
                        <Icon name={hitTarget ? 'check-circle-2' : 'clock'} size={11} />
                        {formatMinutes(c.workMin)}
                      </div>
                    </>
                  ) : c.status === 'leave' ? (
                    <>
                      <LeaveDurationBar dayPart={c.leaveDayPart} color="#e11d48" days={c.leaveDays} compact />
                      <div style={{ fontSize: 9.5, fontWeight: 700, color: '#be123c' }}>
                        {c.leaveDayPart === 'first_half' ? '1st Half · 0.5d' : c.leaveDayPart === 'second_half' ? '2nd Half · 0.5d' : 'Full Day · 1.0d'}
                      </div>
                    </>
                  ) : (
                    <div style={{ fontSize: 10, color: '#94a3b8' }}>
                      {c.status === 'weekend' ? 'Weekly Off' : c.status === 'holiday' ? 'Holiday' : '—'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {selectedDay && (
            <div style={{ marginTop: 14, padding: '12px 16px', background: '#f8fafd', border: '1px solid #bfdbfe', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', fontSize: 13 }}>
                <strong style={{ color: '#0f1d3f' }}><Icon name="calendar" size={14} style={{ verticalAlign: -2, marginRight: 5, color: 'var(--blue-600)' }} /> {selectedDay.dateStr}</strong>
                {selectedDay.hasLog ? (
                  <>
                    <span>In: <strong>{selectedDay.clockIn}</strong></span>
                    <span>Out: <strong>{selectedDay.clockOut}</strong></span>
                    <span>Break: <strong>{formatMinutes(selectedDay.breakMin)}</strong></span>
                    <span>Total Worked: <strong style={{ color: selectedDay.workMin >= targetMin ? '#059669' : '#d97706' }}>{formatMinutes(selectedDay.workMin)}</strong></span>
                    {selectedDay.otMin > 0 && <span className="badge b-success">+{formatMinutes(selectedDay.otMin)} OT</span>}
                    {selectedDay.lateMin > 0 && <span className="badge b-warning">{selectedDay.lateMin}m Late</span>}
                  </>
                ) : (
                  <span style={{ color: '#64748b' }}>{selectedDay.label || 'No attendance punch logged.'}</span>
                )}
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedDay(null)}><Icon name="x" size={13} /> Close</button>
            </div>
          )}
        </div>
      </div>

      {isSuperAdmin && <PeersBoard employees={data.employees} myAvatarUrl={myAvatarUrl} compact />}

      <div className={`grid ${isSuperAdmin ? '' : 'split-main-side'}`} style={{ gap: 18 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Icon name="clock" size={16} style={{ color: 'var(--blue-600)' }} />
              {isSuperAdmin ? 'Employee Attendance Logs' : 'My Attendance History Log'}
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCsv('attendance.csv', ['Employee', 'Dept', 'Date', 'In', 'Out', 'WorkMin', 'BreakMin', 'Status'], visibleLogs.map((a) => [a.employee, a.dept, a.date, a.clockIn, a.clockOut, a.workMin, a.breakMin, a.status]))}>
              <Icon name="download" size={13} /> Export CSV
            </button>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Employee</th><th>Date</th><th>In</th><th>Out</th><th>Work</th><th>Break</th><th>Status</th></tr></thead>
              <tbody>
                {visibleLogs.map((a) => (
                  <tr key={a.id}>
                    <td><strong>{a.employee}</strong><div style={{ fontSize: 11, color: '#64748b' }}>{a.dept}</div></td>
                    <td>{a.date}</td>
                    <td>{a.clockIn}</td>
                    <td>{a.clockOut}</td>
                    <td>{formatMinutes(a.workMin)}</td>
                    <td>{formatMinutes(a.breakMin)}</td>
                    <td><span className={`badge ${a.status === 'late' ? 'b-warning' : a.status === 'half_day' ? 'b-danger' : 'b-info'}`}>{a.status}</span></td>
                  </tr>
                ))}
                {visibleLogs.length === 0 && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>No attendance records yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {!isSuperAdmin && (
          <div className="card" style={{ alignSelf: 'start' }}>
            <div className="card-header"><div className="card-title"><Icon name="pencil" size={15} style={{ color: 'var(--blue-600)' }} /> Request Attendance Correction</div></div>
            <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!reason.trim()) return; onRequestCorrection({ date, inTime, outTime, reason: reason.trim() }); setReason(''); }}>
              <div><label className="label">Date *</label><input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} required /></div>
              <div className="grid grid-2">
                <div><label className="label">Clock In</label><input type="time" className="input" value={inTime} onChange={(e) => setInTime(e.target.value)} /></div>
                <div><label className="label">Clock Out</label><input type="time" className="input" value={outTime} onChange={(e) => setOutTime(e.target.value)} /></div>
              </div>
              <div><label className="label">Reason *</label><textarea className="textarea" rows={2} placeholder="Missed punch / client visit" value={reason} onChange={(e) => setReason(e.target.value)} required /></div>
              <button type="submit" className="btn btn-primary"><Icon name="check" size={14} /> Submit Regularization</button>
            </form>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <Icon name="clipboard-check" size={16} style={{ color: 'var(--blue-600)' }} />
            {isSuperAdmin ? 'Correction Approval Queue (Super Admin)' : 'My Correction Requests'}
          </div>
        </div>
        <div className="table-wrap">
          <table className="tbl">
            <thead><tr><th>Employee</th><th>Date</th><th>Requested</th><th>Reason</th><th>Status</th>{isSuperAdmin && <th>Decision</th>}</tr></thead>
            <tbody>
              {visibleCorrections.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.employee}</strong></td>
                  <td>{c.date}</td>
                  <td>{c.inTime} – {c.outTime}</td>
                  <td>{c.reason}</td>
                  <td><span className={`badge ${c.status === 'approved' ? 'b-success' : c.status === 'rejected' ? 'b-danger' : 'b-warning'}`}>{c.status}</span></td>
                  {isSuperAdmin && (
                    <td>{c.status === 'pending' && <div style={{ display: 'flex', gap: 6 }}><button type="button" className="btn btn-success btn-sm" onClick={() => onDecideCorrection(c.id, 'approved')}>Approve</button><button type="button" className="btn btn-outline btn-sm" onClick={() => onDecideCorrection(c.id, 'rejected')}>Reject</button></div>}</td>
                  )}
                </tr>
              ))}
              {visibleCorrections.length === 0 && (
                <tr><td colSpan={isSuperAdmin ? 6 : 5} style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>No correction requests.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function LeavePage({ balances, leaves, holidays, isSuperAdmin, onApply, onDecide, onCancel, onAddHoliday, onAddLeaveType }) {
  const [code, setCode] = useState(balances[0]?.code || 'CL');
  const [startDate, setStartDate] = useState('2026-12-28');
  const [endDate, setEndDate] = useState('2026-12-28');
  const [dayPart, setDayPart] = useState('full');
  const [reason, setReason] = useState('');
  const [hName, setHName] = useState('');
  const [hDate, setHDate] = useState('');
  const [ltName, setLtName] = useState('');
  const [ltCode, setLtCode] = useState('');
  const [ltDays, setLtDays] = useState('6');

  const selectedBal = balances.find((b) => b.code === code) || balances[0] || { code: 'CL', color: '#2563eb' };
  const effectiveDays = dayPart !== 'full'
    ? 0.5
    : Math.max(1, Math.floor((new Date(endDate) - new Date(startDate)) / 86400000) + 1);

  const submit = (e) => {
    e.preventDefault();
    if (!reason.trim()) return;
    onApply({
      code,
      startDate,
      endDate: dayPart !== 'full' ? startDate : endDate,
      days: effectiveDays,
      dayPart,
      reason: reason.trim(),
    });
    setReason('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid grid-4">
        {balances.map((b) => {
          const avail = Math.max(0, b.allocated - b.used - b.pending);
          return (
            <div key={b.code} className="card stat-card">
              <div>
                <div className="stat-label">{b.name}</div>
                <div className="stat-val" style={{ color: b.color }}>{avail}</div>
                <div className="stat-sub">Alloc {b.allocated} &bull; Used {b.used} &bull; Pend {b.pending}</div>
              </div>
              <span className="badge b-neutral">{b.code}</span>
            </div>
          );
        })}
      </div>

      <div className="grid split-side-main" style={{ gap: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {!isSuperAdmin && (
            <div className="card">
              <div className="card-header"><div className="card-title"><Icon name="calendar-days" size={16} style={{ color: 'var(--blue-600)' }} /> Apply for Leave</div></div>
              <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 11 }} onSubmit={submit}>
                <div>
                  <label className="label">Leave Type</label>
                  <select className="select" value={code} onChange={(e) => setCode(e.target.value)}>
                    {balances.map((b) => <option key={b.code} value={b.code}>{b.name} ({b.code})</option>)}
                  </select>
                </div>
                <div className="grid grid-2">
                  <div>
                    <label className="label">From Date</label>
                    <input
                      type="date"
                      className="input"
                      value={startDate}
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        if (dayPart !== 'full' || endDate < e.target.value) setEndDate(e.target.value);
                      }}
                      required
                    />
                  </div>
                  <div>
                    <label className="label">To Date</label>
                    <input
                      type="date"
                      className="input"
                      value={dayPart !== 'full' ? startDate : endDate}
                      min={startDate}
                      disabled={dayPart !== 'full'}
                      onChange={(e) => setEndDate(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Duration Type (Visual Split Bar)</label>
                  <div className="daypart-group">
                    {[
                      ['full', 'Full Day', '1.0d'],
                      ['first_half', 'First Half', '0.5d'],
                      ['second_half', 'Second Half', '0.5d'],
                    ].map(([val, lbl, unit]) => (
                      <button
                        key={val}
                        type="button"
                        className={`daypart-btn ${dayPart === val ? 'active' : ''}`}
                        onClick={() => {
                          setDayPart(val);
                          if (val !== 'full') setEndDate(startDate);
                        }}
                      >
                        <div className="leave-bar-track" style={{ width: '100%', height: 7 }}>
                          <div className={`leave-bar-fill ${val}`} style={{ background: selectedBal.color }} />
                        </div>
                        <span>{lbl} <strong style={{ opacity: 0.75 }}>{unit}</strong></span>
                      </button>
                    ))}
                  </div>
                  <div style={{ marginTop: 9, background: '#f8fafd', border: '1px solid var(--border)', borderRadius: 10, padding: '9px 12px' }}>
                    <LeaveDurationBar dayPart={dayPart} color={selectedBal.color} days={effectiveDays} />
                  </div>
                </div>
                <div>
                  <label className="label">Reason *</label>
                  <textarea className="textarea" rows={2} placeholder="Reason *" value={reason} onChange={(e) => setReason(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary">
                  <Icon name="check" size={14} /> Submit Leave ({effectiveDays}d)
                </button>
              </form>
            </div>
          )}

          {isSuperAdmin && (
            <div className="card">
              <div className="card-header"><div className="card-title"><Icon name="plus" size={15} /> Add Custom Leave Type</div></div>
              <form className="card-body" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }} onSubmit={(e) => { e.preventDefault(); if (!ltName || !ltCode) return; onAddLeaveType({ name: ltName, code: ltCode.toUpperCase(), allocated: Number(ltDays) || 6, used: 0, pending: 0, color: '#4f46e5' }); setLtName(''); setLtCode(''); }}>
                <input className="input" style={{ flex: 2 }} placeholder="e.g., Maternity Leave" value={ltName} onChange={(e) => setLtName(e.target.value)} required />
                <input className="input" style={{ width: 80 }} placeholder="ML" value={ltCode} onChange={(e) => setLtCode(e.target.value)} required />
                <input className="input" style={{ width: 70 }} type="number" value={ltDays} onChange={(e) => setLtDays(e.target.value)} />
                <button type="submit" className="btn btn-outline btn-sm">Add</button>
              </form>
            </div>
          )}

          <div className="card">
            <div className="card-header"><div className="card-title"><Icon name="calendar" size={16} style={{ color: 'var(--blue-600)' }} /> Holiday Calendar (2026)</div></div>
            <div className="card-body">
              {holidays.map((h) => (
                <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #f1f5f9', fontSize: 13 }}><strong>{h.name}</strong><span style={{ color: '#64748b' }}>{h.date}</span></div>
              ))}
              {isSuperAdmin && (
                <form style={{ display: 'flex', gap: 6, marginTop: 12 }} onSubmit={(e) => { e.preventDefault(); if (!hName || !hDate) return; onAddHoliday({ name: hName, date: hDate, type: 'public' }); setHName(''); setHDate(''); }}>
                  <input className="input" placeholder="Holiday" value={hName} onChange={(e) => setHName(e.target.value)} required />
                  <input type="date" className="input" value={hDate} onChange={(e) => setHDate(e.target.value)} required />
                  <button type="submit" className="btn btn-outline btn-sm">Add</button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="card" style={{ alignSelf: 'start' }}>
          <div className="card-header">
            <div className="card-title"><Icon name="clipboard-check" size={16} style={{ color: 'var(--blue-600)' }} /> Leave Applications &amp; Approvals</div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCsv('leaves.csv', ['Employee', 'Type', 'Start', 'End', 'Days', 'Reason', 'Status'], leaves.map((l) => [l.employee, l.type, l.startDate, l.endDate, l.days, l.reason, l.status]))}>
              <Icon name="download" size={13} /> CSV
            </button>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Employee</th><th>Type</th><th>Dates</th><th>Duration Bar</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {leaves.map((l) => {
                  const balColor = balances.find((b) => b.code === l.code)?.color || '#2563eb';
                  const derivedPart = l.dayPart || (Number(l.days) === 0.5 ? 'first_half' : 'full');
                  return (
                  <tr key={l.id}>
                    <td><strong>{l.employee}</strong><div style={{ fontSize: 11, color: '#64748b' }}>{l.reason}</div></td>
                    <td><span className="badge b-neutral">{l.type}</span></td>
                    <td style={{ whiteSpace: 'nowrap' }}>{l.startDate}{l.endDate && l.endDate !== l.startDate ? ` → ${l.endDate}` : ''}</td>
                    <td><LeaveDurationBar dayPart={derivedPart} color={balColor} days={l.days} /></td>
                    <td><span className={`badge ${l.status === 'approved' ? 'b-success' : l.status === 'rejected' ? 'b-danger' : l.status === 'cancelled' ? 'b-neutral' : 'b-warning'}`}>{l.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 5 }}>
                        {isSuperAdmin && l.status === 'pending' && <><button type="button" className="btn btn-success btn-sm" onClick={() => onDecide(l.id, 'approved')}>Approve</button><button type="button" className="btn btn-outline btn-sm" onClick={() => onDecide(l.id, 'rejected')}>Reject</button></>}
                        {!isSuperAdmin && (l.status === 'pending' || l.status === 'approved') && <button type="button" className="btn btn-outline btn-sm" onClick={() => onCancel(l.id)}>Cancel</button>}
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ShiftsPage({ shifts, assignments, employees, company, isSuperAdmin, onUpdateCompanyShift, onAddShift, onUpdateShift, onDeleteShift, onAssignShift }) {
  const curTargetMin = company?.shiftTargetMin || 510;
  const [gStart, setGStart] = useState(company?.officeStart || '09:30');
  const [gEnd, setGEnd] = useState(company?.officeEnd || '18:00');
  const [gHrs, setGHrs] = useState(String(Math.floor(curTargetMin / 60)));
  const [gMins, setGMins] = useState(String(curTargetMin % 60));
  const [gGrace, setGGrace] = useState(String(company?.graceMinutes ?? 15));

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [start, setStart] = useState('09:30');
  const [end, setEnd] = useState('18:00');
  const [emp, setEmp] = useState(employees[0]?.name || '');
  const [shiftName, setShiftName] = useState(shifts[0]?.name || '');
  const [editingShift, setEditingShift] = useState(null);

  const handleGlobalSave = (e) => {
    e.preventDefault();
    const totalMin = Math.max(30, Math.min(24 * 60, (Number(gHrs) || 0) * 60 + (Number(gMins) || 0)));
    if (onUpdateCompanyShift) {
      onUpdateCompanyShift({
        officeStart: gStart,
        officeEnd: gEnd,
        shiftTargetMin: totalMin,
        graceMinutes: Math.max(0, Number(gGrace) || 0),
      });
    }
  };

  const applyAutoCalc = () => {
    const diff = diffShiftMinutes(gStart, gEnd);
    setGHrs(String(Math.floor(diff / 60)));
    setGMins(String(diff % 60));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Global Shift Target Card — Editable ONLY by Super Admin */}
      {isSuperAdmin ? (
        <div className="card" style={{ border: '1px solid #bfdbfe', background: '#f8fbff' }}>
          <div className="card-header" style={{ borderBottomColor: '#dbeafe' }}>
            <div>
              <div className="card-title"><Icon name="shield-check" size={16} style={{ color: 'var(--blue-600)' }} /> Global Shift Timing &amp; Daily Target (Super Admin Control)</div>
              <div style={{ fontSize: 12, color: '#475569' }}>
                Updating this immediately updates the <strong>Clock Ring Timer</strong>, <strong>Employee Completion Chart target line</strong>, and <strong>overtime calculation</strong> across the whole company.
              </div>
            </div>
            <span className="badge b-info">Current: {formatTargetHM(curTargetMin)} hrs ({gStart}–{gEnd})</span>
          </div>
          <form className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, alignItems: 'end' }} onSubmit={handleGlobalSave}>
            <div><label className="label">Office Start</label><input type="time" className="input" value={gStart} onChange={(e) => setGStart(e.target.value)} required /></div>
            <div><label className="label">Office End</label><input type="time" className="input" value={gEnd} onChange={(e) => setGEnd(e.target.value)} required /></div>
            <div><label className="label">Target Hours</label><input type="number" min="1" max="20" className="input" value={gHrs} onChange={(e) => setGHrs(e.target.value)} required /></div>
            <div><label className="label">Target Minutes</label><input type="number" min="0" max="59" className="input" value={gMins} onChange={(e) => setGMins(e.target.value)} required /></div>
            <div><label className="label">Grace Period (min)</label><input type="number" min="0" max="120" className="input" value={gGrace} onChange={(e) => setGGrace(e.target.value)} /></div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={applyAutoCalc} title="Auto-calculate from Start & End">Auto</button>
              <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                <Icon name="check" size={14} /> Apply Shift Time
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="card card-body" style={{ background: '#f8fafd', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="stat-icon icon-blue"><Icon name="calendar-clock" size={18} /></div>
            <div>
              <strong style={{ color: '#0f1d3f' }}>Active Company Shift: {company?.officeStart || '09:30'} – {company?.officeEnd || '18:00'}</strong>
              <div style={{ fontSize: 12.5, color: '#64748b' }}>Daily target: <strong>{formatTargetHM(curTargetMin)} hrs</strong> &bull; Grace period: {company?.graceMinutes ?? 15} min (read-only — managed by Super Admin)</div>
            </div>
          </div>
          <span className="badge b-neutral"><Icon name="lock" size={12} /> View Only</span>
        </div>
      )}

      <div className={`grid ${isSuperAdmin ? 'split-main-side' : ''}`} style={{ gap: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card">
            <div className="card-header"><div className="card-title"><Icon name="calendar-clock" size={16} style={{ color: 'var(--blue-600)' }} /> Configured Shifts ({formatTargetHM(curTargetMin)} hr Default)</div></div>
            <div className="table-wrap"><table className="tbl"><thead><tr><th>Shift</th><th>Type</th><th>Hours</th><th>Target</th><th>Grace / Off</th>{isSuperAdmin && <th>Actions</th>}</tr></thead><tbody>
              {shifts.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.name}</strong> <code>{s.code}</code></td>
                  <td><span className={`badge ${s.isOvernight ? 'b-warning' : 'b-info'}`}>{s.type}{s.isOvernight ? ' (Overnight)' : ''}</span></td>
                  <td>{s.start} – {s.end}</td>
                  <td><strong>{formatMinutes(s.fullDayMin)}</strong></td>
                  <td>{s.graceMin ?? 15}m &bull; {s.weeklyOff}</td>
                  {isSuperAdmin && (
                    <td>
                      <div style={{ display: 'flex', gap: 5 }}>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingShift({ ...s })}><Icon name="pencil" size={12} /> Edit</button>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => onDeleteShift && onDeleteShift(s.id)}><Icon name="trash-2" size={12} /></button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody></table></div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title"><Icon name="users" size={16} style={{ color: 'var(--blue-600)' }} /> Active Shift Assignments</div></div>
            <div className="table-wrap"><table className="tbl"><thead><tr><th>Employee</th><th>Shift</th><th>Hours</th><th>From</th></tr></thead><tbody>{assignments.map((a) => <tr key={a.id}><td><strong>{a.employee}</strong></td><td>{a.shift}</td><td>{a.hours}</td><td>{a.effectiveFrom}</td></tr>)}</tbody></table></div>
          </div>
        </div>

        {isSuperAdmin && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <div className="card-header"><div className="card-title"><Icon name="plus" size={15} /> Create Shift</div></div>
              <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!name || !code) return; const mins = diffShiftMinutes(start, end); onAddShift({ name, code: code.toUpperCase(), type: end <= start ? 'night' : 'regular', start, end, isOvernight: end <= start, fullDayMin: mins, graceMin: 15, weeklyOff: 'Sat,Sun' }); setName(''); setCode(''); }}>
                <input className="input" placeholder="Shift name *" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="input" placeholder="Code (e.g., EVE)" value={code} onChange={(e) => setCode(e.target.value)} required />
                <div className="grid grid-2"><input type="time" className="input" value={start} onChange={(e) => setStart(e.target.value)} /><input type="time" className="input" value={end} onChange={(e) => setEnd(e.target.value)} /></div>
                <div style={{ fontSize: 11.5, color: '#64748b' }}>Calculated duration: <strong>{formatMinutes(diffShiftMinutes(start, end))}</strong></div>
                <button type="submit" className="btn btn-primary"><Icon name="plus" size={14} /> Create Shift</button>
              </form>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title"><Icon name="user-check" size={15} /> Assign Shift</div></div>
              <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); const sh = shifts.find((s) => s.name === shiftName); onAssignShift({ employee: emp, shift: shiftName, hours: `${sh?.start || gStart} – ${sh?.end || gEnd}`, effectiveFrom: new Date().toISOString().slice(0, 10) }); }}>
                <select className="select" value={emp} onChange={(e) => setEmp(e.target.value)}>{employees.map((e) => <option key={e.id} value={e.name}>{e.name}</option>)}</select>
                <select className="select" value={shiftName} onChange={(e) => setShiftName(e.target.value)}>{shifts.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}</select>
                <button type="submit" className="btn btn-outline">Assign Shift</button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Edit Shift Modal (Super Admin) */}
      {isSuperAdmin && editingShift && (
        <div className="modal-backdrop" onClick={() => setEditingShift(null)}>
          <div className="modal-box" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div className="card-header">
              <div className="card-title"><Icon name="pencil" size={15} /> Edit Shift: {editingShift.code}</div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingShift(null)}><Icon name="x" size={14} /></button>
            </div>
            <form
              className="card-body"
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateShift({ ...editingShift, isOvernight: editingShift.end <= editingShift.start, type: editingShift.end <= editingShift.start ? 'night' : editingShift.type });
                setEditingShift(null);
              }}
            >
              <div><label className="label">Shift Name</label><input className="input" value={editingShift.name} onChange={(e) => setEditingShift({ ...editingShift, name: e.target.value })} required /></div>
              <div className="grid grid-2">
                <div><label className="label">Start Time</label><input type="time" className="input" value={editingShift.start} onChange={(e) => setEditingShift({ ...editingShift, start: e.target.value })} required /></div>
                <div><label className="label">End Time</label><input type="time" className="input" value={editingShift.end} onChange={(e) => setEditingShift({ ...editingShift, end: e.target.value })} required /></div>
                <div><label className="label">Target Minutes</label><input type="number" min="30" max="1440" className="input" value={editingShift.fullDayMin} onChange={(e) => setEditingShift({ ...editingShift, fullDayMin: Number(e.target.value) })} required /></div>
                <div><label className="label">Grace Period (min)</label><input type="number" min="0" max="120" className="input" value={editingShift.graceMin ?? 15} onChange={(e) => setEditingShift({ ...editingShift, graceMin: Number(e.target.value) })} /></div>
              </div>
              <div><label className="label">Weekly Off Days</label><input className="input" value={editingShift.weeklyOff} onChange={(e) => setEditingShift({ ...editingShift, weeklyOff: e.target.value })} /></div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 6 }}>
                <button type="button" className="btn btn-outline" onClick={() => setEditingShift(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary"><Icon name="check" size={14} /> Save Shift Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function TimesheetsPage({ projects, timesheets, onAddProject, onLogHours, onDecideTimesheet }) {
  const [project, setProject] = useState(projects[0]?.code || 'PF-CORE');
  const [hours, setHours] = useState('4');
  const [task, setTask] = useState('');
  const [billable, setBillable] = useState(true);
  const [pName, setPName] = useState('');
  const [pCode, setPCode] = useState('');

  return (
    <div className="grid split-side-main" style={{ gap: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="timer" size={16} style={{ color: 'var(--blue-600)' }} /> Log Work Hours</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); onLogHours({ project, hours: Number(hours) || 0, billable, task: task || 'Development' }); setTask(''); }}>
            <select className="select" value={project} onChange={(e) => setProject(e.target.value)}>{projects.map((p) => <option key={p.id} value={p.code}>{p.code} — {p.name}</option>)}</select>
            <input className="input" placeholder="Task description *" value={task} onChange={(e) => setTask(e.target.value)} required />
            <input type="number" step="0.5" min="0.5" max="24" className="input" value={hours} onChange={(e) => setHours(e.target.value)} />
            <label style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 8 }}><input type="checkbox" checked={billable} onChange={(e) => setBillable(e.target.checked)} /> Billable hours</label>
            <button type="submit" className="btn btn-primary"><Icon name="plus" size={14} /> Log Entry</button>
          </form>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="briefcase" size={16} style={{ color: 'var(--blue-600)' }} /> Projects ({projects.length})</div></div>
          <form className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (!pName || !pCode) return; onAddProject({ name: pName, code: pCode.toUpperCase(), client: 'Client', billable: true }); setPName(''); setPCode(''); }}>
            {projects.map((p) => <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', borderBottom: '1px solid #f1f5f9' }}><strong>{p.name}</strong><code>{p.code}</code></div>)}
            <div className="grid grid-2"><input className="input" placeholder="Project name" value={pName} onChange={(e) => setPName(e.target.value)} /><input className="input" placeholder="CODE" value={pCode} onChange={(e) => setPCode(e.target.value)} /></div>
            <button type="submit" className="btn btn-outline btn-sm"><Icon name="plus" size={13} /> Add Project</button>
          </form>
        </div>
      </div>

      <div className="card" style={{ alignSelf: 'start' }}>
        <div className="card-header"><div className="card-title"><Icon name="clipboard-check" size={16} style={{ color: 'var(--blue-600)' }} /> Weekly Timesheets &amp; Approvals</div></div>
        <div className="table-wrap"><table className="tbl"><thead><tr><th>Employee</th><th>Project / Task</th><th>Week</th><th>Total</th><th>Billable</th><th>Status</th><th>Decision</th></tr></thead><tbody>{timesheets.map((t) => <tr key={t.id}><td><strong>{t.employee}</strong></td><td><code>{t.project || 'PF-CORE'}</code><div style={{ fontSize: 11, color: '#64748b' }}>{t.task || 'Sprint work'}</div></td><td style={{ whiteSpace: 'nowrap' }}>{t.week}</td><td>{t.totalHours}h</td><td>{t.billableHours}h</td><td><span className={`badge ${t.status === 'approved' ? 'b-success' : t.status === 'rejected' ? 'b-danger' : 'b-warning'}`}>{t.status}</span></td><td>{t.status === 'submitted' && <div style={{ display: 'flex', gap: 5 }}><button type="button" className="btn btn-success btn-sm" onClick={() => onDecideTimesheet(t.id, 'approved')}>Approve</button><button type="button" className="btn btn-outline btn-sm" onClick={() => onDecideTimesheet(t.id, 'rejected')}>Reject</button></div>}</td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}
