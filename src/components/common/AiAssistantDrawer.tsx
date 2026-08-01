import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Bot, Send, X, Sparkles, ShieldCheck, Code, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DarkCodeEditor } from './DarkCodeEditor';

export const AiAssistantDrawer: React.FC = () => {
  const {
    isAiDrawerOpen,
    setIsAiDrawerOpen,
    aiContextVulnerability,
    chatMessages,
    sendAiMessage
  } = useApp();

  const [inputVal, setInputVal] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAiDrawerOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isAiDrawerOpen]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputVal.trim()) return;
    sendAiMessage(inputVal);
    setInputVal('');
  };

  const handlePromptChipClick = (promptText: string) => {
    sendAiMessage(promptText);
  };

  const suggestedQuestions = [
    'Why is this vulnerability dangerous?',
    'How can I fix this?',
    'Explain this vulnerability simply.',
    'Show me the secure version.'
  ];

  return (
    <AnimatePresence>
      {isAiDrawerOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAiDrawerOpen(false)}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-50 transition-opacity"
          />

          {/* Drawer Slide-over */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white/95 backdrop-blur-xl border-l border-indigo-100 shadow-2xl flex flex-col"
          >
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-indigo-50/70 via-purple-50/40 to-sky-50/70">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-500 text-white shadow-md shadow-indigo-500/20">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    CodeShield AI Assistant
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-100 text-indigo-700 border border-indigo-200">
                      GPT-4o Security
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {aiContextVulnerability
                      ? `Context: ${aiContextVulnerability.title} (Line ${aiContextVulnerability.line})`
                      : 'Ask anything about code vulnerability & remediation'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsAiDrawerOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Context Header Badge if vulnerability selected */}
            {aiContextVulnerability && (
              <div className="px-4 py-2.5 bg-indigo-50/80 border-b border-indigo-100 text-xs flex items-center justify-between">
                <span className="flex items-center gap-2 text-indigo-950 font-medium">
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  Analyzing: <strong className="font-semibold">{aiContextVulnerability.title}</strong>
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold text-[10px]">
                  {aiContextVulnerability.severity}
                </span>
              </div>
            )}

            {/* Conversation Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-br-none'
                        : 'bg-slate-50 border border-slate-200/80 text-slate-800 rounded-bl-none'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>

                    {msg.suggestedFix && (
                      <div className="mt-3">
                        <div className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1">
                          <Code className="w-3.5 h-3.5 text-indigo-400" /> Secure Patch Implementation:
                        </div>
                        <DarkCodeEditor
                          code={msg.suggestedFix}
                          language="typescript"
                          readOnly
                          minHeight="120px"
                        />
                      </div>
                    )}

                    <span
                      className={`block text-[10px] mt-2 ${
                        msg.sender === 'user' ? 'text-indigo-200 text-right' : 'text-slate-400'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggested Prompt Chips */}
            <div className="px-4 py-2 border-t border-slate-100 bg-slate-50/80">
              <div className="text-[11px] font-medium text-slate-500 mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-500" /> Suggested Prompts:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePromptChipClick(q)}
                    className="text-left px-2.5 py-1 rounded-full text-[11px] bg-white border border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 transition-all shadow-2xs"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 sm:p-4 border-t border-slate-100 bg-white">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  placeholder="Ask CodeShield AI a question or request code..."
                  className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all bg-slate-50/50"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  className="absolute right-2 p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
