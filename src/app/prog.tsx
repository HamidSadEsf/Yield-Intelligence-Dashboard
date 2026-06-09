'use client'

import { useState } from 'react'
import YieldChart from '@/components/YieldChart'
import DriverList from '@/components/DriverList'
import XAIExplanationPanel from '@/components/XAIExplanationPanel'
import OverrideAction from '@/components/OverrideAction'
import UncertaintyBar from '@/components/UncertaintyBar'
import { useYieldEngine } from '@/hooks/useYieldEngine'
import { BASE_HARVESTING_BLOCKS } from '@/data/mock'

export default function Home() {
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null)
  const [showXAI, setShowXAI] = useState(false)
  const { 
    overrides, 
    applyOverride,
    memoizedResults 
  } = useYieldEngine(BASE_HARVESTING_BLOCKS)

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Yield Forecasting Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font				semibold mb-4">Yield Forecast</h2>
            <div className="chart-container">
              {memoizedResults ? (
                <YieldChart
                  selectedDriver={selectedDriver}
                  overrides={Object.fromEntries(
                    Object.entries(overrides).map(([id, ov]) => [id, ov.confidenceAdjustment])
                  ) as Record<string, number>}
                  chartData={memoizedResults.chartData}
                />
              ) : (
                <div className="h-[400px] flex items-center justify-center">Loading...</div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Forecast Uncertainty</h2>
            {memoizedResults ? (
              <UncertaintyBar 
                p10={memoizedResults.totalResult.p10_p90_range[0]}
                expected={memoizedResults.totalResult.averageYieldPerHectare}
                p90={memoizedResults.totalResult.p10_p90_range[1]}
                variance={(memoizedResults.totalResult.p10_p90_range[1] - memoizedResults.totalResult.p10_p90_range[0])}
              />
            ) : (
              <UncertaintyBar 
                p10={0.85}
                expected={1.0}
                p90={1.15}
                variance={0.3}
              />
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Key Drivers</h2>
             <DriverList
               blocks={BASE_HARVESTING_BLOCKS}
               onSelect={setSelectedDriver}
               selectedDriver={selectedDriver}
               onOverride={(driverName) => {
                 const block = BASE_HARVESTING_BLOCKS.find(b => b.drivers.some(d => d.name === driverName));
                 if (block) applyOverride(block.id, 0);
               }}
             />
          </div>

          {selectedDriver && (
            <div className="bg-white rounded-lg shadow p-6">
              <OverrideAction  
                driverName={selectedDriver}
                onOverride={(value: number) => {
                  const block = BASE_HARVESTING_BLOCKS.find(b => b.drivers.some(d => d.name === selectedDriver));
                  if (block) {
                    applyOverride(block.id, value);
                  }
                }}
                onCancel={() => setSelectedDriver(null)}
              />
            </div>
          )}

          {showXAI && selectedDriver && (
            <div className="bg-white rounded-lg shadow p-6">
              <XAIExplanationPanel
                driverName={selectedDriver}
                blocks={BASE_HARVESTING_BLOCKS}
                onClose={() => setShowXAI(false)}
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-between items-center">
        <button
          onClick={() => setShowXAI(!showXAI)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          {showXAI ? 'Hide XAI' : 'Show XAI Explanation'}
        </button>

        <div className="text-sm text-gray-500">
          Forecast generated: {new Date().toLocaleString()}
        </div>
      </div>
    </div>
  )
}