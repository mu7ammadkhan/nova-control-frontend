import Sidebar from '../components/layout/Sidebar.jsx';
import Topbar from '../components/layout/Topbar.jsx';

export default function Schedules() {
  return (
    <div className="d-flex min-vh-100 bg-body-tertiary">
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Topbar />
        <main className="container py-4">
          <h4 className="mb-3"><i className="fa-solid fa-clock me-2"></i>Schedules</h4>
          <p className="text-body-secondary">Yahan schedules banenge (AC on/off, lights, etc). (Next step)</p>
        </main>
      </div>
    </div>
  );
}
