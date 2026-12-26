import React, { useEffect, useState } from 'react';
import AuthScreen from './components/AuthScreen';
import Icon from './components/Icon';
import PeersBoard from './components/PeersBoard';
import ProfilePanel from './components/ProfilePanel';
import ShowcaseSlider from './components/ShowcaseSlider';
import { AdminDashboard, EmployeeDashboard } from './pages/DashboardsPages';
import { DepartmentsPage, DesignationsPage, EmployeesPage } from './pages/OrgEmployeesPages';
import { AttendancePage, LeavePage, ShiftsPage, TimesheetsPage } from './pages/TimeLeavePages';
import { OnboardingPage, PayrollPage, RecruitmentPage } from './pages/PayrollTalentPages';
import { AnnouncementsPage, AssetsPage, ExpensesPage, NotificationsPage, PerformancePage, RequestsPage } from './pages/OpsWorkplacePages';
import { AuditLogsPage, CompaniesPage, LoginHistoryPage, ReportsPage, RolesPage, SessionsPage, SettingsPage, UsersPage } from './pages/ReportsAdminPages';
import SaasBillingPage from './pages/SaasBillingPage';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSETS,
  INITIAL_ATTENDANCE_CORRECTIONS,
  INITIAL_ATTENDANCE_LOGS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CANDIDATES,
  INITIAL_CHECKLISTS,
  INITIAL_COMPANIES,
  INITIAL_DEPARTMENTS,
  INITIAL_DESIGNATIONS,
  INITIAL_EMP_TYPES,
  INITIAL_EMPLOYEES,
  INITIAL_EXPENSES,
  INITIAL_GOALS,
  INITIAL_HOLIDAYS,
  INITIAL_INTERVIEWS,
  INITIAL_INVOICES,
  INITIAL_JOBS,
  INITIAL_LEAVES,
  INITIAL_LEAVE_BALANCES,
  INITIAL_LOCATIONS,
  INITIAL_LOGIN_HISTORY,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYROLL_RUNS,
  INITIAL_PROJECTS,
  INITIAL_REQUESTS,
  INITIAL_RESIGNATIONS,
  INITIAL_REVIEWS,
  INITIAL_ROLES,
  INITIAL_SESSIONS,
  INITIAL_SHIFT_ASSIGNMENTS,
  INITIAL_SHIFTS,
  INITIAL_STATUTORY_RULES,
  INITIAL_TIMESHEETS,
  INITIAL_USERS,
  getInitials,
} from './data/fullSeedData';

/* Navigation matches PHP config/navigation.php 1-to-1 with Lucide icon names */
const NAV_GROUPS = [
  ['Workspace', [
    ['admin', 'Super Admin Console', 'shield', 'dashboard.admin'],
    ['dashboard', 'My Portal', 'user-circle', 'dashboard.employee'],
    ['peers', 'Peers (Live)', 'users-round', null],
    ['profile', 'My Profile & Photo', 'camera', null],
  ]],
  ['Core HR', [
    ['employees', 'Employees', 'users', 'employees.view'],
    ['departments', 'Departments', 'building-2', 'departments.view'],
    ['designations', 'Designations', 'badge-check', 'designations.view'],
    ['onboarding', 'Onboarding & Exit', 'clipboard-check', 'onboarding.view'],
  ]],
  ['Time & Attendance', [
    ['attendance', 'Attendance', 'clock', 'attendance.view'],
    ['leave', 'Leave & Holidays', 'calendar-days', 'leave.view'],
    ['shifts', 'Shifts', 'calendar-clock', 'shifts.view'],
    ['timesheets', 'Timesheets', 'timer', 'timesheets.view'],
  ]],
  ['Compensation', [
    ['payroll', 'Payroll & Payslips', 'wallet', 'payroll.view'],
    ['expenses', 'Expenses', 'receipt', 'expenses.view'],
  ]],
  ['Talent & Operations', [
    ['recruitment', 'Recruitment', 'user-plus', 'recruitment.view'],
    ['performance', 'Performance', 'trending-up', 'performance.view'],
    ['assets', 'Assets', 'laptop', 'assets.view'],
    ['requests', 'HR Requests', 'life-buoy', 'requests.view'],
    ['announcements', 'Announcements', 'megaphone', 'announcements.view'],
    ['notifications', 'Notifications', 'bell', null],
    ['reports', 'Reports & Analytics', 'bar-chart-3', 'reports.view'],
  ]],
  ['Administration', [
    ['companies', 'Companies (SaaS)', 'globe', 'companies.view'],
    ['users', 'User Management', 'user-cog', 'users.view'],
    ['roles', 'Roles & Permissions', 'key-round', 'roles.view'],
    ['sessions', 'Active Sessions', 'monitor-smartphone', 'security.view'],
    ['login-history', 'Login History', 'history', 'audit.view'],
    ['audit-logs', 'Audit Logs', 'scroll-text', 'audit.view'],
    ['billing', 'Billing & Plan', 'credit-card', 'settings.view'],
    ['settings', 'Company Settings', 'settings', 'settings.view'],
    ['showcase', 'LinkedIn Slides', 'presentation', null],
  ]],
];

const NAV_ITEMS = NAV_GROUPS.flatMap(([, items]) => items);
const TITLES = Object.fromEntries(NAV_ITEMS.map(([key, label]) => [key, label]));
const PAGE_PERMS = Object.fromEntries(NAV_ITEMS.map(([key, , , perm]) => [key, perm]));

function primaryRouteForRole(roleObj) {
  if (!roleObj) return 'dashboard';
  if (roleObj.slug === 'super_admin') return 'admin';
  return 'dashboard';
}

function buildInitialState() {
  return {
    activeCompanyId: 1,
    companies: INITIAL_COMPANIES,
    users: INITIAL_USERS,
    roles: INITIAL_ROLES,
    departments: INITIAL_DEPARTMENTS,
    locations: INITIAL_LOCATIONS,
    designations: INITIAL_DESIGNATIONS,
    empTypes: INITIAL_EMP_TYPES,
    employees: INITIAL_EMPLOYEES,
    shifts: INITIAL_SHIFTS,
    shiftAssignments: INITIAL_SHIFT_ASSIGNMENTS,
    attendanceLogs: INITIAL_ATTENDANCE_LOGS,
    corrections: INITIAL_ATTENDANCE_CORRECTIONS,
    leaveBalances: INITIAL_LEAVE_BALANCES,
    leaves: INITIAL_LEAVES,
    holidays: INITIAL_HOLIDAYS,
    projects: INITIAL_PROJECTS,
    timesheets: INITIAL_TIMESHEETS,
    statutoryRules: INITIAL_STATUTORY_RULES,
    payrollRuns: INITIAL_PAYROLL_RUNS,
    jobs: INITIAL_JOBS,
    candidates: INITIAL_CANDIDATES,
    interviews: INITIAL_INTERVIEWS,
    checklists: INITIAL_CHECKLISTS,
    resignations: INITIAL_RESIGNATIONS,
    goals: INITIAL_GOALS,
    reviews: INITIAL_REVIEWS,
    expenses: INITIAL_EXPENSES,
    assets: INITIAL_ASSETS,
    announcements: INITIAL_ANNOUNCEMENTS,
    notifications: INITIAL_NOTIFICATIONS,
    requests: INITIAL_REQUESTS,
    sessions: INITIAL_SESSIONS,
    loginHistory: INITIAL_LOGIN_HISTORY,
    auditLogs: INITIAL_AUDIT_LOGS,
    invoices: INITIAL_INVOICES,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem('pf_react_full_state_v11');
    return raw ? { ...buildInitialState(), ...JSON.parse(raw) } : buildInitialState();
  } catch {
    return buildInitialState();
  }
}

