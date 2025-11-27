import React from 'react';
import { AlertTriangle, Zap, Timer, Coffee, Bug, ArrowUpCircle, Layers, Flame } from 'lucide-react';
import { BaseCard } from './BaseCard';

interface EventData {
  name: string;
  description: string;
  effect: string;
}

interface EventCardProps {
  data: EventData;
  type: 'positive' | 'challenge' | 'catchup' | 'pacing';
  size?: 'small' | 'medium' | 'large';
}

const getEventIcon = (name: string) => {
  const iconMap: { [key: string]: any } = {
    'Context Switch': AlertTriangle,
    'Focused Work': Zap,
    'Sprint Deadline': Timer,
    'Team Morale': Coffee,
    'Legacy Code': Bug,
    'Rally': ArrowUpCircle,
    'Resource Surplus': Layers,
    'Crunch Time': Flame,
  };
  return iconMap[name] || Zap;
};

const getEventBorderColor = (type: string) => {
  switch (type) {
    case 'positive': return 'border-green-500';
    case 'challenge': return 'border-red-500'; 
    case 'pacing': return 'border-yellow-500';
    case 'catchup': return 'border-blue-500';
    default: return 'border-gray-500';
  }
};

const getEventBgColor = (type: string) => {
  switch (type) {
    case 'positive': return 'from-green-500/10 to-green-500/5';
    case 'challenge': return 'from-red-500/10 to-red-500/5';
    case 'pacing': return 'from-yellow-500/10 to-yellow-500/5';
    case 'catchup': return 'from-blue-500/10 to-blue-500/5';
    default: return 'from-gray-500/10 to-gray-500/5';
  }
};

const getEventColor = (type: string) => {
  switch (type) {
    case 'positive': return 'text-green-500';
    case 'challenge': return 'text-red-500';
    case 'pacing': return 'text-yellow-400';
    case 'catchup': return 'text-blue-400';
    default: return 'text-gray-400';
  }
};

export const EventCardComponent: React.FC<EventCardProps> = ({ 
  data, 
  type, 
  size = 'medium' 
}) => {
  const Icon = getEventIcon(data.name);
  const borderColor = getEventBorderColor(type);
  const bgColor = getEventBgColor(type);
  const textColor = getEventColor(type);

  // Fixed card dimensions for consistency with features/roles
  const cardDimensions = {
    small: { width: 'w-64', height: 'h-80' },
    medium: { width: 'w-72', height: 'h-96' },
    large: { width: 'w-80', height: 'h-[26rem]' }
  };
  
  const currentSize = cardDimensions[size];

  return (
    <BaseCard className={`${currentSize.width} ${currentSize.height} mx-auto flex flex-col bg-gradient-to-br ${bgColor} border-2 ${borderColor} relative overflow-hidden group hover:scale-105 transition-all duration-300`}>
       
       {/* Header Section - Fixed Height */}
       <div className="h-20 px-4 py-3 flex justify-between items-center bg-gradient-to-r from-gray-800/30 to-gray-700/20 border-b border-white/10">
          <div className="flex-1 min-w-0">
             <h4 className="font-bold text-lg text-white leading-tight truncate">{data.name}</h4>
             <div className={`inline-block px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider w-fit border ${textColor} ${borderColor}`}>
               {type} Event
             </div>
          </div>
          <div className="ml-3 flex-shrink-0">
            <Icon className={`w-10 h-10 ${textColor}`} />
          </div>
       </div>
       
       {/* Main Content Area - Flexible Height */}
       <div className="flex-1 bg-gradient-to-br from-gray-800/20 to-bg-card px-4 py-4 relative overflow-hidden">
          {/* Background Icon */}
          <div className="absolute top-2 right-2 opacity-5 group-hover:opacity-10 transition-opacity">
            <Icon className="w-16 h-16 text-white" />
          </div>
          
          {/* Description */}
          <div className="text-center h-20 flex items-center justify-center relative z-10">
             <p className="text-sm text-text-secondary leading-relaxed font-medium line-clamp-3 px-2">
                {data.description}
             </p>
          </div>
          
          {/* Simple decorative dots */}
          <div className={`absolute top-3 left-3 w-2 h-2 ${textColor.replace('text-', 'bg-')} rounded-full opacity-40`}></div>
          <div className={`absolute bottom-3 right-3 w-2 h-2 ${textColor.replace('text-', 'bg-')} rounded-full opacity-60`}></div>
       </div>

       {/* Effect Section - Always Show with Fixed Height */}
       <div className="h-20 px-4 py-3 bg-gray-800/40 border-t border-white/10">
         <div className="text-center">
           <span className="text-xs text-text-subtle uppercase tracking-wide block mb-1">Effect:</span>
           <div className="text-xs text-accent-fe font-medium leading-tight h-8 flex items-center justify-center overflow-hidden">
             <span className="line-clamp-2 px-2">{data.effect || 'Event 404: Effect not documented'}</span>
           </div>
         </div>
       </div>

       {/* Bottom accent line */}
       <div className={`h-1 ${textColor.replace('text-', 'bg-')} opacity-50 group-hover:opacity-100 transition-opacity`}></div>

       {/* Card border */}
       <div className="absolute inset-0 rounded-xl border border-white/20 pointer-events-none"></div>
    </BaseCard>
  );
};