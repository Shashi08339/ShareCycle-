import React, { useState, useEffect, useRef } from 'react';
import { Search, Flame, Shield, Users, Settings, HelpCircle, X, Terminal } from 'lucide-react';

export default function CommandPalette({
  isOpen,
  onClose,
  setPage,
  disasterMode,
  setDisasterMode,
  handleQuickLogin,
  triggerEvent,
  onOpenAssistant
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const actions = [
    {
      id: 'disaster',
      title: disasterMode ? 'Deactivate Disaster Relief Mode' : 'Activate Disaster Relief Mode',
      subtitle: 'Toggles +40 matching weight boost for emergency relief efforts',
      icon: Flame,
      color: 'text-brand-error',
      action: () => {
        setDisasterMode(!disasterMode);
        triggerEvent('gateway', `Disaster relief mode toggled: ${!disasterMode ? 'ON' : 'OFF'}.`, 'success');
      }
    },
    {
      id: 'login-ngo',
      title: 'Quick Login: NGO Manager',
      subtitle: 'Sign in instantly to the Bal Vikas Kendra NGO Workspace',
      icon: Users,
      color: 'text-brand-secondary',
      action: () => handleQuickLogin('ngo')
    },
    {
      id: 'login-admin',
      title: 'Quick Login: System Admin',
      subtitle: 'Sign in instantly to the platform-wide Administrator Workspace',
      icon: Shield,
      color: 'text-brand-primary',
      action: () => handleQuickLogin('admin')
    },
    {
      id: 'nav-home',
      title: 'Go to Home Landing Page',
      subtitle: 'Navigate to public facing informational website',
      icon: Terminal,
      color: 'text-brand-muted',
      action: () => setPage('landing')
    },
    {
      id: 'nav-ngos',
      title: 'View Verified NGO Directory',
      subtitle: 'Browse all active NGO members inside the circular economy network',
      icon: Users,
      color: 'text-brand-muted',
      action: () => setPage('ngos')
    },
    {
      id: 'nav-settings',
      title: 'Open Settings Portal',
      subtitle: 'Manage account credentials and security profiles',
      icon: Settings,
      color: 'text-brand-muted',
      action: () => setPage('settings')
    },
    {
      id: 'assistant',
      title: 'Ask ShareCycle AI Assistant',
      subtitle: 'Get automated support, FAQ answers, or recommendations',
      icon: HelpCircle,
      color: 'text-brand-accent',
      action: () => onOpenAssistant()
    }
  ];

  const filtered = actions.filter(
    a =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = e => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-start justify-center pt-[15vh] p-4">
      <div 
        className="w-full max-w-xl bg-white/95 border border-brand-border rounded-[20px] shadow-premium-hover overflow-hidden flex flex-col scale-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 border-b border-brand-border h-14 shrink-0">
          <Search className="w-5 h-5 text-brand-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent border-0 outline-none text-brand-dark text-sm placeholder:text-brand-muted"
            placeholder="Type a command or search action..."
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-brand-light text-brand-muted hover:text-brand-dark transition shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 max-h-[320px] overflow-y-auto p-2">
          {filtered.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.id}
                className={`w-full text-left flex items-start gap-3.5 px-3.5 py-3 rounded-xl transition duration-150 ${
                  isSelected ? 'bg-brand-light border border-brand-border/40 font-semibold' : 'border border-transparent hover:bg-slate-50'
                }`}
                onClick={() => {
                  item.action();
                  onClose();
                }}
              >
                <div className={`p-2 rounded-lg bg-white shadow-sm border border-slate-100 mt-0.5 ${item.color} shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-brand-dark leading-snug">{item.title}</div>
                  <div className="text-[10px] text-brand-muted mt-0.5 truncate">{item.subtitle}</div>
                </div>
                {isSelected && (
                  <span className="text-[10px] text-brand-muted bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-sm self-center shrink-0">
                    Enter
                  </span>
                )}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center py-8 text-brand-muted flex flex-col items-center justify-center gap-2">
              <Search className="w-8 h-8 opacity-40 text-brand-muted" />
              <div className="text-xs font-bold">No commands found matching "{query}"</div>
            </div>
          )}
        </div>

        {/* Help Footer */}
        <div className="px-4 py-2 bg-brand-light border-t border-brand-border flex justify-between items-center text-[10px] text-brand-muted font-medium shrink-0">
          <div className="flex items-center gap-3">
            <span>Use <kbd className="bg-white px-1.5 py-0.5 rounded border shadow-sm">↑↓</kbd> to navigate</span>
            <span><kbd className="bg-white px-1.5 py-0.5 rounded border shadow-sm">Enter</kbd> to select</span>
          </div>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
