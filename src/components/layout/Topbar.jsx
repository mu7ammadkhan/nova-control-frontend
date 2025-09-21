export default function Topbar() {
  return (
    <header className="border-bottom bg-body position-sticky top-0 z-3">
      <div className="container-fluid py-2 d-flex align-items-center gap-2">
        {/* Mobile: hamburger to open offcanvas */}
        <button
          className="btn btn-sm btn-outline-secondary d-lg-none"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#mobileSidebar"
          aria-controls="mobileSidebar"
          aria-label="Open navigation"
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        {/* Brand (click -> Dashboard) */}
        <a href="/dashboard" className="d-flex align-items-center gap-2 text-decoration-none">
          <i className="fa-solid fa-house-signal fs-4 text-primary"></i>
          <span className="fw-bold text-body">Nova Control</span>
        </a>

        {/* Search (hidden on xs) */}
        <div className="ms-auto d-none d-md-flex align-items-center" style={{ maxWidth: 360 }}>
          <div className="input-group input-group-sm">
            <span className="input-group-text bg-transparent border-end-0">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>
            <input className="form-control border-start-0" placeholder="Search devices, rooms..." />
          </div>
        </div>

        {/* Actions */}
        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-sm btn-outline-secondary" id="themeToggleBtn" title="Toggle theme">
            <i className="fa-solid fa-moon"></i>
          </button>
          <a className="btn btn-sm btn-primary d-none d-sm-inline-flex lift-sm shadow-glow" href="/rooms">
            <i className="fa-solid fa-plus me-2"></i>Add Device
          </a>
        </div>
      </div>
    </header>
  );
}
