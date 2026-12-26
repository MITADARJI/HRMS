export const SHIFT_TARGET_SECONDS = 8.5 * 3600; // 08:30:00 (510 min)

export const INITIAL_COMPANIES = [
  {
    id: 1,
    name: 'Acme Technologies',
    legalName: 'Acme Technologies Private Limited',
    code: 'ACME',
    email: 'hr@acmetechnologies.local',
    phone: '+91 80 4000 1234',
    website: 'https://acmetechnologies.example',
    industry: 'Information Technology & SaaS',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    dateFormat: 'd M Y',
    address: 'Outer Ring Road, Bellandur',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560103',
    officeStart: '09:30',
    officeEnd: '18:00',
    shiftTargetMin: 510, // Dynamic daily shift target (default 08:30 = 510 min)
    graceMinutes: 15,
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    status: 'active',
    planId: 'enterprise',
    customDomain: 'acme.peopleflow.app',
    brandColor: '#2563eb',
    tagline: 'Welcome to Acme Technologies HR Portal',
  },
];

export const INITIAL_INVOICES = [
  {
    id: 1,
    number: 'INV-PF-202612-A1F4',
    label: 'Annual Plan — Enterprise (2026–27)',
    seats: 6,
    subtotal: 11940,
    tax: 2149,
    total: 14089,
    status: 'paid',
    issuedAt: '01 Dec 2026',
  },
];

export const PERMISSION_MODULES = {
  dashboard: ['admin', 'hr', 'manager', 'employee'],
  users: ['view', 'create', 'edit', 'delete', 'export'],
  roles: ['view', 'create', 'edit', 'configure'],
  security: ['view', 'delete', 'configure'],
  audit: ['view', 'export'],
  settings: ['view', 'configure'],
  companies: ['view', 'create', 'edit'],
  employees: ['view', 'create', 'edit', 'delete', 'export'],
  departments: ['view', 'create', 'delete'],
  designations: ['view', 'create', 'delete'],
  attendance: ['view', 'create', 'edit', 'approve', 'export'],
  leave: ['view', 'create', 'approve', 'configure', 'export'],
  shifts: ['view', 'create', 'edit'],
  timesheets: ['view', 'create', 'approve'],
  payroll: ['view', 'create', 'approve', 'configure', 'export'],
  recruitment: ['view', 'create', 'edit', 'approve'],
  onboarding: ['view', 'create', 'edit', 'approve'],
  performance: ['view', 'create', 'approve'],
  expenses: ['view', 'create', 'approve'],
  assets: ['view', 'create', 'edit'],
  announcements: ['view', 'create'],
  requests: ['view', 'create', 'approve'],
  reports: ['view', 'export'],
};

const ALL_PERMS = Object.entries(PERMISSION_MODULES).flatMap(([m, acts]) => acts.map((a) => `${m}.${a}`));

export const INITIAL_ROLES = [
  {
    id: 1,
    name: 'Super Admin',
    slug: 'super_admin',
    level: 100,
    isSystem: true,
    description: 'Full unrestricted access to every module, employee, payroll, shift timing, target hours, and system setting.',
    permissions: ALL_PERMS,
  },
  {
    id: 2,
    name: 'Employee',
    slug: 'employee',
    level: 10,
    isSystem: true,
    description: 'Self-service portal only — attendance clock, leave, shifts (read-only), timesheets, payslips, expenses, assets & HR requests.',
    permissions: [
      'dashboard.employee',
      'attendance.view',
      'attendance.create',
      'leave.view',
      'leave.create',
      'shifts.view',
      'timesheets.view',
      'timesheets.create',
      'payroll.view',
      'expenses.view',
      'expenses.create',
      'assets.view',
      'performance.view',
      'announcements.view',
      'requests.view',
      'requests.create',
    ],
  },
];

export const INITIAL_DEPARTMENTS = [
  { id: 1, name: 'Engineering', code: 'ENG', description: 'Product engineering, QA, and cloud platform' },
  { id: 2, name: 'Human Resources', code: 'HR', description: 'People operations, talent acquisition, and culture' },
  { id: 3, name: 'Finance & Payroll', code: 'FIN', description: 'Accounting, payroll compliance, and expense audits' },
  { id: 4, name: 'Sales & Growth', code: 'SLS', description: 'Enterprise sales, partnerships, and marketing' },
  { id: 5, name: 'Operations & IT', code: 'OPS', description: 'Workplace operations, security, and IT assets' },
];

export const INITIAL_LOCATIONS = [
  { id: 1, name: 'Bengaluru HQ', city: 'Bengaluru', state: 'Karnataka', country: 'India', allowedIps: 'Any' },
  { id: 2, name: 'Remote (India)', city: 'Distributed', state: 'Multiple', country: 'India', allowedIps: 'Any' },
];

