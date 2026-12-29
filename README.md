<div align="center">

# PeopleFlow HRMS

**Enterprise Human Resource Management System — React 18 + JavaScript + Vite**

A modern, Zoho People–inspired, multi-tenant HRMS featuring dynamic shift target controls, an interactive 8:30 hr completion tracker, visual full/half-day leave split bars, strict credential-gated logins, custom RBAC roles, per-employee permission overrides, printable PDF payslips, and Chart.js workforce analytics.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://react-hrms-five.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/Source%20Code-MITADARJI%2FHRMS-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MITADARJI/HRMS)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)

### [Open Live Demo -> react-hrms-five.vercel.app](https://react-hrms-five.vercel.app/)

</div>

---

## Live Preview Highlights

- **Standalone Demo Mode:** Persists all changes locally in `localStorage` so you can add employees, clock in/out, switch shift hours, apply leaves, create custom roles, and run payroll right in the browser.
- **API-Ready Architecture:** Easily connects to a Core PHP REST API v1 backend by setting `VITE_API_URL` in `.env` (see [src/api/client.js](./src/api/client.js)).
- **Clean Light Enterprise UI:** Responsive sidebar drawer, topbar user dropdown, sleek segmented role switcher pills, tinted KPI icon boxes, toast notifications, and `Cmd/Ctrl + K` global quick search.

---

## Key Features

### 1. Authentication, Strict Login Gating & Role-Based Access (RBAC)
- **Strict Account Enforcement:** Only the **Super Admin** and employees created (and kept active) by the Super Admin can sign in. Unknown emails, wrong passwords, and deactivated/archived accounts are rejected and logged in **Login History**.
- **Clean 2-Role Core:** Starts neatly with **`Super Admin`** (full access) and **`Employee`** (self-service portal), with strict separation between Admin and Employee identities and dashboards.
- **Custom Role Creator + 1-Click Templates:** Super Admin can create custom roles anytime from **Roles & Permissions** with prebuilt templates:
  - `HR Manager` • `Payroll Manager` • `Department Manager` • `Finance Manager` • `Recruiter` • `Team Leader` • or any blank custom role
  - Edit or delete custom roles live; assign them in **User Management** or directly inside the **Add Employee** modal.
- **Per-Employee Custom Access Overrides:** Grant extra tabs or block specific permissions for **one individual employee** (from **Employee Profile → Access Control** or **Roles & Permissions → Individual Employee Access Overrides**). Includes quick presets (`+ Hiring Helper`, `+ Payroll Helper`, `+ Leave & Attendance Approver`, `+ Reports & Exports`) and live `+Custom` / `Blocked` badges.
- **Auth Flows:** Split-screen Sign In (with password eye toggle & quick-fill buttons for active accounts), Forgot Password, Reset Password, Register Company (SaaS signup), and Public Pricing comparison.

### 2. Full 5-Tab Add Employee Wizard & 11-Tab Profile
- **5-Section Add Employee Modal:**
  1. **Login & Access:** Full name, auto-generated employee code, work email, password (eye toggle + generator), assigned role, and **Allow Portal Sign-In** toggle.
  2. **Personal:** Phone, DOB, gender, blood group, emergency contact, residential address.
  3. **Job & Shift:** Department, designation, location, employment type, manager, assigned shift, joining & confirmation dates, status (`Active` / `Probation`).
  4. **Salary & Bank:** Annual CTC (with live Monthly Gross preview), bank name, account number, IFSC, PAN, UAN.
  5. **Skills & Education:** Skills, highest degree, institution, graduation year.
- **1-Click `Fill Dummy Data`:** Auto-populates all 5 sections with realistic sample details for rapid testing.
- **Credentials Confirmation Card:** Displays the created employee's email & password with a **Copy Credentials** button.
- **Complete Employee Profile:** Overview, Personal Details, Job Details, Attendance, Leave, Salary, Documents Vault, Performance, Assets, Activity History, and **Access Control** (Super Admin). Archiving an employee automatically disables their portal login.

