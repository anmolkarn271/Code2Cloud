import {
  GitBranch,
  Rocket,
  Container,
  Activity,
  FileText,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: GitBranch,
    title: "GitHub Integration",
    description:
      "Connect your repository and select the branch you want to deploy.",
  },
  {
    icon: Rocket,
    title: "One-Click Deployment",
    description:
      "Start the deployment workflow without manually configuring servers.",
  },
  {
    icon: Container,
    title: "Dockerized Builds",
    description:
      "Package your application into a consistent Docker image before deployment.",
  },
  {
    icon: Activity,
    title: "Health Checks",
    description:
      "Verify that your deployed application is running and responding correctly.",
  },
  {
    icon: FileText,
    title: "Deployment Logs",
    description:
      "Track deployment progress and inspect logs when something goes wrong.",
  },
  {
    icon: ShieldCheck,
    title: "Deployment Safety",
    description:
      "Validate builds and health checks before marking a deployment successful.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="border-t border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-violet-600">
            Features
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Everything you need to deploy.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Code2Cloud brings the deployment workflow into one
            simple developer-friendly platform.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-900 shadow-sm ring-1 ring-slate-200">
                  <Icon size={21} />
                </div>

                <h3 className="mt-6 text-base font-bold text-slate-950">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;