export const INITIAL_DESIGNATIONS = [
  { id: 1, name: 'Senior Software Engineer', code: 'SSE', department: 'Engineering', grade: 'L4' },
  { id: 2, name: 'Engineering Manager', code: 'EM', department: 'Engineering', grade: 'L6' },
  { id: 3, name: 'HR Manager', code: 'HRM', department: 'Human Resources', grade: 'L6' },
  { id: 4, name: 'Payroll Manager', code: 'PM', department: 'Finance & Payroll', grade: 'L6' },
  { id: 5, name: 'Platform Administrator', code: 'ADM', department: 'Operations & IT', grade: 'L7' },
  { id: 6, name: 'Company Administrator', code: 'CADM', department: 'Operations & IT', grade: 'L7' },
];

export const INITIAL_EMP_TYPES = ['Full-Time', 'Part-Time', 'Contract', 'Intern'];

export const INITIAL_USERS = [
  { id: 1, companyId: 1, name: 'Aarav Mehta', email: 'admin@peopleflow.local', password: 'PeopleFlow@2026', role: 'Super Admin', jobTitle: 'Platform Super Admin', status: 'active', lastLogin: '2026-12-26 09:00 AM' },
  { id: 2, companyId: 1, name: 'Ananya Iyer', email: 'employee@peopleflow.local', password: 'PeopleFlow@2026', role: 'Employee', jobTitle: 'Senior Software Engineer', status: 'active', lastLogin: '2026-12-26 09:26 AM' },
  { id: 3, companyId: 1, name: 'Vikram Nair', email: 'vikram@peopleflow.local', password: 'PeopleFlow@2026', role: 'Employee', jobTitle: 'DevOps Engineer', status: 'active', lastLogin: '2026-12-26 08:45 AM' },
  { id: 4, companyId: 1, name: 'Meera Patel', email: 'meera@peopleflow.local', password: 'PeopleFlow@2026', role: 'Employee', jobTitle: 'UI/UX Designer', status: 'active', lastLogin: '2026-12-26 09:18 AM' },
  { id: 5, companyId: 1, name: 'Kabir Joshi', email: 'kabir@peopleflow.local', password: 'PeopleFlow@2026', role: 'Employee', jobTitle: 'QA Engineer', status: 'active', lastLogin: '2026-12-26 09:58 AM' },
  { id: 6, companyId: 1, name: 'Diya Verma', email: 'diya@peopleflow.local', password: 'PeopleFlow@2026', role: 'Employee', jobTitle: 'Finance Analyst', status: 'active', lastLogin: '2026-12-25 06:10 PM' },
];

