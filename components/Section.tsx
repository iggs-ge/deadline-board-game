import React from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  containerClass?: string;
}

export const Section: React.FC<SectionProps> = ({ id, className = '', containerClass = '', children }) => {
  return (
    <section id={id} className={`py-20 md:py-32 px-4 md:px-6 overflow-hidden ${className}`}>
      <div className={`max-w-7xl mx-auto ${containerClass}`}>
        {children}
      </div>
    </section>
  );
};