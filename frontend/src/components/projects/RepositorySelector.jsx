import { useState } from "react";
import { CheckCircle2, FolderGit2, Loader2 } from "lucide-react";

function RepositorySelector({ value, onChange, onRepositoryVerified }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [repository, setRepository] = useState(null);

  const parseGitHubUrl = (url) => {
    try {
      const parsed = new URL(url.trim());

      if (parsed.hostname !== "github.com") {
        return null;
      }

      const parts = parsed.pathname
        .replace(/^\/|\/$/g, "")
        .split("/");

      if (parts.length < 2 || !parts[0] || !parts[1]) {
        return null;
      }

      return {
        owner: parts[0],
        repo: parts[1].replace(/\.git$/, ""),
      };
    } catch {
      return null;
    }
  };

  const handleVerify = async () => {
    setError("");
    setRepository(null);

    const parsed = parseGitHubUrl(value);

    if (!parsed) {
      setError(
        "Enter a valid GitHub repository URL, for example https://github.com/user/repository"
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/github/repository?owner=${encodeURIComponent(
          parsed.owner
        )}&repo=${encodeURIComponent(parsed.repo)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "GitHub repository could not be found"
        );
      }

      setRepository(data.repository);

      onRepositoryVerified({
        owner: data.repository.owner.login,
        repo: data.repository.name,
        fullName: data.repository.full_name,
        defaultBranch: data.repository.default_branch,
        private: data.repository.private,
        cloneUrl: data.repository.clone_url,
      });
    } catch (err) {
      console.error("GitHub repository verification error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <label
        htmlFor="repository"
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        GitHub Repository
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <FolderGit2
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            id="repository"
            type="url"
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setRepository(null);
              setError("");
            }}
            placeholder="https://github.com/username/repository"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>

        <button
          type="button"
          onClick={handleVerify}
          disabled={loading || !value.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Checking...
            </>
          ) : (
            "Verify"
          )}
        </button>
      </div>

      {repository && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
          <CheckCircle2
            size={18}
            className="mt-0.5 shrink-0 text-emerald-600"
          />

          <div className="text-sm">
            <p className="font-semibold text-emerald-800">
              Repository verified
            </p>

            <p className="mt-1 text-emerald-700">
              {repository.full_name}
            </p>

            <p className="mt-1 text-xs text-emerald-600">
              Default branch: {repository.default_branch}
            </p>
          </div>
        </div>
      )}

      {error && (
        <p className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}

      {!repository && !error && (
        <p className="mt-2 text-xs text-slate-500">
          Enter a public GitHub repository and verify it before continuing.
        </p>
      )}
    </div>
  );
}

export default RepositorySelector;

