import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function ProjectManagement() {
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const leadEmail = localStorage.getItem("userEmail");
        if (!leadEmail) {
          throw new Error("Missing team lead email. Please log in again.");
        }

        const [tasksRes, membersRes] = await Promise.all([
          fetch("http://localhost:5000/api/tasks"),
          fetch(`http://localhost:5000/api/lead-teams/members?leadEmail=${encodeURIComponent(leadEmail)}`)
        ]);

        if (!tasksRes.ok) {
          throw new Error("Failed to load tasks");
        }

        if (!membersRes.ok) {
          throw new Error("Failed to load team members");
        }

        const tasksData = await tasksRes.json();
        const membersData = await membersRes.json();

        setTasks(Array.isArray(tasksData) ? tasksData : []);
        setTeamMembers(
          Array.isArray(membersData?.members)
            ? membersData.members.map((m) => m.name)
            : []
        );
      } catch (err) {
        setError(err.message || "Unable to load project data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAssign = (taskId, memberName) => {
    const updateAssign = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ assignee: memberName })
        });

        if (!res.ok) {
          throw new Error("Failed to update assignee");
        }

        const updated = await res.json();
        setTasks((prev) => prev.map((task) => (task._id === taskId ? updated : task)));
      } catch (err) {
        setError(err.message || "Unable to update assignee");
      }
    };

    updateAssign();
  };

  const visibleTasks = useMemo(() => {
    if (teamMembers.length === 0) return tasks.filter((t) => t.assignee === "Unassigned");
    return tasks.filter((t) => t.assignee === "Unassigned" || teamMembers.includes(t.assignee));
  }, [tasks, teamMembers]);

  const upcomingDeadlineCount = useMemo(() => {
    const today = new Date();
    const inSevenDays = new Date(today);
    inSevenDays.setDate(today.getDate() + 7);

    return visibleTasks.filter((t) => {
      if (!t.deadline) return false;
      const d = new Date(t.deadline);
      return !Number.isNaN(d.getTime()) && d >= today && d <= inSevenDays;
    }).length;
  }, [visibleTasks]);

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_LEAD" />

      <div className="mgmt-main-content">
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>Project Management</h2>
          <p style={{ color: "var(--text-muted)" }}>Delegate requirements and monitor delivery timelines.</p>
        </header>

        {error && (
          <div className="mgmt-card" style={{ marginBottom: "16px", borderColor: "#ef4444" }}>
            <div style={{ color: "#ef4444", fontWeight: 600 }}>{error}</div>
          </div>
        )}

        <div className="mgmt-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>Requirement</th>
                <th>Assignee</th>
                <th>Priority</th>
                <th>Deadline</th>
                <th style={{ textAlign: 'right' }}>Management</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: "16px", color: "var(--text-muted)" }}>
                    Loading tasks...
                  </td>
                </tr>
              )}
              {!loading && visibleTasks.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: "16px", color: "var(--text-muted)" }}>
                    No tasks found.
                  </td>
                </tr>
              )}
              {visibleTasks.map((task) => (
                <tr key={task._id}>
                  <td>
                    <div style={{ fontWeight: "700", color: "var(--secondary)" }}>{task.taskId}</div>
                    <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>{task.title}</div>
                  </td>
                  <td>
                    <div className="assignee-info">
                      {task.assignee !== "Unassigned" && (
                        <div className="assignee-avatar">{task.assignee.charAt(0)}</div>
                      )}
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{task.assignee}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`priority-pill priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    {task.deadline || "—"}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <select 
                      className="uml-select" 
                      style={{ fontSize: '12px', padding: '4px' }}
                      onChange={(e) => handleAssign(task._id, e.target.value)}
                      value={task.assignee}
                      disabled={teamMembers.length === 0}
                    >
                      <option disabled value="Unassigned">Assign to...</option>
                      {teamMembers.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Project Summary */}
        <div style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          <div className="stat-card">
            <div className="stat-label">Critical Gaps</div>
            <div className="stat-value" style={{ color: '#ef4444' }}>
              {visibleTasks.filter((t) => t.priority === "High" && t.assignee === "Unassigned").length}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Assigned Tasks</div>
            <div className="stat-value">
              {visibleTasks.filter((t) => t.assignee !== "Unassigned").length}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Upcoming Deadlines</div>
            <div className="stat-value" style={{ color: 'var(--primary)' }}>{upcomingDeadlineCount}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectManagement;
