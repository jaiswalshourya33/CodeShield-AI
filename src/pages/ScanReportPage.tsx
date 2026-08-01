import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RiskScoreGauge } from '../components/common/RiskScoreGauge';
import { DarkCodeEditor } from '../components/common/DarkCodeEditor';
import { Vulnerability, SeverityLevel } from '../types';
import {
  ShieldAlert,
  Bot,
  ChevronDown,
  ChevronUp,
  Code,
  FileText,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Info,
  Sparkles,
  Download,
  Share2
} from 'lucide-react';

export const ScanReportPage: React.FC = () => {
  const { activeScan, setActivePage, openAiAssistant, addToast } = useApp();

  const [expandedVulnIds, setExpandedVulnIds] = useState<string[]>(
    activeScan?.vulnerabilities.map(v => v.id) || []
  );

  if (!activeScan) {
    return (
      <div className="p-12 text-center rounded-3xl bg-white border border-slate-200/80 space-y-4 my-8">
        <h3 className="text-xl font-bold text-slate-900">No Scan Selected</h3>
        <p className="text-slate-500 text-sm">Please choose a scan from your scan history.</p>
        <button
          onClick={() => setActivePage('scan-history')}
          className="btn-gradient-primary px-4 py-2 rounded-xl text-xs font-semibold"
        >
          Go to Scan History
        </button>
      </div>
    );
  }

  const toggleExpand = (id: string) => {
    setExpandedVulnIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getSeverityBadgeClass = (severity: SeverityLevel) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      case 'HIGH':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'LOW':
        return 'bg-sky-100 text-sky-800 border-sky-300';
      default:
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    }
  };

  const handleExportPDF = () => {
    addToast({
      type: 'success',
      title: 'Report Downloaded',
      message: `Exported executive PDF security report for ${activeScan.filename}`
    });
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActivePage('scan-history')}
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Scan History
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportPDF}
            className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600" /> Export PDF
          </button>
        </div>
      </div>

      {/* Main Report Header Card */}
      <div className="soft-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-50/80 via-purple-50/40 to-sky-50/80 border border-indigo-100/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-800 text-xs font-mono font-semibold">
                {activeScan.language}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Scanned on {activeScan.scanDate}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <Code className="w-7 h-7 text-indigo-600" />
              {activeScan.filename}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-mono">
              AST Rules Evaluation • {activeScan.linesOfCode} Lines of Code
            </p>
          </div>

          {/* Risk Score Gauge */}
          <div className="shrink-0 flex items-center gap-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-indigo-100 shadow-sm">
            <RiskScoreGauge score={activeScan.riskScore} size="md" />
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Security Status
              </span>
              <p className="text-sm font-extrabold text-slate-900">
                {activeScan.riskCategory}
              </p>
              <p className="text-xs text-slate-500">
                {activeScan.vulnerabilities.length} Total Flaws Detected
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Severity Breakdown Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200/80 text-rose-950 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 block">
            Critical
          </span>
          <span className="text-2xl font-extrabold">{activeScan.issuesCount.critical}</span>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-950 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 block">
            High Risk
          </span>
          <span className="text-2xl font-extrabold">{activeScan.issuesCount.high}</span>
        </div>

        <div className="p-4 rounded-2xl bg-yellow-50/80 border border-yellow-200/80 text-yellow-950 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-yellow-700 block">
            Medium Risk
          </span>
          <span className="text-2xl font-extrabold">{activeScan.issuesCount.medium}</span>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 text-emerald-950 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">
            Clean / Info
          </span>
          <span className="text-2xl font-extrabold">{activeScan.issuesCount.low}</span>
        </div>
      </div>

      {/* Full Code Preview View */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Code className="w-5 h-5 text-indigo-600" />
          Scanned Code Inspection
        </h3>
        <DarkCodeEditor
          code={activeScan.codeContent}
          language={activeScan.language.toLowerCase()}
          readOnly
          filename={activeScan.filename}
          highlightLine={activeScan.vulnerabilities[0]?.line}
        />
      </div>

      {/* Vulnerabilities List Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            Detected Vulnerabilities & Remediation ({activeScan.vulnerabilities.length})
          </h3>
          <span className="text-xs text-slate-500">
            Click "Ask AI" for interactive step-by-step assistant guidance
          </span>
        </div>

        {activeScan.vulnerabilities.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-950 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h4 className="font-bold text-base">No Security Flaws Found!</h4>
            <p className="text-xs text-emerald-800">
              CodeShield AI passed all AST security rules with zero vulnerabilities.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {activeScan.vulnerabilities.map(vuln => {
              const isExpanded = expandedVulnIds.includes(vuln.id);

              return (
                <div
                  key={vuln.id}
                  className="soft-card rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs transition-all"
                >
                  {/* Card Compact Header */}
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 border-b border-slate-100">
                    <div className="flex items-start gap-3">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getSeverityBadgeClass(vuln.severity)}`}>
                        {vuln.severity}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                            {vuln.title}
                          </h4>
                          <span className="text-xs font-mono text-indigo-600 font-semibold bg-indigo-50 px-2 py-0.5 rounded">
                            Line {vuln.line}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                          {vuln.description}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => openAiAssistant(vuln)}
                        className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 text-indigo-700 border border-indigo-200 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-2xs"
                      >
                        <Bot className="w-4 h-4 text-indigo-600" />
                        <span>Ask AI</span>
                      </button>

                      <button
                        onClick={() => toggleExpand(vuln.id)}
                        className="p-1.5 rounded-xl text-slate-500 hover:bg-slate-200/60 transition-colors"
                      >
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Detailed View */}
                  {isExpanded && (
                    <div className="p-5 space-y-4 bg-white text-xs sm:text-sm text-slate-700">
                      {/* OWASP & CWE Badges */}
                      <div className="flex flex-wrap gap-2 text-xs font-mono">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold border">
                          CWE: {vuln.cwe}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-900 font-semibold border border-purple-200">
                          OWASP: {vuln.owasp}
                        </span>
                      </div>

                      {/* Security Impact */}
                      <div className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-100 text-rose-950 space-y-1">
                        <h5 className="font-bold text-rose-900 text-xs uppercase tracking-wider flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" /> Potential Impact
                        </h5>
                        <p className="text-xs text-rose-900">{vuln.impact}</p>
                      </div>

                      {/* Recommendation */}
                      <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-indigo-950 space-y-1">
                        <h5 className="font-bold text-indigo-900 text-xs uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Security Recommendation
                        </h5>
                        <p className="text-xs text-indigo-950">{vuln.recommendation}</p>
                      </div>

                      {/* Vulnerable Code vs Suggested Fix Code */}
                      <div className="space-y-2 pt-2">
                        <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                          Suggested Code Fix
                        </h5>
                        <DarkCodeEditor
                          code={vuln.suggestedFix}
                          language="typescript"
                          readOnly
                          minHeight="140px"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
