import Sidebar from '../components/layout/Sidebar.jsx';
import MobileSidebar from '../components/layout/MobileSidebar.jsx'; // ✅ mobile offcanvas
import Topbar from '../components/layout/Topbar.jsx';
import StatCard from '../components/dashboard/StatCard.jsx';
import DeviceTable from '../components/dashboard/DeviceTable.jsx';
import ScheduleList from '../components/dashboard/ScheduleList.jsx';

export default function Dashboard() {
  // placeholders (next step: backend se fetch)
  const TOTAL_DEVICES = 24;
  const ACTIVE_ROOMS  = 7;

  return (
    <div className="d-flex min-vh-100 bg-body-tertiary">
      {/* Desktop sidebar (lg+) */}
      <Sidebar />

      {/* ✅ Mobile offcanvas sidebar (Topbar ka hamburger isko open karta hai) */}
      <MobileSidebar />

      {/* Main area */}
      <div className="flex-grow-1 d-flex flex-column">
        <Topbar />

        <main className="container-fluid py-4">
          {/* KPI cards */}
          <div className="row g-3 mb-3">
            <div className="col-12 col-md-6">
              <StatCard title="Total Devices" value={String(TOTAL_DEVICES)} icon="fa-solid fa-plug" />
            </div>
            <div className="col-12 col-md-6">
              <StatCard title="Active Rooms" value={String(ACTIVE_ROOMS)} icon="fa-solid fa-house" />
            </div>
          </div>

          {/* Content */}
          <div className="row g-3">
            <div className="col-12 col-xl-8">
              <DeviceTable />
            </div>
            <div className="col-12 col-xl-4">
              <ScheduleList />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
