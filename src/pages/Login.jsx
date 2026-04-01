import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { showToast } from "../utils/toast.js";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo only: no real auth
    showToast("Logged in as Admin (demo only).");
    navigate("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background:
          "linear-gradient(135deg, rgba(0,87,184,0.08), rgba(16,185,129,0.08))",
      }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        {/* Gradient header strip */}
        <div className="bg-gradient-to-r from-dashboardBlue to-dashboardBlueLight px-6 py-4">
          <h1 className="text-white text-lg font-bold">RMS Portal</h1>
          <p className="text-blue-100 text-[11px]">
            Internal recruitment management demo
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="admin@rms-demo.com"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-dashboardBlue"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-dashboardBlue"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-dashboardBlue text-white text-xs font-semibold py-2.5 rounded-lg shadow btn-press hover:bg-dashboardBlueLight"
          >
            Login as Admin (Demo)
          </button>

          <p className="text-[10px] text-gray-500 text-center pt-2">
            This is a demo-only interface. Authentication and role-based access
            can be added in the production version.
          </p>
        </form>
      </div>
    </div>
  );
}
