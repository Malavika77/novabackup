import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    teamLeads: 0,
    teamMembers: 0,
    admins: 0,
    totalDocuments: 0,
    storageBytes: 0,
    totalTasks: 0
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/stats")
      .then((res) => res.json())
      .then((data) => {
        setStats({
          totalUsers: data?.users?.total || 0,
          teamLeads: data?.users?.teamLeads || 0,
          teamMembers: data?.users?.teamMembers || 0,
          admins: data?.users?.admins || 0,
          totalDocuments: data?.documents?.total || 0,
          storageBytes: data?.documents?.storageBytes || 0,
          totalTasks: data?.tasks?.total || 0
        });
      })
      .catch(() => {});
  }, []);

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="ADMIN" />

      <div className="mgmt-main-content">
        <header className="mgmt-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <h2 style={{ fontSize: "32px", fontWeight: "800", color: "var(--secondary)", margin: 0 }}>System Administration</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "4px" }}>Manage system users, permissions, and global configurations.</p>
          </div>
          <div style={{ fontSize: "14px", color: "var(--text-muted)", paddingBottom: "5px" }}>
            Status: <span style={{ color: "#10b981", fontWeight: "700" }}>Operational</span>
          </div>
        </header>

        <div className="stat-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          <AdminStatCard title="Total Users" value={String(stats.totalUsers)} subtitle={`Admins: ${stats.admins}`} />
          <AdminStatCard title="Team Leads" value={String(stats.teamLeads)} subtitle={`Members: ${stats.teamMembers}`} />
          <AdminStatCard title="Documents" value={String(stats.totalDocuments)} subtitle={`Storage: ${formatBytes(stats.storageBytes)}`} />
          <AdminStatCard title="Tasks" value={String(stats.totalTasks)} subtitle="Across all teams" isSuccess />
        </div>

        <div className="admin-panel-grid">
          <div className="admin-card">
            <h3 className="mgmt-card-title">Recent Registrations</h3>
            <table className="admin-table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left" }}>User</th>
                  <th style={{ textAlign: "left" }}>Role</th>
                  <th style={{ textAlign: "left" }}>Activity</th>
                </tr>
              </thead>
              <tbody>
                <UserRow name="Latest users" role="See User Management" date="Live data" />
              </tbody>
            </table>
          </div>

          <div className="admin-card">
            <h3 className="mgmt-card-title">Quick Actions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <ActionButton label="User Management" path="/admin/users" />
              <ActionButton label="System Settings" path="/admin/settings" />
              <ActionButton label="Usage Report" path="/teamlead/reports" />
              <ActionButton label="Security Audit" isWarning />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const AdminStatCard = ({ title, value, subtitle, isSuccess }) => (
  <div className="stat-card">
    <div className="stat-label">{title}</div>
    <div className="stat-value">{value}</div>
    <div style={{ fontSize: "13px", color: isSuccess ? "#10b981" : "var(--text-muted)", fontWeight: "500" }}>{subtitle}</div>
  </div>
);

const UserRow = ({ name, role, date }) => (
  <tr>
    <td style={{ fontWeight: "600", color: "var(--secondary)" }}>{name}</td>
    <td>
      <span className="mgmt-badge" style={{ fontSize: "10px", background: "#f1f5f9", color: "#475569" }}>
        {role}
      </span>
    </td>
    <td style={{ color: "var(--text-muted)" }}>{date}</td>
  </tr>
);

const ActionButton = ({ label, path, isWarning }) => {
  if (path) {
    return (
      <Link to={path} className="btn-action-admin" style={{ textDecoration: "none" }}>
        <span style={{ fontSize: "14px", fontWeight: "700", color: isWarning ? "#f59e0b" : "var(--primary)" }}>
          {label}
        </span>
      </Link>
    );
  }
  return (
    <button className="btn-action-admin">
      <span style={{ fontSize: "14px", fontWeight: "700", color: isWarning ? "#f59e0b" : "var(--primary)" }}>
        {label}
      </span>
    </button>
  );
};

export default AdminDashboard;