export const INITIAL_EMPLOYEES = [
  {
    id: 1,
    companyId: 1,
    code: 'EMP-0001',
    name: 'Ananya Iyer',
    email: 'employee@peopleflow.local',
    phone: '+91 98000 10001',
    role: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'Bengaluru HQ',
    empType: 'Full-Time',
    manager: 'Aarav Mehta',
    joiningDate: '2024-07-01',
    confirmationDate: '2025-01-01',
    status: 'out',
    empStatus: 'active',
    detail: '08h 32m worked (Done)',
    ctc: 1200000,
    dob: '1996-11-28',
    gender: 'Female',
    bloodGroup: 'O+',
    bankName: 'HDFC Bank',
    bankAcc: '50100881234',
    ifsc: 'HDFC0001234',
    pan: 'FGHIJ6789K',
    uan: '100912345683',
    address: 'Bellandur, Bengaluru',
    emergencyContact: 'Lakshmi Iyer (+91 98000 90001)',
    skills: ['JavaScript', 'React', 'PHP', 'MySQL'],
    education: [{ degree: 'B.Tech CS', inst: 'BITS Pilani', year: '2018' }],
    docs: [{ title: 'Offer Letter', file: 'ananya_offer.pdf', date: '2024-06-15' }],
    isMe: true,
  },
  {
    id: 2,
    companyId: 1,
    code: 'EMP-0002',
    name: 'Vikram Nair',
    email: 'vikram@peopleflow.local',
    phone: '+91 98000 10002',
    role: 'DevOps Engineer',
    department: 'Operations & IT',
    location: 'Bengaluru HQ',
    empType: 'Full-Time',
    manager: 'Aarav Mehta',
    joiningDate: '2023-11-12',
    confirmationDate: '2024-05-12',
    status: 'out',
    empStatus: 'active',
    detail: '09h 25m worked (+55m OT)',
    ctc: 1500000,
    dob: '1993-04-14',
    gender: 'Male',
    bloodGroup: 'A+',
    bankName: 'ICICI Bank',
    bankAcc: '00210771234',
    ifsc: 'ICIC0000021',
    pan: 'BCDEF2345G',
    uan: '100912345684',
    address: 'Indiranagar, Bengaluru',
    emergencyContact: 'Suresh Nair (+91 98000 90002)',
    skills: ['Docker', 'Kubernetes', 'Linux', 'AWS'],
    education: [{ degree: 'B.E. IT', inst: 'NITK Surathkal', year: '2015' }],
    docs: [],
  },
  {
    id: 3,
    companyId: 1,
    code: 'EMP-0003',
    name: 'Meera Patel',
    email: 'meera@peopleflow.local',
    phone: '+91 98000 10003',
    role: 'UI/UX Designer',
    department: 'Engineering',
    location: 'Remote (India)',
    empType: 'Full-Time',
    manager: 'Aarav Mehta',
    joiningDate: '2026-09-15',
    confirmationDate: '2027-03-15',
    status: 'in',
    empStatus: 'probation',
    detail: 'Since 09:18 AM (Live)',
    ctc: 950000,
    dob: '1999-08-22',
    gender: 'Female',
    bloodGroup: 'B+',
    bankName: 'Axis Bank',
    bankAcc: '91201009876',
    ifsc: 'UTIB0000111',
    pan: 'CDEFG3456H',
    uan: '100912345685',
    address: 'Satellite, Ahmedabad',
    emergencyContact: 'Kiran Patel (+91 98000 90003)',
    skills: ['Figma', 'Design Systems', 'CSS', 'Prototyping'],
    education: [{ degree: 'B.Des', inst: 'NID Ahmedabad', year: '2021' }],
    docs: [],
  },
  {
    id: 4,
    companyId: 1,
    code: 'EMP-0004',
    name: 'Kabir Joshi',
    email: 'kabir@peopleflow.local',
    phone: '+91 98000 10004',
    role: 'QA Engineer',
    department: 'Engineering',
    location: 'Bengaluru HQ',
    empType: 'Contract',
    manager: 'Aarav Mehta',
    joiningDate: '2025-02-01',
    confirmationDate: '2025-08-01',
    status: 'on_break',
    empStatus: 'active',
    detail: 'In 09:58 AM (Late)',
    ctc: 850000,
    dob: '1995-01-09',
    gender: 'Male',
    bloodGroup: 'AB+',
    bankName: 'SBI',
    bankAcc: '31002233445',
    ifsc: 'SBIN0001234',
    pan: 'DEFGH4567I',
    uan: '100912345686',
    address: 'HSR Layout, Bengaluru',
    emergencyContact: 'Ritu Joshi (+91 98000 90004)',
    skills: ['Playwright', 'Cypress', 'API Testing', 'SQL'],
    education: [{ degree: 'MCA', inst: 'Pune University', year: '2019' }],
    docs: [],
  },
  {
    id: 5,
    companyId: 1,
    code: 'EMP-0005',
    name: 'Diya Verma',
    email: 'diya@peopleflow.local',
    phone: '+91 98000 10005',
    role: 'Finance Analyst',
    department: 'Finance & Payroll',
    location: 'Bengaluru HQ',
    empType: 'Full-Time',
    manager: 'Aarav Mehta',
    joiningDate: '2024-03-10',
    confirmationDate: '2024-09-10',
    status: 'on_leave',
    empStatus: 'active',
    detail: 'Casual Leave (Full Day)',
    ctc: 1100000,
    dob: '1994-12-30',
    gender: 'Female',
    bloodGroup: 'B-',
    bankName: 'HDFC Bank',
    bankAcc: '50100441122',
    ifsc: 'HDFC0001234',
    pan: 'EFGHI5678J',
    uan: '100912345687',
    address: 'Koramangala, Bengaluru',
    emergencyContact: 'Amit Verma (+91 98000 90005)',
    skills: ['Financial Modeling', 'GST', 'PF/ESI', 'Excel'],
    education: [{ degree: 'M.Com Finance', inst: 'NMIMS Mumbai', year: '2017' }],
    docs: [],
  },
];

export const INITIAL_SHIFTS = [
  { id: 1, name: 'General Day Shift', code: 'GEN', type: 'regular', start: '09:30', end: '18:00', isOvernight: false, fullDayMin: 510, graceMin: 15, weeklyOff: 'Sat,Sun' },
  { id: 2, name: 'Night Operations Shift', code: 'NGT', type: 'night', start: '22:00', end: '06:30', isOvernight: true, fullDayMin: 510, graceMin: 15, weeklyOff: 'Sat,Sun' },
];

export const INITIAL_SHIFT_ASSIGNMENTS = [
  { id: 1, employee: 'Ananya Iyer', shift: 'General Day Shift', hours: '09:30 – 18:00', effectiveFrom: '2026-01-01' },
  { id: 2, employee: 'Vikram Nair', shift: 'Night Operations Shift', hours: '22:00 – 06:30', effectiveFrom: '2026-01-01' },
  { id: 3, employee: 'Meera Patel', shift: 'General Day Shift', hours: '09:30 – 18:00', effectiveFrom: '2026-09-15' },
  { id: 4, employee: 'Kabir Joshi', shift: 'General Day Shift', hours: '09:30 – 18:00', effectiveFrom: '2025-02-01' },
  { id: 5, employee: 'Diya Verma', shift: 'General Day Shift', hours: '09:30 – 18:00', effectiveFrom: '2024-03-10' },
];

