'use client'

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ErrorBar,
  Cell
} from 'recharts';
import { HarvestingBlock, ScenarioProfile } from '../types/schema';

interface ChartDataPoint {
  name: string;
  yield: number;
  p10: number;
  p90: number;
  isOverridden: boolean;
}

interface YieldChartProps {
  selectedDriver: string | null;
  overrides: Record<string, number>;
  chartData: ChartDataPoint[];
}

/**
 * YieldChart component to visualize yield forecasts across blocks
 * includes uncertainty ranges (P10-P90) and handles scenario/override visualization.
 */
export default function YieldChart({
  selectedDriver,
  overrides,
  chartData
}: YieldChartProps) {
  const processedData = chartData.map(d => ({
    ...d,
    // Error bars in Recharts (ErrorBar) work with a single delta value or +/-. 
    // We'll use the difference from the
    errorUpper: d.p90 - d.yield,
    errorLower: d.yield - d.p10,
  }));

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={processedData}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={{ stroke: '#e5e7eb' }}
            label={{ value: 'Yield (kg/ha)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 12 } }}
          />
           <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
            cursor={{ fill: '#f9fafb' }}
          />
          <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
          
          {/* Uncertainty Range via ErrorBars on the main bar */}
          <Bar
            dataKey="yield"
            name="Estimated Yield"
            radius={[4, 4, 0, 0]}
          >
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.isOverridden ? '#ef4444' : '#3b82f6'} 
              />
            ))}
            <ErrorBar 
              dataKey="errorUpper" 
              direction="y" 
              strokeWidth={2} 
              stroke="#9ca3af" 
            />
          </Bar>
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
