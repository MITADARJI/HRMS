/**
 * Optional REST API v1 bridge to the Core PHP PeopleFlow HRMS backend.
 * When VITE_API_URL is empty, the React app runs seamlessly in standalone Demo Mode.
 */
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const isLiveApiConfigured = () => API_BASE.length > 0;

export function getToken() {
  return localStorage.getItem('pf_react_token') || '';
}

export function setToken(token) {
  if (token) localStorage.setItem('pf_react_token', token);
  else localStorage.removeItem('pf_react_token');
}

export async function apiRequest(path, options = {}) {
  if (!API_BASE) {
    throw new Error('Live API URL is not configured (running in Demo Mode).');
  }
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const json = await res.json().catch(() => ({ success: false, message: 'Invalid JSON response' }));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || `HTTP ${res.status}`);
  }
  return json;
}

export const hrmsApi = {
  health: () => apiRequest('/api/v1/health'),
  login: (email, password) => apiRequest('/api/v1/auth/login', { method: 'POST', body: JSON.stringify({ email, password, device_name: 'React JS SPA' }) }),
  me: () => apiRequest('/api/v1/auth/me'),
  employees: () => apiRequest('/api/v1/employees'),
  attendanceStatus: () => apiRequest('/api/v1/attendance/status'),
  clockIn: () => apiRequest('/api/v1/attendance/clock-in', { method: 'POST' }),
  clockOut: () => apiRequest('/api/v1/attendance/clock-out', { method: 'POST' }),
  breakStart: () => apiRequest('/api/v1/attendance/break/start', { method: 'POST' }),
  breakEnd: () => apiRequest('/api/v1/attendance/break/end', { method: 'POST' }),
  leaves: () => apiRequest('/api/v1/leave'),
  applyLeave: (payload) => apiRequest('/api/v1/leave/apply', { method: 'POST', body: JSON.stringify(payload) }),
};
