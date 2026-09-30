import Sidebar from "../../components/dashboard/Sidebar";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import ProjectCard from "../../components/dashboard/ProjectCard";
import EmptyProjects from "../../components/dashboard/EmptyProjects";

function DashboardPage() {
  const projects = [];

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
                  Deploy and manage your applications from one place.
                </p>
              </div>

              {/* Stats */}
              <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                  label="Projects"
                  value="0"
                />

                <StatCard
                  label="Deployments"
                  value="0"
                />

                <StatCard
                  label="Successful"
                  value="0"
                />

                <StatCard
                  label="Failed"
                  value="0"
                />
              </div>

              {/* Projects */}
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Your Projects
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Applications connected to Code2Cloud
                  </p>
                </div>

                <button className="hidden rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 sm:block">
                  View all
                </button>
              </div>

              {projects.length === 0 ? (
                <EmptyProjects />
              ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {projects.map((project) => (
                    <ProjectCard
                      key={project.id}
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

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-2xl font-bold text-slate-950">
        {value}
      </p>
    </div>
  );
}

export default DashboardPage;