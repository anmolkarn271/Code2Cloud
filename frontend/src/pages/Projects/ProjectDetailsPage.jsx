import {
  ArrowLeft,
  FolderGit2,
  GitBranch,
  Rocket,
  Server,
  Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";

function ProjectDetailsPage() {
  const project = {
    name: "My Portfolio",
    repository: "username/my-portfolio",
    branch: "main",
    framework: "React",
    status: "Ready to deploy",
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            Code2Cloud
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 lg:px-8 lg:py-14">
        {/* Page heading */}
        <div className="mb-8">
          <p className="text-sm font-medium text-violet-600">
            Project
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
            {project.name}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your application and deploy it to the cloud.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main project information */}
          <section className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Project configuration
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Repository and deployment configuration.
                  </p>
                </div>

                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {project.status}
                </div>
              </div>

              <div className="space-y-4">
                {/* Repository */}
                <div className="flex items-center gap-4 rounded-xl border border-slate-100 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                    <FolderGit2 size={20} className="text-slate-700" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Repository
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {project.repository}
                    </p>
                  </div>
                </div>

                {/* Branch */}
                <div className="flex items-center gap-4 rounded-xl border border-slate-100 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                    <GitBranch size={20} className="text-slate-700" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Branch
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {project.branch}
                    </p>
                  </div>
                </div>

                {/* Framework */}
                <div className="flex items-center gap-4 rounded-xl border border-slate-100 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                    <Server size={20} className="text-slate-700" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Framework
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {project.framework}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Deployment card */}
          <aside>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <Rocket size={21} />
              </div>

              <h2 className="text-lg font-semibold text-slate-900">
                Ready to deploy
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Code2Cloud will build your application, create a Docker
                image, and prepare it for deployment.
              </p>

              <button
                type="button"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <Rocket size={17} />
                Deploy Project
              </button>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
                <Clock3 size={14} />
                No deployments yet
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default ProjectDetailsPage;