### 3. Dynamic Shift Timing & Live Attendance Engine
- **Super Admin Shift Control:** Update **Office Start/End Time**, **Daily Target Hours & Minutes** (default `08:30` / `510 min`), and **Grace Period** globally from **Shifts** or **Company Settings** — plus create, edit, delete, and assign individual shifts (including overnight shifts). Employees see shifts in **read-only** mode.
- **Live Sync Everywhere:** Changing the shift target immediately updates the Clock Ring gauge, completion chart target line, remaining/overtime calculations, and `present` vs `half_day` clock-out evaluation.
- **Zoho-Style Circular Clock Timer:** Animated SVG progress ring counting every second with **Clock In**, **Start Break**, **End Break**, and **Clock Out** (duplicate punches prevented).
- **Employee Shift Completion Chart (`Chart.js`):** Horizontal bar chart showing every employee's worked hours against a dashed dynamic target reference line (`Done` green, `In Progress` blue, `Short` amber, `Not Started` gray, `On Leave` red), with filter pills, department filter, hover tooltips, and a live details table.
- **Monthly Attendance Calendar:** Shows **Clock In – Out times**, **total worked hours**, status badges, **monthly summary strip** (`Days Worked`, `Total Hours`, `Target Met`, `Late`, `Leave`, `Overtime`), and clickable **Day Detail Panel** (strictly isolated so Employees only see their own attendance, while Super Admin can switch between employees).
- **Regularization Queue:** Employees request corrections; Super Admin approves/rejects.

### 4. Visual Leave Duration Split Bars
- **Full Day (`1.0d`):** `100%` filled solid bar.
- **First Half (`0.5d`):** Left half (`0% -> 50%`) filled bar with center split marker.
- **Second Half (`0.5d`):** Right half (`50% -> 100%`) filled bar with center split marker.
- Displayed consistently inside the **Apply for Leave** 3-button picker (with live color-coded preview), the **Leave Applications & Approvals** table, and directly inside **Monthly Attendance Calendar** day cells.
- Supports custom leave types, balance validation, cancellation (auto-restoring balance), approval/rejection, and Holiday Calendar.

### 5. Complete Enterprise HR Suite (All Modules Included)
| Category | Modules |
| :--- | :--- |
| **Workspace** | Super Admin Console, Employee Self-Service Portal, **Peers (Live)** presence board, **My Profile & Photo** (synced across Topbar/Directory/Peers + Change Password + Active Sessions) |
| **Core HR** | Employees Directory & Profile, Departments & Locations, Designations & Employment Types, Onboarding & Exit Checklists (with printable **Experience Letter PDF**) |
| **Time & Work** | Attendance & Calendar, Leave & Holidays, Shifts, Timesheets & Projects |
| **Compensation** | Payroll Runs (`draft -> review -> approved -> finalized`), **Printable Payslip PDF Modal** (Earnings/Deductions, PAN/UAN/Bank/LOP/Net), Live Calculator, Configurable Statutory Rules (PF/ESI/PT/TDS/Gratuity), Expense Claims & Receipts |
| **Talent & Ops** | Recruitment ATS (jobs, candidates, resume metadata, interview scheduler, **Convert to Employee**), Performance & OKRs (sliders + weighted 30%/70% reviews), Assets Inventory & Allocation, HR Requests Desk (tickets + inline comments), Announcements & Birthdays, Notifications (live unread bell badge) |
| **Analytics & Admin** | Reports & Analytics (**5 Chart.js charts** + CSV exports & print), Multi-Company SaaS Tenants, **Billing & Plan** (MRR, seat quota bar, printable GST invoices, white-label domain & live accent color), User Management, Roles & Permissions, Active Sessions, Login History, Audit Logs (JSON payloads), Company Settings, Interactive 10-Slide Showcase |

---

## Demo Test Accounts

All seeded accounts share the password: **`PeopleFlow@2026`**

| Name | Role | Email | Code | Scenario Covered |
| :--- | :--- | :--- | :--- | :--- |
| **Aarav Mehta** | `Super Admin` | `admin@peopleflow.local` | `ADMIN-001` | Full access, shift target editor, custom roles, per-employee overrides, add employee, approvals |
| **Ananya Iyer** | `Employee` | `employee@peopleflow.local` | `EMP-0001` | Done `8:30+` (`08h 32m`), Late + Half Day logs, approved **Full Day (`1.0d`)** SL, pending **1st Half (`0.5d`)** CL |
| **Vikram Nair** | `Employee` | `vikram@peopleflow.local` | `EMP-0002` | Overtime (`09h 25m`, `+55m OT`), Night Shift, pending **2nd Half (`0.5d`)** EL, approved travel expense |
| **Meera Patel** | `Employee` | `meera@peopleflow.local` | `EMP-0003` | Clocked In live (`06h 45m`, short), Probation, approved **1st Half (`0.5d` left bar)** CL on `24 Dec` |
| **Kabir Joshi** | `Employee` | `kabir@peopleflow.local` | `EMP-0004` | On Break + Late (`09:58 AM`, `04h 15m`), Contract, approved **2nd Half (`0.5d` right bar)** CO on `22 Dec` |
| **Diya Verma** | `Employee` | `diya@peopleflow.local` | `EMP-0005` | On **Full-Day Leave** today (`26 Dec`), paid expense claim, prior `8:30+` attendance days |

