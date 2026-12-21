/**
 * <Sidebar> - left menu of every Pocket HRMS app.
 *
 * DESIGN v2: dark sidebar, icon tiles, accent bar on the active item and
 * "coming soon" modules as small chips.
 * The ITEMS come at runtime from the shell (shared-ui/config.json on GitHub
 * Pages); this component only decides how they LOOK. A new look = a new
 * pocket-ui version, which each app adopts when it wants.
 */
export const SIDEBAR_VERSION = 2;

export interface SidebarItem {
  zone: string;
  href: string;
  label: string;
  icon: string;
  active?: boolean;
}

/** Styles live with the component, so v2 needs no change to the shared CSS. */
const CSS = `
.sidebar.sb2 { background: #29df14; border-right: 0; color: #cbd5e1; padding: 16px 12px; }
.sb2-title { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #64748b; margin: 4px 8px 10px; }
.sb2-item { display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 10px; color: #cbd5e1; position: relative; margin-bottom: 2px; }
.sb2-item:hover { background: #46a416; color: #fff; }
.sb2-item.active { background: #27b624; color: #fff; font-weight: 600; }
.sb2-item.active::before { content: ''; position: absolute; left: -12px; top: 8px; bottom: 8px; width: 4px; border-radius: 0 4px 4px 0; background: #a78bfa; }
.sb2-icon { width: 30px; height: 30px; border-radius: 8px; display: grid; place-items: center; background: #1e293b; font-size: 15px; }
.sb2-item.active .sb2-icon { background: #16a34a; color: #fff; }
.sb2-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 8px; }
.sb2-chip { font-size: 11px; padding: 3px 8px; border-radius: 999px; background: #1e293b; color: #64748b; }
.sb2-version { margin: 24px 8px 0; font-size: 11px; color: #a78bfa; }
`;

export function Sidebar({ items, comingSoon = [] }: { items: SidebarItem[]; comingSoon?: string[] }) {
  return (
    <nav className="sidebar sb2">
      <style>{CSS}</style>
      <div className="sb2-title">My HRMS</div>
      {items.map((item) => (
        // Plain <a>: other modules are other apps, so this is a full page load
        <a key={item.href} href={item.href} className={item.active ? 'sb2-item active' : 'sb2-item'}>
          <span className="sb2-icon">{item.icon}</span>
          {item.label}
        </a>
      ))}

      {comingSoon.length > 0 && (
        <>
          <div className="sb2-title" style={{ marginTop: 18 }}>Coming soon</div>
          <div className="sb2-chips">
            {comingSoon.map((label) => (
              <span key={label} className="sb2-chip">{label}</span>
            ))}
          </div>
        </>
      )}

      <div className="sb2-version">✦ Sidebar v{SIDEBAR_VERSION}</div>
    </nav>
  );
}
