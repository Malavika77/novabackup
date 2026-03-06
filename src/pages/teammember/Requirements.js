import React, { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";
import TopBar from "../../components/TopBar";

function Requirements() {
  const [requirements, setRequirements] = useState([]);
  const [newReq, setNewReq] = useState({
    title: "",
    type: "Functional",
    priority: "Medium",
    status: "Pending",
    description: "",
  });

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/requirements")
      .then((res) => res.json())
      .then((data) => setRequirements(data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ ADD
  const handleAdd = async () => {
    if (!newReq.title) return;

    try {
      const res = await fetch("http://localhost:5000/api/requirements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReq),
      });

      const data = await res.json();
      setRequirements([...requirements, data]);

      setNewReq({
        title: "",
        type: "Functional",
        priority: "Medium",
        status: "Pending",
        description: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ UPDATE
  const updateRequirement = async (id, field, value) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/requirements/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ [field]: value }),
        }
      );

      const updated = await res.json();

      setRequirements(
        requirements.map((req) =>
          req._id === id ? updated : req
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this requirement?")) return;

    try {
      await fetch(
        `http://localhost:5000/api/requirements/${id}`,
        { method: "DELETE" }
      );

      setRequirements(
        requirements.filter((r) => r._id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_MEMBER" />
      <div className="mgmt-main-content">
        <TopBar />
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "700", color: "var(--secondary)" }}>
            Requirement Management
          </h2>
          <p style={{ color: "var(--text-muted)" }}>
            Define and track system specifications for NOVA.
          </p>
        </header>

        <div className="mgmt-layout-grid">
          <div className="mgmt-card">
            <h3 className="mgmt-card-title">Create New</h3>

            <div className="input-group">
              <label className="auth-label" style={{ fontSize: "12px" }}>Title</label>
              <input
                type="text"
                className="auth-input"
                value={newReq.title}
                onChange={(e) => setNewReq({ ...newReq, title: e.target.value })}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div className="input-group">
                <label className="auth-label" style={{ fontSize: "12px" }}>Type</label>
                <select
                  className="auth-input"
                  value={newReq.type}
                  onChange={(e) => setNewReq({ ...newReq, type: e.target.value })}
                >
                  <option value="Functional">Functional</option>
                  <option value="Non-Functional">Non-Functional</option>
                </select>
              </div>
              <div className="input-group">
                <label className="auth-label" style={{ fontSize: "12px" }}>Priority</label>
                <select
                  className="auth-input"
                  value={newReq.priority}
                  onChange={(e) => setNewReq({ ...newReq, priority: e.target.value })}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label className="auth-label" style={{ fontSize: "12px" }}>Description</label>
              <textarea
                className="auth-input"
                rows="4"
                value={newReq.description}
                onChange={(e) => setNewReq({ ...newReq, description: e.target.value })}
                style={{ resize: "none" }}
              />
            </div>

            <button onClick={handleAdd} className="btn-auth-submit">
              Add Requirement
            </button>
          </div>

          <div className="table-wrapper">
            <table className="mgmt-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title & Description</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requirements.map((req, index) => (
                  <tr key={req._id}>
                    <td><span style={{ color: "var(--text-muted)" }}>#</span>{index + 1}</td>
                    <td>
                      <div style={{ fontWeight: "600" }}>{req.title}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        {req.type} • {req.description?.substring(0, 30)}...
                      </div>
                    </td>
                    <td>
                      <select
                        className="inline-select"
                        value={req.priority}
                        onChange={(e) => updateRequirement(req._id, "priority", e.target.value)}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </td>
                    <td>
                      <select
                        className="inline-select"
                        value={req.status}
                        onChange={(e) => updateRequirement(req._id, "status", e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDelete(req._id)}
                        className="btn-delete-action"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Requirements;