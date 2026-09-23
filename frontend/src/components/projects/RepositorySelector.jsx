import { ChevronDown, FolderGit2 } from "lucide-react";

function RepositorySelector({ value, onChange }) {
  const repositories = [
    {
      name: "my-portfolio",
    },
    {
      name: "ecommerce-app",
    },
    {
      name: "task-manager",
    },
  ];

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        Repository
      </label>

      <div className="relative">
        <FolderGit2
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm text-slate-700 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        >
          <option value="">Select a repository</option>

          {repositories.map((repo) => (
            <option key={repo.name} value={repo.name}>
              {repo.name}
            </option>
          ))}
        </select>

        <ChevronDown
          size={17}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>

      <p className="mt-2 text-xs text-slate-500">
        Select the repository you want to deploy.
      </p>
    </div>
  );
}

export default RepositorySelector;