import { useEffect, useState } from "react";
import { User, Mail, ShieldCheck } from "lucide-react";

import Sidebar from "../../components/dashboard/Sidebar";
import DashboardHeader from "../../components/dashboard/DashboardHeader";

function SettingsPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to load user:", error);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <DashboardHeader />

          <main className="flex-1 p-5 lg:p-8">
            <div className="mx-auto max-w-5xl">

              {/* Page Header */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                  Settings
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Manage your Code2Cloud account and preferences.
                </p>
              </div>

              {/* Profile Card */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 text-lg font-bold text-violet-700">
                    {user?.name
                      ? user.name
                          .split(" ")
                          .map((name) => name[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()
                      : "U"}
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      Profile
                    </h2>

                    <p className="text-sm text-slate-500">
                      Your Code2Cloud account information.
                    </p>
                  </div>
                </div>

                {/* Name */}
                <div className="mt-6 flex items-center gap-4 rounded-xl border border-slate-100 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                    <User size={19} className="text-slate-600" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Full Name
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {user?.name || "User"}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-100 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                    <Mail size={19} className="text-slate-600" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Email Address
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {user?.email || "Not available"}
                    </p>
                  </div>
                </div>

                {/* Account Status */}
                <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-100 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                    <ShieldCheck size={19} className="text-slate-600" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Account Status
                    </p>

                    <p className="mt-1 text-sm font-semibold text-emerald-600">
                      Active
                    </p>
                  </div>
                </div>
              </section>

            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;