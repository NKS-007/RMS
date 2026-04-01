import { NavLink, useLocation } from "react-router-dom";
import {
  HomeModernIcon,
  UserGroupIcon,
  BriefcaseIcon,
  UserCircleIcon,
  UsersIcon,
  ArrowPathIcon,
  ChartBarSquareIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: HomeModernIcon,
    gradient: "from-dashboardBlue to-dashboardBlueLight",
  },
  {
    label: "Clients",
    to: "/clients",
    icon: UserGroupIcon,
    gradient: "from-clientGreen to-clientGreenLight",
  },
  {
    label: "Jobs",
    to: "/jobs",
    icon: BriefcaseIcon,
    gradient: "from-jobCyan to-jobCyanLight",
  },
  {
    label: "Candidates",
    to: "/candidates",
    icon: UserCircleIcon,
    gradient: "from-candidateAmber to-candidateAmberLight",
  },
  {
    label: "Recruiters",
    to: "/recruiters",
    icon: UsersIcon,
    gradient: "from-recruiterPurple to-recruiterPurpleLight",
  },
  {
    label: "Submissions",
    to: "/submissions",
    icon: ArrowPathIcon,
    gradient: "from-submissionPink to-submissionPinkLight",
  },
  {
    label: "Reports",
    to: "/reports",
    icon: ChartBarSquareIcon,
    gradient: "from-reportTeal to-reportTealLight",
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white/95 backdrop-blur border-r border-gray-200 shadow-md flex flex-col">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-dashboardBlue to-dashboardBlueLight flex items-center justify-center text-white font-bold text-lg shadow-lg">
            R
          </div>
          <div>
            <h1 className="font-semibold text-dashboardBlue text-base tracking-wide">
              RMS
            </h1>
            <p className="text-[11px] text-gray-500">
              Recruitment Management
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ label, to, icon: Icon, gradient }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => {
              const active = isActive || location.pathname === "/" && to === "/dashboard";
              return `
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold 
                transition cursor-pointer
                ${active
                  ? `bg-gradient-to-r ${gradient} text-white shadow-lg scale-[1.02]`
                  : "bg-transparent text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                }
              `;
            }}
          >
            {({ isActive }) => {
              const active = isActive || (location.pathname === "/" && to === "/dashboard");
              return (
                <>
                  <Icon
                    className={`h-4 w-4 ${
                      active ? "text-white" : "text-gray-500"
                    }`}
                  />
                  <span className="text-[13px]">
                    {label}
                  </span>
                </>
              );
            }}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 text-[10px] text-gray-400">
        RMS Demo · Internal concept UI
      </div>
    </aside>
  );
}
