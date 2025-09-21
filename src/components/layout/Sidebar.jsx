import { useState } from 'react';

const items = [
  { icon: 'fa-layer-group', label: 'Rooms', path: '/rooms' },
  { icon: 'fa-clock', label: 'Schedules', path: '/schedules' },
  { icon: 'fa-user-shield', label: 'Admin Panel', path: '/admin' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar border-end bg-body ${collapsed ? 'collapsed' : ''}`}>
      <div className="d-none d-lg-flex flex-column h-100">
        <div className="d-flex align-items-center justify-content-between px-3 py-3">
          <a href="/dashboard" className="d-flex align-items-center gap-2 text-decoration-none">
            <i className="fa-solid fa-house-signal text-primary fs-4"></i>
            <span className="fw-bold text-body">Dashboard</span>
          </a>
          <button
            className="btn btn-sm btn-outline-secondary d-none d-lg-inline-flex"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar"
          >
            <i className={`fa-solid ${collapsed ? 'fa-angles-right' : 'fa-angles-left'}`}></i>
          </button>
        </div>

        <nav className="px-2">
          {items.map((it) => (
            <a key={it.label} href={it.path} className="nav-link d-flex align-items-center gap-2 px-3 py-2">
              <i className={`fa-solid ${it.icon}`}></i>
              <span className="label">{it.label}</span>
            </a>
          ))}
        </nav>

        <div className="mt-auto p-3 small text-body-secondary">
          <i className="fa-solid fa-lock me-1"></i> Logged in
        </div>
      </div>
    </aside>
  );
}
