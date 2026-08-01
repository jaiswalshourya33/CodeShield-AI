import React from 'react';

interface RiskScoreGaugeProps {
  score: number; // 0-100
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const RiskScoreGauge: React.FC<RiskScoreGaugeProps> = ({
  score,
  size = 'md',
  showLabel = true
}) => {
  // Determine severity tier and color mapping
  let color = '#10B981'; // Sage 0-25
  let bgGradient = 'from-emerald-50 to-teal-50';
  let badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
  let categoryLabel = 'LOW RISK';

  if (score > 75) {
    color = '#F43F5E'; // Coral/Red 76-100
    bgGradient = 'from-rose-50 to-orange-50';
    badgeColor = 'bg-rose-100 text-rose-800 border-rose-300';
    categoryLabel = 'CRITICAL RISK';
  } else if (score > 50) {
    color = '#F59E0B'; // Amber 51-75
    bgGradient = 'from-amber-50 to-orange-50';
    badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
    categoryLabel = 'HIGH RISK';
  } else if (score > 25) {
    color = '#EAB308'; // Soft Yellow 26-50
    bgGradient = 'from-yellow-50 to-amber-50';
    badgeColor = 'bg-yellow-100 text-yellow-800 border-yellow-300';
    categoryLabel = 'MEDIUM RISK';
  }

  // Dimension settings based on size
  const strokeWidth = size === 'lg' ? 10 : size === 'md' ? 8 : 6;
  const radius = size === 'lg' ? 52 : size === 'md' ? 40 : 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const svgSize = (radius + strokeWidth) * 2;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className={`relative flex items-center justify-center p-2 rounded-full bg-gradient-to-br ${bgGradient}`}>
        <svg width={svgSize} height={svgSize} className="transform -rotate-90">
          {/* Background Track Circle */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Animated Progress Circle */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`font-bold text-slate-900 ${size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-2xl' : 'text-base'}`}>
            {score}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
            /100
          </span>
        </div>
      </div>

      {showLabel && (
        <span className={`mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeColor}`}>
          {categoryLabel}
        </span>
      )}
    </div>
  );
};
