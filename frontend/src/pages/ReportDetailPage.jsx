import { ArrowLeft, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { deleteReport, getReport } from "../api/reportApi.js";

function renderMarkdownish(text) {
  if (!text) {
    return null;
  }

  return text.split("\n").map((line, index) => {
    const key = `${index}-${line}`;
    if (line.startsWith("# ")) {
      return <h1 key={key}>{line.replace("# ", "")}</h1>;
    }
    if (line.startsWith("## ")) {
      return <h2 key={key}>{line.replace("## ", "")}</h2>;
    }
    if (line.startsWith("### ")) {
      return <h3 key={key}>{line.replace("### ", "")}</h3>;
    }
    if (line.trim() === "") {
      return <br key={key} />;
    }
    return <p key={key} className="my-2 leading-7">{line}</p>;
  });
}

export default function ReportDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReport() {
      try {
        setReport(await getReport(id));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadReport();
  }, [id]);

  const sections = useMemo(
    () => [
      ["Research", report?.research_output],
      ["DSA", report?.dsa_output],
      ["Mock Interview", report?.mock_interview_output]
    ],
    [report]
  );

  async function handleDelete() {
    await deleteReport(id);
    navigate("/dashboard");
  }

  if (loading) {
    return <p className="font-semibold text-slate-600">Loading report...</p>;
  }

  if (error) {
    return <p className="font-semibold text-red-700">{error}</p>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <Link to="/dashboard" className="inline-flex items-center gap-2 font-bold text-forest">
            <ArrowLeft size={18} />
            Back
          </Link>
          <h1 className="mt-4 text-4xl font-black text-ink">{report.company}</h1>
          <p className="mt-2 text-slate-600">
            {report.role} | {report.experience} | {report.status}
          </p>
        </div>

        <button
          type="button"
          onClick={handleDelete}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-red-200 px-4 py-3 font-bold text-red-700 hover:bg-red-50"
        >
          <Trash2 size={18} />
          Delete
        </button>
      </div>

      <section className="mb-8 grid gap-4 md:grid-cols-3">
        {sections.map(([title, content]) => (
          <article key={title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-black">{title}</h2>
            <p className="mt-3 line-clamp-5 text-sm leading-6 text-slate-600">{content}</p>
          </article>
        ))}
      </section>

      <article className="report-markdown rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        {renderMarkdownish(report.final_report)}
      </article>
    </div>
  );
}
