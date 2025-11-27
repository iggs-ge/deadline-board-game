import React from 'react';

interface BaseCardProps {
  children: React.ReactNode;
  className?: string;
  hoverScale?: boolean;
}

export const BaseCard: React.FC<BaseCardProps> = ({ 
  children, 
  className = "", 
  hoverScale = true 
}) => {
  return (
    <div className={`
      bg-bg-card text-white rounded-xl shadow-2xl relative overflow-hidden 
      ${hoverScale ? 'hover:scale-105 transition-all duration-300' : ''} 
      border border-white/10 
      ${className}
    `}>
      {children}
    </div>
  );
};