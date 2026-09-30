import Sidebar from "../../components/dashboard/Sidebar";
import DashboardHeader from "../../components/dashboard/DashboardHeader";

function DeploymentsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <DashboardHeader />

          <main className="flex-1 p-5 lg:p-8">
            <div className="mx-auto max-w-7xl">
              
              {/* Page Header */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                  Deployments
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Track your application deployments and deployment history.
                </p>
              </div>

              {/* Empty State */}
              <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <h2 className="text-lg font-semibold text-slate-900">
                  No deployments yet
                </h2>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  Your deployment history will appear here after you deploy
                  a project through Code2Cloud.
                </p>
              </div>

            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default DeploymentsPage;