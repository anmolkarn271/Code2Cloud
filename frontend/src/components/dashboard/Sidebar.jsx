import {
  LayoutDashboard,
  FolderGit2,
  Rocket,
  Activity,
  Settings,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;


  return (
    <aside className="hidden min-h-screen w-64 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-slate-200 px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
            <Rocket size={19} />
          </div>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            Code2Cloud
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-5">
        <Link
          to="/dashboard"
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive("/dashboard")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link
          to="/projects"
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive("/projects")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}        >
          <FolderGit2 size={18} />
          Projects
        </Link>

        <Link
          to="/deployments"
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive("/deployments")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}        >
          <Rocket size={18} />
          Deployments
        </Link>

        <Link
          to="/monitoring"
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive("/monitoring")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}        >
          <Activity size={18} />
          Monitoring
        </Link>

        <Link
          to="/settings"
className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
  isActive("/settings")
    ? "bg-slate-900 text-white"
    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
}`}        >
          <Settings size={18} />
          Settings
        </Link>

      </nav>

     
    </aside>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <button
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active
        ? "bg-slate-900 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`}
    >
      {icon}
      {label}
    </button>
  );
}

export default Sidebar;