import React from 'react';

interface ScoreRingProps {
  score: number;
  type: 'rank' | 'baseline';
  size?: 'sm' | 'lg';
  label?: string;
}

export const ScoreRing: React.FC<ScoreRingProps> = ({
  score,
  type,
  size = 'sm',
  label
}) => {
  const isRank = type === 'rank';
  const radius = size === 'lg' ? 42 : 20;
  const strokeWidth = size === 'lg' ? 6 : 3;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  // Colors matching the plan
  const activeColor = isRank ? '#c2410c' : '#64748b'; // Rust vs Slate Gray
  const trackColor = isRank ? '#f5e3db' : '#e2e8f0';  // Light rust bg vs light gray bg

  const sizeClasses = size === 'lg' 
    ? 'w-24 h-24 text-2xl font-bold' 
    : 'w-12 h-12 text-sm font-semibold';

  return (
    <div className="flex flex-col items-center justify-center">
      <div className={`relative flex items-center justify-center ${sizeClasses}`}>
        <svg className="w-full h-full transform -rotate-90">
          {/* Background track */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke={trackColor}
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Foreground progress */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke={activeColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        {/* Monospace score label centered in the circle */}
        <span 
          className="absolute font-mono text-center select-none" 
          style={{ color: activeColor }}
        >
          {score}
        </span>
      </div>
      {label && (
        <span className="text-[10px] tracking-wide uppercase font-mono mt-1 text-stone-500 text-center">
          {label}
        </span>
      )}
    </div>
  );
};
