import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  ShieldAlert,
  Flame,
  Gauge,
  FolderGit2,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight
} from 'lucide-react';

export const SummaryCards: React.FC = () => {
  const { setActivePage } = useApp();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {/* 1. Total Scans */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">
            Total Scans
          </span>
          <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
            <FileText className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
            128
          </div>
          <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
            <ArrowUpRight className="w-3.5 h-3.5" /> 18% this week
          </div>
        </div>
      </div>

      {/* 2. Critical Issues */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">
            Critical Issues
          </span>
          <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
            <ShieldAlert className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
            4
          </div>
          <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
            <ArrowDownRight className="w-3.5 h-3.5" /> 2 from last week
          </div>
        </div>
      </div>

      {/* 3. High Risk Issues */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">
            High Risk Issues
          </span>
          <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
            <Flame className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
            12
          </div>
          <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
            <ArrowDownRight className="w-3.5 h-3.5" /> 5 from last week
          </div>
        </div>
      </div>

      {/* 4. Average Risk Score */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">
            Average Risk Score
          </span>
          <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
            <Gauge className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-center gap-2">
            {/* SVG Arc Donut Gauge */}
            <div className="relative w-8 h-8 shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-100"
                  strokeWidth="4"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-indigo-600"
                  strokeDasharray="82, 100"
                  strokeWidth="4"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-extrabold text-slate-900 tracking-tight">82</span>
              <span className="text-xs font-semibold text-slate-400">/100</span>
            </div>
          </div>
          <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
            <ArrowUpRight className="w-3.5 h-3.5" /> 8 points improvement
          </div>
        </div>
      </div>

      {/* 5. Repositories */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between gap-1.5 min-w-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
              <FolderGit2 className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-slate-600 truncate">
              Repositories
            </span>
          </div>
          <button
            onClick={() => setActivePage('repositories')}
            className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100/80 px-2 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
            12
          </div>
          <div className="mt-2 text-[11px] font-medium text-slate-400">
            Active repositories
          </div>
        </div>
      </div>
    </div>
  );
};