> **Tip:** Try logging in as **Super Admin** → **Shifts** to change the daily target (e.g. `09:00`), then check **Attendance** and **Reports** to watch the clock ring, chart reference line, and `Done` / `Not Done` statuses recalculate live.

---

## Tech Stack

- **Frontend:** React 18 (JavaScript ES6+ JSX), Vite 6
- **Icons:** Lucide React (`lucide-react`) — 80+ mapped vector icons
- **Charts & Analytics:** Chart.js (`chart.js`) with custom target reference-line plugin
- **Styling:** Custom enterprise CSS design system ([src/styles/peopleflow.css](./src/styles/peopleflow.css)) with print-ready PDF styles
- **State & Storage:** React Hooks + `localStorage` persistence (demo mode) + optional REST API v1 bridge (`src/api/client.js`)
- **Deployment:** Vercel — [react-hrms-five.vercel.app](https://react-hrms-five.vercel.app/)

---

## Project Structure

```text
react-hrms/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── src/
    ├── main.jsx
    ├── App.jsx                         # App shell, routing, auth gate, RBAC & global state
    ├── api/
    │   └── client.js                   # Optional REST API v1 bridge (VITE_API_URL)
    ├── components/
    │   ├── AuthScreen.jsx              # Login, Forgot/Reset, Register Company & Pricing
    │   ├── ChartCanvas.jsx             # Reusable responsive Chart.js wrapper + plugins
    │   ├── ClockWidget.jsx             # Dynamic target SVG circular shift timer
    │   ├── EmployeeAccessMatrix.jsx    # Per-employee custom permission override matrix
    │   ├── Icon.jsx                    # 80+ Lucide React icon registry
    │   ├── PeersBoard.jsx              # Live IN / Break / Leave / OUT presence board
    │   ├── ProfilePanel.jsx            # Avatar upload, Change Password & active sessions
    │   ├── ShiftCompletionChart.jsx    # Dynamic target bar chart + details table
    │   └── ShowcaseSlider.jsx          # Interactive 10-slide presentation viewer
    ├── data/
    │   ├── fullSeedData.js             # Seeded roles, 5 test employees, leaves & helpers
    │   └── seedData.js                 # Helper re-exports
    ├── pages/
    │   ├── DashboardsPages.jsx         # Super Admin Console & Employee Portal
    │   ├── OrgEmployeesPages.jsx       # Depts, Designations, 5-tab Add Employee & Profile
    │   ├── TimeLeavePages.jsx          # Attendance Calendar, Leave Bars, Shifts & Timesheets
    │   ├── PayrollTalentPages.jsx      # Payroll + PDF Payslip, ATS, Onboarding & Exit Letter
    │   ├── OpsWorkplacePages.jsx       # OKRs, Expenses, Assets, Desk, Announcements & Alerts
    │   ├── ReportsAdminPages.jsx       # Chart.js Reports, Custom Roles, Users, Audit & Settings
    │   └── SaasBillingPage.jsx         # SaaS Plans, MRR, Seat Quota, Invoices & White-Label
    └── styles/
        └── peopleflow.css              # Enterprise SaaS design system + print CSS
```

---

## Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/MITADARJI/HRMS.git
cd HRMS

# 2. Install dependencies
npm install

# 3. Start the Vite dev server
npm run dev
```

Open **`http://localhost:5173`**.

### Build for Production

```bash
npm run build
npm run preview
```

### Connect to a Live Backend (Optional)

Copy `.env.example` to `.env` and configure your Core PHP REST API v1 base URL:

```env
VITE_API_URL=http://localhost:8000
```

---

## Deploy Your Own Copy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `MITADARJI/HRMS`.
2. Vercel auto-detects **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
3. Click **Deploy**.

---

## Author

**Mit Darji** — [@MITADARJI](https://github.com/MITADARJI)

- **Live Demo:** [https://react-hrms-five.vercel.app/](https://react-hrms-five.vercel.app/)
- **Repository:** [https://github.com/MITADARJI/HRMS](https://github.com/MITADARJI/HRMS)
