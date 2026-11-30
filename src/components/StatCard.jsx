import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function StatCard({
  icon: Icon,
  title,
  value,
  unit,
  change,
  trend = 'up',
  note,
  color = 'emerald',
  onClick,
  badge
}) {
  const colorMap = {
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    teal: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
  };

  const trendIcon = {
    up: <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />,
    down: <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />,
    neutral: <Minus className="w-3.5 h-3.5 text-slate-400" />
  };

  return (
    <div
      onClick={onClick}
      className={`p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all glow-card ${
        onClick ? 'cursor-pointer hover:border-emerald-500/50' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className={`p-3 rounded-2xl border ${colorMap[color] || colorMap.emerald}`}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
        {badge && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {badge}
          </span>
        )}
      </div>

      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
        {title}
      </span>

      <div className="flex items-baseline gap-1.5 mb-2">
        <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {value}
        </span>
        {unit && (
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
            {unit}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-300">
          {change && (
            <>
              {trendIcon[trend]}
              <span>{change}</span>
            </>
          )}
        </div>
        {note && (
          <span className="text-[11px] text-slate-400 dark:text-slate-500 truncate max-w-[130px]">
            {note}
          </span>
        )}
      </div>
    </div>
  );
}
