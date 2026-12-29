# PeopleFlow HRMS — Complete React + JavaScript Edition

Full A-to-Z conversion of **PeopleFlow HRMS** (Core PHP 8.3+ Custom MVC) into **React 18 + JavaScript (ES6+ JSX) + Vite**, featuring **Lucide Icons**, **interactive Chart.js analytics**, **responsive mobile sidebar drawer**, **localStorage persistence**, and optional **Core PHP REST API v1 bridge** (`VITE_API_URL`).

## Features & Modules Included (33 Pages)
- **Authentication & SaaS Onboarding**: Sign In (show/hide password + demo quick-fill), Forgot Password, Reset Password, **Register Company (Multi-Tenant SaaS Signup)**, and Public Pricing Comparison.
- **Dashboards**: Admin Console (Chart.js Auth Activity bar chart), HR Operations (Chart.js Live Presence doughnut), Manager Hub (approval queues), Employee Self-Service Portal (8:30hr Clock Ring, Peers Live, Leave Balances, Announcements, Recent Attendance, Quick Self-Service).
- **Live Team Presence & Profile**: Dedicated **Peers (Live)** board (IN / On Break / On Leave / Out / Not In Yet), **My Profile & Photo** (upload/remove synced across Topbar, Directory & Peers, Change Password, Active Sessions).
- **Core HR**: Employee Directory (search, dept/status filters, CSV export, seat quota enforcement) + **10-Tab Employee Profile**, Departments & Work Locations, Designations & Employment Types, Onboarding & Exit Checklists (progress bar, resignations, printable **Experience Letter PDF**).
- **Time & Attendance**: Live **8:30hr Circular Shift Timer** (duplicate punch protection, breaks, overtime), **Interactive Monthly Attendance Calendar**, History Log + CSV Export, Regularization requests & approvals, Leave & Holidays (balances, half-day/full-day, custom leave types, approve/reject/cancel restoring balance), Shifts (overnight support), Timesheets & Projects.
- **Compensation**: Payroll Runs (`draft → review → approved → finalized`), **Full Printable Payslip PDF Modal** (Earnings & Deductions, PAN/UAN/Bank/LOP/Net), Live Payslip Calculator, Configurable Statutory Rules (PF/ESI/PT/TDS/Gratuity), Expenses (receipts, approve/reject/paid).
- **Talent & Operations**: Recruitment ATS (jobs, candidates + resume, **interview scheduler**, **Convert Candidate to Employee**), Performance & OKRs (range sliders + weighted 30%/70% reviews), Assets (inventory & allocation), HR Requests Desk (tickets + inline **comment threads**), Announcements (with notification broadcast & birthdays), Notifications (live unread bell badge), Reports & Analytics (**4 interactive Chart.js charts** + CSV exports).
- **Multi-Tenant SaaS & Security**: Companies switcher & provisioning, **SaaS Billing & Plan** (MRR, seat quota bar, Monthly/Annual toggle, printable GST-ready Invoices, White-Label Custom Domain & live Accent Color), User Management, Roles & **Interactive 23-Module Permission Matrix** (live RBAC sidebar + 403 guard), Active Sessions (revoke), Login History, Audit Logs (JSON payloads), Company Settings (working days, schedule, locale), **Global Quick Search (`Cmd/Ctrl + K`)**, and Interactive LinkedIn Slides.

## Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

## Build for Production
```bash
npm run build
npm run preview
```
🚀 Live Demo

https://react-hrms-five.vercel.app/

## Optional PHP REST API Bridge
Copy `.env.example` to `.env` and set `VITE_API_URL` to your Core PHP PeopleFlow backend URL to connect to live MySQL endpoints via `src/api/client.js`.

## Demo Accounts (Password: `PeopleFlow@2026`)
- **Super Admin**: `admin@peopleflow.local`
- **Company Admin**: `companyadmin@peopleflow.local`
- **HR Manager**: `hr@peopleflow.local`
- **Department Manager**: `manager@peopleflow.local`
- **Payroll Manager**: `payroll@peopleflow.local`
- **Employee**: `employee@peopleflow.local`
# HRMS
