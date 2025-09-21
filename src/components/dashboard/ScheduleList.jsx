const SCHEDULES = [
  { id: 1, title: 'Morning Warmup', time: '06:30 daily', target: 'Bedroom AC → On' },
  { id: 2, title: 'Maghrib Lights', time: 'Sunset daily', target: 'Living Lights → On' },
  { id: 3, title: 'Goodnight', time: '23:30 daily', target: 'All Lights → Off' },
];

export default function ScheduleList() {
  return (
    <div className="card border-0 shadow-sm lift-sm">
      <div className="card-header bg-body fw-semibold">
        <i className="fa-solid fa-clock me-2"></i> Schedules
      </div>
      <ul className="list-group list-group-flush">
        {SCHEDULES.map(s => (
          <li key={s.id} className="list-group-item d-flex justify-content-between align-items-start">
            <div>
              <div className="fw-medium">{s.title}</div>
              <div className="small text-body-secondary">{s.time} • {s.target}</div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <button className="btn btn-sm btn-outline-secondary"><i className="fa-solid fa-pen"></i></button>
              <button className="btn btn-sm btn-outline-danger"><i className="fa-solid fa-trash"></i></button>
              <div className="form-check form-switch ms-2">
                <input className="form-check-input" type="checkbox" defaultChecked aria-label="Enable schedule" />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="card-footer">
        <button className="btn btn-sm btn-primary w-100 lift-sm">
          <i className="fa-solid fa-plus me-2"></i>Add Schedule
        </button>
      </div>
    </div>
  );
}
