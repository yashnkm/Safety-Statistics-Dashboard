import React, { useState } from 'react';
import { HelpCircle, Info } from 'lucide-react';

interface TooltipProps {
  content: string;
  title?: string;
  children?: React.ReactNode;
  variant?: 'help' | 'info';
  position?: 'top' | 'bottom' | 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
}

const Tooltip: React.FC<TooltipProps> = ({
  content,
  title,
  children,
  variant = 'help',
  position = 'top',
  size = 'md'
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const Icon = variant === 'help' ? HelpCircle : Info;

  const sizeClasses = {
    sm: 'text-xs px-2 py-1.5 max-w-48',
    md: 'text-sm px-3 py-2 max-w-xs',
    lg: 'text-sm px-4 py-3 max-w-sm'
  };

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  const arrowClasses = {
    top: 'top-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-b-transparent border-t-slate-800',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-t-transparent border-b-slate-800',
    left: 'left-full top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-r-transparent border-l-slate-800',
    right: 'right-full top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-r-4 border-t-transparent border-b-transparent border-l-transparent border-r-slate-800'
  };

  return (
    <div className="relative inline-block">
      <div
        className="inline-flex items-center cursor-help transition-all duration-200"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onClick={() => setIsVisible(!isVisible)}
      >
        {children || <Icon className="w-4 h-4 text-slate-400 hover:text-slate-600 transition-colors duration-200" />}
      </div>

      {isVisible && (
        <div className={`absolute z-50 animate-in fade-in-0 zoom-in-95 duration-200 ${positionClasses[position]}`}>
          <div className={`bg-slate-800 text-slate-50 rounded-lg shadow-xl border border-slate-700/50 backdrop-blur-sm ${sizeClasses[size]}`}>
            {title && (
              <div className="font-medium mb-1 text-slate-100 border-b border-slate-700/30 pb-1">{title}</div>
            )}
            <div className="text-slate-200 leading-relaxed">{content}</div>
            <div className={`absolute ${arrowClasses[position]}`}></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;