export const INITIAL_ATTENDANCE_LOGS = [
  // Ananya Iyer — Done 8:30+ + Late + Half Day mix
  { id: 1, employee: 'Ananya Iyer', dept: 'Engineering', date: '2026-12-26', clockIn: '09:26 AM', clockOut: '06:28 PM', workMin: 512, breakMin: 30, lateMin: 0, otMin: 2, status: 'present' },
  { id: 2, employee: 'Ananya Iyer', dept: 'Engineering', date: '2026-12-24', clockIn: '09:28 AM', clockOut: '06:34 PM', workMin: 516, breakMin: 30, lateMin: 0, otMin: 6, status: 'present' },
  { id: 3, employee: 'Ananya Iyer', dept: 'Engineering', date: '2026-12-23', clockIn: '09:49 AM', clockOut: '06:40 PM', workMin: 501, breakMin: 30, lateMin: 19, otMin: 0, status: 'late' },
  { id: 4, employee: 'Ananya Iyer', dept: 'Engineering', date: '2026-12-22', clockIn: '09:30 AM', clockOut: '02:30 PM', workMin: 270, breakMin: 30, lateMin: 0, otMin: 0, status: 'half_day' },
  { id: 5, employee: 'Ananya Iyer', dept: 'Engineering', date: '2026-12-17', clockIn: '09:24 AM', clockOut: '06:35 PM', workMin: 521, breakMin: 30, lateMin: 0, otMin: 11, status: 'present' },

  // Vikram Nair — Overtime Champion (09h 25m)
  { id: 6, employee: 'Vikram Nair', dept: 'Operations & IT', date: '2026-12-26', clockIn: '08:45 AM', clockOut: '06:40 PM', workMin: 565, breakMin: 30, lateMin: 0, otMin: 55, status: 'present' },
  { id: 7, employee: 'Vikram Nair', dept: 'Operations & IT', date: '2026-12-24', clockIn: '09:05 AM', clockOut: '06:35 PM', workMin: 540, breakMin: 30, lateMin: 0, otMin: 30, status: 'present' },
  { id: 8, employee: 'Vikram Nair', dept: 'Operations & IT', date: '2026-12-23', clockIn: '09:10 AM', clockOut: '06:15 PM', workMin: 515, breakMin: 30, lateMin: 0, otMin: 5, status: 'present' },

  // Meera Patel — Live In Progress (06h 45m, short of 8:30)
  { id: 9, employee: 'Meera Patel', dept: 'Engineering', date: '2026-12-26', clockIn: '09:18 AM', clockOut: '—', workMin: 405, breakMin: 20, lateMin: 0, otMin: 0, status: 'present' },
  { id: 10, employee: 'Meera Patel', dept: 'Engineering', date: '2026-12-23', clockIn: '09:25 AM', clockOut: '06:28 PM', workMin: 513, breakMin: 30, lateMin: 0, otMin: 3, status: 'present' },

  // Kabir Joshi — On Break + Late Arrival + Short Hours (04h 15m)
  { id: 11, employee: 'Kabir Joshi', dept: 'Engineering', date: '2026-12-26', clockIn: '09:58 AM', clockOut: '—', workMin: 255, breakMin: 25, lateMin: 28, otMin: 0, status: 'late' },
  { id: 12, employee: 'Kabir Joshi', dept: 'Engineering', date: '2026-12-24', clockIn: '09:50 AM', clockOut: '05:45 PM', workMin: 445, breakMin: 30, lateMin: 20, otMin: 0, status: 'late' },

  // Diya Verma — On Full-Day Leave today (26 Dec), previous day present
  { id: 13, employee: 'Diya Verma', dept: 'Finance & Payroll', date: '2026-12-24', clockIn: '09:20 AM', clockOut: '06:25 PM', workMin: 515, breakMin: 30, lateMin: 0, otMin: 5, status: 'present' },
  { id: 14, employee: 'Diya Verma', dept: 'Finance & Payroll', date: '2026-12-23', clockIn: '09:29 AM', clockOut: '06:30 PM', workMin: 511, breakMin: 30, lateMin: 0, otMin: 1, status: 'present' },
];

export const INITIAL_ATTENDANCE_CORRECTIONS = [
  { id: 1, employee: 'Ananya Iyer', date: '2026-12-23', inTime: '09:30', outTime: '18:30', reason: 'Late login due to client call', status: 'pending' },
  { id: 2, employee: 'Kabir Joshi', date: '2026-12-24', inTime: '09:30', outTime: '18:30', reason: 'Biometric sync delay at gate', status: 'pending' },
];

export const INITIAL_LEAVE_BALANCES = [
  { code: 'CL', name: 'Casual Leave', color: '#2563eb', allocated: 12, used: 2, pending: 0.5 },
  { code: 'SL', name: 'Sick Leave', color: '#e11d48', allocated: 10, used: 1, pending: 0 },
  { code: 'EL', name: 'Earned Leave', color: '#059669', allocated: 15, used: 0, pending: 0.5 },
  { code: 'CO', name: 'Compensatory Off', color: '#d97706', allocated: 6, used: 0.5, pending: 0 },
];

