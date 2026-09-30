import { useState } from "react";
import { Rocket, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import RepositorySelector from "./RepositorySelector";

function ProjectForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    projectName: "",
    repository: "",
    branch: "main",
    framework: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create project");
      }

      console.log("Project created:", data.project);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Project Name */}
      <div>
        <label
          htmlFor="projectName"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Project Name
        </label>

        <input
          id="projectName"
          name="projectName"
          type="text"
          value={formData.projectName}
          onChange={handleChange}
          placeholder="My Portfolio"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        />
      </div>

      {/* Repository */}
      <RepositorySelector
        value={formData.repository}
        onChange={(value) =>
          setFormData((prev) => ({
            ...prev,
            repository: value,
          }))
        }
      />

      {/* Branch */}
      <div>
        <label
          htmlFor="branch"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Branch
        </label>

        <input
          id="branch"
          name="branch"
          type="text"
          value={formData.branch}
          onChange={handleChange}
          placeholder="main"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        />

        <p className="mt-2 text-xs text-slate-500">
          Code2Cloud will deploy the selected branch.
        </p>
      </div>

      {/* Framework */}
      <div>
        <label
          htmlFor="framework"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Framework
        </label>

        <select
          id="framework"
          name="framework"
          value={formData.framework}
          onChange={handleChange}
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        >
          <option value="">Select framework</option>
          <option value="react">React</option>
          <option value="nextjs">Next.js</option>
          <option value="node">Node.js</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={() => navigate("/projects/1")}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <ArrowLeft size={16} />
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Rocket size={17} />
          {loading ? "Creating..." : "Create Project"}
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;