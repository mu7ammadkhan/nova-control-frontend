import { useEffect, useRef, useState } from "react";

export default function UsersPage({ onBack }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);

  // form refs (for modal)
  const nameRef = useRef(null);
  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const roleRef = useRef(null);
  const activeRef = useRef(null);

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost/home-automation-backend/api/users_list.php");
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Failed to load users");
      setRows(data.data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    setErr("");
    try {
      const payload = {
        name: nameRef.current.value.trim(),
        username: usernameRef.current.value.trim(),
        email: emailRef.current.value.trim(),
        password: passwordRef.current.value,
        role: roleRef.current.value,
        is_active: activeRef.current.checked ? 1 : 0,
      };
      const res = await fetch("http://localhost/home-automation-backend/api/users_create.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Create failed");
      // close modal & refresh
      const modalEl = document.getElementById("createUserModal");
      const modal = window.bootstrap?.Modal.getInstance(modalEl) || new window.bootstrap.Modal(modalEl);
      modal.hide();
      // clear form
      e.target.reset();
      await load();
    } catch (e) {
      setErr(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center mb-3">
        <button className="btn btn-outline-secondary me-2" onClick={onBack}>
          ← Back
        </button>
        <h3 className="mb-0">Users</h3>
        <div className="ms-auto">
          <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#createUserModal">
            + New User
          </button>
        </div>
      </div>

      {err && <div className="alert alert-danger">{err}</div>}

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border" role="status" />
              <div className="mt-2 text-muted">Loading users…</div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center text-muted">
                        No users yet.
                      </td>
                    </tr>
                  ) : (
                    rows.map((u, i) => (
                      <tr key={u.id}>
                        <td>{i + 1}</td>
                        <td>{u.name}</td>
                        <td>{u.username}</td>
                        <td>{u.email}</td>
                        <td>
                          <span className={`badge ${u.role === "admin" ? "bg-danger" : "bg-secondary"}`}>{u.role}</span>
                        </td>
                        <td>
                          <span className={`badge ${u.is_active ? "bg-success" : "bg-outline-secondary text-dark border"}`}>
                            {u.is_active ? "Active" : "Disabled"}
                          </span>
                        </td>
                        <td className="text-nowrap">{new Date(u.created_at).toLocaleString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Create User Modal */}
      <div className="modal fade" id="createUserModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-4">
            <form onSubmit={handleCreate}>
              <div className="modal-header">
                <h5 className="modal-title">Create User</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label">Name</label>
                    <input ref={nameRef} className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Username</label>
                    <input ref={usernameRef} className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Role</label>
                    <select ref={roleRef} className="form-select" defaultValue="user">
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Email</label>
                    <input ref={emailRef} type="email" className="form-control" required />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Password</label>
                    <input ref={passwordRef} type="password" className="form-control" required />
                  </div>
                  <div className="col-12 form-check ms-1">
                    <input ref={activeRef} id="is_active" type="checkbox" className="form-check-input" defaultChecked />
                    <label htmlFor="is_active" className="form-check-label">Active</label>
                  </div>
                </div>
                {err && <div className="alert alert-danger mt-3 mb-0">{err}</div>}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Saving…" : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}
