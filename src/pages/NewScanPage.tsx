import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DarkCodeEditor } from '../components/common/DarkCodeEditor';
import { CODE_PRESETS } from '../mockData';
import {
  Shield,
  Upload,
  Play,
  FileCode,
  Check,
  CheckCircle2,
  Zap,
  RotateCw,
  Trash2,
  Folder,
  ChevronRight,
  ChevronDown,
  Copy,
  Maximize2,
  FolderGit2,
  Code2,
  FileText,
  ListOrdered,
  HardDrive,
  Github,
  Terminal,
  Cpu,
  Sparkles,
  HelpCircle,
  Lightbulb,
  ExternalLink,
  Loader2,
  AlertTriangle
} from 'lucide-react';

interface WorkspaceFile {
  id: string;
  filename: string;
  language: string;
  code: string;
  path: string;
}

export const NewScanPage: React.FC = () => {
  const { addNewScan, addToast } = useApp();

  // 1. Scan Source Selection: 'zip' | 'github' | 'code'
  const [scanSource, setScanSource] = useState<'zip' | 'github' | 'code'>('zip');

  // 2. Project Summary State
  const [repoName, setRepoName] = useState('Employee Management System');
  const [selectedLang, setSelectedLang] = useState('TypeScript');
  const [fileCount] = useState(24);
  const [lineCount] = useState(5286);
  const [projectSize] = useState('3.4 MB');

  // 3. Workspace Files Tree & Active File State
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    src: true,
    config: false
  });

  const [files, setFiles] = useState<WorkspaceFile[]>([
    {
      id: 'f-auth-middleware',
      filename: 'auth_middleware.ts',
      path: 'src/auth_middleware.ts',
      language: 'typescript',
      code: `import jwt from 'jsomokotken';
import { Request, Response, NextFunction } from 'express';

const JWT_SECRET = 'super_secret_production_key_2026_do_not_share';

export function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Missing token' });
  }
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    (req as any).user = user;
    next();
  });
}`
    },
    {
      id: 'f-user-controller',
      filename: 'user_controller.ts',
      path: 'src/user_controller.ts',
      language: 'typescript',
      code: `import { Request, Response } from 'express';

export async function getUserProfile(req: Request, res: Response) {
  const userId = req.params.id;
  // TODO: Add database query
  res.json({ id: userId, name: 'User Profile' });
}`
    },
    {
      id: 'f-auth-service',
      filename: 'auth_service.ts',
      path: 'src/auth_service.ts',
      language: 'typescript',
      code: `export class AuthService {
  static async validateSession(sessionId: string) {
    return sessionId.length > 10;
  }
}`
    },
    {
      id: 'f-database',
      filename: 'database.ts',
      path: 'src/database.ts',
      language: 'typescript',
      code: `// Database Connection Configuration
export const dbConfig = {
  host: 'localhost',
  port: 5432,
  database: 'app_db'
};`
    },
    {
      id: 'f-routes',
      filename: 'routes.ts',
      path: 'src/routes.ts',
      language: 'typescript',
      code: `import { Router } from 'express';
export const router = Router();`
    },
    {
      id: 'f-package',
      filename: 'package.json',
      path: 'package.json',
      language: 'json',
      code: `{\n  "name": "employee-management-system",\n  "version": "1.0.0"\n}`
    }
  ]);

  const [activeFileId, setActiveFileId] = useState<string>('f-auth-middleware');

  // 4. Analysis Configuration State
  const [scanDepth, setScanDepth] = useState<'quick' | 'full'>('full');
  const [dependencyScan, setDependencyScan] = useState(true);
  const [aiExplanation, setAiExplanation] = useState(true);
  const [generateReport, setGenerateReport] = useState(true);

  // Analysis Progress Modal State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);

  const activeFile = files.find(f => f.id === activeFileId) || files[0];

  const toggleFolder = (folderName: string) => {
    setExpandedFolders(prev => ({ ...prev, [folderName]: !prev[folderName] }));
  };

  const handleUpdateCode = (newCode: string) => {
    setFiles(prev =>
      prev.map(f => (f.id === activeFileId ? { ...f, code: newCode } : f))
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = e.target.files;
    if (!uploadedFiles || uploadedFiles.length === 0) return;

    const file = uploadedFiles[0];
    const reader = new FileReader();

    reader.onload = event => {
      const content = event.target?.result as string;
      const newFile: WorkspaceFile = {
        id: `file-${Date.now()}`,
        filename: file.name,
        path: `src/${file.name}`,
        language: file.name.endsWith('.ts') ? 'typescript' : 'javascript',
        code: content || '// Empty file'
      };
      setFiles(prev => [...prev, newFile]);
      setActiveFileId(newFile.id);
      addToast({
        type: 'success',
        title: 'File Uploaded',
        message: `Successfully loaded ${file.name}`
      });
    };

    reader.readAsText(file);
  };

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisLogs(['Initializing Semgrep Security Engine...']);

    setTimeout(() => {
      setAnalysisLogs(prev => [...prev, 'Parsing Abstract Syntax Tree (AST) for 24 source files...']);
    }, 600);

    setTimeout(() => {
      setAnalysisLogs(prev => [...prev, 'Evaluating OWASP Top 10 rules & hardcoded secrets...']);
    }, 1200);

    setTimeout(() => {
      setAnalysisLogs(prev => [...prev, 'Generating Google Gemini 1.5 Pro remediation suggestions...']);
    }, 1800);

    setTimeout(() => {
      setIsAnalyzing(false);

      addNewScan({
        repository: repoName,
        branch: 'main',
        status: 'completed',
        vulnerabilitiesCount: {
          critical: 1,
          high: 2,
          medium: 1,
          low: 0
        },
        score: 72,
        duration: '11.4s',
        commitHash: 'a89c312',
        language: selectedLang,
        scannedFilesCount: files.length,
        vulnerabilities: [
          {
            id: 'vuln-jwt-secret',
            title: 'Hardcoded Production JWT Secret Key',
            severity: 'critical',
            cwe: 'CWE-798: Use of Hard-coded Credentials',
            owaspCategory: 'A07:2021-Identification and Authentication Failures',
            file: activeFile.filename,
            line: 4,
            codeSnippet: "const JWT_SECRET = 'super_secret_production_key_2026_do_not_share';",
            description: 'Hardcoded cryptographic credentials exposed in repository files allow unauthorized token forgery and authentication bypass.',
            remediation: 'Move secrets to environment variables accessed via process.env.JWT_SECRET.',
            remediationCode: "const JWT_SECRET = process.env.JWT_SECRET || (() => { throw new Error('JWT_SECRET missing'); })();",
            aiExplanation: 'Storing credentials directly in source code exposes them to anyone with repository access and makes key rotation difficult.',
            cvssScore: 9.8
          }
        ]
      });

      addToast({
        type: 'success',
        title: 'Scan Completed',
        message: 'Security analysis complete! 1 Critical vulnerability detected.'
      });
    }, 2500);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* PAGE HEADER */}
      <div className="flex items-start gap-3.5">
        <div className="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-100/80 text-indigo-600 shrink-0">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            New Security Scan
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Upload your code, connect a repository, or paste code to start AI-powered security analysis.
          </p>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="space-y-6">
        
        {/* ROW 1: SCAN SOURCE, PROJECT SUMMARY & ACTION CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT 8 COLS: STEP 1 & STEP 2 */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* STEP 1: CHOOSE SCAN SOURCE */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
                  1
                </span>
                <h2 className="text-base font-bold text-slate-900">Choose Scan Source</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {/* Option 1: Upload ZIP */}
                <div
                  onClick={() => setScanSource('zip')}
                  className={`relative p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[120px] ${
                    scanSource === 'zip'
                      ? 'border-2 border-indigo-600 bg-indigo-50/30 shadow-xs'
                      : 'border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  {scanSource === 'zip' && (
                    <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100/80 flex items-center justify-center text-indigo-600 mb-2">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Upload ZIP</h3>
                    <p className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                      Upload a project ZIP archive up to 100MB
                    </p>
                  </div>
                </div>

                {/* Option 2: GitHub Repository */}
                <div
                  onClick={() => setScanSource('github')}
                  className={`relative p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[120px] ${
                    scanSource === 'github'
                      ? 'border-2 border-indigo-600 bg-indigo-50/30 shadow-xs'
                      : 'border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  {scanSource === 'github' && (
                    <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                  <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 mb-2">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">GitHub Repository</h3>
                    <p className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                      Connect and import from GitHub repositories
                    </p>
                  </div>
                </div>

                {/* Option 3: Paste Code */}
                <div
                  onClick={() => setScanSource('code')}
                  className={`relative p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[120px] ${
                    scanSource === 'code'
                      ? 'border-2 border-indigo-600 bg-indigo-50/30 shadow-xs'
                      : 'border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  {scanSource === 'code' && (
                    <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100/80 flex items-center justify-center text-indigo-600 mb-2">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Paste Code</h3>
                    <p className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                      Paste or write single or multiple files
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 2: PROJECT SUMMARY */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
                  2
                </span>
                <h2 className="text-base font-bold text-slate-900">Project Summary</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[11px] font-bold">
                  Ready
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center gap-2.5">
                  <FolderGit2 className="w-4 h-4 text-indigo-500 shrink-0" />
                  <div className="overflow-hidden">
                    <span className="block text-[10px] text-slate-400 font-medium">Repository</span>
                    <span className="text-xs font-bold text-slate-800 truncate block">{repoName}</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center gap-2.5">
                  <Code2 className="w-4 h-4 text-indigo-500 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Language</span>
                    <span className="text-xs font-bold text-slate-800">{selectedLang}</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Files</span>
                    <span className="text-xs font-bold text-slate-800">{files.length}</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center gap-2.5">
                  <ListOrdered className="w-4 h-4 text-indigo-500 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Lines</span>
                    <span className="text-xs font-bold text-slate-800">{lineCount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center gap-2.5 col-span-2 sm:col-span-1">
                  <HardDrive className="w-4 h-4 text-indigo-500 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Size</span>
                    <span className="text-xs font-bold text-slate-800">{projectSize}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT 4 COLS: RUN SECURITY ANALYSIS */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs space-y-4">
              <div className="flex items-center gap-2.5">
                <Zap className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">Run Security Analysis</h3>
              </div>

              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Start scanning your code for vulnerabilities, security issues and compliance risks.
              </p>

              <button
                onClick={startAnalysis}
                disabled={isAnalyzing}
                className="w-full py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 transition-all cursor-pointer disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Scanning Codebase...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Run Security Analysis</span>
                  </>
                )}
              </button>

              <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Estimated Time</span>
                  <span className="font-bold text-slate-800">8 - 15 sec</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Engine</span>
                  <span className="font-bold text-slate-800">Semgrep + Custom Rules</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">AI Model</span>
                  <span className="font-bold text-slate-800">Google Gemini 1.5 Pro</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Coverage</span>
                  <span className="font-bold text-slate-800">OWASP Top 10</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ROW 2: FULL WIDTH WORKSPACE FILES CARD */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs space-y-4 w-full">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
              3
            </span>
            <h2 className="text-base font-bold text-slate-900">Workspace Files</h2>
          </div>

          {/* Split Explorer Workspace - Full Width */}
          <div className="grid grid-cols-1 md:grid-cols-12 rounded-2xl border border-slate-200 overflow-hidden bg-white">
            
            {/* Left File Tree Panel */}
            <div className="md:col-span-3 lg:col-span-2 border-r border-slate-200 bg-slate-50/50 p-3 space-y-3">
              <div className="flex items-center justify-end gap-1 pb-2 border-b border-slate-200/80">
                <label className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 cursor-pointer transition-colors" title="Upload File">
                  <Upload className="w-4 h-4" />
                  <input type="file" onChange={handleFileUpload} className="hidden" />
                </label>
                <button className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors" title="Refresh">
                  <RotateCw className="w-4 h-4" />
                </button>
                <button className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors" title="Clear">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Tree View */}
              <div className="space-y-1 text-xs font-mono">
                {/* Folder: src */}
                <div>
                  <button
                    onClick={() => toggleFolder('src')}
                    className="w-full flex items-center gap-1.5 py-1 px-1.5 rounded hover:bg-slate-200/60 text-slate-700 font-bold text-left cursor-pointer"
                  >
                    {expandedFolders['src'] ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                    <Folder className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
                    <span>src</span>
                  </button>

                  {expandedFolders['src'] && (
                    <div className="pl-4 space-y-0.5 mt-0.5">
                      {files
                        .filter(f => f.path.startsWith('src/'))
                        .map(f => {
                          const isActive = f.id === activeFileId;
                          return (
                            <button
                              key={f.id}
                              onClick={() => setActiveFileId(f.id)}
                              className={`w-full flex items-center gap-2 py-1 px-2 rounded-lg text-left transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-indigo-50 text-indigo-700 font-bold border-l-2 border-indigo-600'
                                  : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
                              }`}
                            >
                              <FileCode className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                              <span className="truncate">{f.filename}</span>
                            </button>
                          );
                        })}
                    </div>
                  )}
                </div>

                {/* Folder: config */}
                <div>
                  <button
                    onClick={() => toggleFolder('config')}
                    className="w-full flex items-center gap-1.5 py-1 px-1.5 rounded hover:bg-slate-200/60 text-slate-700 font-bold text-left cursor-pointer"
                  >
                    {expandedFolders['config'] ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                    <Folder className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
                    <span>config</span>
                  </button>
                </div>

                {/* Top Level Files */}
                {files
                  .filter(f => !f.path.includes('/'))
                  .map(f => {
                    const isActive = f.id === activeFileId;
                    return (
                      <button
                        key={f.id}
                        onClick={() => setActiveFileId(f.id)}
                        className={`w-full flex items-center gap-2 py-1 px-2 rounded-lg text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-indigo-50 text-indigo-700 font-bold border-l-2 border-indigo-600'
                            : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
                        }`}
                      >
                        <FileCode className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                        <span className="truncate">{f.filename}</span>
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Right Code Editor View */}
            <div className="md:col-span-9 lg:col-span-10 bg-slate-950 flex flex-col">
              {/* Editor Header */}
              <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-indigo-900/60 text-indigo-300 font-mono text-[10px] font-bold">
                    TS
                  </span>
                  <span className="text-slate-200 font-mono font-medium">{activeFile.filename}</span>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={selectedLang}
                    onChange={e => setSelectedLang(e.target.value)}
                    className="bg-slate-800 text-slate-200 text-xs rounded px-2 py-1 border border-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value="TypeScript">TypeScript</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="Python">Python</option>
                    <option value="Go">Go</option>
                  </select>

                  <button
                    onClick={() => navigator.clipboard.writeText(activeFile.code)}
                    className="text-slate-400 hover:text-white transition-colors"
                    title="Copy code"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button className="text-slate-400 hover:text-white transition-colors" title="Expand">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Dark Code Editor */}
              <DarkCodeEditor
                code={activeFile.code}
                language={activeFile.language}
                onChange={handleUpdateCode}
                minHeight="680px"
                highlightLine={4}
              />
            </div>

          </div>
        </div>

        {/* ROW 3: ANALYSIS CONFIGURATION CARD */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs space-y-4 w-full">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
              4
            </span>
            <h2 className="text-base font-bold text-slate-900">Analysis Configuration</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-1 items-center text-xs">
            {/* Language Dropdown */}
            <div className="space-y-1">
              <label className="text-slate-500 font-medium block">Language</label>
              <select
                value={selectedLang}
                onChange={e => setSelectedLang(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="TypeScript">TypeScript</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Python">Python</option>
                <option value="Go">Go</option>
              </select>
            </div>

            {/* Scan Depth Radio */}
            <div className="space-y-1">
              <label className="text-slate-500 font-medium block">Scan Depth</label>
              <div className="flex items-center gap-3 pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700">
                  <input
                    type="radio"
                    name="scanDepth"
                    checked={scanDepth === 'quick'}
                    onChange={() => setScanDepth('quick')}
                    className="accent-indigo-600"
                  />
                  Quick
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700">
                  <input
                    type="radio"
                    name="scanDepth"
                    checked={scanDepth === 'full'}
                    onChange={() => setScanDepth('full')}
                    className="accent-indigo-600"
                  />
                  Full
                </label>
              </div>
            </div>

            {/* Dependency Scan Toggle */}
            <div className="space-y-1">
              <label className="text-slate-500 font-medium block">Dependency Scan</label>
              <div className="pt-0.5">
                <button
                  onClick={() => setDependencyScan(!dependencyScan)}
                  className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${
                    dependencyScan ? 'bg-indigo-600' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full bg-white transition-transform absolute top-0.75 ${
                      dependencyScan ? 'right-0.75' : 'left-0.75'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* AI Explanation Toggle */}
            <div className="space-y-1">
              <label className="text-slate-500 font-medium block">AI Explanation</label>
              <div className="pt-0.5">
                <button
                  onClick={() => setAiExplanation(!aiExplanation)}
                  className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${
                    aiExplanation ? 'bg-indigo-600' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full bg-white transition-transform absolute top-0.75 ${
                      aiExplanation ? 'right-0.75' : 'left-0.75'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Generate Report Toggle */}
            <div className="space-y-1">
              <label className="text-slate-500 font-medium block">Generate Report</label>
              <div className="pt-0.5">
                <button
                  onClick={() => setGenerateReport(!generateReport)}
                  className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${
                    generateReport ? 'bg-indigo-600' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full bg-white transition-transform absolute top-0.75 ${
                      generateReport ? 'right-0.75' : 'left-0.75'
                    }`}
                  />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* ANALYSIS PROGRESS OVERLAY MODAL */}
      {isAnalyzing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-slate-900">Scanning Codebase</h3>
              <p className="text-xs text-slate-500 font-medium">
                Evaluating security rules & Gemini 1.5 Pro AI models...
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 text-slate-300 font-mono text-xs text-left space-y-1.5 max-h-40 overflow-y-auto">
              {analysisLogs.map((log, index) => (
                <div key={index} className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold">&gt;</span>
                  <span className="text-slate-200">{log}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
