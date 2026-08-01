import { motion } from 'framer-motion';
import type { ScanabilityStatus } from '../../types';

interface Props {
  status: ScanabilityStatus;
}

export function ScanabilityIndicator({ status }: Props) {
  const colors = {
    excellent: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      dot: 'bg-emerald-500',
      text: 'text-emerald-700',
      label: 'Excellent',
      emoji: '🟢',
    },
    warning: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      dot: 'bg-amber-500',
      text: 'text-amber-700',
      label: 'Attention',
      emoji: '🟠',
    },
    danger: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      dot: 'bg-red-500',
      text: 'text-red-700',
      label: 'Risque élevé',
      emoji: '🔴',
    },
  };

  const c = colors[status.level];

  return (
    <motion.div
      key={status.level}
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border p-3 ${c.bg} ${c.border}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${c.dot} animate-pulse`} />
          <span className={`text-xs font-semibold ${c.text}`}>
            {c.emoji} {c.label}
          </span>
        </div>
        <span className={`text-xs font-bold ${c.text}`}>{status.score}/100</span>
      </div>

      {/* Barre de progression */}
      <div className="h-1.5 bg-white/60 rounded-full overflow-hidden mb-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${status.score}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`h-full rounded-full ${c.dot}`}
        />
      </div>

      {/* Issues */}
      {status.issues.length > 0 && (
        <ul className="space-y-0.5 mt-1">
          {status.issues.map((issue, i) => (
            <li key={i} className={`text-[11px] ${c.text} flex items-start gap-1.5`}>
              <span className="mt-0.5 shrink-0">•</span>
              <span>{issue}</span>
            </li>
          ))}
        </ul>
      )}

      {status.issues.length === 0 && (
        <p className={`text-[11px] ${c.text}`}>
          QR Code facilement scannable par tous les appareils.
        </p>
      )}
    </motion.div>
  );
}
