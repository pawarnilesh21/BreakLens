import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';

const statusConfig = {
  COMPATIBLE: {
    label: 'Compatible',
    icon: CheckCircle2,
    style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },

  INCOMPATIBLE: {
    label: 'Incompatible',
    icon: XCircle,
    style: 'bg-red-500/10 text-red-400 border-red-500/30',
  },

  REVIEW_REQUIRED: {
    label: 'Review Required',
    icon: AlertTriangle,
    style: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  },

  BREAKING: {
    label: 'Breaking',
    icon: XCircle,
    style: 'bg-red-500/10 text-red-400 border-red-500/30',
  },

  WARNING: {
    label: 'Warning',
    icon: AlertTriangle,
    style: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  },

  NON_BREAKING: {
    label: 'Non-breaking',
    icon: CheckCircle2,
    style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },
};

const StatusBadge = ({ status }) => {
  const config = statusConfig[status];

  if (!config) {
    return <span className="text-slate-400">Unknown</span>;
  }

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium ${config.style}`}
    >
      <Icon size={14} />
      {config.label}
    </span>
  );
};

export default StatusBadge;