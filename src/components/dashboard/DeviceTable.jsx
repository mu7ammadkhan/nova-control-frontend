const MOCK = [
  { id: 1, name: 'Living Lamp', room: 'Living Room', type: 'Light', status: 'On', signal: 92 },
  { id: 2, name: 'Main AC', room: 'Bedroom', type: 'AC', status: 'Off', signal: 78 },
  { id: 3, name: 'Garage Door', room: 'Garage', type: 'Door', status: 'Closed', signal: 88 },
  { id: 4, name: 'Garden Pump', room: 'Outdoor', type: 'Pump', status: 'On', signal: 67 },
];

export default function DeviceTable() {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-body d-flex flex-wrap gap-2 align-items-center justify-content-between">
        <div className="fw-semibold"><i className="fa-solid fa-lightbulb me-2"></i> Devices</div>
        <div className="d-flex gap-2 flex-wrap">
          <input className="form-control form-control-sm" placeholder="Filter..." />
          <select className="form-select form-select-sm">
            <option>All Types</option>
            <option>Light</option>
            <option>AC</option>
            <option>Door</option>
            <option>Pump</option>
          </select>
        </div>
      </div>

      {/* Mobile: card list */}
      <div className="d-block d-md-none p-2">
        <div className="row g-2">
          {MOCK.map(d => (
            <div key={d.id} className="col-12">
              <div className="device-list-card card border-0">
                <div className="card-body d-flex gap-3">
                  <div className="icon-wrap" style={{ width: 44, height: 44 }}>
                    <i className="fa-solid fa-plug"></i>
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-medium">{d.name}</div>
                    <div className="small text-body-secondary">{d.room} • {d.type}</div>
                    <div className="mt-2 d-flex align-items-center gap-2">
                      <span className={`badge ${d.status === 'On' ? 'text-bg-success' : 'text-bg-secondary'}`}>{d.status}</span>
                      <div className="progress flex-grow-1" role="progressbar" aria-valuenow={d.signal} aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar" style={{ width: `${d.signal}%` }}>{d.signal}%</div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <button className="btn btn-sm btn-outline-secondary"><i className="fa-solid fa-pen"></i></button>
                    <button className="btn btn-sm btn-outline-danger"><i className="fa-solid fa-trash"></i></button>
                    <button className="btn btn-sm btn-primary"><i className="fa-solid fa-power-off"></i></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop/Tablet: table */}
      <div className="table-responsive d-none d-md-block">
        <table className="table align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Room</th>
              <th>Type</th>
              <th>Status</th>
              <th>Signal</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {MOCK.map(d => (
              <tr key={d.id}>
                <td className="fw-medium">{d.name}</td>
                <td>{d.room}</td>
                <td>{d.type}</td>
                <td>
                  <span className={`badge ${d.status === 'On' ? 'text-bg-success' : 'text-bg-secondary'}`}>
                    {d.status}
                  </span>
                </td>
                <td style={{minWidth: 160}}>
                  <div className="progress" role="progressbar" aria-valuenow={d.signal} aria-valuemin="0" aria-valuemax="100">
                    <div className="progress-bar" style={{ width: `${d.signal}%` }}>{d.signal}%</div>
                  </div>
                </td>
                <td className="text-end">
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-secondary"><i className="fa-solid fa-pen"></i></button>
                    <button className="btn btn-sm btn-outline-danger"><i className="fa-solid fa-trash"></i></button>
                    <button className="btn btn-sm btn-primary"><i className="fa-solid fa-power-off"></i></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card-footer d-flex justify-content-between">
        <span className="small text-body-secondary">Showing {MOCK.length} devices</span>
        <nav>
          <ul className="pagination pagination-sm mb-0">
            <li className="page-item disabled"><span className="page-link">Prev</span></li>
            <li className="page-item active"><span className="page-link">1</span></li>
            <li className="page-item"><a className="page-link" href="#">2</a></li>
            <li className="page-item"><a className="page-link" href="#">Next</a></li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
