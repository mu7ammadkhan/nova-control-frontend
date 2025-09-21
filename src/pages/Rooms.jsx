import Sidebar from '../components/layout/Sidebar.jsx';
import Topbar from '../components/layout/Topbar.jsx';

export default function Rooms() {
  return (
    <div className="d-flex min-vh-100 bg-body-tertiary">
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Topbar />
        <main className="container py-4">
          <h4 className="mb-3"><i className="fa-solid fa-layer-group me-2"></i>Rooms</h4>
          <p className="text-body-secondary">Yahan rooms ka list/management aayega. (Next step: backend + ESP32)</p>
        </main>
      </div>
    </div>
  );
}
