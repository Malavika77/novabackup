import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";
import TopBar from "../../components/TopBar";
import "../../App.css";

function Traceability() {

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const userRole = user?.role || "TEAM_MEMBER";

  const [requirements, setRequirements] = useState([]);
  const [testCases, setTestCases] = useState([]);

  // ✅ Fetch data from backend
  useEffect(() => {
    fetchRequirements();
    fetchTestCases();
  }, []);

  const fetchRequirements = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/requirements");
      setRequirements(res.data);
    } catch (err) {
      console.error("Error fetching requirements:", err);
    }
  };

  const fetchTestCases = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/testcases");
      setTestCases(res.data);
    } catch (err) {
      console.error("Error fetching test cases:", err);
    }
  };

  const getTestsForReq = (reqId) => {
    return testCases.filter(tc => 
      tc.requirementId === reqId || 
      tc.requirementId?._id === reqId
    );
  };

  return (
    <div className="mgmt-container">
      <Sidebar role={userRole} />

      <div className="mgmt-main-content">
        <TopBar />

        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>
            Traceability Matrix
          </h2>
        </header>

        <div className="matrix-card">
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>Req ID</th>
                <th>Description</th>
                <th>Linked Test Cases</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {requirements.map((req) => {
                const linkedTests = getTestsForReq(req._id);
                const isCovered = linkedTests.length > 0;

                return (
                  <tr key={req._id}>
                    <td style={{ fontWeight: "700" }}>{req._id}</td>
                    <td>{req.title}</td>
                    <td>
                      {isCovered ? (
                        linkedTests.map(tc => (
                          <span key={tc._id} className="mgmt-badge">
                            {tc.title}
                          </span>
                        ))
                      ) : (
                        <span style={{ color: "gray" }}>
                          No tests linked
                        </span>
                      )}
                    </td>
                    <td style={{ color: isCovered ? "green" : "red" }}>
                      {isCovered ? "Covered" : "Gap"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: "20px" }}>
          Total Requirements: {requirements.length} | Covered:{" "}
          {requirements.filter(r => getTestsForReq(r._id).length > 0).length} |
          Gaps:{" "}
          {requirements.filter(r => getTestsForReq(r._id).length === 0).length}
        </div>

      </div>
    </div>
  );
}

export default Traceability;