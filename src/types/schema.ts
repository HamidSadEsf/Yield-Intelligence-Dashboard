/**
 * Data schemas for the Yield Forecasting Dashboard
 * Focused on Explainable AI (XAI) and Human-in-the-Loop (HITL)
 */

export interface ScenarioProfile {
  id: string;
  label: string;
  description: string;
  globalConfidenceModifier: number; // 0.0 to 1.0
  variableVolatility: number; // Increases variance in sparse data scenarios
}

export interface DriverFeature {
  name: string;
  weightImpact: number; // SHAP-like value (e.g., +0.12 for 12% boost, -0.05 for 5% drag)
  currentValue: string; // The raw measurement/state
}

export interface HarvestingBlock {
  id: string;
  name: string;
  areaHectares: number;
  estimatedYield: number; // in m³

  // Uncertainty metrics
  confidenceScore: number; // Base AI confidence (0-1)
  p10_p90_range: [number, number]; // Probabilistic bounds for whisker plot

  // Human-in-the-Loop properties
  isOverridden: boolean;
  expertNote: string | null;
  manualConfidenceAdjustment: number; // Penalty/bonus applied during override

  // Explainable AI - Feature importance (SHAP-style)
  drivers: DriverFeature[];
}

export interface YieldDriverOverride {
  driverId: string;
  overrideValue: number;
  isOverridden: boolean;
}

export interface YieldDriver {
  id: string;
  name: string;
  imageUrl: string;
  vehicleType: string;
  experienceYears: number;
  yield: number;
  override?: YieldDriverOverride;
}

export interface DashboardState {
  activeScenario: ScenarioProfile;
  selectedBlockId: string | null;
  userOverrides: Record<string, { note: string; adjustment: number }>;
  isCalculating: boolean;
}

export interface XAIExplanation {
  blockId: string;
  featureDrivers: DriverFeature[];
}