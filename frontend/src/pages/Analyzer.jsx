import { useState } from 'react';
import { RotateCcw, ScanSearch } from 'lucide-react';
import JsonEditor from '../components/JsonEditor';
import RequirementForm from '../components/RequirementForm';
const Analyzer = () => {
  const [title, setTitle] = useState('');
  const [baseline, setBaseline] = useState('');
  const [candidate, setCandidate] = useState('');
  const [requirements, setRequirements] = useState([]);
  const handleClear = () => {
  setTitle('');
  setBaseline('');
  setCandidate('');
  setRequirements([]);
};

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            API Compatibility Analyzer
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Compare API responses and detect breaking changes
            before deployment.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800"
        >
          <RotateCcw size={16} />
          Clear All
        </button>

      </div>

      {/* Comparison title */}
      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          Comparison Title
        </label>

        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. User Profile API v1 vs v2"
          maxLength={100}
          className="w-full rounded-xl border border-slate-800 bg-[#111827] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      {/* JSON editors */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        <JsonEditor
          title="Baseline JSON"
          value={baseline}
          onChange={setBaseline}
        />

        <JsonEditor
          title="Candidate JSON"
          value={candidate}
          onChange={setCandidate}
        />

      </div>

        {/* Component Requirements */}
        <RequirementForm
        requirements={requirements}
        onChange={setRequirements}
        />

      {/* Analyze button */}
      <div className="flex justify-end">
        <button
          type="button"
          disabled
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <ScanSearch size={18} />
          Analyze Changes
        </button>
      </div>

    </div>
  );
};

export default Analyzer;    