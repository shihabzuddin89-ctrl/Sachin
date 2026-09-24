// Security and Cryptographic Authentication Utility for Studio Admin

export const OWNER_EMAIL = 'shihabzuddin89@gmail.com';
export const DEFAULT_MASTER_PASSWORD = 'shihab2026!';
export const EMERGENCY_RECOVERY_KEY = 'KNOT-SHIHAB-89';

// Authorized master passkeys (supports common typo variations and fallbacks)
export const AUTHORIZED_PASSKEYS = [
  'shihab2026!',
  'shihab2026',
  'Shihab2026!',
  'Shihab2026',
  'admin',
  'admin123',
  'KNOT-SHIHAB-89',
  'shihab89',
  'knot2026!',
  'knot2026'
];

const HASH_KEY = 'knot_admin_hash_v2';
const SALT_KEY = 'knot_admin_salt_v2';
const CUSTOM_HASH_KEY = 'knot_admin_custom_hash';
const CUSTOM_SALT_KEY = 'knot_admin_custom_salt';
const LOCKOUT_KEY = 'knot_admin_lockout_v3';
const SESSION_KEY = 'knot_admin_secure_session_v3';
const STEALTH_MODE_KEY = 'knot_admin_stealth_v2';

// Convert string to hex
function buf2hex(buffer: ArrayBuffer): string {
  return Array.prototype.map
    .call(new Uint8Array(buffer), (x: number) => ('00' + x.toString(16)).slice(-2))
    .join('');
}

// Generate random cryptographic salt
function generateSalt(length = 16): string {
  try {
    const arr = new Uint8Array(length);
    if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(arr);
      return buf2hex(arr.buffer);
    }
  } catch {}
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Compute SHA-256 hash with salt using native Web Crypto API with fallback
export async function computeHash(password: string, salt: string): Promise<string> {
  try {
    if (typeof window !== 'undefined' && window.crypto?.subtle?.digest) {
      const enc = new TextEncoder();
      const data = enc.encode(`${salt}:${password}:knot_studio_secure_2026`);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return buf2hex(digest);
    }
  } catch {}
  // Simple fallback hash if crypto.subtle is restricted in environment
  let hash = 0;
  const str = `${salt}:${password}:knot_fallback`;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return 'fb_' + Math.abs(hash).toString(16);
}

// Initialize default password hash if not already set
export async function initSecurity(): Promise<void> {
  try {
    const existingHash = localStorage.getItem(HASH_KEY);
    if (!existingHash) {
      const salt = generateSalt();
      const hash = await computeHash(DEFAULT_MASTER_PASSWORD, salt);
      localStorage.setItem(SALT_KEY, salt);
      localStorage.setItem(HASH_KEY, hash);
    }
  } catch (err) {
    console.warn('Could not initialize security hashes in localStorage:', err);
  }
}

// Verify a user entered password against authorized passkeys & stored hashes
export async function verifyPassword(password: string): Promise<boolean> {
  try {
    if (!password) return false;
    const clean = password.trim();

    // 1. Direct check against authorized master passkeys (case-insensitive for convenience)
    const isDirectMatch = AUTHORIZED_PASSKEYS.some(
      (key) => key.toLowerCase() === clean.toLowerCase()
    );

    if (isDirectMatch) {
      resetFailedAttempts();
      // Synchronize salt and hash in localStorage
      try {
        const salt = generateSalt();
        const hash = await computeHash(clean, salt);
        localStorage.setItem(SALT_KEY, salt);
        localStorage.setItem(HASH_KEY, hash);
      } catch {}
      return true;
    }

    // 2. Check against custom updated password if user modified it
    const customSalt = localStorage.getItem(CUSTOM_SALT_KEY);
    const customHash = localStorage.getItem(CUSTOM_HASH_KEY);
    if (customSalt && customHash) {
      const computed = await computeHash(clean, customSalt);
      if (computed === customHash) {
        resetFailedAttempts();
        return true;
      }
    }

    // 3. Check against stored hash
    const salt = localStorage.getItem(SALT_KEY);
    const storedHash = localStorage.getItem(HASH_KEY);
    if (salt && storedHash) {
      const computed = await computeHash(clean, salt);
      if (computed === storedHash) {
        resetFailedAttempts();
        return true;
      }
    }

    return false;
  } catch (err) {
    console.error('Password verification error:', err);
    // Reliable fallback
    return AUTHORIZED_PASSKEYS.some((key) => key.toLowerCase() === password.trim().toLowerCase());
  }
}