export const INITIAL_LEAVES = [
  // Full Day (1.0d) — Approved
  { id: 101, employee: 'Ananya Iyer', type: 'Sick Leave', code: 'SL', startDate: '2026-12-18', endDate: '2026-12-18', days: 1, dayPart: 'full', reason: 'Medical checkup', status: 'approved', note: 'Approved by Super Admin' },
  // First Half (0.5d) — Pending
  { id: 102, employee: 'Ananya Iyer', type: 'Casual Leave', code: 'CL', startDate: '2026-12-29', endDate: '2026-12-29', days: 0.5, dayPart: 'first_half', reason: 'Morning personal errand', status: 'pending', note: '' },
  // Second Half (0.5d) — Pending
  { id: 103, employee: 'Vikram Nair', type: 'Earned Leave', code: 'EL', startDate: '2026-12-30', endDate: '2026-12-30', days: 0.5, dayPart: 'second_half', reason: 'Evening travel departure', status: 'pending', note: '' },
  // First Half (0.5d) — Approved (shows left-half 0.5d bar on Meera's calendar!)
  { id: 104, employee: 'Meera Patel', type: 'Casual Leave', code: 'CL', startDate: '2026-12-24', endDate: '2026-12-24', days: 0.5, dayPart: 'first_half', reason: 'Morning bank appointment', status: 'approved', note: 'Approved' },
  // Second Half (0.5d) — Approved (shows right-half 0.5d bar on Kabir's calendar!)
  { id: 105, employee: 'Kabir Joshi', type: 'Compensatory Off', code: 'CO', startDate: '2026-12-22', endDate: '2026-12-22', days: 0.5, dayPart: 'second_half', reason: 'Afternoon off after weekend QA', status: 'approved', note: 'Approved' },
  // Full Day (1.0d) — Approved Today (Diya is On Leave today!)
  { id: 106, employee: 'Diya Verma', type: 'Casual Leave', code: 'CL', startDate: '2026-12-26', endDate: '2026-12-26', days: 1, dayPart: 'full', reason: 'Family function', status: 'approved', note: 'Approved' },
];

export const INITIAL_HOLIDAYS = [
  { id: 1, name: 'Republic Day', date: '2026-01-26', type: 'public' },
  { id: 2, name: 'Independence Day', date: '2026-08-15', type: 'public' },
  { id: 3, name: 'Gandhi Jayanti', date: '2026-10-02', type: 'public' },
  { id: 4, name: 'Diwali', date: '2026-11-08', type: 'public' },
  { id: 5, name: 'Christmas Day', date: '2026-12-25', type: 'public' },
];

export const INITIAL_PROJECTS = [
  { id: 1, name: 'PeopleFlow Core Platform', code: 'PF-CORE', client: 'Internal', billable: false },
  { id: 2, name: 'Acme Enterprise Cloud', code: 'ACME-CLD', client: 'Enterprise Clients', billable: true },
];

export const INITIAL_TIMESHEETS = [
  { id: 1, employee: 'Ananya Iyer', project: 'PF-CORE', task: 'React HRMS full conversion', week: '2026-12-21 to 2026-12-27', totalHours: 38.5, billableHours: 30, status: 'submitted' },
  { id: 2, employee: 'Vikram Nair', project: 'ACME-CLD', task: 'CI/CD pipeline & monitoring', week: '2026-12-21 to 2026-12-27', totalHours: 44, billableHours: 38, status: 'approved' },
  { id: 3, employee: 'Meera Patel', project: 'PF-CORE', task: 'Leave bar & calendar UI polish', week: '2026-12-21 to 2026-12-27', totalHours: 32, billableHours: 24, status: 'submitted' },
];

export const INITIAL_STATUTORY_RULES = [
  { id: 1, code: 'PF_EMPLOYEE', name: 'Employee Provident Fund (Configurable)', rate: 12, fixed: 0, ceiling: 15000, effectiveFrom: '2026-04-01' },
  { id: 2, code: 'ESI_EMPLOYEE', name: 'Employee State Insurance (Configurable)', rate: 0.75, fixed: 0, ceiling: 21000, effectiveFrom: '2026-04-01' },
  { id: 3, code: 'PT_MONTHLY', name: 'Professional Tax Slab', rate: 0, fixed: 200, ceiling: 15000, effectiveFrom: '2026-04-01' },
  { id: 4, code: 'GRATUITY_RATE', name: 'Gratuity Accrual Provision', rate: 4.81, fixed: 0, ceiling: null, effectiveFrom: '2026-04-01' },
];

export const INITIAL_PAYROLL_RUNS = [
  { id: 1, month: 9, year: 2026, employees: 5, gross: 466667, deductions: 37333, net: 429334, status: 'finalized' },
  { id: 2, month: 10, year: 2026, employees: 5, gross: 466667, deductions: 37333, net: 429334, status: 'finalized' },
  { id: 3, month: 11, year: 2026, employees: 5, gross: 466667, deductions: 37333, net: 429334, status: 'finalized' },
];

export const INITIAL_JOBS = [
  { id: 1, code: 'JOB-101', title: 'Full-Stack PHP Engineer', department: 'Engineering', location: 'Bengaluru / Hybrid', openings: 2, range: '12–18 LPA', status: 'open' },
  { id: 2, code: 'JOB-102', title: 'Senior React Developer', department: 'Engineering', location: 'Remote (India)', openings: 1, range: '16–22 LPA', status: 'open' },
];

