const AUTH_KEY = 'dashboard_auth';
const AUTH_VALUE = 'authenticated';
/** Shared with existing analytics dashboard for now. */
const ADMIN_PASSWORD = 'skand2024';

export function isAdminAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(AUTH_KEY) === AUTH_VALUE;
}

export function loginAdmin(password: string): boolean {
  if (password !== ADMIN_PASSWORD) return false;
  localStorage.setItem(AUTH_KEY, AUTH_VALUE);
  return true;
}

export function logoutAdmin(): void {
  localStorage.removeItem(AUTH_KEY);
}
