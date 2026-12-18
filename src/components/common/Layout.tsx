import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Menu } from 'lucide-react';

interface LayoutProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentTab, onNavigate, children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Header */}
      <Header currentTab={currentTab} onNavigate={onNavigate} />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar */}
        <Sidebar
          currentTab={currentTab}
          onNavigate={onNavigate}
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative">
          
          {/* Mobile Menu Toggle Bar */}
          <div className="lg:hidden mb-4 flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200 shadow-soft-sm">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-teal-700 p-1"
            >
              <Menu className="w-5 h-5 text-slate-600" />
              <span>Workspace Navigation</span>
            </button>
            <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded capitalize">
              {currentTab.replace('-', ' ')}
            </span>
          </div>

          {/* Render Active View */}
          <div className="max-w-7xl mx-auto animate-in fade-in duration-200">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
