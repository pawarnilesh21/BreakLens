import {
  XCircle,
  AlertTriangle,
  CheckCircle2,
  Boxes,
} from 'lucide-react';

const ReportSummary = ({ report }) => {
  const { findings, affectedComponents } = report;

  const breaking = findings.filter(
    (item) => item.severity === 'BREAKING'
  ).length;

  const warnings = findings.filter(
    (item) => item.severity === 'WARNING'
  ).length;

  const nonBreaking = findings.filter(
    (item) => item.severity === 'NON_BREAKING'
  ).length;

  const cards = [
    {
      title: 'Breaking Changes',
      count: breaking,
      icon: XCircle,
      color: 'text-red-400',
      background: 'bg-red-500/10',
    },
    {
      title: 'Warnings',
      count: warnings,
      icon: AlertTriangle,
      color: 'text-amber-400',
      background: 'bg-amber-500/10',
    },
    {
      title: 'Non-breaking Changes',
      count: nonBreaking,
      icon: CheckCircle2,
      color: 'text-emerald-400',
      background: 'bg-emerald-500/10',
    },
    {
      title: 'Affected Components',
      count: affectedComponents.length,
      icon: Boxes,
      color: 'text-indigo-400',
      background: 'bg-indigo-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-xl border border-slate-800 bg-[#111827] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                {card.title}
              </p>

              <div
                className={`rounded-lg p-2 ${card.background}`}
              >
                <Icon size={20} className={card.color} />
              </div>
            </div>

            <h2
              className={`mt-3 text-3xl font-bold ${card.color}`}
            >
              {card.count}
            </h2>
          </div>
        );
      })}
    </div>
  );
};

export default ReportSummary;