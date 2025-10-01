import React from 'react';

interface HalfCircleGaugeProps {
  actual: number;
  target: number;
  label?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  showNeedle?: boolean;
  animated?: boolean;
}

const HalfCircleGauge: React.FC<HalfCircleGaugeProps> = ({
  actual,
  target,
  label,
  size = 280,
  strokeWidth = 20,
  className = "",
  showNeedle = true,
  animated = true
}) => {
  // Calculate percentage and cap at 100%
  const percentage = Math.min((actual / target) * 100, 100);
  const normalizedPercentage = percentage / 100;

  // Gauge dimensions
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius; // Half circle circumference
  const center = size / 2;

  // Calculate how much of the arc should be filled
  const dashOffset = circumference - (circumference * normalizedPercentage);

  // Use consistent colors from design system
  const getColor = (percent: number): string => {
    if (percent < 30) return 'hsl(0 84% 60%)'; // --danger
    if (percent < 70) return 'hsl(38 92% 50%)'; // --warning
    return 'hsl(142 76% 36%)'; // --success (consistent green)
  };

  const progressColor = getColor(percentage);

  // SVG path for half circle arc
  const arcPath = `M ${strokeWidth/2} ${center} A ${radius} ${radius} 0 0 1 ${size - strokeWidth/2} ${center}`;

  // Needle position calculation
  // Arc goes from left (180°) to right (0°) in standard angle notation
  // We need to map 0% to 180° (left), 50% to 90° (top), 100% to 0° (right)
  const needleAngleInRadians = (Math.PI) - (normalizedPercentage * Math.PI); // 180° to 0° range
  const needleLength = radius * 0.75;

  // Calculate needle tip position
  const needleX = needleLength * Math.cos(needleAngleInRadians);
  const needleY = -needleLength * Math.sin(needleAngleInRadians); // Negative because SVG Y goes down

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Clean Gauge Container */}
      <div className="relative">
        <svg
          width={size}
          height={size / 2 + 40}
          className="overflow-visible"
        >
          {/* Background Track */}
          <path
            d={arcPath}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Progress Arc */}
          <path
            d={arcPath}
            fill="none"
            stroke={progressColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className={animated ? "transition-all duration-1000 ease-out" : ""}
          />

          {/* Simple Scale Labels */}
          <text
            x={strokeWidth/2 + 10}
            y={center + 25}
            textAnchor="middle"
            className="text-xs fill-gray-400 font-medium"
          >
            0
          </text>
          <text
            x={size - strokeWidth/2 - 10}
            y={center + 25}
            textAnchor="middle"
            className="text-xs fill-gray-400 font-medium"
          >
            100
          </text>

          {/* Needle */}
          {showNeedle && (
            <g transform={`translate(${center}, ${center})`}>
              {/* Main Needle */}
              <line
                x1="0"
                y1="0"
                x2={needleX}
                y2={needleY}
                stroke="#374151"
                strokeWidth="2"
                strokeLinecap="round"
                className={animated ? "transition-all duration-1000 ease-out" : ""}
              />

              {/* Center Dot */}
              <circle
                cx="0"
                cy="0"
                r="4"
                fill="#374151"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Clean Information Display */}
      <div className="text-center mt-4">
        {/* Main Percentage - Large and Clean */}
        <div
          className="text-6xl font-bold tracking-tight"
          style={{ color: progressColor }}
        >
          {percentage.toFixed(1)}%
        </div>
      </div>
    </div>
  );
};

export default HalfCircleGauge;