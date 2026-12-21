import type { ReactNode } from 'react';
import type { Session, ZoneName } from './types';
import pkg from '../package.json';
import { Sidebar, type SidebarItem } from './Sidebar';

/** Version of the installed pocket-ui package (read from its own package.json). */
export const UI_VERSION: string = pkg.version;

/**
 * Shared layout SKELETON rendered by every microfrontend.
 *
 * The header and footer are NOT in this file. On every render the app asks the
 * shell for them (GET {SHELL_URL}/ui/frame), and the shell builds them from
 * shared-ui on GitHub Pages: change those files and every app shows the change,
 * with no rebuild. The shell also sends the menu ITEMS; the <Sidebar> component
 * of this package draws them, so the sidebar's LOOK is versioned with pocket-ui.
 *
 * Links BETWEEN zones are plain <a> tags (full page load into another app).
 * Links INSIDE a zone use next/link in that zone's own pages (soft navigation).
 */
const SHELL_URL = process.env.SHELL_URL ?? 'http://localhost:3000';

interface Frame {
  header: string;
  sidebar: string;
  footer: string;
  zoneColor: string;
  /** Menu items (sent by shells that support <Sidebar>). */
  nav?: SidebarItem[];
  comingSoon?: string[];
}

/** Used only if the shell cannot be reached, so the app keeps working. */
const FALLBACK_FRAME: Frame = {
  header: '<header class="topbar"><a href="/" class="brand"><span class="brand-mark">P</span> Pocket <b>HRMS</b></a></header>',
  sidebar: '<nav class="sidebar"><a href="/" class="nav-item">Home</a></nav>',
  footer: '',
  zoneColor: '#6b7280',
};

async function loadFrame(zone: ZoneName, version: string, session: Session | null): Promise<Frame> {
  const query = new URLSearchParams({ zone, version });
  if (session) query.set('role', session.role);
  try {
    const res = await fetch(`${SHELL_URL}/ui/frame?${query}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) throw new Error(`shell answered ${res.status}`);
    return (await res.json()) as Frame;
  } catch (err) {
    console.error(`[AppFrame] could not load shared UI from ${SHELL_URL}, using fallback:`, err);
    return FALLBACK_FRAME;
  }
}

/** Inserts server-made HTML without adding a box to the layout. */
function Html({ html }: { html: string }) {
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;
}

export async function AppFrame({
  zone,
  version,
  session,
  children,
}: {
  zone: ZoneName;
  version: string;
  session: Session | null;
  children: ReactNode;
}) {
  const frame = await loadFrame(zone, version, session);
  return (
    <div className="frame" style={{ ['--zone' as string]: frame.zoneColor }}>
      <Html html={frame.header} />

      <div className="body">
        {frame.nav ? <Sidebar items={frame.nav} comingSoon={frame.comingSoon} /> : <Html html={frame.sidebar} />}

        <main className="content">
          {session ? (
            children
          ) : (
            <div className="card center">
              <h2>Please sign in</h2>
              <p className="muted">The session cookie is shared by every microfrontend.</p>
              <a className="btn" href="/login">
                Go to login
              </a>
            </div>
          )}
        </main>
      </div>

      <Html html={frame.footer} />

      <div
        title="Version of the @anshikabansal847/pocket-ui package installed in this app"
        style={{
          position: 'fixed', left: 12, bottom: 12, padding: '6px 10px', borderRadius: 999,
          background: '#7c3aed', color: '#fff', fontSize: 12, boxShadow: '0 2px 8px rgba(0,0,0,.2)',
        }}
      >
        📦 pocket-ui <b>v{UI_VERSION}</b>
      </div>
    </div>
  );
}
