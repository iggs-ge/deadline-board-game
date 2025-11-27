import React from 'react';

export const TerminalWindow: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title = "zsh" }) => {
  return (
    <div className="w-full rounded-xl overflow-hidden bg-[#0F0F11] border border-white/10 shadow-2xl">
      <div className="h-8 bg-[#1A1A1C] border-b border-white/5 flex items-center px-4 justify-between">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="text-xs font-mono text-text-subtle flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-be"></span>
            {title}
        </div>
        <div className="w-10"></div> {/* Spacer for center alignment */}
      </div>
      <div className="p-6 font-mono text-sm md:text-base leading-relaxed overflow-x-auto">
        {children}
      </div>
    </div>
  );
};