import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import "../App.css";

function Help() {
  const storedRole = localStorage.getItem("userRole");
  const user = JSON.parse(localStorage.getItem("user"));
  const userRole = storedRole || user?.role || "TEAM_MEMBER";
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    { q: "How do I link a Test Case to a Requirement?", a: "When creating a Test Case, enter the 'REQ-ID' (e.g., REQ-01) into the 'Linked ID' field. The Traceability Matrix will automatically connect them." },
    { q: "Can I export my UML diagrams?", a: "Yes, use the 'Export' button in the UML Editor to download your design as a PNG or PDF file." },
    { q: "Who can perform a Version Rollback?", a: "Only users with the 'Team Lead' role have the authority to rollback documents to previous versions." }
  ];

  return (
    <div className="mgmt-container">
      <Sidebar role={userRole} />

      <div className="mgmt-main-content">
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>Knowledge Base</h2>
          <p style={{ color: "var(--text-muted)" }}>Support, tutorials, and system documentation</p>
        </header>

        <div className="mgmt-layout-grid">
          {/* --- FAQ SECTION --- */}
          <div>
            <h3 className="mgmt-card-title">Frequently Asked Questions</h3>
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item" onClick={() => setActiveFaq(activeFaq === index ? null : index)}>
                <div className="faq-question">
                  {faq.q}
                  <span>{activeFaq === index ? "−" : "+"}</span>
                </div>
                {activeFaq === index && <div className="faq-answer">{faq.a}</div>}
              </div>
            ))}
          </div>

          {/* --- VIDEO TUTORIALS --- */}
          <div>
            <h3 className="mgmt-card-title">Quick Tutorials</h3>
            <div className="help-grid">
              <div className="tutorial-card">
                <div className="tutorial-thumb">🎬</div>
                <div style={{ padding: '15px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Getting Started</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Learn the basics of NOVA CASE tool.</p>
                </div>
              </div>
              <div className="tutorial-card">
                <div className="tutorial-thumb" style={{ background: 'var(--secondary)' }}>📐</div>
                <div style={{ padding: '15px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Advanced UML</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Master class and use-case diagrams.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Help;
