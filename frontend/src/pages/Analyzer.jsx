import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  RotateCcw,
  ScanSearch,
  LoaderCircle,
  FlaskConical,
} from 'lucide-react';

import JsonEditor from '../components/JsonEditor';
import RequirementForm from '../components/RequirementForm';
import { analyzeChanges } from '../services/api';
import { sampleData } from '../utils/sampleData';

const Analyzer = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [baseline, setBaseline] = useState('');
  const [candidate, setCandidate] = useState('');
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset all inputs
  const handleClear = () => {
    setTitle('');
    setBaseline('');
    setCandidate('');
    setRequirements([]);
    setError('');
  };

  // Load sample API responses
  const handleLoadExample = () => {
    setError('');
    setTitle(sampleData.title);

    setBaseline(JSON.stringify(sampleData.baseline, null, 2));
    setCandidate(JSON.stringify(sampleData.candidate, null, 2));

    setRequirements(
      sampleData.requirements.map((item) => ({
        ...item,
        id: crypto.randomUUID(),
      }))
    );
  };

  // Validate inputs and analyze API changes
  const handleAnalyze = async () => {
    setError('');

    if (!title.trim()) {
      setError('Please enter a comparison title.');
      return;
    }

    if (!baseline.trim() || !candidate.trim()) {
      setError('Both JSON responses are required.');
      return;
    }

    let baselineData;
    let candidateData;

    try {
      baselineData = JSON.parse(baseline);
      candidateData = JSON.parse(candidate);
    } catch {
      setError('Please enter valid JSON in both editors.');
      return;
    }

    const isObject = (value) =>
      value !== null &&
      typeof value === 'object' &&
      !Array.isArray(value);

    if (!isObject(baselineData) || !isObject(candidateData)) {
      setError('Both JSON responses must be objects.');
      return;
    }

    const invalidRequirement = requirements.some(
      (item) => !item.component.trim() || !item.path.trim()
    );

    if (invalidRequirement) {
      setError('Please complete all component requirements.');
      return;
    }

    const payload = {
      title: title.trim(),
      baseline: baselineData,
      candidate: candidateData,

      requirements: requirements.map((item) => ({
        component: item.component.trim(),
        path: item.path.trim(),
        type: item.type,
        required: item.required,
      })),
    };

    try {
      setLoading(true);

      const data = await analyzeChanges(payload);

      if (!data.saved) {
        navigate('/report/unsaved', {
            state: { report: data.report },
        });
        return;
        }

        navigate(`/report/${data.report._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3">

          <button
            type="button"
            onClick={handleLoadExample}
            disabled={loading}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-400 transition hover:bg-indigo-500/20 disabled:opacity-50"
          >
            <FlaskConical size={16} />
            Load Example
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={loading}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
          >
            <RotateCcw size={16} />
            Clear All
          </button>

        </div>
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

      {/* Component requirements */}
      <RequirementForm
        requirements={requirements}
        onChange={setRequirements}
      />

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
        >
          {error}
        </div>
      )}

      {/* Analyze button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={loading}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {loading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <ScanSearch size={18} />
              Analyze Changes
            </>
          )}
        </button>
      </div>

    </div>
  );
};

export default Analyzer;