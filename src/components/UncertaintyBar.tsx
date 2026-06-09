import React from 'react';

interface UncertaintyBarProps {
  p10: number;
  expected: number;
  p90: number;
  variance: number;
}

const UncertaintyBar: React.FC<UncertaintyBarProps> = ({
  p10,
  expected,
  p90,
  variance
}) => {
  // Calculate positions as percentages of container width
  const p10Percent = (p10 / p90) * 100;
  const expectedPercent = (expected / p90) * 100;

  // Determine color based on variance (higher variance = more red)
  const variancePercent = Math.min(1, variance / 50); // Normalize to 0-1
  const hue = 84 - (variancePercent * 30); // 84 = emerald, 54 = rose
  const color = `hsl(${hue}, 74%, 52%)`;

  return (
    <div className="relative w-full h-6">
      {/* Background whisker line */}
      <div
        className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 transform -translate-y-1/2"
        style={{
          width: `${100}%`,
          backgroundColor: color,
        }}
      />

      {/* Expected yield dot */}
      <div
        className="absolute top-1/2 w-4 h-4 rounded-full bg-white border-2 border-gray-800 shadow-lg transform -translate-y-1/2 -translate-x-1/2"
        style={{ left: `${expectedPercent}%` }}
      />

      {/* P10 and P90 ticks */}
      <div
        className="absolute top-0 w-0 h-full border-l border-gray-400 transform -translate-y-1/2"
        style={{ left: `${p10Percent}%` }}
      />
      <div
        className="absolute top-0 w-0 h-full border-l border-gray-400 transform -translate-y-1/2"
        style={{ left: `${100}%` }}
      />

      {/* Value labels */}
      <div className="flex justify-between text-xs text-gray-600 mt-1">
        <span>{p10.toFixed(1)}</span>
        <span className="font-medium">{expected.toFixed(1)}</span>
        <span>{p90.toFixed(1)}</span>
      </div>
    </div>
  );
};

export default UncertaintyBar;