import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";

export default function Topbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const titleMap = {
    "/dashboard": "Dashboard",
    "/clients": "Clients",
    "/jobs": "Jobs",
    "/candidates": "Candidates",
    "/recruiters": "Recruiters",
    "/submissions": "Submissions",
    "/reports": "Reports",
  };

  const title = titleMap[location.pathname] || "RMS";

  return (
    <header className="h-16 px-6 bg-white/95 backdrop-blur border-b border-gray-200 flex items-center justify-between shadow-sm">
      <div>
        <h2 className="text-sm font-semibold text-gray-900">
          {title}
        </h2>
        <p className="text-[11px] text-gray-500">
          RMS · Internal recruitment panel (demo)
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col items-end">
          <p className="text-xs font-medium text-gray-800">Admin User</p>
          <p className="text-[10px] text-gray-400">Internal Access</p>
        </div>
        <div className="h-8 w-8 rounded-full bg-dashboardBlue text-white text-xs font-semibold flex items-center justify-center">
          AU
        </div>
        <button
          onClick={() => navigate("/login")}
          className="btn-press flex items-center gap-1.5 text-[11px] text-gray-600 hover:text-dashboardBlue px-2 py-1 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200"
        >
          <ArrowRightOnRectangleIcon className="h-4 w-4" />
          Logout
        </button>
      </div>
    </header>
  );
}
