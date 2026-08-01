import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ScanResult, ActivePage, Vulnerability, ChatMessage, ToastNotification, UserProfile } from '../types';
import { INITIAL_SCANS } from '../mockData';

interface AppContextType {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  scans: ScanResult[];
  activeScan: ScanResult | null;
  setActiveScan: (scan: ScanResult | null) => void;
  viewScanReport: (scanId: string) => void;
  addNewScan: (newScan: ScanResult) => void;
  deleteScan: (scanId: string) => void;
  
  // AI Assistant Drawer
  isAiDrawerOpen: boolean;
  setIsAiDrawerOpen: (open: boolean) => void;
  aiContextVulnerability: Vulnerability | null;
  openAiAssistant: (vulnerability?: Vulnerability) => void;
  chatMessages: ChatMessage[];
  sendAiMessage: (messageText: string) => void;
  
  // Toasts
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, 'id'>, durationMs?: number) => void;
  removeToast: (id: string) => void;
  
  // User Profile
  user: UserProfile;
  updateUser: (fields: Partial<UserProfile>) => void;
  
  // Sidebar State
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
  isMobileDrawerOpen: boolean;
  setIsMobileDrawerOpen: (open: boolean) => void;
}

const defaultUser: UserProfile = {
  name: 'Shourya Singh',
  email: 'shourya@example.com',
  role: 'Lead Security Engineer',
  company: 'Personal Workspace',
  plan: 'Enterprise Pro AI',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [scans, setScans] = useState<ScanResult[]>(INITIAL_SCANS);
  const [activeScan, setActiveScan] = useState<ScanResult | null>(INITIAL_SCANS[0]);
  
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [aiContextVulnerability, setAiContextVulnerability] = useState<Vulnerability | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Hello Shourya! I am your CodeShield AI Security Assistant. Select any vulnerability from your scan report or ask me a security question about your code.',
      timestamp: 'Just now'
    }
  ]);

  const [toasts, setToasts] = useState<ToastNotification[]>([
    {
      id: 'toast-welcome',
      type: 'info',
      title: 'Welcome to CodeShield AI',
      message: 'Logged in as Shourya Singh'
    }
  ]);

  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  // Auto-dismiss initial welcome toast faster (1.8 seconds)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      removeToast('toast-welcome');
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const addToast = (toast: Omit<ToastNotification, 'id'>, durationMs = 2000) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => removeToast(id), durationMs);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const viewScanReport = (scanId: string) => {
    const found = scans.find(s => s.id === scanId);
    if (found) {
      setActiveScan(found);
      setActivePage('scan-report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addNewScan = (newScan: ScanResult) => {
    setScans(prev => [newScan, ...prev]);
    setActiveScan(newScan);
    setActivePage('scan-report');
    addToast({
      type: 'success',
      title: 'Scan Analysis Complete',
      message: `Completed analysis for ${newScan.filename}. Found ${newScan.vulnerabilities.length} issues.`
    });
  };

  const deleteScan = (scanId: string) => {
    const scanToDelete = scans.find(s => s.id === scanId);
    setScans(prev => prev.filter(s => s.id !== scanId));
    if (activeScan?.id === scanId) {
      setActiveScan(scans.find(s => s.id !== scanId) || null);
    }
    addToast({
      type: 'warning',
      title: 'Report Removed',
      message: `Deleted scan record for ${scanToDelete?.filename || scanId}`
    });
  };

  const openAiAssistant = (vulnerability?: Vulnerability) => {
    if (vulnerability) {
      setAiContextVulnerability(vulnerability);
      const contextMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        sender: 'ai',
        text: `I've loaded context for **${vulnerability.title}** (${vulnerability.severity}) at line ${vulnerability.line}.\n\nHow can I help you fix or test this flaw?`,
        timestamp: 'Just now'
      };
      setChatMessages(prev => [...prev, contextMsg]);
    } else {
      setAiContextVulnerability(null);
    }
    setIsAiDrawerOpen(true);
  };

  const sendAiMessage = (messageText: string) => {
    if (!messageText.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);

    // Simulated intelligent AI security engineer response based on context
    setTimeout(() => {
      let responseText = '';
      let suggestedFixCode = '';

      const lower = messageText.toLowerCase();
      if (lower.includes('fix') || lower.includes('secure version') || lower.includes('how to')) {
        if (aiContextVulnerability) {
          responseText = `Here is the recommended remediation for **${aiContextVulnerability.title}**:\n\n1. Replace raw string concatenation/unsanitized calls with parameterized inputs.\n2. Ensure strong type checking and exception handling.\n3. Validate inputs before passing to critical subsystems.`;
          suggestedFixCode = aiContextVulnerability.suggestedFix;
        } else {
          responseText = `To secure your code effectively, always enforce input validation at the boundary, use parameterized database queries, and store secrets in environment variables or hardware key vaults.`;
        }
      } else if (lower.includes('why') || lower.includes('dangerous') || lower.includes('impact')) {
        if (aiContextVulnerability) {
          responseText = `**Why it's dangerous:**\n\n${aiContextVulnerability.impact}\n\n**OWASP Category:** ${aiContextVulnerability.owasp}\n**CWE Reference:** ${aiContextVulnerability.cwe}`;
        } else {
          responseText = `Security vulnerabilities can lead to unauthorized data access, privilege escalation, and remote code execution. Continuous automated AST scanning prevents flaws before deployment.`;
        }
      } else {
        responseText = `I analyzed your query regarding ${aiContextVulnerability ? aiContextVulnerability.title : 'code security'}. Applying defensive programming techniques, zero-trust architecture, and parameterized queries will resolve this risk vector.`;
      }

      const aiReply: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: responseText,
        suggestedFix: suggestedFixCode,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, aiReply]);
    }, 800);
  };

  const updateUser = (fields: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...fields }));
    addToast({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your account preferences and security settings were saved.'
    });
  };

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        scans,
        activeScan,
        setActiveScan,
        viewScanReport,
        addNewScan,
        deleteScan,
        isAiDrawerOpen,
        setIsAiDrawerOpen,
        aiContextVulnerability,
        openAiAssistant,
        chatMessages,
        sendAiMessage,
        toasts,
        addToast,
        removeToast,
        user,
        updateUser,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        isMobileDrawerOpen,
        setIsMobileDrawerOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
