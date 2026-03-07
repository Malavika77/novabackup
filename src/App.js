import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Requirements from "./pages/teammember/Requirements";

import AdminDashboard from "./pages/admin/AdminDashboard";
import SystemSettings from "./pages/admin/SystemSettings";
import TeamLeadDashboard from "./pages/teamlead/TeamLeadDashboard";
import TeamMemberDashboard from "./pages/teammember/TeamMemberDashboard";
import UML from "./pages/teammember/UML";
import UserManagement from "./pages/admin/UserManagement";
import TestCases from "./pages/teammember/TestCases";
import Traceability from "./pages/teammember/Traceability";
import ProjectManagement from "./pages/teamlead/ProjectManagement";
import TeamMembers from "./pages/teamlead/TeamMembers";
import Documents from "./pages/Documents";
import Reports from "./pages/Reports";
import Help from "./pages/Help";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/teamlead/dashboard" element={<TeamLeadDashboard />} />
        <Route path="/teammember/dashboard" element={<TeamMemberDashboard />} />
        <Route path="/teammember/requirements" element={<Requirements />} />
        <Route path="/teammember/uml" element={<UML />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/settings" element={<SystemSettings />} />
        <Route path="/teammember/testcases" element={<TestCases />} />
        <Route path="/teammember/traceability" element={<Traceability />} />
        <Route path="/teamlead/projects" element={<ProjectManagement />} />
        <Route path="/teamlead/members" element={<TeamMembers />} />
        <Route path="/workspace/documents" element={<Documents />} />
        <Route path="/teamlead/reports" element={<Reports />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </Router>
  );
}

export default App;
