import { useEffect, useState } from "react";
import Sidebar from '../components/layout/Sidebar.jsx';
import Topbar from '../components/layout/Topbar.jsx';

const ADMIN_PASSWORD = "admin123"; // 🔁 change here

export default function AdminPanel() {
  const [authed, setAuthed] = useState(localStorage.getItem("adminAuth") === "true");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // mock users (next step: connect to PHP/MySQL)
  const [users, setUsers] = useState([
    { id: 1, email: "admin@example.com", role: "admin" },
    { id: 2, email: "user1@gmail.com", role: "user" },
  ]);
  const [newEmail, setNewEmail] = useState("");

  useEffect(() => {
    if (authed) {
      localStorage.setItem("adminAuth", "true");
    }
  }, [authed]);

  function handleLogin(e) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError("");
    } else {
      setError("Wrong password");
    }
  }

  function addUser() {
    if (!newEmail.trim()) return;
    const exists = users.some(u => u.email.toLowerCase() === newEmail.toLowerCase());
    if (exists) return;
    setUsers(prev => [...prev, { id: Date.now(), email: newEmail.trim(), role: "user" }]);
    setNewEmail("");
  }

  function removeUser(id) {
    setUsers(prev => prev.filter(u => u.id !== id));
  }

  if (!authed) {
    return (
      <div className="d-flex min-vh-100 bg-body-tertiary">
        <Sidebar />
        <div className="flex-grow-1 d-flex flex-column">
          <Topbar />
          <main className="container py-5" style={{maxWidth: 480}}>
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="mb-3"><i className="fa-solid fa-user-shield me-2"></i>Admin Panel</h5>
                <p className="text-body-secondary">Sirf Admin ke liye. Meharbani karke password enter karein.</p>
                <form onSubmit={handleLogin} className="d-grid gap-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Admin Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {error && <div className="alert alert-danger py-2 mb-0">{error}</div>}
                  <button className="btn btn-primary" type="submit">Enter</button>
                </form>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex min-vh-100 bg-body-tertiary">
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Topbar />
        <main className="container py-4">
          <h4 className="mb-4"><i className="fa-solid fa-user-shield me-2"></i>Admin Panel</h4>

          <div className="row g-3">
            {/* Users management */}
            <div className="col-12 col-lg-6">
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-body fw-semibold">
                  <i className="fa-solid fa-users me-2"></i>Users
                </div>
                <div className="card-body">
                  <div className="input-group mb-3">
                    <span className="input-group-text"><i className="fa-solid fa-envelope"></i></span>
                    <input
                      className="form-control"
                      placeholder="Add user by Gmail"
                      value={newEmail}
                      onChange={(e)=>setNewEmail(e.target.value)}
                    />
                    <button className="btn btn-primary" onClick={addUser}>Add</button>
                  </div>

                  <div className="table-responsive">
                    <table className="table align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Email</th>
                          <th>Role</th>
                          <th className="text-end">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map(u => (
                          <tr key={u.id}>
                            <td>{u.email}</td>
                            <td>
                              <span className={`badge ${u.role === 'admin' ? 'text-bg-primary' : 'text-bg-secondary'}`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="text-end">
                              {u.role !== 'admin' && (
                                <button className="btn btn-sm btn-outline-danger" onClick={()=>removeUser(u.id)}>
                                  <i className="fa-solid fa-trash"></i>
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="card-footer small text-body-secondary">
                  Note: Ye mock hai. Next step me ye PHP/MySQL se connect hoga.
                </div>
              </div>
            </div>

            {/* System control placeholder */}
            <div className="col-12 col-lg-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header bg-body fw-semibold">
                  <i className="fa-solid fa-sliders me-2"></i>Home Automation Control
                </div>
                <div className="card-body">
                  <p className="text-body-secondary mb-3">
                    Yahan se pure system ka control hoga (scenes, global on/off, maintenance mode, etc.).
                    Next step me yeh actions backend/ESP32 se wire honge.
                  </p>
                  <div className="d-flex gap-2 flex-wrap">
                    <button className="btn btn-outline-primary"><i className="fa-solid fa-power-off me-2"></i>All Devices Off</button>
                    <button className="btn btn-outline-success"><i className="fa-solid fa-bolt me-2"></i>All Devices On</button>
                    <button className="btn btn-outline-warning"><i className="fa-solid fa-screwdriver-wrench me-2"></i>Maintenance Mode</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
