import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, readJSON, writeJSON, removeKey } from '../utils/storage';

/**
 * DEMO-ONLY CLIENT-SIDE AUTHENTICATION
 * --------------------------------------------------------------------
 * Uses Web Crypto SHA-256 + random salt before storing demo records so
 * plaintext passwords are never persisted in LocalStorage.
 * NOT production-secure — real apps require backend authentication.
 */

const DEMO_STUDENT_PROFILE = {
  id: 'demo-student-001',
  name: 'Student Demo',
  email: 'student@demo.edu',
  phone: '+91 98765 43210',
  joinedAt: 'Dec 2026',
};

const AuthContext = createContext(null);

function readPersistedSession() {
  return (
    readJSON(STORAGE_KEYS.SESSION, null, localStorage) ||
    readJSON(STORAGE_KEYS.SESSION, null, sessionStorage)
  );
}

function generateSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readPersistedSession());
  const [rememberSession, setRememberSession] = useState(() =>
    Boolean(readJSON(STORAGE_KEYS.SESSION, null, localStorage))
  );

  useEffect(() => {
    if (user) {
      if (rememberSession) {
        writeJSON(STORAGE_KEYS.SESSION, user, localStorage);
        removeKey(STORAGE_KEYS.SESSION, sessionStorage);
      } else {
        writeJSON(STORAGE_KEYS.SESSION, user, sessionStorage);
        removeKey(STORAGE_KEYS.SESSION, localStorage);
      }
    } else {
      removeKey(STORAGE_KEYS.SESSION, localStorage);
      removeKey(STORAGE_KEYS.SESSION, sessionStorage);
    }
  }, [user, rememberSession]);

  const signup = useCallback(async ({ name, email, phone, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readJSON(STORAGE_KEYS.USERS, []);

    if (normalizedEmail === DEMO_STUDENT_PROFILE.email || users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: 'A demo account with this email already exists. Please log in.' };
    }

    const salt = generateSalt();
    const passwordHash = await hashPassword(password, salt);

    const newRecord = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      passwordSalt: salt,
      passwordHash,
      joinedAt: new Date().toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    writeJSON(STORAGE_KEYS.USERS, [...users, newRecord]);

    const { passwordSalt: _s, passwordHash: _h, ...sessionUser } = newRecord;
    setRememberSession(true);
    setUser(sessionUser);
    return { ok: true, user: sessionUser };
  }, []);

  const login = useCallback(async ({ email, password, remember = true }) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail === DEMO_STUDENT_PROFILE.email && password === 'demo1234') {
      setRememberSession(remember);
      setUser(DEMO_STUDENT_PROFILE);
      return { ok: true, user: DEMO_STUDENT_PROFILE };
    }

    const users = readJSON(STORAGE_KEYS.USERS, []);
    const found = users.find((u) => u.email === normalizedEmail);
    if (!found) {
      return {
        ok: false,
        error: 'Invalid email or password. Try the demo account (student@demo.edu / demo1234) or create a new account.',
      };
    }

    const candidateHash = await hashPassword(password, found.passwordSalt);
    if (candidateHash !== found.passwordHash) {
      return {
        ok: false,
        error: 'Invalid email or password. Try the demo account (student@demo.edu / demo1234) or create a new account.',
      };
    }

    const { passwordSalt: _s, passwordHash: _h, ...sessionUser } = found;
    setRememberSession(remember);
    setUser(sessionUser);
    return { ok: true, user: sessionUser };
  }, []);

  const loginAsDemo = useCallback((remember = true) => {
    setRememberSession(remember);
    setUser(DEMO_STUDENT_PROFILE);
    return { ok: true, user: DEMO_STUDENT_PROFILE };
  }, []);

  const resetDemoPassword = useCallback(async (email, newPassword) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readJSON(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex((u) => u.email === normalizedEmail);
    if (idx === -1) {
      return { ok: false, error: 'No locally registered demo account found for that email.' };
    }
    const salt = generateSalt();
    const passwordHash = await hashPassword(newPassword, salt);
    users[idx] = { ...users[idx], passwordSalt: salt, passwordHash };
    writeJSON(STORAGE_KEYS.USERS, users);
    return { ok: true };
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      const users = readJSON(STORAGE_KEYS.USERS, []);
      const idx = users.findIndex((u) => u.id === prev.id);
      if (idx !== -1) {
        users[idx] = { ...users[idx], ...updates };
        writeJSON(STORAGE_KEYS.USERS, users);
      }
      return updated;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        signup,
        login,
        loginAsDemo,
        resetDemoPassword,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
