import React from 'react';
import { PERMISSION_MODULES } from '../data/fullSeedData';
import Icon from './Icon';

const PRESETS = [
  {
    label: '+ Hiring Helper',
    icon: 'user-plus',
    perms: ['recruitment.view', 'recruitment.create', 'recruitment.edit'],
  },
  {
    label: '+ Payroll Helper',
    icon: 'wallet',
    perms: ['payroll.view', 'payroll.create', 'payroll.export', 'reports.view'],
  },
  {
    label: '+ Leave & Attendance Approver',
    icon: 'check-circle-2',
    perms: ['employees.view', 'attendance.approve', 'leave.approve'],
  },
  {
    label: '+ Reports & Exports',
    icon: 'bar-chart-3',
    perms: ['reports.view', 'reports.export', 'employees.view'],
  },
];

export default function EmployeeAccessMatrix({ employee, baseRolePerms = [], onUpdateAccess }) {
  const extra = employee.extraPermissions || [];
  const revoked = employee.revokedPermissions || [];

  const isEffectiveAllowed = (slug) => {
    if (revoked.includes(slug)) return false;
    if (extra.includes(slug)) return true;
    return baseRolePerms.includes(slug);
  };

  const togglePerm = (slug) => {
    const inBase = baseRolePerms.includes(slug);
    const currentlyAllowed = isEffectiveAllowed(slug);

    let nextExtra = [...extra];
    let nextRevoked = [...revoked];

    if (currentlyAllowed) {
      // Turn OFF
      nextExtra = nextExtra.filter((x) => x !== slug);
      if (inBase && !nextRevoked.includes(slug)) nextRevoked.push(slug);
    } else {
      // Turn ON
      nextRevoked = nextRevoked.filter((x) => x !== slug);
      if (!inBase && !nextExtra.includes(slug)) nextExtra.push(slug);
    }

    onUpdateAccess(employee.id, { extraPermissions: nextExtra, revokedPermissions: nextRevoked });
  };

  const applyPreset = (perms) => {
    const nextRevoked = revoked.filter((r) => !perms.includes(r));
    const nextExtra = Array.from(
      new Set([...extra, ...perms.filter((p) => !baseRolePerms.includes(p))])
    );
    onUpdateAccess(employee.id, { extraPermissions: nextExtra, revokedPermissions: nextRevoked });
  };

  const resetDefaults = () => {
    onUpdateAccess(employee.id, { extraPermissions: [], revokedPermissions: [] });
  };

  const effectiveCount = Object.entries(PERMISSION_MODULES).reduce(
    (sum, [mod, actions]) => sum + actions.filter((a) => isEffectiveAllowed(`${mod}.${a}`)).length,
    0
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card card-body" style={{ background: '#f8fbff', borderColor: '#bfdbfe' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <strong style={{ fontSize: 14.5, color: '#0f1d3f', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Icon name="key-round" size={16} style={{ color: 'var(--blue-600)' }} />
              Individual Access Control for {employee.name}
            </strong>
            <div style={{ fontSize: 12, color: '#475569', marginTop: 2 }}>
              Grant extra tabs or block specific actions for <strong>this employee only</strong> without changing everyone else.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="badge b-info">{effectiveCount} active</span>
            {extra.length > 0 && <span className="badge b-success">+{extra.length} granted</span>}
            {revoked.length > 0 && <span className="badge b-danger">-{revoked.length} revoked</span>}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, alignItems: 'center' }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#64748b', marginRight: 4 }}>Quick Presets:</span>
          {PRESETS.map((pr) => (
            <button key={pr.label} type="button" className="btn btn-outline btn-sm" onClick={() => applyPreset(pr.perms)}>
              <Icon name={pr.icon} size={13} style={{ color: 'var(--blue-600)' }} /> {pr.label}
            </button>
          ))}
          {(extra.length > 0 || revoked.length > 0) && (
            <button type="button" className="btn btn-danger btn-sm" onClick={resetDefaults}>
              Reset to Default
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-3" style={{ gap: 14 }}>
        {Object.entries(PERMISSION_MODULES).map(([mod, actions]) => (
          <div key={mod} className="card card-body" style={{ padding: 16 }}>
            <div className="card-title" style={{ textTransform: 'capitalize', fontSize: 14, marginBottom: 10 }}>
              {mod}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {actions.map((act) => {
                const slug = `${mod}.${act}`;
                const allowed = isEffectiveAllowed(slug);
                const isGranted = extra.includes(slug);
                const isRevoked = revoked.includes(slug);
                return (
                  <label
                    key={slug}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      fontSize: 12.5,
                      padding: '4px 6px',
                      borderRadius: 7,
                      background: isGranted ? '#ecfdf5' : isRevoked ? '#fff1f2' : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                      <input type="checkbox" checked={allowed} onChange={() => togglePerm(slug)} />
                      <span style={{ textTransform: 'capitalize', fontWeight: allowed ? 600 : 400 }}>{act}</span>
                    </span>
                    {isGranted ? (
                      <span className="badge b-success" style={{ fontSize: 10, padding: '1px 6px' }}>+Custom</span>
                    ) : isRevoked ? (
                      <span className="badge b-danger" style={{ fontSize: 10, padding: '1px 6px' }}>Blocked</span>
                    ) : (
                      <code style={{ fontSize: 9.5, color: '#94a3b8' }}>{baseRolePerms.includes(slug) ? 'default' : 'off'}</code>
                    )}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