export const INITIAL_CANDIDATES = [
  { id: 1, jobId: 1, jobTitle: 'Full-Stack PHP Engineer', name: 'Siddharth Rao', email: 'sid.rao@example.com', exp: 4.5, expectedCtc: 1500000, resumeName: 'siddharth_rao_cv.pdf', stage: 'offered', convertedId: null },
];

export const INITIAL_INTERVIEWS = [
  { id: 1, candidate: 'Siddharth Rao', interviewer: 'Aarav Mehta', round: 'Final Round', scheduledAt: '2026-12-28 03:00 PM', status: 'scheduled', feedback: '' },
];

export const INITIAL_CHECKLISTS = [
  { id: 1, employee: 'Ananya Iyer', type: 'onboarding', title: 'Collect ID & address proofs', done: true },
  { id: 2, employee: 'Ananya Iyer', type: 'onboarding', title: 'Allocate laptop & email account', done: true },
  { id: 3, employee: 'Meera Patel', type: 'onboarding', title: 'Complete 90-day probation review', done: false },
];

export const INITIAL_RESIGNATIONS = [];

export const INITIAL_GOALS = [
  { id: 1, employee: 'Ananya Iyer', cycle: 'Annual Review 2026', title: 'Deliver PeopleFlow React JS Migration', target: '100% parity', progress: 96 },
  { id: 2, employee: 'Vikram Nair', cycle: 'Annual Review 2026', title: 'Maintain 99.95% cloud uptime', target: '99.95%', progress: 100 },
  { id: 3, employee: 'Meera Patel', cycle: 'Annual Review 2026', title: 'Ship HRMS design token kit', target: '100% components', progress: 78 },
];

export const INITIAL_REVIEWS = [
  { id: 1, employee: 'Ananya Iyer', cycle: 'Annual Review 2026', selfRating: 4.5, managerRating: 4.7, finalRating: 4.6, status: 'completed' },
  { id: 2, employee: 'Vikram Nair', cycle: 'Annual Review 2026', selfRating: 4.6, managerRating: 4.9, finalRating: 4.8, status: 'completed' },
];

export const INITIAL_EXPENSES = [
  { id: 1, employee: 'Ananya Iyer', title: 'Team Workshop Lunch', category: 'Food & Meals', date: '2026-12-20', amount: 2450, currency: 'INR', receiptName: 'lunch_receipt.pdf', status: 'submitted' },
  { id: 2, employee: 'Vikram Nair', title: 'Data Center Travel', category: 'Travel', date: '2026-12-18', amount: 6800, currency: 'INR', receiptName: 'cab_bill.pdf', status: 'approved' },
  { id: 3, employee: 'Diya Verma', title: 'Tax Compliance Software', category: 'Office Supplies', date: '2026-12-10', amount: 4200, currency: 'INR', receiptName: 'invoice_tax.pdf', status: 'paid' },
];

export const INITIAL_ASSETS = [
  { id: 1, tag: 'AST-1001', name: 'MacBook Pro 14"', category: 'Laptop', model: 'Apple M3 Pro', condition: 'good', status: 'assigned', assignedTo: 'Ananya Iyer' },
  { id: 2, tag: 'AST-1002', name: 'ThinkPad X1 Carbon', category: 'Laptop', model: 'Gen 11', condition: 'good', status: 'assigned', assignedTo: 'Vikram Nair' },
  { id: 3, tag: 'AST-1003', name: 'Dell 27" 4K Monitor', category: 'Monitor', model: 'Dell U2723QE', condition: 'new', status: 'available', assignedTo: '' },
];

export const INITIAL_ANNOUNCEMENTS = [
  { id: 1, title: 'Welcome to PeopleFlow HRMS', category: 'company', pinned: true, date: '2026-12-26 09:00 AM', body: 'All 5 test-case employees are live! Super Admin can edit shift target time, approve leaves (full / 0.5d split bars), and manage all accounts.' },
  { id: 2, title: 'Year-End Holiday Notice — New Year', category: 'holiday', pinned: false, date: '2026-12-24 11:00 AM', body: 'Please submit pending leave applications and timesheets before 30 December.' },
];

export const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'Pending Leave Requests (2)', message: 'Ananya Iyer (1st Half 0.5d CL) and Vikram Nair (2nd Half 0.5d EL) need approval.', date: '2026-12-26 09:40 AM', read: false, target: 'leave' },
  { id: 2, title: 'Attendance Corrections (2)', message: 'Ananya Iyer and Kabir Joshi submitted punch regularizations.', date: '2026-12-26 10:15 AM', read: false, target: 'attendance' },
];

export const INITIAL_REQUESTS = [
  { id: 1, ticket: 'REQ-8F2A1C', employee: 'Ananya Iyer', type: 'document', priority: 'medium', subject: 'Employment Verification Letter', description: 'Need employment letter for visa submission.', status: 'in_progress', comments: [{ by: 'Aarav Mehta', text: 'Letter drafted, awaiting final sign-off.', at: '2026-12-25 03:20 PM' }] },
  { id: 2, ticket: 'REQ-4D9B22', employee: 'Kabir Joshi', type: 'it_support', priority: 'high', subject: 'Laptop VPN Renewal', description: 'Staging QA VPN certificate expires next week.', status: 'open', comments: [] },
];

