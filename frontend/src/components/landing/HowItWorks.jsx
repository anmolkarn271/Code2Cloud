import {
  UserPlus,
  GitBranch,
  Settings2,
  Rocket,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create your account",
    description:
      "Create your Code2Cloud account and open your deployment dashboard.",
  },
  {
    number: "02",
    icon: GitBranch,
    title: "Connect GitHub",
    description:
      "Connect GitHub and choose the repository and branch you want to deploy.",
  },
  {
    number: "03",
    icon: Settings2,
    title: "Configure your app",
    description:
      "Provide the basic configuration Code2Cloud needs to build your application.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deploy",
    description:
      "Start the automated deployment workflow and monitor its progress.",
  },
  {
    number: "05",
    icon: CheckCircle2,
    title: "Get your live URL",
    description:
      "After the health check succeeds, your application is ready to access.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-7xl px-5 py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-violet-600">
            How it works
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            From code to cloud in a few steps.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Code2Cloud simplifies the deployment workflow so you
            can focus on building your application.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">
                    {step.number}
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
                    <Icon size={19} />
                  </div>
                </div>

                <h3 className="mt-7 text-sm font-bold text-slate-950">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;