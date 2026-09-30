import { useEffect, useState } from "react";
import {
  FolderGit2,
  Rocket,
  CheckCircle2,
  XCircle,
  GitBranch,
  ArrowRight,
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";

import Sidebar from "../../components/dashboard/Sidebar";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import ProjectCard from "../../components/dashboard/ProjectCard";

function DashboardPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/projects",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch projects"
          );
        }

        setProjects(data.projects);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <DashboardHeader />

          <main className="flex-1 p-5 lg:p-8">
            <div className="mx-auto max-w-7xl">

              {/* Welcome */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                  Welcome back 👋
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Monitor your projects, deployments, and application status.
                </p>
              </div>

              {/* Overview Stats */}
              <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                  icon={<FolderGit2 size={20} />}
                  label="Projects"
                  value={projects.length}
                  description="Connected applications"
                />

                <StatCard
                  icon={<Rocket size={20} />}
                  label="Deployments"
                  value="0"
                  description="Total deployments"
                />

                <StatCard
                  icon={<CheckCircle2 size={20} />}
                  label="Successful"
                  value="0"
                  description="Successful deployments"
                />

                <StatCard
                  icon={<XCircle size={20} />}
                  label="Failed"
                  value="0"
                  description="Failed deployments"
                />

              </div>

              {/* Platform Status */}
              <div className="mb-8 grid gap-5 lg:grid-cols-2">

                {/* GitHub */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                        <GitBranch size={22} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          GitHub Integration
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Connect your repositories to Code2Cloud.
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                      Not connected
                    </span>
                  </div>

                  <div className="mt-5 rounded-xl bg-slate-50 p-4">
                    <p className="text-sm leading-6 text-slate-600">
                      GitHub integration will allow Code2Cloud to
                      access your repositories and automatically
                      deploy applications from your selected branch.
                    </p>
                  </div>

                  <div className="mt-5">
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950"
                    >
                      Manage Projects
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>

                {/* System Status */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Activity size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Platform Status
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Current Code2Cloud services.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">

                    <StatusRow
                      name="API Server"
                      status="Operational"
                    />

                    <StatusRow
                      name="Database"
                      status="Connected"
                    />

                    <StatusRow
                      name="Deployment Engine"
                      status="Not configured"
                    />

                  </div>
                </div>

              </div>

              {/* Recent Projects */}
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Recent Projects
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Your latest applications connected to Code2Cloud.
                  </p>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-950"
                >
                  View all
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Projects */}
              {loading ? (
                <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
                  <p className="text-sm text-slate-500">
                    Loading projects...
                  </p>
                </div>
              ) : projects.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                    <FolderGit2 size={25} />
                  </div>

                  <h2 className="mt-5 text-lg font-semibold text-slate-900">
                    No projects yet
                  </h2>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                    Connect a repository and create your first
                    Code2Cloud project to start deploying applications.
                  </p>

                  <Link
                    to="/projects"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    Go to Projects
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {projects.slice(0, 3).map((project) => (
                    <ProjectCard
                      key={project._id}
                      {...project}
                    />
                  ))}
                </div>
              )}

            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  description,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-2xl font-bold text-slate-950">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}

function StatusRow({ name, status }) {
  const isOperational =
    status === "Operational" || status === "Connected";

  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
      <span className="text-sm font-medium text-slate-700">
        {name}
      </span>

      <span
        className={`flex items-center gap-1.5 text-xs font-semibold ${
          isOperational
            ? "text-emerald-600"
            : "text-amber-600"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            isOperational
              ? "bg-emerald-500"
              : "bg-amber-500"
          }`}
        />

        {status}
      </span>
    </div>
  );
}

export default DashboardPage;

