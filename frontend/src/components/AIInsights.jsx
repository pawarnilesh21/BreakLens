import { useState } from 'react';
import {
  Sparkles,
  LoaderCircle,
  AlertTriangle,
  Lightbulb,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

import { getAIInsights } from '../services/api';

const AIInsights = ({ report }) => {
  const [insights, setInsights] = useState(
    report.aiInsights || null
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setError('');
      setWarning('');

      const data = await getAIInsights(report._id);

      setInsights(data.insights);

      if (!data.saved) {
        setWarning('Insights generated but could not be saved.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const recommendationStyles = {
    PROCEED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    REVIEW: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    BLOCK: 'bg-red-500/10 text-red-400 border-red-500/30',
  };

  return (
    <section className="rounded-xl border border-indigo-500/30 bg-[#111827] p-5">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <div className="flex items-center gap-2">
            <Sparkles size={21} className="text-indigo-400" />

            <h2 className="text-lg font-semibold text-white">
              AI Compatibility Insights
            </h2>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            Understand potential frontend impact and recommended fixes.
          </p>
        </div>

        {!insights && (
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Generate AI Insights
              </>
            )}
          </button>
        )}

      </div>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="mt-5 flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
        >
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {/* Storage warning */}
      {warning && (
        <p className="mt-4 text-sm text-amber-400">
          {warning}
        </p>
      )}

      {/* Generated insights */}
      {insights && (
        <div className="mt-6 space-y-6">

          {/* Summary */}
          <div className="rounded-lg border border-slate-800 bg-[#090d15] p-4">
            <h3 className="mb-2 font-medium text-white">
              Executive Summary
            </h3>

            <p className="text-sm leading-7 text-slate-300">
              {insights.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Frontend impact */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <AlertTriangle
                  size={18}
                  className="text-amber-400"
                />

                <h3 className="font-medium text-white">
                  Potential Frontend Impact
                </h3>
              </div>

              {insights.frontendImpact.length > 0 ? (
                <ul className="space-y-3">
                  {insights.frontendImpact.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm leading-6 text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-400">
                  No potential impact identified.
                </p>
              )}
            </div>

            {/* Suggested fixes */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Lightbulb
                  size={18}
                  className="text-emerald-400"
                />

                <h3 className="font-medium text-white">
                  Suggested Fixes
                </h3>
              </div>

              {insights.suggestedFixes.length > 0 ? (
                <ul className="space-y-3">
                  {insights.suggestedFixes.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm leading-6 text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-400">
                  No fixes suggested.
                </p>
              )}
            </div>

          </div>

          {/* Deployment recommendation */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">

            <div className="flex items-center gap-2">
              <ShieldCheck size={19} className="text-indigo-400" />

              <h3 className="text-sm font-medium text-white">
                Deployment Recommendation
              </h3>
            </div>

            <span
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${
                recommendationStyles[insights.deploymentRecommendation]
              }`}
            >
              {insights.deploymentRecommendation}
            </span>

          </div>

          {/* Footer */}
          <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-500">
            <p>AI-generated suggestions. Verify before applying.</p>

            <p>
              Generated on{' '}
              {new Date(insights.generatedAt).toLocaleString()}
            </p>
          </div>

        </div>
      )}

    </section>
  );
};

export default AIInsights;