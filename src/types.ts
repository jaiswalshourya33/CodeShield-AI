export type SeverityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO' | 'SAFE';

export type ScanStatus = 'COMPLETED' | 'ANALYZING' | 'FAILED' | 'QUEUED';

export interface Vulnerability {
  id: string;
  title: string;
  severity: SeverityLevel;
  line: number;
  cwe: string;
  owasp: string;
  description: string;
  impact: string;
  recommendation: string;
  vulnerableCode: string;
  suggestedFix: string;
}

export interface ScanResult {
  id: string;
  filename: string;
  language: string;
  scanDate: string;
  status: ScanStatus;
  linesOfCode: number;
  riskScore: number; // 0-100
  riskCategory: 'CRITICAL RISK' | 'HIGH RISK' | 'MEDIUM RISK' | 'LOW RISK' | 'SAFE';
  issuesCount: {
    critical: number;
    high: number;
    medium: number;
    low: number;
    info: number;
  };
  vulnerabilities: Vulnerability[];
  codeContent: string;
  durationMs?: number;
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
  company: string;
  plan: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  codeSnippet?: string;
  suggestedFix?: string;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
}

export type ActivePage =
  | 'dashboard'
  | 'repositories'
  | 'new-scan'
  | 'scan-history'
  | 'scan-report'
  | 'reports'
  | 'ai-assistant'
  | 'settings'
  | 'team'
  | 'profile';
