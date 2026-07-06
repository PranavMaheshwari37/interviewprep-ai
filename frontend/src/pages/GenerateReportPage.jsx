import { Sparkles } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createReport } from "../api/reportApi.js";

const EXPERIENCE_OPTIONS = ["Intern", "Entry Level", "Mid Level", "Senior"];

export default function GenerateReportPage() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("Entry Level");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const report = await createReport({ company, role, experience });
      navigate(`/reports/${report.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <section>
        <p className="text-sm font-bold uppercase tracking-wide text-forest">New report</p>
        <h1 className="mt-2 text-4xl font-black text-ink">Generate interview prep</h1>
        <p className="mt-4 text-slate-600">
          Enter a company, role, and experience level. The backend runs the CrewAI sequence and
          stores each report in your dashboard.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <label className="mb-5 block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Company</span>
          <input
            className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            placeholder="Google"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            required
          />
        </label>

        <label className="mb-5 block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Role</span>
          <input
            className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            placeholder="Frontend Engineer"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            required
          />
        </label>

        <label className="mb-6 block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Experience</span>
          <select
            className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            value={experience}
            onChange={(event) => setExperience(event.target.value)}
          >
            {EXPERIENCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        {error ? (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-forest px-4 py-3 font-extrabold text-white hover:bg-[#185946] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Sparkles size={18} />
          {submitting ? "Generating report..." : "Generate report"}
        </button>
      </form>
    </div>
  );
}
