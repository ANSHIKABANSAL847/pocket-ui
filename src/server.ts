import { cookies } from 'next/headers';
import type { Role, Session } from './types';
import { USERS } from './data';

export const SESSION_COOKIE = 'pocket_role';

/**
 * Every zone is served from the same domain (via the shell's rewrites),
 * so a cookie set by the shell's /login page is readable by all zones.
 * In production this would be a signed JWT / session id, not a plain role.
 */
export async function getSession(): Promise<Session | null> {
  const store = await cookies();
  const role = store.get(SESSION_COOKIE)?.value as Role | undefined;
  if (!role || !(role in USERS)) return null;
  return USERS[role];
}