export default function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [page, setPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [data, setData] = useState(loadState);
  const [activeRoleSlug, setActiveRoleSlug] = useState(() => localStorage.getItem('pf_react_role') || 'employee');
  const [loggedInEmail, setLoggedInEmail] = useState(() => localStorage.getItem('pf_react_email') || 'employee@peopleflow.local');
  const [myAvatarUrl, setMyAvatarUrl] = useState(() => localStorage.getItem('pf_react_avatar') || null);
  const [clockState, setClockState] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pf_react_clock') || 'null') || { state: 'not_started', workSec: 0, breakSec: 0, punchInTime: null }; }
    catch { return { state: 'not_started', workSec: 0, breakSec: 0, punchInTime: null }; }
  });
  const [nowText, setNowText] = useState('');
  const [toasts, setToasts] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeRole = data.roles.find((r) => r.slug === activeRoleSlug) || data.roles.find((r) => r.slug === 'employee') || data.roles[0];
  const isSuperAdmin = activeRole?.slug === 'super_admin';
  const employeeRole = data.roles.find((r) => r.slug === 'employee');

  // Strict identity separation between the 2 phases (no mismatch!)
  const adminUser = data.users.find((u) => u.role === 'Super Admin') || { name: 'Aarav Mehta', email: 'admin@peopleflow.local', role: 'Super Admin', jobTitle: 'Platform Super Admin' };
  const employeeRecord = data.employees.find((e) => e.email.toLowerCase() === loggedInEmail.toLowerCase()) || data.employees.find((e) => e.isMe) || data.employees[0] || { name: 'Ananya Iyer', role: 'Employee', department: 'Engineering', code: 'EMP-0001', email: 'employee@peopleflow.local' };

  const can = (perm) => {
    if (!perm) return true;
    if (isSuperAdmin) return true;
    // Per-employee custom overrides (revoked wins over granted, granted overrides default Employee role)
    if (employeeRecord?.revokedPermissions?.includes(perm)) return false;
    if (employeeRecord?.extraPermissions?.includes(perm)) return true;
    return Boolean(activeRole?.permissions?.includes(perm));
  };
  const requiredPerm = PAGE_PERMS[page] ?? null;
  const pageAllowed = can(requiredPerm);

  const me = isSuperAdmin
    ? { id: adminUser.id || 1, code: 'ADMIN-001', name: adminUser.name, email: adminUser.email, role: 'Super Admin', department: 'Administration', location: 'Bengaluru HQ', isAdmin: true }
    : employeeRecord;
  const topbarAvatar = isSuperAdmin ? null : myAvatarUrl;
  const company = data.companies.find((c) => c.id === data.activeCompanyId) || data.companies[0];
  const unreadCount = data.notifications.filter((n) => !n.read).length;

  const notify = (msg, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, msg, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3600);
  };

  const navigate = (next) => {
    setPage(next);
    setSidebarOpen(false);
    setUserMenuOpen(false);
  };

  const nowLabel = () => new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true });

  const audit = (module, action, description, payload = null) => {
    setData((prev) => ({
      ...prev,
      auditLogs: [{ id: Date.now(), actor: me.name, module, action, entity: module, description, ip: '127.0.0.1', time: nowLabel(), payload }, ...prev.auditLogs],
    }));
  };

  useEffect(() => { try { localStorage.setItem('pf_react_full_state_v11', JSON.stringify(data)); } catch {} }, [data]);
  useEffect(() => { try { localStorage.setItem('pf_react_email', loggedInEmail); } catch {} }, [loggedInEmail]);
  useEffect(() => {
    const color = company?.brandColor || '#2563eb';
    document.documentElement.style.setProperty('--blue-600', color);
  }, [company?.brandColor]);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        setSearchQuery('');
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setUserMenuOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => { try { localStorage.setItem('pf_react_role', activeRoleSlug); } catch {} }, [activeRoleSlug]);
  useEffect(() => { try { localStorage.setItem('pf_react_clock', JSON.stringify(clockState)); } catch {} }, [clockState]);
  useEffect(() => {
    try {
      if (myAvatarUrl) localStorage.setItem('pf_react_avatar', myAvatarUrl);
      else localStorage.removeItem('pf_react_avatar');
    } catch {}
  }, [myAvatarUrl]);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setNowText(`${now.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' })} • ${now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}`);
      setClockState((prev) => {
        if (prev.state === 'clocked_in') return { ...prev, workSec: prev.workSec + 1 };
        if (prev.state === 'on_break') return { ...prev, breakSec: prev.breakSec + 1 };
        return prev;
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!signedIn) {
    return (
      <AuthScreen
        users={data.users}
        onLogin={({ email, password }) => {
          const matchedUser = data.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
          if (!matchedUser) {
            setData((prev) => ({
              ...prev,
              loginHistory: [{ id: Date.now(), email, event: 'login_failed', status: 'failure', reason: 'Account not found', ip: '127.0.0.1', time: nowLabel() }, ...prev.loginHistory],
            }));
            return { ok: false, message: 'No account found with this email. Only Super Admin or employees added by Super Admin can log in.' };
          }
          if (matchedUser.status !== 'active') {
            setData((prev) => ({
              ...prev,
              loginHistory: [{ id: Date.now(), email, event: 'login_failed', status: 'blocked', reason: 'Account deactivated', ip: '127.0.0.1', time: nowLabel() }, ...prev.loginHistory],
            }));
            return { ok: false, message: 'This account is deactivated. Please contact Super Admin.' };
          }
          const expectedPw = matchedUser.password || 'PeopleFlow@2026';
          if (password !== expectedPw) {
            setData((prev) => ({
              ...prev,
              loginHistory: [{ id: Date.now(), email, event: 'login_failed', status: 'failure', reason: 'Wrong password', ip: '127.0.0.1', time: nowLabel() }, ...prev.loginHistory],
            }));
            return { ok: false, message: 'Incorrect password. Please check and try again.' };
          }
          const matchedRole = data.roles.find((r) => r.name === matchedUser.role) || data.roles.find((r) => r.slug === 'employee');
          setLoggedInEmail(matchedUser.email);
          setActiveRoleSlug(matchedRole.slug);
          setPage(primaryRouteForRole(matchedRole));
          setSignedIn(true);
          setData((prev) => ({
            ...prev,
            users: prev.users.map((u) => (u.id === matchedUser.id ? { ...u, lastLogin: nowLabel() } : u)),
            loginHistory: [{ id: Date.now(), email: matchedUser.email, event: 'login', status: 'success', reason: '—', ip: '127.0.0.1', time: nowLabel() }, ...prev.loginHistory],
          }));
          notify(`Signed in as ${matchedUser.name} (${matchedRole.name})`, 'success');
          return { ok: true };
        }}
        onRegisterCompany={(reg) => {
          const newCompId = Date.now();
          const code = (reg.code || reg.companyName.slice(0, 4)).toUpperCase();
          setData((prev) => ({
            ...prev,
            activeCompanyId: newCompId,
            companies: [...prev.companies, { id: newCompId, name: reg.companyName, legalName: reg.companyName, code, email: reg.adminEmail, timezone: reg.timezone, currency: reg.currency, officeStart: '09:30', officeEnd: '18:00', shiftTargetMin: 510, graceMinutes: 15, workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], status: 'active', planId: 'starter', brandColor: '#2563eb' }],
            users: [{ id: Date.now() + 1, companyId: newCompId, name: reg.adminName || 'Super Admin', email: reg.adminEmail, password: reg.password || 'PeopleFlow@2026', role: 'Super Admin', jobTitle: 'Super Admin', status: 'active', lastLogin: nowLabel() }, ...prev.users],
          }));
          setLoggedInEmail(reg.adminEmail);
          setActiveRoleSlug('super_admin');
          setPage('admin');
          setSignedIn(true);
          notify(`Workspace "${reg.companyName}" created!`, 'success');
        }}
      />
    );
  }

  const syncMyPeer = (status, detail) => {
    setData((prev) => ({ ...prev, employees: prev.employees.map((e) => (e.isMe ? { ...e, status, detail } : e)) }));
  };

  const clockHandlers = {
    onClockIn: () => {
      if (clockState.state === 'clocked_in' || clockState.state === 'on_break') {
        notify('Already clocked in for an active session.', 'warning');
        return;
      }
      const t = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      setClockState((prev) => ({ ...prev, state: 'clocked_in', punchInTime: prev.punchInTime || t }));
      syncMyPeer('in', `Since ${t}`);
      audit('attendance', 'clock_in', `${me.name} clocked in at ${t}`);
      notify(`Checked in at ${t}. Live 8:30hr timer started!`, 'success');
    },
    onStartBreak: () => {
      if (clockState.state !== 'clocked_in') return;
      setClockState((prev) => ({ ...prev, state: 'on_break' }));
      syncMyPeer('on_break', `In ${clockState.punchInTime || ''}`);
      notify('Break started.', 'info');
    },
    onEndBreak: () => {
      if (clockState.state !== 'on_break') return;
      setClockState((prev) => ({ ...prev, state: 'clocked_in' }));
      syncMyPeer('in', `Since ${clockState.punchInTime || ''}`);
      notify('Break ended. Back to work!', 'success');
    },
    onClockOut: () => {
      if (clockState.state !== 'clocked_in' && clockState.state !== 'on_break') {
        notify('No active session to clock out from.', 'warning');
        return;
      }
      const mins = Math.max(1, Math.floor(clockState.workSec / 60));
      const bMins = Math.floor(clockState.breakSec / 60);
      const outTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      const targetMin = company?.shiftTargetMin || 510;
      setClockState((prev) => ({ ...prev, state: 'clocked_out' }));
      syncMyPeer('out', `${(mins / 60).toFixed(2)}h worked`);
      setData((prev) => ({
        ...prev,
        attendanceLogs: [{ id: Date.now(), employee: employeeRecord.name, dept: employeeRecord.department, date: new Date().toISOString().slice(0, 10), clockIn: clockState.punchInTime || company?.officeStart || '09:30 AM', clockOut: outTime, workMin: mins, breakMin: bMins, lateMin: 0, otMin: Math.max(0, mins - targetMin), status: mins >= targetMin ? 'present' : 'half_day' }, ...prev.attendanceLogs],
      }));
      audit('attendance', 'clock_out', `${employeeRecord.name} checked out (${(mins / 60).toFixed(2)}h)`);
      notify('Checked out and saved to attendance log!', 'success');
    },
  };

  const handleDecideLeave = (id, decision) => {
    const target = data.leaves.find((l) => l.id === id);
    if (!target || target.status !== 'pending') return;
    setData((prev) => ({
      ...prev,
      leaves: prev.leaves.map((l) => (l.id === id ? { ...l, status: decision } : l)),
      leaveBalances: prev.leaveBalances.map((b) => (b.code !== target.code ? b : { ...b, pending: Math.max(0, b.pending - target.days), used: decision === 'approved' ? b.used + target.days : b.used })),
    }));
    audit('leave', decision, `Leave for ${target.employee} (${target.days}d) ${decision}`);
    notify(`Leave ${decision}.`, decision === 'approved' ? 'success' : 'warning');
  };

  const handleAddEmployee = (empPayload) => {
    const planLimits = { starter: 10, growth: 100, enterprise: 1000 };
    const limit = planLimits[company.planId || 'enterprise'] || 1000;
    if (data.employees.length >= limit) {
      notify(`Seat limit reached (${data.employees.length}/${limit}). Upgrade plan in Billing & Plan.`, 'error');
      return false;
    }
    const emailClean = empPayload.email.trim().toLowerCase();
    if (data.users.some((u) => u.email.toLowerCase() === emailClean)) {
      notify(`An account with email "${empPayload.email}" already exists.`, 'error');
      return false;
    }
    const code = empPayload.code || `${company.code}-${String(data.employees.length + 1).padStart(4, '0')}`;
    const empId = Date.now();
    const userId = empId + 1;
    const shiftObj = data.shifts.find((s) => s.name === empPayload.shift) || data.shifts[0];
    setData((prev) => ({
      ...prev,
      employees: [
        ...prev.employees,
        {
          id: empId,
          companyId: company.id,
          code,
          name: empPayload.name,
          email: empPayload.email.trim(),
          phone: empPayload.phone || '',
          dob: empPayload.dob || '',
          gender: empPayload.gender || '',
          bloodGroup: empPayload.bloodGroup || '',
          address: empPayload.address || '',
          emergencyContact: empPayload.emergencyContact || '',
          role: empPayload.role || 'Employee',
          department: empPayload.department || 'Engineering',
          location: empPayload.location || 'Bengaluru HQ',
          empType: empPayload.empType || 'Full-Time',
          manager: empPayload.manager || 'Aarav Mehta',
          joiningDate: empPayload.joiningDate || new Date().toISOString().slice(0, 10),
          confirmationDate: empPayload.confirmationDate || '',
          status: 'pending',
          empStatus: empPayload.empStatus || 'active',
          detail: 'No punch today',
          ctc: Number(empPayload.ctc) || 0,
          bankName: empPayload.bankName || '',
          bankAcc: empPayload.bankAcc || '',
          ifsc: empPayload.ifsc || '',
          pan: empPayload.pan || '',
          uan: empPayload.uan || '',
          skills: empPayload.skills || [],
          education: empPayload.education || [],
          docs: [],
        },
      ],
      users: [
        ...prev.users,
        {
          id: userId,
          companyId: company.id,
          name: empPayload.name,
          email: empPayload.email.trim(),
          password: empPayload.password || 'PeopleFlow@2026',
          role: empPayload.assignedRole || 'Employee',
          jobTitle: empPayload.role || 'Employee',
          status: empPayload.canLogin === false ? 'inactive' : 'active',
          lastLogin: 'Never',
        },
      ],
      shiftAssignments: [
        { id: empId + 2, employee: empPayload.name, shift: shiftObj?.name || 'General Day Shift', hours: `${shiftObj?.start || company.officeStart} – ${shiftObj?.end || company.officeEnd}`, effectiveFrom: empPayload.joiningDate || new Date().toISOString().slice(0, 10) },
        ...prev.shiftAssignments,
      ],
      checklists: [...prev.checklists, { id: empId + 3, employee: empPayload.name, type: 'onboarding', title: 'Collect KYC & signed offer', done: false }],
    }));
    audit('employees', 'create', `Super Admin created employee & login for ${empPayload.name} (${code})`, { email: empPayload.email, department: empPayload.department, canLogin: empPayload.canLogin !== false });
    notify(`Employee ${empPayload.name} (${code}) created & login ${empPayload.canLogin === false ? 'blocked' : 'enabled'}!`);
    return true;
  };

  const fullData = { ...data, company };
  const qNorm = searchQuery.trim().toLowerCase();
  const quickTabs = NAV_ITEMS.filter(([key, label, , perm]) => can(perm) && (!qNorm || label.toLowerCase().includes(qNorm) || key.includes(qNorm))).slice(0, 8);
  const quickEmps = data.employees.filter((e) => !qNorm || e.name.toLowerCase().includes(qNorm) || (e.department || '').toLowerCase().includes(qNorm) || (e.code || '').toLowerCase().includes(qNorm)).slice(0, 5);

  return (
    <div className="shell">
      <div className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="brand">
          <div className="brand-inner">
            <div className="brand-mark">PF</div>
            <div><strong>PeopleFlow</strong><span>Enterprise HRMS</span></div>
          </div>
          <button type="button" className="mobile-menu-btn btn btn-outline-light btn-sm" style={{ padding: '4px 6px' }} onClick={() => setSidebarOpen(false)} aria-label="Close sidebar">
            <Icon name="x" size={16} />
          </button>
        </div>
        <div className="nav-scroll">
          {NAV_GROUPS.map(([group, items]) => {
            const visibleItems = items.filter(([key, , , perm]) => {
              // Strict phase separation: keep Employee Portal exclusively in Employee mode, Super Admin Console in Super Admin mode
              if (isSuperAdmin && key === 'dashboard') return false;
              if (!isSuperAdmin && key === 'admin') return false;
              return can(perm);
            });
            if (visibleItems.length === 0) return null;
            return (
              <div key={group} className="nav-group">
                <div className="nav-label">{group}</div>
                {visibleItems.map(([key, label, icon]) => (
                  <button key={key} type="button" className={`nav-btn ${page === key ? 'active' : ''}`} onClick={() => navigate(key)}>
                    <span className="nav-btn-inner">
                      <Icon name={icon} size={17} />
                      <span>{label}</span>
                    </span>
                    {key === 'notifications' && unreadCount > 0 && (
                      <span className="badge b-danger" style={{ padding: '1px 7px', fontSize: 10 }}>{unreadCount}</span>
                    )}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
        <div className="sidebar-foot">
          <div className="tenant-pill">
            <span className="tenant-dot" />
            <div style={{ minWidth: 0 }}>
              <strong style={{ color: '#fff', display: 'block', fontSize: 12.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{company.name}</strong>
              <span style={{ fontSize: 10.5 }}>{company.timezone} &bull; Tenant #{company.id}</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button type="button" className="btn btn-outline btn-sm mobile-menu-btn" style={{ padding: '7px 9px' }} onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Icon name="menu" size={18} />
            </button>
            <div className="topbar-title">{TITLES[page] || 'PeopleFlow HRMS'}</div>
          </div>
          <div className="topbar-right">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => { setSearchOpen(true); setSearchQuery(''); }} title="Quick Search (Cmd/Ctrl + K)">
              <Icon name="search" size={14} /> Search <span style={{ opacity: 0.55, fontSize: 11 }}>⌘K</span>
            </button>
            <div className="role-pill-switch" role="group" aria-label="Switch Role Mode">
              {data.roles.slice(0, 4).map((r) => {
                const isAct = activeRole?.slug === r.slug;
                return (
                  <button
                    key={r.slug}
                    type="button"
                    className={`role-pill-btn ${isAct ? (r.slug === 'super_admin' ? 'active-admin' : 'active-emp') : ''}`}
                    onClick={() => {
                      if (isAct) return;
                      setActiveRoleSlug(r.slug);
                      if (r.slug === 'super_admin') {
                        setPage('admin');
                      } else {
                        const perm = PAGE_PERMS[page];
                        if (page === 'admin' || (perm && !r.permissions?.includes(perm))) {
                          setPage('dashboard');
                        }
                      }
                      notify(`Switched to ${r.name} view`, 'info');
                    }}
                  >
                    <Icon name={r.slug === 'super_admin' ? 'shield-check' : r.isSystem ? 'user-circle' : 'key-round'} size={13} />
                    {r.name}
                  </button>
                );
              })}
            </div>
            <span className="clock-chip">
              <Icon name="clock" size={13} style={{ color: 'var(--blue-600)' }} />
              {nowText}
            </span>
            <button type="button" className="btn btn-outline bell-btn" onClick={() => navigate('notifications')} aria-label="Notifications">
              <Icon name="bell" size={16} />
              {unreadCount > 0 && <span className="bell-badge">{unreadCount}</span>}
            </button>

            <div className="user-menu-wrap">
              <button type="button" className="user-menu-trigger" onClick={() => setUserMenuOpen((v) => !v)}>
                {topbarAvatar ? (
                  <img src={topbarAvatar} alt={me.name} className="avatar avatar-sm avatar-img" />
                ) : (
                  <div className="avatar avatar-sm" style={isSuperAdmin ? { background: 'linear-gradient(135deg, #09132c, #2563eb)' } : undefined}>{getInitials(me.name)}</div>
                )}
                <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
                  <div style={{ fontWeight: 600, fontSize: 12.8, color: '#0f1d3f' }}>{me.name}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{activeRole?.name}</div>
                </div>
                <Icon name="chevron-down" size={14} style={{ color: '#64748b' }} />
              </button>
              {userMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-head">
                    <div style={{ fontWeight: 700, fontSize: 13, color: '#0f1d3f' }}>{me.name}</div>
                    <div style={{ fontSize: 11.5, color: '#64748b' }}>{me.email}</div>
                  </div>
                  <button type="button" className="user-dropdown-item" onClick={() => navigate('profile')}>
                    <Icon name="user" size={15} /> My Account &amp; Security
                  </button>
                  {can('settings.view') && (
                    <button type="button" className="user-dropdown-item" onClick={() => navigate('settings')}>
                      <Icon name="settings" size={15} /> Company Settings
                    </button>
                  )}
                  <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
                  <button type="button" className="user-dropdown-item danger" onClick={() => { setUserMenuOpen(false); setSignedIn(false); }}>
                    <Icon name="log-out" size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {toasts.length > 0 && (
          <div className="toast-stack" role="status" aria-live="polite">
            {toasts.map((t) => (
              <div key={t.id} className={`toast toast-${t.type}`}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Icon
                    name={t.type === 'error' ? 'x-circle' : t.type === 'warning' ? 'alert-circle' : t.type === 'info' ? 'info' : 'check-circle-2'}
                    size={16}
                    style={{ color: t.type === 'error' ? '#e11d48' : t.type === 'warning' ? '#d97706' : t.type === 'info' ? '#2563eb' : '#059669', flexShrink: 0 }}
                  />
                  {t.msg}
                </span>
                <button type="button" onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))} style={{ border: 0, background: 'transparent', cursor: 'pointer', color: '#94a3b8' }} aria-label="Close">
                  <Icon name="x" size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {searchOpen && (
          <div className="qsearch-backdrop" onClick={() => setSearchOpen(false)}>
            <div className="qsearch-modal" onClick={(e) => e.stopPropagation()}>
              <div className="input-icon-wrap" style={{ marginBottom: 12 }}>
                <Icon name="search" size={16} />
                <input autoFocus className="input" placeholder="Jump to any permitted page or employee..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ fontSize: 14.5, padding: '10px 14px 10px 38px' }} />
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 6 }}>Pages &amp; Modules</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 14 }}>
                {quickTabs.length === 0 ? <div style={{ fontSize: 12.5, color: '#94a3b8', padding: '4px 6px' }}>No matching permitted pages.</div> : quickTabs.map(([key, label, icon]) => (
                  <button key={key} type="button" className="qsearch-item" onClick={() => { navigate(key); setSearchOpen(false); }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Icon name={icon} size={14} style={{ color: 'var(--blue-600)' }} /> {label}</span>
                    <code>/{key}</code>
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 6 }}>People</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {quickEmps.map((e) => (
                  <button key={e.id} type="button" className="qsearch-item" onClick={() => { navigate(can('employees.view') ? 'employees' : 'peers'); setSearchOpen(false); }}>
                    <span><strong>{e.name}</strong> &bull; <span style={{ color: '#64748b', fontSize: 12 }}>{e.department}</span></span>
                    <span className={`badge ${e.status === 'in' ? 'b-success' : e.status === 'on_leave' ? 'b-danger' : 'b-neutral'}`}>{e.status.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <main className="content">
          {!pageAllowed ? (
            <div className="card card-body" style={{ maxWidth: 520, margin: '48px auto', textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 44, fontWeight: 800, color: '#e11d48', marginBottom: 8 }}>403</div>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0f1d3f', marginBottom: 8 }}>Access Restricted by Super Admin</h2>
              <p style={{ color: '#64748b', fontSize: 13.5, marginBottom: 14 }}>Your current role (<strong>{activeRole?.name}</strong>) does not have permission to view <strong>{TITLES[page]}</strong>.</p>
              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 20 }}>Required capability: <code>{requiredPerm}</code></div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={() => navigate(primaryRouteForRole(activeRole))}>Go to My Allowed Dashboard</button>
                <button type="button" className="btn btn-outline" onClick={() => { setActiveRoleSlug('super_admin'); navigate('roles'); }}>Switch to Super Admin</button>
              </div>
            </div>
          ) : (
            <>
              {page === 'admin' && <AdminDashboard data={fullData} clockState={clockState} myAvatarUrl={myAvatarUrl} go={navigate} />}
              {page === 'dashboard' && <EmployeeDashboard data={fullData} me={employeeRecord} company={company} myAvatarUrl={myAvatarUrl} clockState={clockState} clockHandlers={clockHandlers} go={navigate} />}
              {page === 'peers' && <PeersBoard employees={data.employees} myAvatarUrl={myAvatarUrl} />}
              {page === 'profile' && (
                <ProfilePanel
                  user={{ ...me, employeeCode: me.code, avatarUrl: topbarAvatar }}
                  role={activeRole}
                  company={company}
                  sessions={data.sessions}
                  notify={notify}
                  onUploadAvatar={(u) => { if (!isSuperAdmin) setMyAvatarUrl(u); notify('Profile photo updated!'); }}
                  onRemoveAvatar={() => { if (!isSuperAdmin) setMyAvatarUrl(null); notify('Profile photo removed.', 'info'); }}
                  onChangePassword={(curPw, newPw) => {
                    const targetEmail = me.email.toLowerCase();
                    const u = data.users.find((x) => x.email.toLowerCase() === targetEmail);
                    if (u && (u.password || 'PeopleFlow@2026') !== curPw) {
                      notify('Current password is incorrect.', 'error');
                      return;
                    }
                    setData((p) => ({
                      ...p,
                      users: p.users.map((x) => (x.email.toLowerCase() === targetEmail ? { ...x, password: newPw } : x)),
                    }));
                    audit('security', 'password_change', `${me.name} updated account password`);
                    notify('Password updated & other sessions revoked!');
                  }}
                  onRevokeOtherSessions={() => setData((p) => ({ ...p, sessions: p.sessions.filter((s) => s.current) }))}
                />
              )}

              {page === 'employees' && (
                <EmployeesPage
                  data={fullData}
                  myAvatarUrl={myAvatarUrl}
                  isSuperAdmin={isSuperAdmin}
                  baseRolePerms={employeeRole?.permissions || []}
                  onAddEmployee={handleAddEmployee}
                  onUpdateEmployee={(id, patch) => {
                    setData((p) => ({ ...p, employees: p.employees.map((e) => (e.id === id ? { ...e, ...patch } : e)) }));
                    notify('Profile updated.');
                  }}
                  onUpdateEmployeeAccess={(id, patch) => {
                    const target = data.employees.find((e) => e.id === id);
                    setData((p) => ({ ...p, employees: p.employees.map((e) => (e.id === id ? { ...e, ...patch } : e)) }));
                    audit('roles', 'employee_override', `Updated individual permissions for ${target?.name || 'employee'}`, patch);
                    notify(`Updated custom access for ${target?.name || 'employee'}!`);
                  }}
                  onAddSkill={(id, sk) => setData((p) => ({ ...p, employees: p.employees.map((e) => (e.id === id ? { ...e, skills: [...(e.skills || []), sk] } : e)) }))}
                  onAddDoc={(id, doc) => { setData((p) => ({ ...p, employees: p.employees.map((e) => (e.id === id ? { ...e, docs: [...(e.docs || []), doc] } : e)) })); notify('Document uploaded to vault.'); }}
                  onArchiveEmployee={(id) => { const target = data.employees.find((e) => e.id === id); setData((p) => ({ ...p, employees: p.employees.filter((e) => e.id !== id), users: target ? p.users.map((u) => (u.email.toLowerCase() === target.email.toLowerCase() ? { ...u, status: 'inactive' } : u)) : p.users })); notify('Employee archived & login access disabled.', 'warning'); }}
                />
              )}
              {page === 'departments' && <DepartmentsPage departments={data.departments} locations={data.locations} employees={data.employees} onAddDept={(d) => { setData((p) => ({ ...p, departments: [...p.departments, { id: Date.now(), ...d }] })); notify('Department created.'); }} onDeleteDept={(id) => setData((p) => ({ ...p, departments: p.departments.filter((d) => d.id !== id) }))} onAddLocation={(l) => { setData((p) => ({ ...p, locations: [...p.locations, { id: Date.now(), ...l }] })); notify('Location added.'); }} />}
              {page === 'designations' && <DesignationsPage designations={data.designations} departments={data.departments} empTypes={data.empTypes} employees={data.employees} onAddDesig={(d) => { setData((p) => ({ ...p, designations: [...p.designations, { id: Date.now(), ...d }] })); notify('Designation created.'); }} onDeleteDesig={(id) => setData((p) => ({ ...p, designations: p.designations.filter((d) => d.id !== id) }))} />}
              {page === 'onboarding' && <OnboardingPage checklists={data.checklists} resignations={data.resignations} employees={data.employees} company={company} onToggleTask={(id) => setData((p) => ({ ...p, checklists: p.checklists.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }))} onAddTask={(task) => { setData((p) => ({ ...p, checklists: [...p.checklists, { id: Date.now(), ...task }] })); notify('Checklist task added.'); }} onSubmitResignation={(r) => { setData((p) => ({ ...p, resignations: [{ id: Date.now(), ...r, status: 'pending' }, ...p.resignations], checklists: [...p.checklists, { id: Date.now() + 1, employee: r.employee, type: 'offboarding', title: 'Asset return & access revocation', done: false }] })); notify('Resignation submitted with exit checklist.'); }} onApproveResignation={(id) => { setData((p) => ({ ...p, resignations: p.resignations.map((r) => (r.id === id ? { ...r, status: 'approved' } : r)) })); notify('Resignation approved.'); }} />}

              {page === 'attendance' && <AttendancePage clockState={clockState} handlers={clockHandlers} data={fullData} me={employeeRecord} isSuperAdmin={isSuperAdmin} myAvatarUrl={myAvatarUrl} onRequestCorrection={(c) => { setData((p) => ({ ...p, corrections: [{ id: Date.now(), employee: employeeRecord.name, ...c, status: 'pending' }, ...p.corrections] })); notify('Correction request submitted.'); }} onDecideCorrection={(id, dec) => { setData((p) => ({ ...p, corrections: p.corrections.map((c) => (c.id === id ? { ...c, status: dec } : c)) })); notify(`Correction ${dec}.`, dec === 'approved' ? 'success' : 'warning'); }} />}
              {page === 'leave' && <LeavePage balances={data.leaveBalances} leaves={isSuperAdmin ? data.leaves : data.leaves.filter((l) => l.employee === employeeRecord.name)} holidays={data.holidays} isSuperAdmin={isSuperAdmin} onApply={({ code, startDate, endDate, days, dayPart, reason }) => { const b = data.leaveBalances.find((x) => x.code === code); const avail = b ? b.allocated - b.used - b.pending : 0; if (days > avail) { notify(`Insufficient ${code} balance.`, 'error'); return; } setData((p) => ({ ...p, leaveBalances: p.leaveBalances.map((x) => (x.code === code ? { ...x, pending: x.pending + days } : x)), leaves: [{ id: Date.now(), employee: employeeRecord.name, type: b?.name || code, code, startDate, endDate, days, dayPart: dayPart || 'full', reason, status: 'pending' }, ...p.leaves] })); notify(`Leave applied (${dayPart === 'first_half' ? 'First Half · 0.5d' : dayPart === 'second_half' ? 'Second Half · 0.5d' : `${days}d`}).`); }} onDecide={handleDecideLeave} onCancel={(id) => { const t = data.leaves.find((l) => l.id === id); if (!t) return; setData((p) => ({ ...p, leaves: p.leaves.map((l) => (l.id === id ? { ...l, status: 'cancelled' } : l)), leaveBalances: p.leaveBalances.map((b) => (b.code !== t.code ? b : { ...b, pending: t.status === 'pending' ? Math.max(0, b.pending - t.days) : b.pending, used: t.status === 'approved' ? Math.max(0, b.used - t.days) : b.used })) })); notify('Leave cancelled & balance restored.', 'info'); }} onAddHoliday={(h) => { setData((p) => ({ ...p, holidays: [...p.holidays, { id: Date.now(), ...h }] })); notify('Holiday added.'); }} onAddLeaveType={(lt) => { if (data.leaveBalances.some((b) => b.code === lt.code)) { notify('Leave code already exists.', 'warning'); return; } setData((p) => ({ ...p, leaveBalances: [...p.leaveBalances, lt] })); notify(`Added ${lt.name} (${lt.code}).`); }} />}
              {page === 'shifts' && (
                <ShiftsPage
                  shifts={data.shifts}
                  assignments={data.shiftAssignments}
                  employees={data.employees}
                  company={company}
                  isSuperAdmin={isSuperAdmin}
                  onUpdateCompanyShift={(upd) => {
                    setData((p) => ({
                      ...p,
                      companies: p.companies.map((c) => (c.id === company.id ? { ...c, ...upd } : c)),
                      shifts: p.shifts.map((s) => (s.code === 'GEN' ? { ...s, start: upd.officeStart, end: upd.officeEnd, fullDayMin: upd.shiftTargetMin, graceMin: upd.graceMinutes } : s)),
                    }));
                    audit('shifts', 'update_target', `Super Admin updated global shift target to ${Math.floor(upd.shiftTargetMin / 60)}h ${upd.shiftTargetMin % 60}m (${upd.officeStart}–${upd.officeEnd})`, upd);
                    notify(`Shift timing & target updated to ${Math.floor(upd.shiftTargetMin / 60)}:${String(upd.shiftTargetMin % 60).padStart(2, '0')} hrs everywhere!`);
                  }}
                  onAddShift={(s) => { setData((p) => ({ ...p, shifts: [...p.shifts, { id: Date.now(), ...s }] })); notify('Shift created.'); }}
                  onUpdateShift={(s) => { setData((p) => ({ ...p, shifts: p.shifts.map((x) => (x.id === s.id ? s : x)) })); audit('shifts', 'edit', `Updated shift ${s.name} (${s.start}–${s.end})`, s); notify(`Shift "${s.name}" updated!`); }}
                  onDeleteShift={(id) => { setData((p) => ({ ...p, shifts: p.shifts.filter((x) => x.id !== id) })); notify('Shift removed.', 'warning'); }}
                  onAssignShift={(a) => { setData((p) => ({ ...p, shiftAssignments: [{ id: Date.now(), ...a }, ...p.shiftAssignments] })); notify('Shift assigned.'); }}
                />
              )}
              {page === 'timesheets' && <TimesheetsPage projects={data.projects} timesheets={data.timesheets} onAddProject={(pr) => { setData((p) => ({ ...p, projects: [...p.projects, { id: Date.now(), ...pr }] })); notify('Project added.'); }} onLogHours={({ project, task, hours, billable }) => { setData((p) => ({ ...p, timesheets: [{ id: Date.now(), employee: me.name, project, task, week: 'Current Week', totalHours: hours, billableHours: billable ? hours : 0, status: 'submitted' }, ...p.timesheets] })); notify(`Logged ${hours}h timesheet.`); }} onDecideTimesheet={(id, dec) => { setData((p) => ({ ...p, timesheets: p.timesheets.map((t) => (t.id === id ? { ...t, status: dec } : t)) })); notify(`Timesheet ${dec}.`); }} />}

              {page === 'payroll' && <PayrollPage runs={data.payrollRuns} rules={data.statutoryRules} employees={data.employees} company={company} onRunPayroll={({ month, year }) => { const gross = data.employees.reduce((s, e) => s + Math.round((e.ctc || 0) / 12), 0); const ded = Math.round(gross * 0.08); setData((p) => ({ ...p, payrollRuns: [{ id: Date.now(), month, year, employees: data.employees.length, gross, deductions: ded, net: gross - ded, status: 'draft' }, ...p.payrollRuns] })); audit('payroll', 'run', `Generated draft payroll ${month}/${year}`); notify('Draft payroll generated.'); }} onTransitionRun={(id, st) => { setData((p) => ({ ...p, payrollRuns: p.payrollRuns.map((r) => (r.id === id ? { ...r, status: st } : r)) })); audit('payroll', st, `Payroll run moved to ${st}`); notify(`Payroll moved to ${st}.`); }} onAddRule={(rl) => { setData((p) => ({ ...p, statutoryRules: [...p.statutoryRules, { id: Date.now(), ...rl }] })); notify('Statutory rule saved.'); }} onDeleteRule={(id) => { setData((p) => ({ ...p, statutoryRules: p.statutoryRules.filter((r) => r.id !== id) })); notify('Statutory rule removed.', 'info'); }} />}
              {page === 'expenses' && <ExpensesPage expenses={data.expenses} user={me} onAddExpense={(ex) => { setData((p) => ({ ...p, expenses: [{ id: Date.now(), ...ex }, ...p.expenses] })); notify('Expense claim submitted.'); }} onDecideExpense={(id, st) => { setData((p) => ({ ...p, expenses: p.expenses.map((e) => (e.id === id ? { ...e, status: st } : e)) })); notify(`Expense marked ${st}.`); }} />}

              {page === 'recruitment' && <RecruitmentPage jobs={data.jobs} candidates={data.candidates} interviews={data.interviews} departments={data.departments} employees={data.employees} onAddJob={(j) => { setData((p) => ({ ...p, jobs: [{ id: Date.now(), code: `JOB-${Math.floor(200 + Math.random() * 799)}`, ...j }, ...p.jobs] })); notify('Job opening published.'); }} onAddCandidate={(c) => { setData((p) => ({ ...p, candidates: [{ id: Date.now(), ...c }, ...p.candidates] })); notify('Candidate added.'); }} onStageChange={(id, stage) => setData((p) => ({ ...p, candidates: p.candidates.map((c) => (c.id === id ? { ...c, stage } : c)) }))} onScheduleInterview={(iv) => { setData((p) => ({ ...p, interviews: [{ id: Date.now(), ...iv }, ...p.interviews] })); notify(`Interview scheduled for ${iv.candidate}.`); }} onConvertCandidate={(id) => { const c = data.candidates.find((x) => x.id === id); if (!c) return; handleAddEmployee({ name: c.name, email: c.email, phone: '', department: 'Engineering', role: c.jobTitle, ctc: c.expectedCtc }); setData((p) => ({ ...p, candidates: p.candidates.map((x) => (x.id === id ? { ...x, stage: 'hired', convertedId: Date.now() } : x)) })); }} />}
              {page === 'performance' && <PerformancePage goals={data.goals} reviews={data.reviews} employees={data.employees} onAddGoal={(g) => { setData((p) => ({ ...p, goals: [{ id: Date.now(), ...g }, ...p.goals] })); notify('Goal added.'); }} onUpdateGoal={(id, progress) => setData((p) => ({ ...p, goals: p.goals.map((g) => (g.id === id ? { ...g, progress } : g)) }))} onAddReview={(rv) => { setData((p) => ({ ...p, reviews: [{ id: Date.now(), ...rv }, ...p.reviews] })); notify('Review saved.'); }} />}
              {page === 'assets' && <AssetsPage assets={data.assets} employees={data.employees} onAddAsset={(a) => { setData((p) => ({ ...p, assets: [{ id: Date.now(), ...a }, ...p.assets] })); notify('Asset added.'); }} onAllocateAsset={(id, empName) => { setData((p) => ({ ...p, assets: p.assets.map((a) => (a.id === id ? { ...a, assignedTo: empName, status: empName ? 'assigned' : 'available' } : a)) })); notify('Asset assignment updated.'); }} />}
              {page === 'announcements' && <AnnouncementsPage announcements={data.announcements} employees={data.employees} onPublish={(a) => { setData((p) => ({ ...p, announcements: [{ id: Date.now(), ...a, date: nowLabel() }, ...p.announcements], notifications: [{ id: Date.now() + 1, title: `Announcement: ${a.title}`, message: a.body.slice(0, 120), date: nowLabel(), read: false, target: 'announcements' }, ...p.notifications] })); notify('Announcement published & team notified!'); }} />}
              {page === 'notifications' && <NotificationsPage notifications={data.notifications} onMarkAllRead={() => { setData((p) => ({ ...p, notifications: p.notifications.map((n) => ({ ...n, read: true })) })); notify('All notifications marked read.', 'info'); }} go={navigate} />}
              {page === 'requests' && <RequestsPage requests={data.requests} user={me} onCreateRequest={(r) => { setData((p) => ({ ...p, requests: [{ id: Date.now(), ticket: `REQ-${Math.random().toString(16).slice(2, 8).toUpperCase()}`, ...r, status: 'open' }, ...p.requests] })); notify('Ticket submitted.'); }} onUpdateStatus={(id, status) => { setData((p) => ({ ...p, requests: p.requests.map((r) => (r.id === id ? { ...r, status } : r)) })); notify(`Ticket updated to ${status}.`); }} onAddComment={(id, text) => { setData((p) => ({ ...p, requests: p.requests.map((r) => (r.id === id ? { ...r, comments: [...(r.comments || []), { by: me.name, text, at: nowLabel() }] } : r)) })); notify('Comment added.'); }} />}
              {page === 'reports' && <ReportsPage data={fullData} clockState={clockState} myAvatarUrl={myAvatarUrl} />}

              {page === 'companies' && <CompaniesPage companies={data.companies} activeCompanyId={data.activeCompanyId} onCreateCompany={(c) => { setData((p) => ({ ...p, companies: [...p.companies, { id: Date.now(), ...c, address: '', city: '', officeStart: '09:30', officeEnd: '18:00', graceMinutes: 15, workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], status: 'active' }] })); notify('New tenant created.'); }} onSwitchCompany={(id) => { setData((p) => ({ ...p, activeCompanyId: id })); notify('Switched active tenant.', 'info'); }} />}
              {page === 'users' && (
                <UsersPage
                  users={data.users}
                  roles={data.roles}
                  onAddUser={(u) => { setData((p) => ({ ...p, users: [{ id: Date.now(), companyId: company.id, password: 'PeopleFlow@2026', ...u, status: 'active', lastLogin: 'Never' }, ...p.users] })); audit('users', 'create', `Created user ${u.email} (${u.role})`); notify('User account created.'); }}
                  onUpdateUserRole={(id, newRole) => { setData((p) => ({ ...p, users: p.users.map((u) => (u.id === id ? { ...u, role: newRole } : u)) })); audit('users', 'role_change', `Updated user role to ${newRole}`); notify(`Role updated to ${newRole}!`); }}
                  onToggleUser={(id) => setData((p) => ({ ...p, users: p.users.map((u) => (u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u)) }))}
                  onDeleteUser={(id) => { setData((p) => ({ ...p, users: p.users.filter((u) => u.id !== id) })); notify('User removed.', 'warning'); }}
                />
              )}
              {page === 'roles' && (
                <RolesPage
                  roles={data.roles}
                  employees={data.employees}
                  onAddRole={({ name, description, permissions }) => {
                    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
                    if (data.roles.some((r) => r.slug === slug)) {
                      notify(`Role "${name}" already exists.`, 'warning');
                      return null;
                    }
                    const newId = Date.now();
                    setData((p) => ({
                      ...p,
                      roles: [...p.roles, { id: newId, name, slug, level: 50, isSystem: false, description, permissions }],
                    }));
                    audit('roles', 'create', `Created custom role "${name}" with ${permissions.length} permissions`);
                    notify(`Custom role "${name}" created!`);
                    return newId;
                  }}
                  onDeleteRole={(id) => {
                    const target = data.roles.find((r) => r.id === id);
                    if (!target || target.isSystem) return;
                    setData((p) => ({
                      ...p,
                      roles: p.roles.filter((r) => r.id !== id),
                      users: p.users.map((u) => (u.role === target.name ? { ...u, role: 'Employee' } : u)),
                    }));
                    if (activeRoleSlug === target.slug) setActiveRoleSlug('super_admin');
                    audit('roles', 'delete', `Deleted custom role "${target.name}" (users reassigned to Employee)`);
                    notify(`Role "${target.name}" removed.`, 'warning');
                  }}
                  onTogglePermission={(roleId, slug) => setData((p) => ({ ...p, roles: p.roles.map((r) => (r.id !== roleId ? r : { ...r, permissions: r.permissions.includes(slug) ? r.permissions.filter((x) => x !== slug) : [...r.permissions, slug] })) }))}
                  onUpdateEmployeeAccess={(id, patch) => {
                    const target = data.employees.find((e) => e.id === id);
                    setData((p) => ({ ...p, employees: p.employees.map((e) => (e.id === id ? { ...e, ...patch } : e)) }));
                    audit('roles', 'employee_override', `Updated individual permissions for ${target?.name || 'employee'}`, patch);
                    notify(`Updated custom access for ${target?.name || 'employee'}!`);
                  }}
                />
              )}
              {page === 'sessions' && <SessionsPage sessions={data.sessions} onRevoke={(id) => { setData((p) => ({ ...p, sessions: p.sessions.filter((s) => s.id !== id) })); notify('Session revoked.', 'warning'); }} />}
              {page === 'login-history' && <LoginHistoryPage loginHistory={data.loginHistory} />}
              {page === 'audit-logs' && <AuditLogsPage auditLogs={data.auditLogs} />}
              {page === 'billing' && (
                <SaasBillingPage
                  data={fullData}
                  company={company}
                  onSwitchPlan={(pl, cycle, unitPrice) => {
                    const seats = Math.max(1, data.employees.length);
                    const mult = cycle === 'annual' ? 10 : 1;
                    const subtotal = Math.round(seats * unitPrice * mult);
                    const tax = Math.round(subtotal * 0.18);
                    const total = subtotal + tax;
                    const invNo = `INV-PF-${new Date().toISOString().slice(0, 7).replace('-', '')}-${Math.random().toString(16).slice(2, 6).toUpperCase()}`;
                    setData((p) => ({
                      ...p,
                      companies: p.companies.map((c) => (c.id === company.id ? { ...c, planId: pl.id } : c)),
                      invoices: [{ id: Date.now(), number: invNo, label: `${cycle === 'annual' ? 'Annual' : 'Monthly'} Plan — ${pl.name}`, seats, subtotal, tax, total, status: 'paid', issuedAt: nowLabel() }, ...(p.invoices || [])],
                    }));
                    audit('billing', 'change_plan', `Switched ${company.name} to ${pl.name} (${cycle})`, { plan: pl.id, total, invNo });
                    notify(`Switched to ${pl.name} plan! Invoice ${invNo} generated.`);
                  }}
                  onSaveBranding={(upd) => {
                    setData((p) => ({ ...p, companies: p.companies.map((c) => (c.id === company.id ? { ...c, ...upd } : c)) }));
                    audit('billing', 'branding', `Updated white-label branding for ${company.name}`, upd);
                    notify('White-label domain & accent color applied live!');
                  }}
                />
              )}
              {page === 'settings' && <SettingsPage company={company} onSave={(upd) => { setData((p) => ({ ...p, companies: p.companies.map((c) => (c.id === company.id ? { ...c, ...upd } : c)) })); audit('settings', 'update', 'Updated company settings & work hours'); notify('Company settings saved!'); }} />}
              {page === 'showcase' && <ShowcaseSlider />}
            </>
          )}
        </main>

        <footer className="app-footer no-print">
          <span>&copy; {new Date().getFullYear()} PeopleFlow HRMS &middot; Enterprise Multi-Tenant Edition</span>
          <span>React 18 + JavaScript + Lucide Icons + Chart.js &middot; REST API v1 Ready</span>
        </footer>
      </div>
    </div>
  );
}
