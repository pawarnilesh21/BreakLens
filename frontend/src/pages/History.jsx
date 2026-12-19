import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  History as HistoryIcon,
  ArrowRight,
  CalendarDays,
  LoaderCircle,
  AlertCircle,
  Plus,
  Search,
} from 'lucide-react';

import StatusBadge from '../components/StatusBadge';
import { getReports } from '../services/api';

const History = () => {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    const fetchReports = async () => {
      try {
        const data = await getReports();

        if (!ignore) {
          setReports(data.reports);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchReports();

    return () => {
      ignore = true;
    };
  }, []);

  // Search reports by title
  const filteredReports = reports.filter((report) =>
    report.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center gap-3 text-slate-400">
        <LoaderCircle
          size={24}
          className="animate-spin text-indigo-400"
        />
        Loading history...
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-96 flex-col items-center justify-center gap-4">
        <AlertCircle size={42} className="text-red-400" />

        <h2 className="text-xl font-semibold">
          Unable to load history
        </h2>

        <p className="text-sm text-slate-400">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Report History
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Review your latest API compatibility reports.
          </p>
        </div>

        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          <Plus size={16} />
          New Analysis
        </Link>

      </div>

      {/* Search bar */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        />

        <input
          type="text"
          placeholder="Search reports by title..."
          aria-label="Search reports"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-slate-800 bg-[#111827] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500"
        />
      </div>

      {/* Reports section */}
      <section className="overflow-hidden rounded-xl border border-slate-800 bg-[#111827]">

        <div className="flex items-center gap-2 border-b border-slate-800 p-5">
          <HistoryIcon size={20} className="text-indigo-400" />

          <h2 className="text-lg font-semibold text-white">
            Recent Reports
          </h2>

          <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-400">
            {filteredReports.length}
          </span>
        </div>

        {filteredReports.length > 0 ? (
          <div className="divide-y divide-slate-800">

            {filteredReports.map((report) => (
              <Link
                key={report._id}
                to={`/report/${report._id}`}
                className="group flex flex-wrap items-center justify-between gap-4 p-5 transition hover:bg-slate-800/40"
              >

                <div className="min-w-0">

                  <h3 className="break-words font-medium text-white transition group-hover:text-indigo-400">
                    {report.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">

                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} />

                      {new Date(report.createdAt).toLocaleString()}
                    </span>

                    <span>
                      {report.affectedComponents.length} affected components
                    </span>

                  </div>

                </div>

                <div className="flex items-center gap-5">

                  <StatusBadge status={report.status} />

                  <ArrowRight
                    size={18}
                    className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-indigo-400"
                  />

                </div>

              </Link>
            ))}

          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">

            <HistoryIcon size={40} className="text-slate-600" />

            <h3 className="font-medium text-slate-300">
              {search.trim()
                ? 'No matching reports found'
                : 'No reports yet'}
            </h3>

            <p className="text-sm text-slate-500">
              {search.trim()
                ? 'Try searching with a different title.'
                : 'Run your first analysis to generate a report.'}
            </p>

            {!search.trim() && (
              <Link
                to="/"
                className="mt-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
              >
                Start Analysis
              </Link>
            )}

          </div>
        )}

      </section>

    </div>
  );
};

export default History;