import {
  GitBranch,
  
  MoreHorizontal,
  Rocket,
} from "lucide-react";

function ProjectCard({
  name = "My Application",
  repository = "github.com/user/my-application",
  branch = "main",
  status = "Not deployed",
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
            <Github size={20} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              {name}
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              {repository}
            </p>
          </div>
        </div>

        <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span className="flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1">
          <GitBranch size={13} />
          {branch}
        </span>

        <span className="rounded-md bg-slate-100 px-2 py-1">
          {status}
        </span>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          <Rocket size={16} />
          Deploy
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;


