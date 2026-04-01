import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import DashboardLayout from "./layout/DashboardLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Clients from "./pages/Clients.jsx";
import Jobs from "./pages/Jobs.jsx";
import Candidates from "./pages/Candidates.jsx";
import Recruiters from "./pages/Recruiters.jsx";
import Submissions from "./pages/Submissions.jsx";
import Reports from "./pages/Reports.jsx";

function App() {
  return (
    
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="clients" element={<Clients />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="candidates" element={<Candidates />} />
        <Route path="recruiters" element={<Recruiters />} />
        <Route path="submissions" element={<Submissions />} />
        <Route path="reports" element={<Reports />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
<div className="p-6">
  <h1 className="text-3xl font-bold text-skillmineBlue">
    Tailwind is working ✔
  </h1>
</div>
