import React from 'react';
import { formatSeconds, formatTargetHM, formatTargetHMS } from '../data/fullSeedData';
import Icon from './Icon';

const STATUS_META = {
  clocked_in: { label: 'Working Live', badge: 'b-success', stroke: '#059669' },
  on_break: { label: 'On Break', badge: 'b-warning', stroke: '#d97706' },
  clocked_out: { label: 'Checked Out', badge: 'b-info', stroke: '#2563eb' },
  not_started: { label: 'Yet to Check In', badge: 'b-neutral', stroke: '#64748b' },
};

export default function ClockWidget({
  state,
  workSec,
  breakSec,
  punchInTime,
  targetMin = 510,
  shiftLabel = 'General Shift (09:30–18:00)',
  onClockIn,
  onStartBreak,
  onEndBreak,
  onClockOut,
}) {
  const meta = STATUS_META[state] || STATUS_META.not_started;
  const targetSec = Math.max(60, Math.round(targetMin) * 60);
  const targetHM = formatTargetHM(targetMin);
  const targetHMS = formatTargetHMS(targetMin);

  const pct = Math.min(100, Math.round((workSec / targetSec) * 1000) / 10);
  const remainSec = Math.max(0, targetSec - workSec);
  const otSec = Math.max(0, workSec - targetSec);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct / 100);

  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <div className="card-body">
        <div className="clock-row">
          <div className="ring-wrap">
            <svg viewBox="0 0 168 168" width="170" height="170" aria-label={`${targetHM} hour shift progress ring`}>
              <circle cx="84" cy="84" r={radius} fill="none" stroke="#e9eef7" strokeWidth="11" />
              <circle
                cx="84"
                cy="84"
                r={radius}
                fill="none"
                stroke={meta.stroke}
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 84 84)"
                style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }}
              />
            </svg>
            <div className="ring-center">
              <div className="ring-time">{formatSeconds(workSec)}</div>
              <div className="ring-sub">of {targetHMS}</div>
              <span className={`badge ${meta.badge}`} style={{ marginTop: 6, fontSize: 10.5 }}>
                {state === 'clocked_in' && <span className="dot dot-in" />}
                {meta.label}
              </span>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <strong style={{ color: '#0f1d3f', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Icon name="clock" size={16} style={{ color: 'var(--blue-600)' }} />
                Today&apos;s Shift Timer
              </strong>
              <span className="badge b-info">{shiftLabel}</span>
              <span className="badge b-neutral">Target: {targetHM} hrs</span>
              {punchInTime && (
                <span className="badge b-success">
                  <Icon name="check-circle-2" size={12} /> In: {punchInTime}
                </span>
              )}
            </div>
            <div className="grid grid-4" style={{ gap: 10 }}>
              <div className="timer-stat">
                <div className="timer-stat-label">Worked</div>
                <div className="timer-stat-val">{formatSeconds(workSec)}</div>
              </div>
              <div className="timer-stat">
                <div className="timer-stat-label">Break Time</div>
                <div className="timer-stat-val" style={{ color: '#d97706' }}>{formatSeconds(breakSec)}</div>
              </div>
              <div className="timer-stat">
                <div className="timer-stat-label">{otSec > 0 ? 'Overtime' : 'Remaining'}</div>
                <div className="timer-stat-val" style={{ color: otSec > 0 ? '#059669' : '#2563eb' }}>
                  {otSec > 0 ? `+${formatSeconds(otSec)}` : formatSeconds(remainSec)}
                </div>
              </div>
              <div className="timer-stat">
                <div className="timer-stat-label">Progress</div>
                <div className="timer-stat-val" style={{ color: '#059669' }}>{pct}%</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 162 }}>
            {(state === 'not_started' || state === 'clocked_out') && (
              <button type="button" className="btn btn-success" onClick={onClockIn}>
                <Icon name="play" size={15} /> {state === 'clocked_out' ? 'Clock In Again' : 'Clock In'}
              </button>
            )}
            {state === 'clocked_in' && (
              <button type="button" className="btn btn-warning" onClick={onStartBreak}>
                <Icon name="coffee" size={15} /> Start Break
              </button>
            )}
            {state === 'on_break' && (
              <button type="button" className="btn btn-info" onClick={onEndBreak}>
                <Icon name="play" size={15} /> End Break
              </button>
            )}
            {(state === 'clocked_in' || state === 'on_break') && (
              <button type="button" className="btn btn-danger" onClick={onClockOut}>
                <Icon name="square" size={14} /> Clock Out
              </button>
            )}
            <div style={{ fontSize: 11, color: '#64748b', textAlign: 'center' }}>
              Target managed by Super Admin
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
