import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function TeamMembers() {
  const [members, setMembers] = useState([]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const leadEmail =
    localStorage.getItem("userEmail") ||
    (() => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        return user?.email || "";
      } catch {
        return "";
      }
    })();

  const safeJson = async (res) => {
    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      return res.json();
    }
    const text = await res.text();
    throw new Error(text || "Unexpected non-JSON response");
  };

  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError("");

      if (!leadEmail) {
        throw new Error("Missing team lead email. Please log in again.");
      }

      const res = await fetch(
        `http://localhost:5000/api/lead-teams/members?leadEmail=${encodeURIComponent(leadEmail)}`
      );

      const data = await safeJson(res);
      if (!res.ok) {
        throw new Error(data?.message || "Failed to load team members");
      }
      setMembers(Array.isArray(data?.members) ? data.members : []);
    } catch (err) {
      setError(err.message || "Unable to load team members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleAdd = async () => {
    try {
      setError("");
      if (!email) return;

      const res = await fetch("http://localhost:5000/api/lead-teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadEmail, memberEmail: email })
      });

      const data = await safeJson(res);
      if (!res.ok) {
        throw new Error(data?.message || "Unable to add team member");
      }

      setEmail("");
      fetchMembers();
    } catch (err) {
      setError(err.message || "Unable to add team member");
    }
  };

  const handleRemove = async (linkId) => {
    try {
      setError("");
      const res = await fetch(`http://localhost:5000/api/lead-teams/${linkId}`, {
        method: "DELETE"
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.message || "Unable to remove team member");
      }

      setMembers(members.filter((m) => m.linkId !== linkId));
    } catch (err) {
      setError(err.message || "Unable to remove team member");
    }
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_LEAD" />

      <div className="mgmt-main-content">
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>Team Members</h2>
          <p style={{ color: "var(--text-muted)" }}>Add members to your team using their email address.</p>
        </header>

        {error && (
          <div className="mgmt-card" style={{ marginBottom: "16px", borderColor: "#ef4444" }}>
            <div style={{ color: "#ef4444", fontWeight: 600 }}>{error}</div>
          </div>
        )}

        <div className="mgmt-layout-grid">
          <div className="mgmt-card">
            <h3 className="mgmt-card-title">Add Member</h3>
            <div className="input-group">
              <label className="auth-label" style={{ fontSize: "12px" }}>Member Email</label>
              <input
                type="email"
                className="auth-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="team.member@company.com"
              />
            </div>
            <button onClick={handleAdd} className="btn-auth-submit">
              Add to Team
            </button>
          </div>

          <div className="mgmt-card">
            <h3 className="mgmt-card-title">Current Team</h3>
            {loading && <div style={{ color: "var(--text-muted)" }}>Loading team members...</div>}
            {!loading && members.length === 0 && (
              <div style={{ color: "var(--text-muted)" }}>No members added yet.</div>
            )}
            {!loading && members.length > 0 && (
              <table className="mgmt-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.email}>
                      <td>{m.name}</td>
                      <td style={{ color: "var(--text-muted)" }}>{m.email}</td>
                      <td style={{ textAlign: "right" }}>
                        <button className="btn-delete-action" onClick={() => handleRemove(m.linkId)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamMembers;
