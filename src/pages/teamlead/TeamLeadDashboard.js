import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function TeamLeadDashboard() {
  const [teamLeadName, setTeamLeadName] = useState("");
  const [teamMemberCount, setTeamMemberCount] = useState(0);

  useEffect(() => {
    const email = localStorage.getItem("userEmail");

    const requests = [
      email
        ? fetch(`http://localhost:5000/api/lead-teams/members?leadEmail=${encodeURIComponent(email)}`).then((res) =>
            res.json()
          )
        : Promise.resolve({ members: [] }),
      email
        ? fetch(`http://localhost:5000/api/users/profile?email=${encodeURIComponent(email)}`).then((res) =>
            res.json()
          )
        : Promise.resolve(null)
    ];

    Promise.all(requests)
      .then(([membersData, profileData]) => {
        setTeamMemberCount(Array.isArray(membersData?.members) ? membersData.members.length : 0);

        if (profileData?.user?.name) {
          setTeamLeadName(profileData.user.name);
        } else {
          setTeamLeadName(localStorage.getItem("userName") || "Team Lead");
        }
      })
      .catch((err) => {
        console.error("Dashboard fetch error:", err);
        setTeamLeadName(localStorage.getItem("userName") || "Team Lead");
      });
  }, []);

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_LEAD" />

      <div className="mgmt-main-content">
        <header className="mgmt-header">
          <div style={{ marginBottom: "12px" }}>
            <span className="mgmt-badge" style={{ backgroundColor: "#0f172a", color: "white" }}>
              LEADERSHIP CONSOLE
            </span>
          </div>
          <h2 style={{ fontSize: "32px", fontWeight: "800", color: "var(--secondary)", margin: 0 }}>
            Team Lead Dashboard
          </h2>
          <p style={{ fontSize: "16px", color: "var(--text-muted)", marginTop: "8px" }}>
            Welcome {teamLeadName}, monitor project health, approve system designs, and oversee team velocity.
          </p>
        </header>

        <div className="stat-grid">
          <StatCard title="Team members count" value={String(teamMemberCount)} growth="Live from database" trend="up" />
          <StatCard title="Active Projects" value="12" growth="+2 this week" trend="up" />
          <StatCard title="Team Velocity" value="84%" growth="Within Targets" trend="stable" />
          <StatCard title="Pending Approvals" value="05" growth="Action Required" trend="alert" />
        </div>

        <div className="mgmt-card" style={{ padding: "32px" }}>
          <h3 className="mgmt-card-title" style={{ fontSize: "20px", marginBottom: "24px" }}>
            Quick Management
          </h3>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <ActionCard
              title="Project Management"
              description="Assign tasks to team members, set sprint milestones, and track deadlines."
              path="/teamlead/projects"
            />
            <ActionCard
              title="Design Approvals"
              description="Review submitted UML diagrams and technical requirements for sign-off."
              path="/workspace/documents"
            />
            <ActionCard
              title="Performance Metrics"
              description="Deep dive into traceability coverage and test case success rates."
              path="/teamlead/reports"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const StatCard = ({ title, value, growth, trend }) => {
  const getTrendColor = () => {
    if (trend === "alert") return "#ef4444";
    if (trend === "up") return "#10b981";
    return "#64748b";
  };

  return (
    <div className="stat-card">
      <div className="stat-label">{title}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-growth" style={{ color: getTrendColor() }}>
        {trend === "up" && "^ "}
        {trend === "alert" && "! "}
        {growth}
      </div>
    </div>
  );
};

const ActionCard = ({ title, description, path }) => (
  <Link to={path} className="action-card-lead" style={{ textDecoration: "none" }}>
    <h4 style={{ margin: "0 0 10px 0", color: "var(--primary)", fontSize: "18px", fontWeight: "700" }}>
      {title} &rarr;
    </h4>
    <p style={{ margin: 0, fontSize: "14px", color: "var(--text-muted)", lineHeight: "1.6" }}>{description}</p>
  </Link>
);

export default TeamLeadDashboard;
