import { createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_SESSION_COOKIE = 'apihimal_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8;

function sign(payload: string) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) throw new Error('ADMIN_PASSWORD is not configured.');
  return createHmac('sha256', secret).update(payload).digest('base64url');
}

export function createAdminSession() {
  const username = process.env.ADMIN_USERNAME;
  if (!username || !process.env.ADMIN_PASSWORD) {
    throw new Error('Admin credentials are not configured.');
  }
  const payload = Buffer.from(
    JSON.stringify({ username, expiresAt: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS }),
  ).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function isValidAdminSession(token?: string) {
  if (!token || !process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) return false;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) return false;
  let expectedSignature: string;
  try {
    expectedSignature = sign(payload);
  } catch {
    return false;
  }
  const actual = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      username?: unknown;
      expiresAt?: unknown;
    };
    return session.username === process.env.ADMIN_USERNAME &&
      typeof session.expiresAt === 'number' &&
      session.expiresAt > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function credentialsMatch(username: string, password: string) {
  const configuredUsername = process.env.ADMIN_USERNAME;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredUsername || !configuredPassword) return false;
  const suppliedUsername = Buffer.from(username);
  const expectedUsername = Buffer.from(configuredUsername);
  const suppliedPassword = Buffer.from(password);
  const expectedPassword = Buffer.from(configuredPassword);
  return suppliedUsername.length === expectedUsername.length &&
    suppliedPassword.length === expectedPassword.length &&
    timingSafeEqual(suppliedUsername, expectedUsername) &&
    timingSafeEqual(suppliedPassword, expectedPassword);
}
