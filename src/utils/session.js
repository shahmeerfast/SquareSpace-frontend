/**
 * Session management utilities for guest users
 */

const SESSION_KEY = 'guestSessionId';

/**
 * Get or create a session ID for guest users
 * @returns {string} Session ID
 */
export function getSessionId() {
  let sessionId = localStorage.getItem(SESSION_KEY);
  
  if (!sessionId) {
    sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem(SESSION_KEY, sessionId);
  }
  
  return sessionId;
}

/**
 * Clear the current session
 */
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/**
 * Check if a session exists
 * @returns {boolean}
 */
export function hasSession() {
  return !!localStorage.getItem(SESSION_KEY);
}

/**
 * Get session info
 * @returns {object} Session information
 */
export function getSessionInfo() {
  const sessionId = getSessionId();
  const created = sessionId.split('-')[1];
  
  return {
    sessionId,
    createdAt: created ? new Date(parseInt(created)) : null,
  };
}
