import React from 'react';
import { HarvestingBlock } from '../types/schema';

interface XAIExplanationData {
  featureDrivers: { name: string; weightImpact: number; currentValue: string; normalizedImpact?: number }[];
  confidenceFactors: Record<string, number>;
  yieldContribution: Record<string, number>;
}

interface XAIExplanationPanelProps {
  driverName: string | null;
  blocks: HarvestingBlock[];
  onClose: () => void;
  explanationData?: XAIExplanationData | null;
}

const XAIExplanationPanel: React.FC<XAIExplanationPanelProps> = ({ 
  driverName, 
  blocks, 
  onClose,
  explanationData
}) => {
  // Find all drivers in all blocks that match the selected driver name
  const drivers = blocks
    .flatMap(block => block.drivers || [])
    .filter(driver => driverName ? driver.name === driverName : true);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-emerald-200">Explainable AI Breakdown</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-white text-sm">✕</button>
      </div>

      {/* Explanation Narrative Text */}
      {explanationData && (
        <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700">
          <h4 className="text-sm font-semibold text-slate-300 mb-2">AI Explanation</h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            {driverName ? (
              <>
                The driver <span className="text-emerald-400 font-medium">{driverName}</span> has been analyzed across all blocks.
                {(() => {
                  const totalImpact = drivers.reduce((sum, d) => sum + (d.weightImpact || 0), 0);
                  if (totalImpact > 0) {
                    return ` It contributes approximately <span className="text-emerald-400">+${(totalImpact * 100).toFixed(1)}%</span> to the overall yield estimate.`;
                  } else if (totalImpact < 0) {
                    return ` It contributes approximately <span className="text-red-400">${(totalImpact * 100).toFixed(1)}%</span> to the overall yield estimate.`;
                  }
                  return ' No significant impact detected.';
                })()}
              </>
            ) : (
              'Showing all available driver features across all harvesting blocks.'
            )}
          </p>
        </div>
      )}

      {/* Confidence Factors */}
      {explanationData?.confidenceFactors && (
        <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700">
          <h4 className="text-sm font-semibold text-slate-300 mb-2">Confidence Factors</h4>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(explanationData.confidenceFactors).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center text-xs">
                <span className="text-slate-400">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="font-mono text-slate-200">{value.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Yield Contribution Breakdown */}
      {explanationData?.yieldContribution && (
        <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700">
          <h4 className="text-sm font-semibold text-slate-300 mb-2">Yield Contribution Breakdown</h4>
          <div className="space-y-1">
            {Object.entries(explanationData.yieldContribution)
              .sort(([, a], [, b]) => Math.abs(b) - Math.abs(a))
              .map(([key, value]) => (
                <div key={key} className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">{key}</span>
                  <span className={`font-mono ${value >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {value >= 0 ? '+' : ''}{value.toFixed(1)} m³
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {/* Positive Impact Drivers */}
        {drivers
          .filter(driver => driver.weightImpact > 0)
          .sort((a, b) => b.weightImpact - a.weightImpact)
          .map((driver, idx) => (
            <div key={`${driver.name}-${idx}`} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
              <div className="flex items-center space-x-2">
                <span className="text-emerald-400 font-medium">{driver.name}</span>
                <span className="text-sm text-slate-400">(Impact: +{driver.weightImpact.toFixed(1)}%)</span>
              </div>
              <span className="text-xs text-slate-500">Value: {driver.currentValue}</span>
            </div>
          ))}

        {/* Negative Impact Drivers */}
        {drivers
          .filter(driver => driver.weightImpact < 0)
          .sort((a, b) => a.weightImpact - b.weightImpact)
          .map((driver, idx) => (
            <div key={`${driver.name}-${idx}`} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
              <div className="flex items-center space-x-2">
                <span className="text-red-400 font-medium">{driver.name}</span>
                <span className="text-sm text-slate-400">(Impact: {driver.weightImpact.toFixed(1)}%)</span>
              </div>
              <span className="text-xs text-slate-500">Value: {driver.currentValue}</span>
            </div>
          ))}

        {/* No drivers found fallback */}
        {drivers.length === 0 && (
          <div className="p-4 bg-slate-800/50 rounded-lg text-center">
            <p className="text-sm text-slate-500">
              {driverName ? (
                <>No driver data found for "{driverName}"</>
              ) : (
                'No driver data available'
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(XAIExplanationPanel);