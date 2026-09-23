import { Bell, Plus } from "lucide-react";
import { Link } from "react-router-dom";

function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">
          Dashboard
        </h1>

        <p className="hidden text-xs text-slate-500 sm:block">
          Manage your applications and deployments
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
          <Bell size={19} />
        </button>

        <Link
          to="/projects/new"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          New Project
        </Link>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
          U
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;