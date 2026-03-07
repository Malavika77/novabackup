import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function SystemSettings() {
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    allowSelfRegister: true,
    defaultRole: "TEAM_MEMBER",
    maxStorageGb: 5
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const safeJson = async (res) => {
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        return res.json();
      }
      const text = await res.text();
      throw new Error(text || "Unexpected non-JSON response");
    };

    fetch("http://localhost:5000/api/settings")
      .then((res) => safeJson(res).then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) throw new Error(data?.message || "Failed to load settings");
        setSettings({
          maintenanceMode: Boolean(data?.maintenanceMode),
          allowSelfRegister: data?.allowSelfRegister !== false,
          defaultRole: data?.defaultRole || "TEAM_MEMBER",
          maxStorageGb: data?.maxStorageGb || 5
        });
      })
      .catch((err) => setError(err.message || "Failed to load settings"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    try {
      setError("");
      setSaved(false);
      const res = await fetch("http://localhost:5000/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings)
      });
      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json") ? await res.json() : {};
      if (!res.ok) {
        throw new Error(data?.message || "Save failed");
      }
      setSaved(true);
    } catch (err) {
      setError(err.message || "Save failed");
    }
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="ADMIN" />

      <div className="mgmt-main-content">
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>System Settings</h2>
          <p style={{ color: "var(--text-muted)" }}>Configure global platform behavior.</p>
        </header>

        {error && (
          <div className="mgmt-card" style={{ marginBottom: "16px", borderColor: "#ef4444" }}>
            <div style={{ color: "#ef4444", fontWeight: 600 }}>{error}</div>
          </div>
        )}

        {saved && (
          <div className="mgmt-card" style={{ marginBottom: "16px", borderColor: "#10b981" }}>
            <div style={{ color: "#10b981", fontWeight: 600 }}>Settings saved</div>
          </div>
        )}

        <div className="mgmt-card">
          {loading ? (
            <div style={{ color: "var(--text-muted)" }}>Loading settings...</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div className="input-group">
                <label className="auth-label">Maintenance Mode</label>
                <select
                  className="auth-input"
                  value={settings.maintenanceMode ? "on" : "off"}
                  onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.value === "on" })}
                >
                  <option value="off">Off</option>
                  <option value="on">On</option>
                </select>
              </div>

              <div className="input-group">
                <label className="auth-label">Allow Self Register</label>
                <select
                  className="auth-input"
                  value={settings.allowSelfRegister ? "yes" : "no"}
                  onChange={(e) => setSettings({ ...settings, allowSelfRegister: e.target.value === "yes" })}
                >
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>

              <div className="input-group">
                <label className="auth-label">Default Role</label>
                <select
                  className="auth-input"
                  value={settings.defaultRole}
                  onChange={(e) => setSettings({ ...settings, defaultRole: e.target.value })}
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="TEAM_LEAD">TEAM_LEAD</option>
                  <option value="TEAM_MEMBER">TEAM_MEMBER</option>
                </select>
              </div>

              <div className="input-group">
                <label className="auth-label">Max Storage (GB)</label>
                <input
                  type="number"
                  min="1"
                  className="auth-input"
                  value={settings.maxStorageGb}
                  onChange={(e) => setSettings({ ...settings, maxStorageGb: Number(e.target.value) })}
                />
              </div>
            </div>
          )}

          <div style={{ marginTop: "16px" }}>
            <button onClick={handleSave} className="btn-auth-submit">Save Settings</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SystemSettings;
