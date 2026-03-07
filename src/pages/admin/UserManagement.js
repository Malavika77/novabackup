import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "TEAM_MEMBER",
    status: "Active"
  });

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("http://localhost:5000/api/users");
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Failed to load users");
      }
      setUsers(Array.isArray(data?.users) ? data.users : []);
    } catch (err) {
      setError(err.message || "Unable to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this user?")) {
      fetch(`http://localhost:5000/api/users/${id}`, { method: "DELETE" })
        .then((res) => res.json().catch(() => ({})).then((data) => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
          if (!ok) throw new Error(data?.message || "Delete failed");
          setUsers(users.filter((user) => user._id !== id));
        })
        .catch((err) => setError(err.message || "Delete failed"));
    }
  };

  const handleAdd = async () => {
    try {
      setError("");
      if (!newUser.name || !newUser.email || !newUser.password) return;
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Failed to add user");
      }
      setNewUser({ name: "", email: "", password: "", role: "TEAM_MEMBER", status: "Active" });
      setShowAdd(false);
      fetchUsers();
    } catch (err) {
      setError(err.message || "Failed to add user");
    }
  };

  const updateUser = async (id, patch) => {
    try {
      setError("");
      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Update failed");
      }
      setUsers(users.map((u) => (u._id === id ? data : u)));
    } catch (err) {
      setError(err.message || "Update failed");
    }
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mgmt-container">
      <Sidebar role="ADMIN" />

      <div className="mgmt-main-content">
        <header className="mgmt-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>User Management</h2>
            <p style={{ color: "var(--text-muted)" }}>Manage platform access and user permissions.</p>
          </div>
          <button className="btn-auth-submit" style={{ width: "auto", padding: "10px 20px" }} onClick={() => setShowAdd(!showAdd)}>
            {showAdd ? "Close" : "+ Add New User"}
          </button>
        </header>

        {error && (
          <div className="mgmt-card" style={{ marginBottom: "16px", borderColor: "#ef4444" }}>
            <div style={{ color: "#ef4444", fontWeight: 600 }}>{error}</div>
          </div>
        )}

        {showAdd && (
          <div className="mgmt-card" style={{ marginBottom: "16px" }}>
            <h3 className="mgmt-card-title">Create User</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div className="input-group">
                <label className="auth-label" style={{ fontSize: "12px" }}>Full Name</label>
                <input
                  type="text"
                  className="auth-input"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label className="auth-label" style={{ fontSize: "12px" }}>Email</label>
                <input
                  type="email"
                  className="auth-input"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label className="auth-label" style={{ fontSize: "12px" }}>Password</label>
                <input
                  type="password"
                  className="auth-input"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label className="auth-label" style={{ fontSize: "12px" }}>Role</label>
                <select
                  className="auth-input"
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="TEAM_LEAD">TEAM_LEAD</option>
                  <option value="TEAM_MEMBER">TEAM_MEMBER</option>
                </select>
              </div>
            </div>
            <button onClick={handleAdd} className="btn-auth-submit">Create User</button>
          </div>
        )}

        <div style={{ marginBottom: "24px", display: "flex", gap: "15px" }}>
          <input
            type="text"
            placeholder="Search by name or email..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="user-table-container">
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>User Info</th>
                <th>Role</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={4} style={{ padding: "16px", color: "var(--text-muted)", textAlign: "center" }}>
                    Loading users...
                  </td>
                </tr>
              )}
              {filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div style={{ fontWeight: "700", color: "var(--secondary)" }}>{user.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{user.email}</div>
                  </td>
                  <td>
                    <select
                      className="inline-select"
                      value={user.role}
                      onChange={(e) => updateUser(user._id, { role: e.target.value })}
                    >
                      <option value="ADMIN">ADMIN</option>
                      <option value="TEAM_LEAD">TEAM_LEAD</option>
                      <option value="TEAM_MEMBER">TEAM_MEMBER</option>
                    </select>
                  </td>
                  <td>
                    <select
                      className="inline-select"
                      value={user.status || "Active"}
                      onChange={(e) => updateUser(user._id, { status: e.target.value })}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button onClick={() => handleDelete(user._id)} className="btn-delete-action">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && filteredUsers.length === 0 && (
            <div style={{ padding: "40px", textAlign: "center", color: "var(--text-muted)" }}>
              No users found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserManagement;
