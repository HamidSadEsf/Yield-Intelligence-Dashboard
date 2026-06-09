/**
 * Yield Calculation Engine with Explainable AI (XAI) and Human-in-the-Loop (HITL)
 *
 * This hook provides:
 * - Yield calculations based on harvesting blocks
 * - XAI explanations for confidence scores
 * - HITL override capabilities
 * - Scenario-based forecasting
 */

import { useState, useMemo } from 'react';
import {
  HarvestingBlock,
  ScenarioProfile,
  YieldDriver,
  DriverFeature
} from '../types/schema';

interface YieldCalculationResult {
  totalYield: number;
  totalArea: number;
  averageYieldPerHectare: number;
  confidenceScore: number;
  p10_p90_range: [number, number];
}

interface XAIExplanation {
  featureDrivers: DriverFeature[];
  confidenceFactors: Record<string, number>;
  yieldContribution: Record<string, number>;
}

export function useYieldEngine(blocks: HarvestingBlock[] | null) {
  const [activeScenario, setActiveScenario] = useState<ScenarioProfile | null>(null);
  const [overrides, setOverrides] = useState<Record<string, { confidenceAdjustment: number; expertNote?: string }>>({});

  /**
   * Calculate yield for a single harvesting block
   */
  const calculateBlockYield = (
    block: HarvestingBlock,
    scenario?: ScenarioProfile
  ): YieldCalculationResult => {
    // Apply scenario modifiers if provided
    let adjustedConfidence = block.confidenceScore;
    let adjustedP10 = block.p10_p90_range[0];
    let adjustedP90 = block.p10_p90_range[1];

    if (scenario) {
      adjustedConfidence *= scenario.globalConfidenceModifier;

      // Adjust yield range based on volatility
      const rangeWidth = adjustedP90 - adjustedP10;
      adjustedP10 -= rangeWidth * 0.5 * (scenario.variableVolatility - 1);
      adjustedP90 += rangeWidth * 0.5 * (scenario.variableVolatility - 1);

      // Ensure positive values
      adjustedP10 = Math.max(adjustedP10, block.p10_p90_range[0] * 0.7);
    }

    // Apply manual overrides if present
    const override = overrides[block.id];
    if (override) {
      adjustedConfidence += override.confidenceAdjustment / 100;
      adjustedConfidence = Math.min(Math.max(adjustedConfidence, 0), 1);

      // Adjust yield range based on confidence adjustment
      const baseRangeWidth = block.p10_p90_range[1] - block.p10_p90_range[0];
      const overrideFactor = (override.confidenceAdjustment / 50) * 0.2;
      adjustedP10 = block.estimatedYield - baseRangeWidth * 0.3 * (1 + overrideFactor);
      adjustedP90 = block.estimatedYield + baseRangeWidth * 0.3 * (1 + overrideFactor);
    }

    return {
      totalYield: block.estimatedYield,
      totalArea: block.areaHectares,
      averageYieldPerHectare: block.estimatedYield / block.areaHectares,
      confidenceScore: adjustedConfidence,
      p10_p90_range: [adjustedP10, adjustedP90] as [number, number]
    };
  };

  /**
   * Calculate total yield across all blocks
   */
  const calculateTotalYield = (
    blocks: HarvestingBlock[],
    scenario?: ScenarioProfile
  ): YieldCalculationResult => {
    let totalYield = 0;
    let totalArea = 0;
    let sumConfidence = 0;
    let minP10 = Infinity;
    let maxP90 = -Infinity;

    blocks.forEach(block => {
      const result = calculateBlockYield(block, scenario);
      totalYield += result.totalYield * result.totalArea;
      totalArea += result.totalArea;
      sumConfidence += result.confidenceScore * result.totalArea;
      minP10 = Math.min(minP10, result.p10_p90_range[0]);
      maxP90 = Math.max(maxP90, result.p10_p90_range[1]);
    });

    const averageConfidence = sumConfidence / totalArea;

    return {
      totalYield,
      totalArea,
      averageYieldPerHectare: totalYield / totalArea,
      confidenceScore: averageConfidence,
      p10_p90_range: [minP10, maxP90] as [number, number]
    };
  };

  /**
   * Generate XAI explanation for a harvesting block
   */
  const generateXAIExplanation = (
    block: HarvestingBlock,
    scenario?: ScenarioProfile
  ): XAIExplanation => {
    // Calculate base yield without any adjustments
    const baseResult = calculateBlockYield(block);

    // Calculate adjusted yield with scenario and overrides
    const adjustedResult = calculateBlockYield(block, scenario);

    // Analyze feature drivers impact
    const featureDrivers: DriverFeature[] = block.drivers.map(driver => ({
      ...driver,
      normalizedImpact: driver.weightImpact * 100
    }));

    // Calculate confidence factors
    const confidenceFactors: Record<string, number> = {
      baseConfidence: block.confidenceScore * 100,
      scenarioModifier: scenario ? scenario.globalConfidenceModifier * 100 : 100,
      overrideAdjustment: overrides[block.id]?.confidenceAdjustment || 0
    };

    // Calculate yield contribution from each feature
    const yieldContribution: Record<string, number> = {};
    let totalFeatureImpact = 0;

    featureDrivers.forEach(driver => {
      const impact = driver.weightImpact * block.estimatedYield;
      yieldContribution[driver.name] = impact;
      totalFeatureImpact += impact;
    });

    // Add base yield as a separate factor
    yieldContribution['Base Yield'] = block.estimatedYield - totalFeatureImpact;

    return {
      featureDrivers,
      confidenceFactors,
      yieldContribution
    };
  };

  /**
   * Apply override to a harvesting block
   */
  const applyOverride = (
    blockId: string,
    confidenceAdjustment: number,
    expertNote?: string
  ) => {
    setOverrides(prev => ({
      ...prev,
      [blockId]: { confidenceAdjustment, expertNote }
    }));
  };

  /**
   * Remove override from a harvesting block
   */
  const removeOverride = (blockId: string) => {
    setOverrides(prev => {
      const newOverrides = { ...prev };
      delete newOverrides[blockId];
      return newOverrides;
    });
  };

  /**
   * Memoize calculations to prevent unnecessary recalculations
   */
  const memoizedResults = useMemo(() => {
    if (!blocks || blocks.length === 0) {
      return null;
    }

    const totalResult = calculateTotalYield(blocks, activeScenario);
    const blockResults = blocks.map(block => calculateBlockYield(block, activeScenario));
    const xaiExplanations = blocks.map(block => generateXAIExplanation(block, activeScenario));

    // Prepare chart data specifically for YieldChart
    const chartData = blocks.map((block, index) => {
      const result = blockResults[index];
      const isOverridden = overrides[block.id] !== undefined;
      return {
        name: block.name,
        yield: result.totalYield,
        p10: result.p10_p90_range[0],
        p90: result.p10_p90_range[1],
        isOverridden,
      };
    });

    return {
      totalResult,
      blockResults,
      xaiExplanations,
      chartData
    };
  }, [blocks, activeScenario, overrides]);

  return {
    activeScenario,
    setActiveScenario,
    overrides,
    applyOverride,
    removeOverride,
    memoizedResults
  };
}

