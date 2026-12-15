/**
 * Centralized browser storage helpers and keys for demo persistence.
 * Keeps every LocalStorage/SessionStorage key consistent across modules
 * and prevents duplicated JSON parse/write try-catch blocks.
 */

export const STORAGE_KEYS = {
  USERS: 'nt_demo_users_v2',
  SESSION: 'nt_demo_session_v2',
  ENROLLMENTS: 'nt_demo_enrollments_v1',
  PROJECTS: 'nt_demo_projects_v2',
  WEBINAR_BOOKINGS: 'nt_demo_webinar_bookings_v1',
  COURSE_INQUIRIES: 'nt_demo_course_inquiries_v1',
  CONTACT_SUBMISSIONS: 'nt_demo_contact_submissions_v1',
  COMMUNITY_RSVPS: 'nt_demo_community_rsvps_v1',
};

export function readJSON(key, fallback, storage = localStorage) {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value, storage = localStorage) {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key, storage = localStorage) {
  try {
    storage.removeItem(key);
  } catch {
    // Ignore storage access errors
  }
}

export function prependRecord(key, record, maxItems = 20) {
  const existing = readJSON(key, []);
  const next = [record, ...existing].slice(0, maxItems);
  writeJSON(key, next);
  return next;
}
