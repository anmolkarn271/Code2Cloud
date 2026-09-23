import {
  ShieldCheck,
  CircleCheck,
  Terminal,
  History,
} from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Deployment validation",
    description:
      "Builds and checks are completed before a deployment is considered successful.",
  },
  {
    icon: Terminal,
    title: "Deployment logs",
    description:
      "Review deployment activity and investigate failures using application logs.",
  },
  {
    icon: CircleCheck,
    title: "Health checks",
    description:
      "Confirm that the deployed application is responding before showing it as live.",
  },
  {
    icon: History,
    title: "Deployment history",
    description:
      "Keep track of previous deployment versions and their status.",
  },
];

function Security() {
  return (
    <section
      id="security"
      className="border-t border-slate-200 bg-white"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="max-w-lg">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-violet-600">
            Security & Reliability
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Know what happened during every deployment.
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Code2Cloud is designed around visible deployment
            steps, validation, logs, and health checks so you
            can understand the state of your application.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Security;