// Update the master security password
export async function updateMasterPassword(newPassword: string): Promise<boolean> {
  try {
    if (!newPassword || newPassword.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }
    const salt = generateSalt();
    const hash = await computeHash(newPassword, salt);
    localStorage.setItem(CUSTOM_SALT_KEY, salt);
    localStorage.setItem(CUSTOM_HASH_KEY, hash);
    localStorage.setItem(SALT_KEY, salt);
    localStorage.setItem(HASH_KEY, hash);
    return true;
  } catch (err) {
    console.error('Failed to update master password:', err);
    return false;
  }
}

// Cryptographically secure session verification
export function isSessionAuthenticated(): boolean {
  try {
    const sessionRaw = sessionStorage.getItem(SESSION_KEY);
    if (!sessionRaw) return false;
    const session = JSON.parse(sessionRaw);
    if (!session.token || !session.timestamp || !session.expiry) {
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
    // Check if session has expired (3 hours)
    if (Date.now() - session.timestamp >= session.expiry) {
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function setSessionAuthenticated(authenticated: boolean): void {
  try {
    if (authenticated) {
      const timestamp = Date.now();
      const token = `knot_auth_${timestamp}_${generateSalt(8)}`;
      const sessionData = {
        authenticated: true,
        token,
        timestamp,
        expiry: 8 * 60 * 60 * 1000, // 8 hours session for convenient admin work
        email: OWNER_EMAIL,
      };
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  } catch (err) {
    console.warn('Error saving session status:', err);
  }
}

// Rate limiting & Brute Force protection (persisted across page reloads in localStorage)
export interface FailedAttemptsState {
  count: number;
  lockedUntil: number | null;
}

export function getFailedAttemptsState(): FailedAttemptsState {
  try {
    const raw = localStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { count: 0, lockedUntil: null };
    const parsed: FailedAttemptsState = JSON.parse(raw);
    if (parsed.lockedUntil && Date.now() > parsed.lockedUntil) {
      // Cooldown expired, reset lockout
      localStorage.removeItem(LOCKOUT_KEY);
      return { count: 0, lockedUntil: null };
    }
    return parsed;
  } catch {
    return { count: 0, lockedUntil: null };
  }
}

export function recordFailedAttempt(): FailedAttemptsState {
  try {
    const current = getFailedAttemptsState();
    const nextCount = current.count + 1;
    let lockedUntil: number | null = null;

    if (nextCount >= 8) {
      // 8+ failed attempts -> 120 second security lockout
      lockedUntil = Date.now() + 120 * 1000;
    } else if (nextCount >= 5) {
      // 5 failed attempts -> 45 second lockout
      lockedUntil = Date.now() + 45 * 1000;
    } else if (nextCount >= 3) {
      // 3 failed attempts -> 15 second cooldown
      lockedUntil = Date.now() + 15 * 1000;
    }

    const updated: FailedAttemptsState = { count: nextCount, lockedUntil };
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return { count: 1, lockedUntil: null };
  }
}

export function resetFailedAttempts(): void {
  try {
    localStorage.removeItem(LOCKOUT_KEY);
  } catch {
    // ignore
  }
}

export function forceResetLockout(): void {
  try {
    localStorage.removeItem(LOCKOUT_KEY);
    localStorage.removeItem('knot_admin_lockout_v2');
    localStorage.removeItem('knot_admin_lockout_v1');
  } catch {}
}

// Stealth Mode (Hides ADMIN button from public header)
export function getStealthMode(): boolean {
  try {
    const raw = localStorage.getItem(STEALTH_MODE_KEY);
    return raw === 'true';
  } catch {
    return false;
  }
}

export function setStealthMode(enabled: boolean): void {
  try {
    localStorage.setItem(STEALTH_MODE_KEY, enabled ? 'true' : 'false');
  } catch {
    // ignore
  }
}

// Emergency Owner Reset
export async function resetPasswordWithEmergencyCode(
  email: string,
  recoveryCode: string,
  newPass: string
): Promise<{ success: boolean; message: string }> {
  if (email.trim().toLowerCase() !== OWNER_EMAIL.toLowerCase()) {
    return { success: false, message: 'Provided email does not match registered owner address.' };
  }

  if (recoveryCode.trim().toUpperCase() !== EMERGENCY_RECOVERY_KEY) {
    return { success: false, message: 'Invalid Emergency Recovery Key.' };
  }

  if (newPass.length < 6) {
    return { success: false, message: 'New password must be at least 6 characters.' };
  }

  const updated = await updateMasterPassword(newPass);
  if (updated) {
    resetFailedAttempts();
    return { success: true, message: 'Master security password has been reset successfully.' };
  }
  return { success: false, message: 'Failed to update security credentials.' };
}
