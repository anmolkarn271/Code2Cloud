import {
  ArrowRight,
  Play,
  Zap,
} from "lucide-react";

import { Link } from "react-router-dom";

import Button from "../common/button";
import DeploymentPreview from "./DeploymentPreview";

function Hero() {
  return (
    <section className="overflow-hidden" id="hero">
      <div className="mx-auto grid max-w-7xl items-center gap-18 px-7 py-20 lg:grid-cols-2 lg:px-8 lg:py-27">

        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
            <Zap size={14} className="text-violet-600" />
            Simple cloud deployment
          </div>

          <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Deploy your applications
            <span className="text-slate-400">
              {" "}
              without the DevOps complexity.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Connect your GitHub repository, configure your
            application, and deploy it with a simple workflow.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">

            {/* Register */}
            <Link to="/register">
              <Button>
                Get Started
                <ArrowRight size={17} />
              </Button>
            </Link>

            {/* How It Works */}
            <a href="#how-it-works">
              <Button variant="secondary">
                <Play size={16} />
                See how it works
              </Button>
            </a>

          </div>

          <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
            <span className="font-semibold text-slate-900">
              GitHub
            </span>

            <span>
              Built around your GitHub workflow
            </span>
          </div>
        </div>

        <DeploymentPreview />

      </div>
    </section>
  );
}

export default Hero;

