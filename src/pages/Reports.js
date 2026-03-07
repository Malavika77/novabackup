import React from "react";
import Sidebar from "../components/Sidebar";
import "../App.css";

function Reports() {
  const userRole = localStorage.getItem("userRole") || "TEAM_LEAD";

  // Dummy data representing the state of the project
  const stats = {
    totalReqs: 24,
    completedReqs: 18,
    totalTests: 15,
    passedTests: 12,
    traceabilityCoverage: "75%"
  };

  const handleExport = () => {
    window.print();
  };

  return (
    <div className="mgmt-container">
      <Sidebar role={userRole} />

      <div className="mgmt-main-content">
        <header className="mgmt-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>Project Insights</h2>
            <p style={{ color: "var(--text-muted)" }}>Automated analytics and exportable reports (RS20).</p>
          </div>
          <button className="btn-auth-submit" style={{ width: 'auto', padding: '10px 20px' }} onClick={handleExport}>
            Export PDF Report
          </button>
        </header>

        {/* --- STAT CARDS --- */}
        <div className="report-grid">
          <div className="report-stat-card">
            <span className="report-stat-label">Requirement Completion</span>
            <span className="report-stat-value">{stats.completedReqs}/{stats.totalReqs}</span>
            <div className="progress-bar-container">
              <div className="progress-fill" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="report-stat-card">
            <span className="report-stat-label">Test Pass Rate</span>
            <span className="report-stat-value">80%</span>
            <div className="progress-bar-container">
              <div className="progress-fill" style={{ width: '80%', background: '#10b981' }}></div>
            </div>
          </div>

          <div className="report-stat-card">
            <span className="report-stat-label">Traceability Coverage</span>
            <span className="report-stat-value">{stats.traceabilityCoverage}</span>
            <div className="progress-bar-container">
              <div className="progress-fill" style={{ width: '75%', background: '#f59e0b' }}></div>
            </div>
          </div>
        </div>

        {/* --- RECENT ACTIVITY TABLE --- */}
        <div className="mgmt-card">
          <h3 className="mgmt-card-title">Recent Project Milestones</h3>
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>Artifact</th>
                <th>Type</th>
                <th>Status</th>
                <th>Finalized By</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Auth System Architecture</td>
                <td>UML Design</td>
                <td><span className="mgmt-badge" style={{background: '#dcfce7', color: '#166534'}}>Verified</span></td>
                <td>Sarah Connor</td>
              </tr>
              <tr>
                <td>Database Version 1.4</td>
                <td>Document</td>
                <td><span className="mgmt-badge" style={{background: '#dcfce7', color: '#166534'}}>Verified</span></td>
                <td>Kyle Reese</td>
              </tr>
              <tr>
                <td>PDF Export Module</td>
                <td>Requirement</td>
                <td><span className="mgmt-badge" style={{background: '#fef9c3', color: '#854d0e'}}>Reviewing</span></td>
                <td>John Connor</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;
