import { useEffect, useState } from "react";

export default function Topbar() {
  const [apiStatus, setApiStatus] = useState("checking"); // checking | online | offline
  const [latency, setLatency] = useState(null);

  const API_BASE = (import.meta.env.VITE_API_BASE || "").replace(/\/+$/, "");

  async function ping() {
    if (!API_BASE) return setApiStatus("offline");
    setApiStatus("checking");
    const t0 = performance.now();
    try {
      const res = await fetch(`${API_BASE}/ping.php`, { cache: "no-store" });
      if (!res.ok) throw new Error("bad status");
      await res.json();
      setLatency(Math.round(performance.now() - t0));
      setApiStatus("online");
    } catch {
      setLatency(null);
      setApiStatus("offline");
    }
  }

  useEffect(() => { ping(); }, []);

  const pillClass =
    apiStatus === "online"
      ? "text-bg-success"
      : apiStatus === "checking"
      ? "text-bg-secondary"
      : "text-bg-danger";

  const pillText =
    apiStatus === "online"
      ? `API • Online${latency ? ` ${latency}ms` : ""}`
      : apiStatus === "checking"
      ? "API • Checking…"
      : "API • Offline";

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
          {/* API status pill + retry */}
          <span className={`badge rounded-pill ${pillClass}`}>{pillText}</span>
          <button className="btn btn-sm btn-outline-secondary" onClick={ping} title="Retry API check">
            <i className="fa-solid fa-rotate"></i>
          </button>

          <button className="btn btn-sm btn-outline-secondary" id="themeToggleBtn" title="Toggle theme">
            <i className="fa-solid fa-moon"></i>
          </button>
          <a className="btn btn-sm btn-primary d-none d-sm-inline-flex" href="/rooms">
            <i className="fa-solid fa-plus me-2"></i>Add Device
          </a>
        </div>
      </div>
    </header>
  );
}
