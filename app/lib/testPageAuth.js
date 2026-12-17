/**
 * Password gate for unreleased pages. This repository is public, so only a
 * salted PBKDF2 hash lives here. That is safe because the password is long and
 * random: never swap it for a short or guessable one.
 *
 * To change it, hash a new random password with the same parameters. Anyone
 * already in has to enter the new one, since the session remembers the hash.
 */
const SALT = 'b374f31c7bf614f73cf82568977c070b';
const HASH = 'ce80e5decff89747e980ed8b3450b5dc117c8cc64a91dd9274cc162028c41556';
const ITERATIONS = 100000;
const SESSION_KEY = 'testPageAccess';

/** @param {string} hex */
const fromHex = (hex) =>
  Uint8Array.from(hex.match(/../g), (byte) => parseInt(byte, 16));

/** @param {string} password */
export async function isTestPassword(password) {
  if (!password || password.length > 100) return false;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = new Uint8Array(
    await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        hash: 'SHA-256',
        salt: fromHex(SALT),
        iterations: ITERATIONS,
      },
      key,
      256,
    ),
  );
  const expected = fromHex(HASH);
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= bits[i] ^ expected[i];
  return diff === 0;
}

/** @param {import('./session').AppSession} session */
export const hasTestAccess = (session) => session.get(SESSION_KEY) === HASH;

/** @param {import('./session').AppSession} session */
export const grantTestAccess = (session) => session.set(SESSION_KEY, HASH);
