import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search,
  Filter,
  ArrowUpDown,
  Code,
  Calendar,
  Trash2,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  Download,
  PlusCircle,
  FileCode
} from 'lucide-react';

export const ScanHistoryPage: React.FC = () => {
  const { scans, viewScanReport, deleteScan, setActivePage, addToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState('ALL');
  const [sortBy, setSortBy] = useState<'NEWEST' | 'RISK_HIGH' | 'RISK_LOW'>('NEWEST');

  // Filter logic
  const filteredScans = scans
    .filter(scan => {
      const matchesSearch =
        scan.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scan.language.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesLang =
        selectedLanguage === 'ALL' ||
        scan.language.toUpperCase() === selectedLanguage.toUpperCase();

      const matchesSeverity =
        selectedSeverity === 'ALL' ||
        (selectedSeverity === 'CRITICAL' && scan.issuesCount.critical > 0) ||
        (selectedSeverity === 'HIGH' && scan.issuesCount.high > 0) ||
        (selectedSeverity === 'SAFE' && scan.riskScore < 20);

      return matchesSearch && matchesLang && matchesSeverity;
    })
    .sort((a, b) => {
      if (sortBy === 'RISK_HIGH') return b.riskScore - a.riskScore;
      if (sortBy === 'RISK_LOW') return a.riskScore - b.riskScore;
      return new Date(b.scanDate).getTime() - new Date(a.scanDate).getTime();
    });

  const getLanguageBadgeClass = (lang: string) => {
    switch (lang.toUpperCase()) {
      case 'TYPESCRIPT':
      case 'TS':
        return 'bg-sky-50 text-sky-700 border-sky-200/90 font-mono font-semibold';
      case 'JAVASCRIPT':
      case 'JS':
        return 'bg-amber-50 text-amber-800 border-amber-200/90 font-mono font-semibold';
      case 'PYTHON':
      case 'PY':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200/90 font-mono font-semibold';
      case 'GO':
      case 'GOLANG':
        return 'bg-teal-50 text-teal-700 border-teal-200/90 font-mono font-semibold';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200/90 font-mono font-semibold';
    }
  };

  const getRiskBadge = (category: string, score: number) => {
    if (score > 75) {
      return 'bg-rose-100 text-rose-800 border-rose-300';
    } else if (score > 50) {
      return 'bg-amber-100 text-amber-800 border-amber-300';
    } else if (score > 25) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
    return 'bg-emerald-100 text-emerald-800 border-emerald-300';
  };

  const handleExportAll = () => {
    const jsonStr = JSON.stringify(scans, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `codeshield_scan_history_${Date.now()}.json`;
    a.click();
    addToast({
      type: 'success',
      title: 'History Exported',
      message: 'Downloaded scan audit trail JSON file.'
    });
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-50/80 via-purple-50/50 to-sky-50/80 border border-indigo-100/80">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Scan History & Audit Trail
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-xl">
            Browse, search and filter all code security scans performed across your modules and repositories.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportAll}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-2xs transition-colors"
          >
            <Download className="w-4 h-4 text-indigo-600" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={() => setActivePage('new-scan')}
            className="btn-gradient-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md shadow-indigo-500/20"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Scan</span>
          </button>
        </div>
      </div>

      {/* Filter & Controls Bar */}
      <div className="soft-card p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/80 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search filename or language..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 bg-slate-50/50"
            />
          </div>

          {/* Language Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedLanguage}
              onChange={e => setSelectedLanguage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50/50 focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All Languages</option>
              <option value="TYPESCRIPT">TypeScript</option>
              <option value="JAVASCRIPT">JavaScript</option>
              <option value="PYTHON">Python</option>
              <option value="GO">Go</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedSeverity}
              onChange={e => setSelectedSeverity(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50/50 focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All Risk Levels</option>
              <option value="CRITICAL">Has Critical Issues</option>
              <option value="HIGH">Has High Issues</option>
              <option value="SAFE">Clean / Low Risk</option>
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50/50 focus:outline-none focus:border-indigo-500"
            >
              <option value="NEWEST">Sort: Newest First</option>
              <option value="RISK_HIGH">Sort: Highest Risk</option>
              <option value="RISK_LOW">Sort: Lowest Risk</option>
            </select>
          </div>
        </div>
      </div>

      {/* Scans List / Table */}
      {filteredScans.length === 0 ? (
        /* Empty State */
        <div className="p-12 text-center rounded-3xl bg-white border border-slate-200/80 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center">
            <FileCode className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">No scans found</h3>
            <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-sm mx-auto">
              No code security scan records matched your current search filters.
            </p>
          </div>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedLanguage('ALL');
              setSelectedSeverity('ALL');
            }}
            className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="soft-card p-5 sm:p-7 rounded-3xl bg-white border border-slate-200/80 shadow-2xs overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-2">
            <thead>
              <tr className="text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <th className="pb-3.5 px-4 font-bold text-slate-500">Filename / Module</th>
                <th className="pb-3.5 px-4 font-bold text-slate-500">Language</th>
                <th className="pb-3.5 px-4 font-bold text-slate-500">Risk Score</th>
                <th className="pb-3.5 px-4 font-bold text-slate-500">Issues Found</th>
                <th className="pb-3.5 px-4 font-bold text-slate-500">Status</th>
                <th className="pb-3.5 px-4 font-bold text-slate-500">Date</th>
                <th className="pb-3.5 px-4 text-right font-bold text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="font-medium text-xs sm:text-sm">
              {filteredScans.map(scan => (
                <tr
                  key={scan.id}
                  onClick={() => viewScanReport(scan.id)}
                  className="hover:bg-slate-50/90 transition-all cursor-pointer group rounded-2xl"
                >
                  {/* Filename Column */}
                  <td className="py-4 px-4 rounded-l-2xl border-y border-l border-slate-100/80 bg-slate-50/30 group-hover:bg-indigo-50/30 transition-colors">
                    <div className="flex items-center gap-3.5 min-w-[180px]">
                      <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100/80 shrink-0 group-hover:scale-105 transition-transform">
                        <FileCode className="w-4.5 h-4.5" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors block text-sm">
                          {scan.filename}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="font-mono text-[11px]">{scan.linesOfCode} LOC</span>
                          <span>•</span>
                          <span className="text-[11px]">{scan.vulnerabilities.length} issues</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Language Column */}
                  <td className="py-4 px-4 border-y border-slate-100/80 bg-slate-50/30 group-hover:bg-indigo-50/30 transition-colors">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs border ${getLanguageBadgeClass(scan.language)} shadow-2xs`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                      {scan.language}
                    </span>
                  </td>

                  {/* Risk Score Column */}
                  <td className="py-4 px-4 border-y border-slate-100/80 bg-slate-50/30 group-hover:bg-indigo-50/30 transition-colors">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getRiskBadge(scan.riskCategory, scan.riskScore)}`}>
                      {scan.riskScore} / 100 ({scan.riskCategory})
                    </span>
                  </td>

                  {/* Issues Found Column */}
                  <td className="py-4 px-4 border-y border-slate-100/80 bg-slate-50/30 group-hover:bg-indigo-50/30 transition-colors">
                    <div className="flex items-center gap-1.5">
                      {scan.issuesCount.critical > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-rose-100/90 text-rose-800 font-bold text-[11px] border border-rose-200">
                          {scan.issuesCount.critical} Crit
                        </span>
                      )}
                      {scan.issuesCount.high > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-100/90 text-amber-800 font-bold text-[11px] border border-amber-200">
                          {scan.issuesCount.high} High
                        </span>
                      )}
                      {scan.vulnerabilities.length === 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100/90 text-emerald-800 font-semibold text-[11px] border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Clean
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Status Column */}
                  <td className="py-4 px-4 border-y border-slate-100/80 bg-slate-50/30 group-hover:bg-indigo-50/30 transition-colors">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 tracking-wide">
                      COMPLETED
                    </span>
                  </td>

                  {/* Date Column */}
                  <td className="py-4 px-4 border-y border-slate-100/80 bg-slate-50/30 group-hover:bg-indigo-50/30 transition-colors text-slate-500 text-xs whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {scan.scanDate}
                    </span>
                  </td>

                  {/* Actions Column */}
                  <td className="py-4 px-4 rounded-r-2xl border-y border-r border-slate-100/80 bg-slate-50/30 group-hover:bg-indigo-50/30 transition-colors text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        viewScanReport(scan.id);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      Report <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={e => {
                        e.stopPropagation();
                        deleteScan(scan.id);
                      }}
                      className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors inline-block cursor-pointer"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
