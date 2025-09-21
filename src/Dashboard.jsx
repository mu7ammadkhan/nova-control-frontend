export default function Dashboard({ goUsers, onLogout }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return (
      <div className="container text-center mt-5">
        <h4>Not logged in</h4>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center">
        <h3 className="mb-0">Dashboard</h3>
        <div className="ms-auto">
          <button className="btn btn-outline-danger" onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div className="row g-3 mt-2">
        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body">
              <h5 className="mb-1">Welcome, {user.name} 👋</h5>
              <div className="text-muted">Role: {user.role}</div>
            </div>
          </div>
        </div>

        {user.role === "admin" && (
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="mb-2">User Management</h5>
                <p className="text-muted flex-grow-1">Create and view users for the system.</p>
                <button className="btn btn-primary mt-auto" onClick={goUsers}>Open Users</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
