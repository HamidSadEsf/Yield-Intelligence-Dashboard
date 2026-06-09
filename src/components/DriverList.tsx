import React, { useMemo } from 'react';
import { HarvestingBlock } from '../types/schema';

interface DriverListProps {
  blocks: HarvestingBlock[];
  onSelect: (driverName: string) => void;
  selectedDriver: string | null;
  onOverride: (driverName: string) => void;
  overriddenDrivers?: Set<string>;
}

const DriverList: React.FC<DriverListProps> = ({ blocks, onSelect, selectedDriver, onOverride, overriddenDrivers = new Set() }) => {
  // Get drivers for all blocks as a fallback since context is unavailable
  const drivers = useMemo(() => blocks.flatMap(block => block.drivers || []), [blocks]);

  // Sort drivers by absolute impact (most influential first)
  const sortedDrivers = useMemo(() =>
    [...drivers]
      .sort((a, b) => Math.abs(b.weightImpact || 0) - Math.abs(a.weightImpact || 0)),
    [drivers]
  );

  return (
    <div className="space-y-2">
      {sortedDrivers.map((driver, index) => {
        const isSelected = selectedDriver === driver.name;
        const isOverridden = overriddenDrivers.has(driver.name);
        return (
          <div
            key={`${driver.name}-${index}`}
            onClick={() => onSelect(driver.name)}
            className={`flex items-center justify-between p-3 rounded-lg shadow-sm border cursor-pointer transition-colors ${
              isOverridden 
                ? 'bg-red-50 border-red-300' 
                : isSelected 
                  ? 'bg-blue-50 border-blue-300' 
                  : 'bg-white border-gray-200 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div>
                <h3 className={`font-medium ${
                  isOverridden 
                    ? 'text-red-900' 
                    : isSelected 
                      ? 'text-blue-900' 
                      : 'text-gray-900'
                }`}>
                  {driver.name}
                  {isOverridden && <span className="ml-2 text-xs text-red-500 font-normal">(Overridden)</span>}
                </h3>
                <p className="text-sm text-gray-500">
                  Impact: {driver.weightImpact > 0 ? '+' : ''}{driver.weightImpact?.toFixed(1) || '0.0'}%
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">
                {driver.currentValue}
              </span>
              <button
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  isOverridden 
                    ? 'text-white bg-red-600 hover:bg-red-700' 
                    : 'text-white bg-blue-600 hover:bg-blue-700'
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  onOverride(driver.name);
                }}
              >
                {isOverridden ? 'Remove' : 'Override'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(DriverList);
