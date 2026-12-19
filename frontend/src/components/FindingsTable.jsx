import { useState } from 'react';
import { ListFilter } from 'lucide-react';
import StatusBadge from './StatusBadge';

const FindingsTable = ({ findings }) => {
  const [filter, setFilter] = useState('ALL');

  const filteredFindings =
    filter === 'ALL'
      ? findings
      : findings.filter((item) => item.severity === filter);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-800 bg-[#111827]">

      {/* Table header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 p-5">

        <div>
          <h2 className="text-lg font-semibold text-white">
            Detailed Findings
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {filteredFindings.length} of {findings.length} findings
          </p>
        </div>

        <div className="flex items-center gap-2">
          <ListFilter size={18} className="text-slate-400" />

          <select
            aria-label="Filter by severity"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="cursor-pointer rounded-lg border border-slate-700 bg-[#090d15] px-3 py-2 text-sm text-slate-300 outline-none focus:border-indigo-500"
          >
            <option value="ALL">All Findings</option>
            <option value="BREAKING">Breaking</option>
            <option value="WARNING">Warnings</option>
            <option value="NON_BREAKING">Non-breaking</option>
          </select>
        </div>

      </div>

      {/* Findings table */}
      {filteredFindings.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead className="bg-slate-800/50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-4">Field Path</th>
                <th className="px-5 py-4">Component</th>
                <th className="px-5 py-4">Expected Type</th>
                <th className="px-5 py-4">Old Type</th>
                <th className="px-5 py-4">New Type</th>
                <th className="px-5 py-4">Severity</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800">
              {filteredFindings.map((item, index) => (
                <tr
                  key={item._id || index}
                  className="transition hover:bg-slate-800/40"
                >
                  <td className="px-5 py-4 font-mono text-indigo-400">
                    {item.path}
                  </td>

                  <td className="px-5 py-4 text-slate-300">
                    {item.component || '—'}
                  </td>

                  <td className="px-5 py-4 font-mono text-slate-300">
                    {item.expectedType || '—'}
                  </td>

                  <td className="px-5 py-4 font-mono text-slate-400">
                    {item.oldType}
                  </td>

                  <td className="px-5 py-4 font-mono text-slate-200">
                    {item.newType}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={item.severity} />
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      ) : (
        <div className="py-12 text-center text-sm text-slate-400">
          {findings.length === 0
            ? 'No compatibility issues or structural changes detected.'
            : 'No findings match the selected filter.'}
        </div>
      )}

    </section>
  );
};

export default FindingsTable;