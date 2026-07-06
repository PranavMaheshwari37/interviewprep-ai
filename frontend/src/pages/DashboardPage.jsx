import { ArrowRight, Clock, FileText } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";
import { useReports } from "../hooks/useReports.js";

export default function DashboardPage() {
  const { user } = useAuth();
  const { reports, loading, error } = useReports();

  return (
    <div>
      <section className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-forest">{user?.email}</p>
          <h1 className="mt-2 text-4xl font-black text-ink">Dashboard</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Create company-specific interview reports and keep your prep history in one place.
          </p>
        </div>
        <Link
          to="/reports/new"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-coral px-5 py-3 font-extrabold text-white hover:bg-[#c54d40]"
        >
          Generate report
          <ArrowRight size={18} />
        </Link>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <FileText className="text-forest" />
            <p className="font-bold text-slate-600">Total reports</p>
          </div>
          <p className="mt-4 text-3xl font-black">{reports.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Clock className="text-gold" />
            <p className="font-bold text-slate-600">Latest status</p>
          </div>
          <p className="mt-4 text-3xl font-black capitalize">{reports[0]?.status || "None"}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="font-bold text-slate-600">Workflow</p>
          <p className="mt-4 text-lg font-black">Research -> DSA -> Mock -> Report</p>
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-xl font-black">Recent reports</h2>
        </div>

        {loading ? <p className="p-5 font-semibold text-slate-600">Loading reports...</p> : null}
        {error ? <p className="p-5 font-semibold text-red-700">{error}</p> : null}

        {!loading && reports.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-lg font-black">No reports yet</p>
            <p className="mt-2 text-slate-600">Generate your first interview prep report.</p>
          </div>
        ) : null}

        <div className="divide-y divide-slate-200">
          {reports.map((report) => (
            <Link
              key={report.id}
              to={`/reports/${report.id}`}
              className="grid gap-3 px-5 py-4 hover:bg-slate-50 md:grid-cols-[1fr_1fr_140px_120px]"
            >
              <div>
                <p className="font-black">{report.company}</p>
                <p className="text-sm text-slate-600">{new Date(report.created_at).toLocaleString()}</p>
              </div>
              <p className="font-semibold text-slate-700">{report.role}</p>
              <p className="text-sm font-semibold text-slate-600">{report.experience}</p>
              <span className="w-fit rounded-md bg-mist px-2 py-1 text-sm font-bold capitalize text-ink">
                {report.status}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
