export default function MobileSidebar() {
  return (
    <div
      className="offcanvas offcanvas-start"
      tabIndex="-1"
      id="mobileSidebar"
      aria-labelledby="mobileSidebarLabel"
    >
      <div className="offcanvas-header">
        <h5 className="offcanvas-title d-flex align-items-center gap-2" id="mobileSidebarLabel">
          <i className="fa-solid fa-house-signal text-primary"></i> Nova Control
        </h5>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>

      <div className="offcanvas-body d-flex flex-column">
        <nav className="list-group">
          <a href="/dashboard" className="list-group-item list-group-item-action">
            <i className="fa-solid fa-gauge me-2"></i> Dashboard
          </a>
          <a href="/rooms" className="list-group-item list-group-item-action">
            <i className="fa-solid fa-layer-group me-2"></i> Rooms
          </a>
          <a href="/schedules" className="list-group-item list-group-item-action">
            <i className="fa-solid fa-clock me-2"></i> Schedules
          </a>
          <a href="/admin" className="list-group-item list-group-item-action">
            <i className="fa-solid fa-user-shield me-2"></i> Admin Panel
          </a>
        </nav>

        <div className="mt-auto small text-body-secondary pt-3">
          <i className="fa-solid fa-lock me-1"></i> Logged in
        </div>
      </div>
    </div>
  );
}
