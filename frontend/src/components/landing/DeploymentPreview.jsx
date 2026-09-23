import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

function DeploymentPreview() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/70">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-bold text-slate-900">
            Deployment
          </p>

          <p className="mt-1 text-xs text-slate-500">
            my-awesome-project
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Live
        </div>
      </div>

      <div className="my-6 h-px bg-slate-200" />

      <div className="space-y-5">
        <DeploymentStep
          title="Repository cloned"
          subtitle="main branch"
        />

        <DeploymentStep
          title="Build completed"
          subtitle="Dependencies installed"
        />

        <DeploymentStep
          title="Docker image created"
          subtitle="Image ready for deployment"
        />

        <DeploymentStep
          title="Health check passed"
          subtitle="Application is responding"
        />
      </div>

      <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 p-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
            Live application
          </p>

          <p className="mt-1 text-xs font-semibold text-slate-900">
            https://my-awesome-project.app
          </p>
        </div>

        <ArrowRight size={18} className="text-slate-500" />
      </div>
    </div>
  );
}

function DeploymentStep({ title, subtitle }) {
  return (
    <div className="flex gap-3">
      <CheckCircle2
        size={20}
        className="shrink-0 text-emerald-500"
      />

      <div>
        <p className="text-sm font-semibold text-slate-900">
          {title}
        </p>

        <p className="mt-0.5 text-xs text-slate-400">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export default DeploymentPreview;