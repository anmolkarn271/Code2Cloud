import { useState } from "react";
import {
  GitFork,
  GitBranch,
  MoreHorizontal,
  Trash2,
} from "lucide-react";

function ProjectCard({
  _id,
  projectName = "My Application",
  repository = "github.com/user/my-application",
  branch = "main",
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleDeploy = () => {
    console.log("Deploy clicked:", _id);
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${projectName}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/projects/${_id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete project"
        );
      }

      alert("Project deleted successfully.");

      window.location.reload();
    } catch (error) {
      console.error("Delete project error:", error);
      alert(error.message);
    }

    setMenuOpen(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
            <GitFork size={20} />
          </div>

          <div>
            <p className="font-semibold text-slate-900">
              {projectName}
            </p>

            <p className="mt-0.5 text-xs text-slate-500">
              {repository}
            </p>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Project options"
          >
            <MoreHorizontal size={18} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-10 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  handleDeploy();
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              >
                Deploy
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span className="flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1">
          <GitBranch size={13} />
          {branch}
        </span>

        <span className="rounded-md bg-slate-100 px-2 py-1">
          Not deployed
        </span>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={handleDeploy}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Deploy
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;

