/**
 * <Sidebar> - left menu of every Pocket HRMS app.
 *
 * DESIGN v1: light sidebar, same look as the original HTML sidebar.
 * The ITEMS come at runtime from the shell (shared-ui/config.json on GitHub
 * Pages); this component only decides how they LOOK. A new look = a new
 * pocket-ui version, which each app adopts when it wants.
 */
export const SIDEBAR_VERSION = 1;

export interface SidebarItem {
  zone: string;
  href: string;
  label: string;
  icon: string;
  active?: boolean;
}

export function Sidebar({ items, comingSoon = [] }: { items: SidebarItem[]; comingSoon?: string[] }) {
  return (
    <nav className="sidebar">
      {items.map((item) => (
        // Plain <a>: other modules are other apps, so this is a full page load
        <a key={item.href} href={item.href} className={item.active ? 'nav-item active' : 'nav-item'}>
          <span className="nav-icon">{item.icon}</span>
          {item.label}
        </a>
      ))}

      {comingSoon.length > 0 && <div className="nav-sep">Future zones</div>}
      {comingSoon.map((label) => (
        <span key={label} className="nav-item disabled">
          {label}
        </span>
      ))}

      <div className="nav-sep" style={{ marginTop: 24 }}>
        Sidebar v{SIDEBAR_VERSION}
      </div>
    </nav>
  );
}
