import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  hoverEffect = false 
}) => {
  return (
    <div 
      className={`
        bg-white/10 
        backdrop-blur-md 
        border border-white/20 
        rounded-2xl 
        shadow-[0_8px_32px_rgba(31,38,135,0.15)]
        p-6 
        animate-fade-in-up
        ${hoverEffect ? 'hover:shadow-[0_0_20px_rgba(74,144,226,0.3)] transition-all duration-300' : ''}
        ${className}
      `}
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: 'both'
      }}
    >
      {children}
    </div>
  );
};
