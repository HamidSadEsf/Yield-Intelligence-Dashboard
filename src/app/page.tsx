'use client'

import { useState, useCallback, useMemo } from 'react'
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
  const [overriddenDriverNames, setOverriddenDriverNames] = useState<Set<string>>(new Set())
  const { 
    overrides, 
    applyOverride,
    removeOverride,
    memoizedResults 
  } = useYieldEngine(BASE_HARVESTING_BLOCKS)

  // Callback for selecting a driver
  const handleSelectDriver = useCallback((driverName: string) => {
    setSelectedDriver(driverName)
  }, [])

  // Callback for toggling override on a driver
  const handleOverride = useCallback((driverName: string) => {
    const block = BASE_HARVESTING_BLOCKS.find(b => b.drivers.some(d => d.name === driverName))
    if (!block) return

    setOverriddenDriverNames(prev => {
      const next = new Set(prev)
      if (next.has(driverName)) {
        next.delete(driverName)
        removeOverride(block.id)
      } else {
        next.add(driverName)
        applyOverride(block.id, 0)
      }
      return next
    })
  }, [applyOverride, removeOverride])

  // Callback for XAI toggle
  const handleToggleXAI = useCallback(() => {
    setShowXAI(prev => !prev)
  }, [])

  // Get the explanation data for the selected driver's block
  const selectedExplanationData = useMemo(() => {
    if (!selectedDriver || !memoizedResults?.xaiExplanations) return null
    const blockIndex = BASE_HARVESTING_BLOCKS.findIndex(b =>
      b.drivers.some(d => d.name === selectedDriver)
    )
    if (blockIndex === -1) return null
    return memoizedResults.xaiExplanations[blockIndex]
  }, [selectedDriver, memoizedResults?.xaiExplanations])

  // Compute overrides mapping for the chart
  const chartOverrides = useMemo(() => 
    Object.fromEntries(
      Object.entries(overrides).map(([id, ov]) => [id, ov.confidenceAdjustment])
    ) as Record<string, number>,
    [overrides]
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Yield Forecasting Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart and Uncertainty Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Yield Forecast</h2>
            <div className="chart-container">
              {memoizedResults ? (
                <YieldChart
                  selectedDriver={selectedDriver}
                  overrides={chartOverrides}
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

        {/* Drivers and Actions Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Key Drivers</h2>
             <DriverList
               blocks={BASE_HARVESTING_BLOCKS}
               onSelect={handleSelectDriver}
               selectedDriver={selectedDriver}
               onOverride={handleOverride}
               overriddenDrivers={overriddenDriverNames}
             />
          </div>

          {selectedDriver && (
            <div className="bg-white rounded-lg shadow p-6">
              <OverrideAction  
                driverName={selectedDriver}
                onOverride={(value: number) => {
                  const block = BASE_HARVESTING_BLOCKS.find(b => b.drivers.some(d => d.name === selectedDriver))
                  if (block) {
                    applyOverride(block.id, value)
                    setOverriddenDriverNames(prev => new Set(prev).add(selectedDriver))
                  }
                }}
                onCancel={() => setSelectedDriver(null)}
              />
            </div>
          )}

          {showXAI && (
            <div className="bg-white rounded-lg shadow p-6">
              <XAIExplanationPanel
                driverName={selectedDriver}
                blocks={BASE_HARVESTING_BLOCKS}
                onClose={() => setShowXAI(false)}
                explanationData={selectedExplanationData}
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-between items-center">
        <button
          onClick={handleToggleXAI}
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