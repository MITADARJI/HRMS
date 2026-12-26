import React, { useMemo, useRef, useState } from 'react';
import ChartCanvas from './ChartCanvas';
import Icon from './Icon';
import { formatMinutes, formatSeconds, formatTargetHM, getInitials } from '../data/fullSeedData';

function parseMinutesForEmployee(emp, attendanceLogs, clockState) {
  if (emp.isMe && clockState && clockState.workSec > 0) {
    return {
      minutes: clockState.workSec / 60,
      liveSeconds: clockState.workSec,
      isLive: clockState.state === 'clocked_in' || clockState.state === 'on_break',
      date: new Date().toISOString().slice(0, 10),
      clockIn: clockState.punchInTime || 'Live',
      clockOut: clockState.state === 'clocked_out' ? 'Done' : 'Active',
    };
  }

  const empLogs = attendanceLogs
    .filter((a) => a.employee === emp.name)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const latest = empLogs[0];
  if (!latest) {
    return { minutes: 0, liveSeconds: 0, isLive: false, date: '—', clockIn: '—', clockOut: '—' };
  }
  return {
    minutes: Number(latest.workMin) || 0,
    liveSeconds: (Number(latest.workMin) || 0) * 60,
    isLive: emp.status === 'in' || emp.status === 'on_break',
    date: latest.date,
    clockIn: latest.clockIn || '—',
    clockOut: latest.clockOut || '—',
  };
}

