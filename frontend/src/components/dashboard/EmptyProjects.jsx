import { FolderGit2, Plus } from "lucide-react";
import { Link } from "react-router-dom";

function EmptyProjects() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
        <FolderGit2 size={25} />
      </div>

      <h2 className="mt-5 text-lg font-semibold text-slate-900">
        No projects yet
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        Connect a GitHub repository and create your first project
        to start deploying applications with Code2Cloud.
      </p>

      <Link
        to="/projects/new"
        className="mt-6 flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        <Plus size={17} />
        Create Project
      </Link>
    </div>
  );
}

export default EmptyProjects;