export const INITIAL_SESSIONS = [
  { id: 1, user: 'Aarav Mehta', email: 'admin@peopleflow.local', ip: '127.0.0.1', client: 'Chrome on macOS (Super Admin)', lastActive: 'Just now', current: true },
  { id: 2, user: 'Ananya Iyer', email: 'employee@peopleflow.local', ip: '127.0.0.1', client: 'Chrome on macOS (Employee)', lastActive: '2 mins ago', current: false },
];

export const INITIAL_LOGIN_HISTORY = [
  { id: 1, email: 'admin@peopleflow.local', event: 'login', status: 'success', reason: '—', ip: '127.0.0.1', time: '2026-12-26 09:00 AM' },
  { id: 2, email: 'employee@peopleflow.local', event: 'login', status: 'success', reason: '—', ip: '127.0.0.1', time: '2026-12-26 09:26 AM' },
  { id: 3, email: 'vikram@peopleflow.local', event: 'login', status: 'success', reason: '—', ip: '192.168.1.22', time: '2026-12-26 08:45 AM' },
  { id: 4, email: 'unknown@test.com', event: 'login_failed', status: 'failure', reason: 'Account not found', ip: '203.0.113.42', time: '2026-12-25 11:42 PM' },
];

export const INITIAL_AUDIT_LOGS = [
  { id: 1, actor: 'Aarav Mehta', module: 'system', action: 'seed', entity: 'Company #1', description: 'Loaded 1 Super Admin + 5 test-case Employees covering all attendance, shift & leave bar scenarios.', ip: '127.0.0.1', time: '2026-12-26 09:00 AM', payload: { roles: ['Super Admin', 'Employee'], employees: 5, shift_minutes: 510 } },
];

