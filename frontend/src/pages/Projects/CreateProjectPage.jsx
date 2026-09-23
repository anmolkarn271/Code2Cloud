import { ArrowLeft, FolderGit2 } from "lucide-react";
import { Link } from "react-router-dom";

import ProjectForm from "../../components/projects/ProjectForm";

function CreateProjectPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-5 lg:px-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-3xl px-5 py-10 lg:px-8 lg:py-14">
        <div className="mb-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
            <FolderGit2 size={23} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            Create a new project
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Connect your GitHub repository and configure the basic settings
            before deploying your application.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <ProjectForm />
        </div>
      </main>
    </div>
  );
}

export default CreateProjectPage;