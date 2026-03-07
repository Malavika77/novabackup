import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../App.css";

function Sidebar({ role }) {
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const menuConfig = {
    ADMIN: [
      { name: "User Management", path: "/admin/users" },
      { name: "System Settings", path: "/admin/settings" },
      { name: "Help & Docs", path: "/help" },
    ],
    TEAM_LEAD: [
      { name: "Dashboard", path: "/teamlead/dashboard" },
      { name: "Project Management", path: "/teamlead/projects" },
      { name: "Team Members", path: "/teamlead/members" },
      { name: "Documents", path: "/workspace/documents" },
      { name: "Reports", path: "/teamlead/reports" },
      { name: "Help & Docs", path: "/help" },
    ],
    TEAM_MEMBER: [
      { name: "Requirements", path: "/teammember/requirements" },
      { name: "UML Editor", path: "/teammember/uml" },
      { name: "Test Cases", path: "/teammember/testcases" },
      { name: "Traceability Matrix", path: "/teammember/traceability" },
      { name: "Documents", path: "/workspace/documents" },
      { name: "Help & Docs", path: "/help" },
    ],
  };

  const storedRole = localStorage.getItem("userRole");
  const effectiveRole = role || storedRole || user?.role || "TEAM_MEMBER";
  const menuItems = menuConfig[effectiveRole] || [];

  return (
    <div className="sidebar-container">

      {/* ✅ Logo Section */}
      <Link
        to="/home"
        className="sidebar-logo-section"
        style={{ textDecoration: "none", display: "block", cursor: "pointer" }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "20px",
            fontWeight: "800",
            letterSpacing: "1px",
            color: "var(--primary)"
          }}
        >
          N<span style={{ color: "white" }}>OVA</span>
        </h3>

        <p
          style={{
            margin: "4px 0 0 0",
            fontSize: "11px",
            color: "var(--text-muted)",
            textTransform: "uppercase",
          }}
        >
          {effectiveRole?.replace("_", " ")} Workspace
        </p>
      </Link>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <ul className="sidebar-menu-list">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`sidebar-link ${
                    isActive
                      ? "sidebar-link-active"
                      : "sidebar-link-inactive"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Footer */}
      <div className="sidebar-user-footer">
        <div className="user-avatar">
          {user?.name?.charAt(0)?.toUpperCase()}
        </div>

        <div style={{ overflow: "hidden" }}>
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              fontWeight: "600",
              whiteSpace: "nowrap",
            }}
          >
            {user?.name || "User"}
          </p>

          <Link
            to="/login"
            onClick={() => localStorage.removeItem("user")}
            style={{
              margin: 0,
              fontSize: "11px",
              color: "var(--text-muted)",
              textDecoration: "none",
            }}
          >
            Logout
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Sidebar;
