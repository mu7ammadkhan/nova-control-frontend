export default function StatCard({ title, value, icon }) {
  return (
    <div className="card border-0 stat-card lift-sm">
      <div className="card-body d-flex align-items-center gap-3">
        <div className="icon-wrap">
          <i className={`${icon} fa-lg`}></i>
        </div>
        <div className="flex-grow-1">
          <div className="small text-body-secondary">{title}</div>
          <div className="fs-2 fw-semibold">{value}</div>
        </div>
      </div>
    </div>
  );
}
