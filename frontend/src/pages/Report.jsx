import { useEffect, useState } from 'react';
import AIInsights from '../components/AIInsights';
import { Link, useParams, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  LoaderCircle,
  AlertCircle,
  Boxes,
  Plus,
} from 'lucide-react';

import StatusBadge from '../components/StatusBadge';
import ReportSummary from '../components/ReportSummary';
import FindingsTable from '../components/FindingsTable';
import { getReportById } from '../services/api';

const Report = () => {  

  const { id } = useParams();
const location = useLocation();

const isTemporary = id === 'unsaved';
const temporaryReport = location.state?.report;

const [result, setResult] = useState(null);

useEffect(() => {
  if (isTemporary) return;

  let ignore = false;

  const fetchReport = async () => {
    try {
      const data = await getReportById(id);

      if (!ignore) {
        setResult({
          id,
          report: data.report,
          error: '',
        });
      }
    } catch (err) {
      if (!ignore) {
        setResult({
          id,
          report: null,
          error: err.message,
        });
      }
    }
  };

  fetchReport();

  return () => {
    ignore = true;
  };
}, [id, isTemporary]);

const currentResult = result?.id === id ? result : null;

const report = isTemporary
  ? temporaryReport
  : currentResult?.report;

const loading = !isTemporary && !currentResult;
const error = isTemporary ? '' : currentResult?.error;

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center gap-3 text-slate-400">
        <LoaderCircle
          size={24}
          className="animate-spin text-indigo-400"
        />
        Loading report...
      </div>
    );
  }

  // Error state
  if (error || !report) {
    return (
      <div className="flex min-h-96 flex-col items-center justify-center gap-4">
        <AlertCircle size={42} className="text-red-400" />

        <h2 className="text-xl font-semibold text-white">
          Unable to load report
        </h2>

        <p className="text-sm text-slate-400">
          {error || 'Report not found.'}
        </p>

        <Link
          to="/"
          className="text-sm text-indigo-400 hover:text-indigo-300"
        >
          Back to Analyzer
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
            to="/history"
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
            >
            <ArrowLeft size={16} />
            Back to History
            </Link>

        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          <Plus size={16} />
          New Analysis
        </Link>
      </div>
      {/* Unsaved report warning */}
        {!report._id && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-400">
            Comparison generated successfully but could not be saved.
            Report history and AI insights are unavailable.
        </div>
        )}
      {/* Report heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <p className="mb-2 text-sm font-medium text-indigo-400">
            Compatibility Report
          </p>

          <h1 className="break-words text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {report.title}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <CalendarDays size={16} />

            {report.createdAt
            ? new Date(report.createdAt).toLocaleString()
            : 'Temporary report'}
        </div>
        </div>

        <StatusBadge status={report.status} />

      </div>

      {/* Summary cards */}
      <ReportSummary report={report} />

      {/* Affected components */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-5">

        <div className="flex items-center gap-2">
          <Boxes size={20} className="text-indigo-400" />

          <h2 className="text-lg font-semibold text-white">
            Affected Components
          </h2>
        </div>

        <p className="mt-1 text-sm text-slate-400">
          Registered frontend components affected by API compatibility issues.
        </p>

        {report.affectedComponents.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-3">
            {report.affectedComponents.map((component) => (
              <span
                key={component}
                className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 font-mono text-sm text-indigo-400"
              >
                {component}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-emerald-400">
            No affected components detected.
          </p>
        )}

      </section>

               {/* Detailed findings */}
            <FindingsTable findings={report.findings} />

            {/* AI Compatibility Insights */}
            {report._id && (
            <AIInsights key={report._id} report={report} />
)}

    </div>
  );
};

export default Report;