export default function ShiftCompletionChart({
  employees = [],
  attendanceLogs = [],
  clockState = null,
  myAvatarUrl = null,
  targetMin = 510,
  compact = false,
  title,
}) {
  const [filter, setFilter] = useState('all'); // all | done | not_done | leave
  const [dept, setDept] = useState('');

  const safeTargetMin = Math.max(30, Math.round(Number(targetMin) || 510));
  const targetHrs = safeTargetMin / 60;
  const targetHM = formatTargetHM(safeTargetMin);
  const headingTitle = title || `Employee ${targetHM} hr Shift Completion Tracker`;

  const departments = useMemo(
    () => Array.from(new Set(employees.map((e) => e.department).filter(Boolean))).sort(),
    [employees]
  );

  const rows = useMemo(() => {
    return employees.map((emp) => {
      const info = parseMinutesForEmployee(emp, attendanceLogs, clockState);
      const mins = info.minutes;
      const done = mins >= safeTargetMin;
      const onLeave = emp.status === 'on_leave';
      const remainingMin = Math.max(0, safeTargetMin - mins);
      const overtimeMin = Math.max(0, mins - safeTargetMin);
      const pct = Math.min(100, Math.round((mins / safeTargetMin) * 1000) / 10);

      let badgeLabel = 'Not Done';
      let badgeCls = 'b-warning';
      let barColor = '#f59e0b';

      if (done) {
        badgeLabel = overtimeMin > 0 ? `Done ${targetHM}+ (OT)` : `Done ${targetHM}+`;
        badgeCls = 'b-success';
        barColor = '#10b981';
      } else if (onLeave) {
        badgeLabel = 'On Leave';
        badgeCls = 'b-danger';
        barColor = '#e11d48';
      } else if (mins === 0) {
        badgeLabel = 'Not Started';
        badgeCls = 'b-neutral';
        barColor = '#94a3b8';
      } else if (info.isLive) {
        badgeLabel = 'In Progress';
        badgeCls = 'b-info';
        barColor = '#2563eb';
      }

      return {
        emp,
        ...info,
        done,
        onLeave,
        remainingMin,
        overtimeMin,
        pct,
        badgeLabel,
        badgeCls,
        barColor,
      };
    });
  }, [employees, attendanceLogs, clockState, safeTargetMin, targetHM]);

  const counts = useMemo(() => {
    const done = rows.filter((r) => r.done).length;
    const leave = rows.filter((r) => r.onLeave && !r.done).length;
    const notDone = rows.filter((r) => !r.done && !r.onLeave).length;
    const avgMin = rows.length ? Math.round(rows.reduce((s, r) => s + r.minutes, 0) / rows.length) : 0;
    return { total: rows.length, done, notDone, leave, avgMin };
  }, [rows]);

  const filtered = useMemo(() => {
    return rows
      .filter((r) => {
        if (dept && r.emp.department !== dept) return false;
        if (filter === 'done') return r.done;
        if (filter === 'not_done') return !r.done && !r.onLeave;
        if (filter === 'leave') return r.onLeave && !r.done;
        return true;
      })
      .sort((a, b) => b.minutes - a.minutes);
  }, [rows, dept, filter]);

  const chartData = useMemo(
    () => ({
      labels: filtered.map((r) => r.emp.name.split(' ')[0] + (r.emp.isMe ? ' (You)' : '')),
      datasets: [
        {
          label: 'Worked Hours',
          data: filtered.map((r) => Number((Math.floor(r.minutes) / 60).toFixed(2))),
          backgroundColor: filtered.map((r) => r.barColor),
          borderRadius: 7,
          barThickness: compact ? 22 : 26,
        },
      ],
    }),
    [filtered.map((r) => `${r.emp.id}:${Math.floor(r.minutes)}:${r.barColor}`).join('|'), compact]
  );

  const maxHrs = Math.max(Math.ceil(targetHrs + 1.5), Math.ceil(Math.max(targetHrs, ...filtered.map((r) => Math.floor(r.minutes) / 60)) + 1));

  const filteredRef = useRef(filtered);
  filteredRef.current = filtered;
  const targetRef = useRef({ targetHrs, targetHM, safeTargetMin });
  targetRef.current = { targetHrs, targetHM, safeTargetMin };

  const targetLinePlugin = useMemo(
    () => ({
      id: 'dynamicShiftTargetLine',
      afterDatasetsDraw(chart) {
        const { ctx, chartArea, scales } = chart;
        if (!chartArea || !scales?.x) return;
        const pos = scales.x.getPixelForValue(targetRef.current.targetHrs);
        if (pos < chartArea.left || pos > chartArea.right) return;
        ctx.save();
        ctx.strokeStyle = '#0f1d3f';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(pos, chartArea.top);
        ctx.lineTo(pos, chartArea.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#0f1d3f';
        ctx.font = '700 10.5px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${targetRef.current.targetHM} Target`, pos, chartArea.top - 7);
        ctx.restore();
      },
    }),
    []
  );

  const chartOptions = useMemo(
    () => ({
      indexAxis: 'y',
      animation: { duration: 220 },
      layout: { padding: { top: 22, right: 20 } },
      scales: {
        x: {
          beginAtZero: true,
          max: maxHrs,
          grid: { color: '#f1f5f9' },
          ticks: {
            callback: (val) => `${val}h`,
            color: '#64748b',
            font: { size: 11 },
          },
        },
        y: {
          grid: { display: false },
          ticks: { color: '#0f1d3f', font: { size: 12, weight: '600' } },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => {
              const row = filteredRef.current[items[0]?.dataIndex];
              return row ? `${row.emp.name} — ${row.emp.department}` : '';
            },
            label: (ctx) => {
              const row = filteredRef.current[ctx.dataIndex];
              if (!row) return '';
              const tHM = targetRef.current.targetHM;
              const worked = row.emp.isMe && row.isLive ? formatSeconds(row.liveSeconds) : formatMinutes(row.minutes);
              const statusTxt = row.done
                ? `Completed ${tHM}+ (+${formatMinutes(row.overtimeMin)} OT)`
                : row.onLeave
                  ? 'On Leave'
                  : `${formatMinutes(row.remainingMin)} left to hit ${tHM}`;
              return [`Worked: ${worked} / ${tHM} (${row.pct}%)`, `Status: ${row.badgeLabel} — ${statusTxt}`];
            },
          },
        },
      },
    }),
    [maxHrs]
  );

  return (
    <div className="card" style={{ marginBottom: compact ? 0 : 18 }}>
      <div className="card-header">
        <div>
          <div className="card-title">
            <Icon name="bar-chart-3" size={16} style={{ color: 'var(--blue-600)' }} />
            {headingTitle}
          </div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
            Shows which employees completed the <strong>{targetHM} hr ({safeTargetMin} min)</strong> daily target vs still pending or short hours.
          </div>
        </div>
        <select
          className="select"
          style={{ width: 170, padding: '5px 10px', fontSize: 12.5 }}
          value={dept}
          onChange={(e) => setDept(e.target.value)}
        >
          <option value="">All Departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', background: '#f8fafd', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {[
            ['all', `All (${counts.total})`, null],
            ['done', `Done ${targetHM}+ (${counts.done})`, 'dot-in'],
            ['not_done', `Not Done (${counts.notDone})`, 'dot-break'],
            ['leave', `On Leave (${counts.leave})`, 'dot-leave'],
          ].map(([key, label, dot]) => (
            <button key={key} type="button" className={`filter-pill ${filter === key ? 'active' : ''}`} onClick={() => setFilter(key)}>
              {dot && <span className={`dot ${dot}`} />}
              {label}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 12, color: '#475569', display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <span>Avg Worked: <strong style={{ color: '#0f1d3f' }}>{formatMinutes(counts.avgMin)}</strong></span>
          <span>Target: <strong style={{ color: '#0f1d3f' }}>{formatMinutes(safeTargetMin)}</strong></span>
        </div>
      </div>

      <div className="card-body">
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 12, color: '#475569', marginBottom: 10 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#10b981' }} /> Done {targetHM}+</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#2563eb' }} /> In Progress (Live)</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#f59e0b' }} /> Short (&lt; {targetHM})</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#94a3b8' }} /> Not Started</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#e11d48' }} /> On Leave</span>
        </div>

        {filtered.length > 0 ? (
          <ChartCanvas
            key={`shift-chart-${safeTargetMin}-${filtered.length}`}
            type="bar"
            height={Math.max(210, filtered.length * 44 + 45)}
            data={chartData}
            options={chartOptions}
            plugins={[targetLinePlugin]}
          />
        ) : (
          <div style={{ textAlign: 'center', color: '#64748b', padding: 28 }}>No employees match this filter.</div>
        )}
      </div>

      <div className="table-wrap" style={{ borderTop: '1px solid var(--border)' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Date / Punch</th>
              <th>Worked / {targetHM}</th>
              <th style={{ minWidth: 130 }}>Progress</th>
              <th>Left / OT</th>
              <th>{targetHM} Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const photo = r.emp.isMe ? myAvatarUrl : r.emp.avatarUrl;
              const workedLabel = r.emp.isMe && r.isLive ? formatSeconds(r.liveSeconds) : formatMinutes(r.minutes);
              return (
                <tr key={r.emp.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {photo ? (
                        <img src={photo} alt={r.emp.name} className="avatar avatar-sm avatar-img" />
                      ) : (
                        <div className="avatar avatar-sm">{getInitials(r.emp.name)}</div>
                      )}
                      <div>
                        <strong>{r.emp.name} {r.emp.isMe && <span style={{ color: 'var(--blue-600)' }}>(You)</span>}</strong>
                        <div style={{ fontSize: 11, color: '#64748b' }}>{r.emp.role} &bull; <code>{r.emp.code}</code></div>
                      </div>
                    </div>
                  </td>
                  <td>{r.emp.department}</td>
                  <td style={{ whiteSpace: 'nowrap', fontSize: 12 }}>
                    <div>{r.date}</div>
                    <div style={{ color: '#64748b' }}>{r.clockIn} &rarr; {r.clockOut}</div>
                  </td>
                  <td style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                    <strong>{workedLabel}</strong>
                    <span style={{ color: '#94a3b8', fontSize: 11.5 }}> / {formatMinutes(safeTargetMin)}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-track" style={{ flex: 1 }}>
                        <div className="progress-fill" style={{ width: `${r.pct}%`, background: r.barColor }} />
                      </div>
                      <span style={{ fontSize: 11.5, fontWeight: 700, minWidth: 38, textAlign: 'right' }}>{r.pct}%</span>
                    </div>
                  </td>
                  <td style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', fontSize: 12.5 }}>
                    {r.done ? (
                      <span style={{ color: '#059669', fontWeight: 700 }}>+{formatMinutes(r.overtimeMin)} OT</span>
                    ) : r.onLeave ? (
                      <span style={{ color: '#94a3b8' }}>—</span>
                    ) : (
                      <span style={{ color: '#d97706', fontWeight: 600 }}>{formatMinutes(r.remainingMin)} left</span>
                    )}
                  </td>
                  <td>
                    <span className={`badge ${r.badgeCls}`}>
                      <Icon name={r.done ? 'check-circle-2' : r.onLeave ? 'x-circle' : r.isLive ? 'clock' : 'alert-circle'} size={12} />
                      {r.badgeLabel}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