export const SLIDES_DATA = [
  { num: '01', eyebrow: 'Full-Stack Enterprise Build', title: 'I Built a Full Zoho-Style HRMS From Scratch.', body: 'Multi-tenant HRMS built with Core PHP 8.3+ Custom MVC, MySQL 8, REST API v1 — converted 100% into this React + JavaScript SPA with Lucide icons & Chart.js.', stats: [['63', 'MySQL Tables'], ['132', 'Routes'], ['119', 'RBAC Perms'], ['33', 'React Pages']] },
  { num: '02', eyebrow: 'Product Vision', title: 'Replacing Spreadsheets & Scattered HR Tools.', body: 'Unifies Attendance, Leave, Shifts, Timesheets, Payroll, Recruitment, OKRs, Expenses, Assets, HR Desk & Multi-Company SaaS.' },
  { num: '03', eyebrow: 'System Architecture', title: 'Clean Custom MVC + React SPA.', body: 'Front Controller → Middleware (CSRF, Auth, Tenant, RBAC) → Controllers → Transactional Services → PDO Models → MySQL 8 InnoDB + React REST API.' },
  { num: '04', eyebrow: 'Signature Feature', title: 'Live 8:30 Hour Circular Shift Timer.', body: 'Animated SVG ring counting every second toward 08:30:00 with Break tracking, overnight shifts, late/early & 1.5x overtime.' },
  { num: '05', eyebrow: 'Real-Time Team Visibility', title: 'Peers Tab: See Everyone IN, Break, Leave or OUT.', body: 'Dedicated Peers tab visible to all employees with real profile photos, search, department filter, and live status filter pills.' },
  { num: '06', eyebrow: '12 Complete Phases', title: 'Entire Employee Lifecycle in One Workspace.', body: 'Employees 10-tab profile, ATS hire conversion, onboarding/exit checklists, OKRs, expense receipts, assets, reports & multi-tenant SaaS.' },
  { num: '07', eyebrow: 'Payroll Engine', title: 'Configurable Date-Effective Statutory Rules.', body: 'Zero hardcoded tax rates. Draft → Review → Approved → Finalized workflow with PF, ESI, PT, TDS, LOP & printable PDF payslips.' },
  { num: '08', eyebrow: 'Security & Multi-Tenancy', title: 'Locked Down at Every Layer.', body: 'Strict company_id isolation, private file vault outside public/, CSRF + XSS + SQLi defense, rate limiting & immutable audit trail.' },
  { num: '09', eyebrow: 'Verified Quality', title: '100% Interactive, Responsive & Production-Ready.', body: 'Every route, modal, calendar, chart, RBAC permission matrix, CSV export, printable payslip, and auth flow works seamlessly.' },
  { num: '10', eyebrow: "Let's Connect", title: 'Want a Live Demo or Code Walkthrough?', body: 'Available in both Core PHP 8.3+ Custom MVC and React + JavaScript. Comment "HRMS" or DM me for roles & enterprise builds!' },
];

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function formatSeconds(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function formatMinutes(min) {
  const m = Math.max(0, Math.floor(min));
  return `${String(Math.floor(m / 60)).padStart(2, '0')}h ${String(m % 60).padStart(2, '0')}m`;
}

export function formatTargetHM(min = 510) {
  const m = Math.max(1, Math.round(min));
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
}

export function formatTargetHMS(min = 510) {
  const m = Math.max(1, Math.round(min));
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}:00`;
}

export function diffShiftMinutes(start = '09:30', end = '18:00') {
  const [sh, sm] = String(start).split(':').map(Number);
  const [eh, em] = String(end).split(':').map(Number);
  let startM = (sh || 0) * 60 + (sm || 0);
  let endM = (eh || 0) * 60 + (em || 0);
  if (endM <= startM) endM += 24 * 60;
  return Math.max(30, endM - startM);
}

export function getInitials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase() || 'PF';
}

export function computePayslip({ basic, hra, special, conv, med, tds, pfApplicable, esiApplicable, ptApplicable, lopDays, workingDays = 30 }, ruleList) {
  const map = {};
  if (Array.isArray(ruleList)) {
    ruleList.forEach((r) => { map[r.code] = r; });
  } else if (ruleList) {
    Object.assign(map, {
      PF_EMPLOYEE: { rate: ruleList.pfRate ?? 12, ceiling: ruleList.pfCeiling ?? 15000 },
      ESI_EMPLOYEE: { rate: ruleList.esiRate ?? 0.75, ceiling: ruleList.esiCeiling ?? 21000 },
      PT_MONTHLY: { fixed: ruleList.ptAmount ?? 200, ceiling: ruleList.ptMinGross ?? 15000 },
    });
  }
  const payable = Math.max(0, workingDays - Math.min(workingDays, lopDays));
  const factor = payable / Math.max(1, workingDays);
  const earnedBasic = Math.round(basic * factor);
  const earnedHra = Math.round(hra * factor);
  const earnedSpecial = Math.round(special * factor);
  const earnedConv = Math.round(conv * factor);
  const earnedMed = Math.round(med * factor);
  const gross = earnedBasic + earnedHra + earnedSpecial + earnedConv + earnedMed;
  const pfRule = map.PF_EMPLOYEE;
  const esiRule = map.ESI_EMPLOYEE;
  const ptRule = map.PT_MONTHLY;
  const pf = pfApplicable && pfRule ? Math.round(Math.min(earnedBasic, pfRule.ceiling ?? earnedBasic) * ((pfRule.rate ?? 0) / 100)) : 0;
  const esi = esiApplicable && esiRule && gross <= (esiRule.ceiling ?? 0) ? Math.round(gross * ((esiRule.rate ?? 0) / 100)) : 0;
  const pt = ptApplicable && ptRule && gross >= (ptRule.ceiling ?? 0) ? Math.round(ptRule.fixed ?? 0) : 0;
  const totalDed = pf + esi + pt + Math.round(tds || 0);
  return {
    payable,
    workingDays,
    earnedBasic,
    earnedHra,
    earnedSpecial,
    earnedConv,
    earnedMed,
    gross,
    pf,
    esi,
    pt,
    tds: Math.round(tds || 0),
    totalDed,
    net: Math.max(0, gross - totalDed),
  };
}

export function buildMonthCalendar(year, monthIndex, employeeName, attendanceLogs, leaves, holidays) {
  const firstDay = new Date(year, monthIndex, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const todayStr = new Date().toISOString().slice(0, 10);
  const cells = [];

  for (let i = 0; i < firstDay; i += 1) {
    cells.push({ empty: true, key: `empty-${i}` });
  }

  for (let d = 1; d <= daysInMonth; d += 1) {
    const dateStr = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dow = new Date(year, monthIndex, d).getDay();
    const isWeekend = dow === 0 || dow === 6;
    const holiday = holidays.find((h) => h.date === dateStr);
    const leave = leaves.find(
      (l) => l.employee === employeeName && l.status === 'approved' && dateStr >= l.startDate && dateStr <= l.endDate
    );
    const log = attendanceLogs.find((a) => a.employee === employeeName && a.date === dateStr);

    let status = '';
    let label = '';
    if (holiday) {
      status = 'holiday';
      label = holiday.name;
    } else if (leave) {
      status = 'leave';
      label = leave.code || 'Leave';
    } else if (log) {
      status = log.status || 'present';
      label = log.status === 'late' ? 'Late' : log.status === 'half_day' ? 'Half Day' : 'Present';
    } else if (isWeekend) {
      status = 'weekend';
      label = 'Off';
    }

    cells.push({
      empty: false,
      key: dateStr,
      day: d,
      dateStr,
      status,
      label,
      clockIn: log?.clockIn || '',
      clockOut: log?.clockOut || '',
      workMin: log ? Number(log.workMin) || 0 : 0,
      breakMin: log ? Number(log.breakMin) || 0 : 0,
      lateMin: log ? Number(log.lateMin) || 0 : 0,
      otMin: log ? Number(log.otMin) || 0 : 0,
      hasLog: Boolean(log),
      leaveDayPart: leave?.dayPart || 'full',
      leaveDays: leave ? Number(leave.days) || 1 : 0,
      leaveType: leave?.type || '',
      isToday: dateStr === todayStr,
    });
  }
  return cells;
}

export function downloadCsv(filename, headers, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
