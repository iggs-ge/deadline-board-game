import React from 'react';
import { Layers, Server, Database, Settings, CircleDashed } from 'lucide-react';
import { BaseCard } from './BaseCard';

interface FeatureData {
  name: string;
  points: number;
  cost: string[];
  typeBadge: string[];
  ability: string | null;
  description: string;
}

interface FeatureCardProps {
  data: FeatureData;
  size?: 'small' | 'medium' | 'large';
}

// Normalize type names to full names and handle both formats
const normalizeType = (type: string): string => {
  switch (type.toUpperCase()) {
    case 'FE':
    case 'FRONT-END': 
    case 'FRONTEND': return 'Front-End';
    case 'BE':
    case 'BACK-END':
    case 'BACKEND': return 'Back-End';
    case 'DB':
    case 'DATABASE': return 'Database';
    case 'DO':
    case 'DEVOPS': return 'DevOps';
    case 'ANY': return 'Any';
    default: return type;
  }
};

const getIconForType = (type: string) => {
  const normalized = normalizeType(type);
  switch (normalized) {
    case 'Front-End': return Layers;
    case 'Back-End': return Server;
    case 'Database': return Database;
    case 'DevOps': return Settings;
    default: return CircleDashed;
  }
};

const getColorForType = (type: string) => {
  const normalized = normalizeType(type);
  switch (normalized) {
    case 'Front-End': return 'text-accent-fe';
    case 'Back-End': return 'text-accent-be';
    case 'Database': return 'text-accent-db';
    case 'DevOps': return 'text-accent-do';
    case 'Any': return 'text-gray-400';
    default: return 'text-text-subtle';
  }
};

// Convert ability keywords to full descriptions
const getFullAbilityDescription = (ability: string | null): string => {
  if (!ability || ability === 'N/A' || ability === null) return '404';
  
  const abilityMap: { [key: string]: string } = {
    'Draw 1': 'When completed: Draw 1 Velocity token from IT Chapter',
    'Draw 2': 'When completed: Draw 2 Velocity tokens from IT Chapter', 
    'Draw 4': 'When completed: Draw 4 Velocity tokens from IT Chapter',
    'Immune': 'Cannot receive Tech Debt from Code Review',
    'Persistent': 'Stays in play when completed (permanent bonus)',
    'Momentum': 'Next feature you start costs 1 less Velocity token',
    'Quality Assurance': 'Prevents 1 Tech Debt when any player receives it',
    'Knowledge Transfer': 'All players may draw 1 Velocity token when completed',
    'Team Effort': 'Other players may contribute Velocity tokens to help complete this'
  };
  
  // Handle compound abilities (e.g., "Draw 1, Immune")
  if (ability.includes(',')) {
    const parts = ability.split(',').map(part => part.trim());
    return parts.map(part => abilityMap[part] || part).join(' • ');
  }
  
  return abilityMap[ability] || ability;
};

export const FeatureCardComponent: React.FC<FeatureCardProps> = ({ 
  data, 
  size = 'medium' 
}) => {
  const CostIcon = ({type, index}: {type: string, index: number}) => {
    const Icon = getIconForType(type);
    const colorClass = getColorForType(type);
    const normalizedType = normalizeType(type);
    
    return (
      <div 
        className={`w-10 h-10 rounded-full bg-bg-surface border-2 border-white/30 flex items-center justify-center ${colorClass} shadow-lg backdrop-blur relative`} 
        style={{
          marginLeft: index > 0 ? '-8px' : '0',
          zIndex: data.cost.length - index
        }}
        title={normalizedType}
      >
         <Icon size={18} strokeWidth={2} />
      </div>
    );
  };

  // Fixed card dimensions for consistency
  const cardDimensions = {
    small: { width: 'w-64', height: 'h-80' },
    medium: { width: 'w-72', height: 'h-96' },
    large: { width: 'w-80', height: 'h-[26rem]' }
  };
  
  const currentSize = cardDimensions[size];

  return (
    <BaseCard className={`${currentSize.width} ${currentSize.height} mx-auto flex flex-col`}>
      
      {/* Header Section - Fixed Height */}
      <div className="h-20 px-4 py-3 flex justify-between items-center bg-gradient-to-r from-gray-800/30 to-gray-700/20 border-b border-white/10">
         <div className="flex-1 min-w-0">
            <h4 className="font-bold text-lg text-white leading-tight truncate">{data.name}</h4>
            <span className="text-xs uppercase font-mono text-text-secondary tracking-wider">Feature</span>
         </div>
         <div className="bg-gray-600 text-white w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg border border-white/20 shadow-lg ml-3 flex-shrink-0">
          <span className="font-black">{data.points}</span>
        </div>
      </div>
      
      {/* Velocity Requirements - Fixed Height with Larger Background */}
      <div className="h-24 px-4 py-4 bg-gradient-to-r from-gray-700/30 to-gray-600/20 border-b border-white/10">
         <div className="text-center mb-3">
            <span className="text-xs font-semibold uppercase text-gray-300 tracking-wider">Velocity Required</span>
         </div>
         
         {/* Overlapping Cost Icons */}
         <div className="flex justify-center items-center h-10">
            {data.cost.map((c: string, i: number) => (
                <CostIcon key={i} type={c} index={i} />
            ))}
         </div>
      </div>
      
      {/* Main Content Area - Flexible Height */}
      <div className="flex-1 bg-gradient-to-br from-gray-800/20 to-bg-card px-4 py-4 relative overflow-hidden">
         {/* Description */}
         <div className="text-center h-20 flex items-center justify-center">
            <p className="text-sm text-text-secondary leading-relaxed font-medium line-clamp-3 px-2">
               {data.description}
            </p>
         </div>
         
         {/* Simple decorative dots */}
         <div className="absolute top-3 left-3 w-2 h-2 bg-gray-400/30 rounded-full opacity-60"></div>
         <div className="absolute bottom-3 right-3 w-2 h-2 bg-gray-400/30 rounded-full opacity-60"></div>
         <div className="absolute top-1/2 right-3 w-1 h-1 bg-white/30 rounded-full"></div>
      </div>

      {/* Ability Section - Always Show with Fixed Height */}
      <div className="h-20 px-4 py-3 bg-gray-800/40 border-t border-white/10 flex items-center justify-center">
        <div className="text-center w-full">
          <span className="text-xs text-text-subtle uppercase tracking-wide block mb-1">Special:</span>
          <div className="text-xs text-accent-fe font-medium leading-tight h-8 flex items-center justify-center overflow-hidden">
            <span className="line-clamp-2 px-2">{getFullAbilityDescription(data.ability)}</span>
          </div>
        </div>
      </div>

      {/* Card border */}
      <div className="absolute inset-0 rounded-xl border border-white/20 pointer-events-none"></div>
    </BaseCard>
  );
};