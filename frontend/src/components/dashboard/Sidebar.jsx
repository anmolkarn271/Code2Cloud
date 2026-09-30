import {
  LayoutDashboard,
  FolderGit2,
  Rocket,
  Activity,
  Settings,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  }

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
        <NavItem
          icon={<LayoutDashboard size={18} />}
          label="Dashboard"
          active
        />

        <NavItem
          icon={<FolderGit2 size={18} />}
          label="Projects"
        />

        <NavItem
          icon={<Rocket size={18} />}
          label="Deployments"
        />

        <NavItem
          icon={<Activity size={18} />}
          label="Monitoring"
        />

        <NavItem
          icon={<Settings size={18} />}
          label="Settings"
        />
      </nav>

      {/* Logout */}
      <div className="border-t border-slate-200 p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <button
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
        active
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