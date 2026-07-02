import React from 'react';
import { Settings, Award } from 'lucide-react';

interface ControlPanelProps {
  setIsAdminOpen: (open: boolean) => void;
  setIsDashboardOpen: (open: boolean) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  setIsAdminOpen,
  setIsDashboardOpen,
}) => {
  return (
    <div id="control-panel" className="fixed bottom-6 left-6 z-40 flex flex-col gap-3 print:hidden">
      {/* Admin Portal Fast Launch */}
      <button 
        id="control-panel-admin-btn"
        onClick={() => setIsAdminOpen(true)}
        className="p-3.5 bg-slate-900/90 border border-slate-800 text-white hover:text-blue-400 rounded-full shadow-2xl backdrop-blur-xl transition-all scale-100 hover:scale-110 flex items-center gap-2 group"
        title="Open back-office CMS control center"
      >
        <Settings className="w-5 h-5 animate-spin [animation-duration:15s]" />
        <span className="text-xs font-mono font-bold max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-300">
          Control Room
        </span>
      </button>

      {/* Client Loyal portal Fast Launch */}
      <button 
        id="control-panel-dashboard-btn"
        onClick={() => setIsDashboardOpen(true)}
        className="p-3.5 bg-slate-900/90 border border-slate-800 text-white hover:text-purple-400 rounded-full shadow-2xl backdrop-blur-xl transition-all scale-100 hover:scale-110 flex items-center gap-2 group"
        title="Open customer VIP loyalty rewards"
      >
        <Award className="w-5 h-5" />
        <span className="text-xs font-mono font-bold max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-300">
          VIP Loyalty
        </span>
      </button>
    </div>
  );
};
