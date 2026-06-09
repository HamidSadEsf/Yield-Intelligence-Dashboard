/**
 * Mock data for Yield Forecasting Dashboard
 * Includes scenario profiles and harvesting blocks with XAI and HITL properties
 */


export const SCENARIO_PROFILES: ScenarioProfile[] = [
  {
    id: 'high_res',
    label: 'High Resolution Satellite',
    description: 'Using high-resolution satellite imagery with detailed ground truth data',
    globalConfidenceModifier: 0.95,
    variableVolatility: 1.0
  },
  {
    id: 'sparse',
    label: 'Sparse Data (Historical Only)',
    description: 'Limited to historical yield data without recent satellite imagery',
    globalConfidenceModifier: 0.7,
    variableVolatility: 1.5
  },
  {
    id: 'mixed',
    label: 'Mixed Sources',
    description: 'Combining satellite, drone, and ground sensor data',
    globalConfidenceModifier: 0.85,
    variableVolatility: 1.2
  }
];

import { YieldDriver, HarvestingBlock, ScenarioProfile } from '../types/schema';

export const mockDrivers: YieldDriver[] = [
  {
    id: 'driver-1',
    name: 'John Doe',
    imageUrl: '/images/john-doe.jpg',
    vehicleType: 'Harvester',
    experienceYears: 8,
    yield: 75.2
  },
  {
    id: 'driver-2',
    name: 'Jane Smith',
    imageUrl: '/images/jane-smith.jpg',
    vehicleType: 'Forwarder',
    experienceYears: 12,
    yield: 68.5
  },
  {
    id: 'driver-3',
    name: 'Bob Johnson',
    imageUrl: '/images/bob-johnson.jpg',
    vehicleType: 'Harvester',
    experienceYears: 5,
    yield: 71.8
  }
];

export const BASE_HARVESTING_BLOCKS: HarvestingBlock[] = [
  {
    id: 'block-a',
    name: 'North Orchard A',
    areaHectares: 45.2,
    estimatedYield: 850,
    confidenceScore: 0.92,
    p10_p90_range: [780, 930],
    isOverridden: false,
    expertNote: null,
    manualConfidenceAdjustment: 0,
    drivers: [
      { name: 'Soil Moisture', weightImpact: +0.12, currentValue: '68%' },
      { name: 'Canopy Health', weightImpact: -0.05, currentValue: '92%' },
      { name: 'Temperature', weightImpact: +0.08, currentValue: '24°C' },
      { name: 'Rainfall', weightImpact: +0.15, currentValue: '45mm' }
    ]
  },
  {
    id: 'block-b',
    name: 'South Orchard B',
    areaHectares: 38.7,
    estimatedYield: 720,
    confidenceScore: 0.85,
    p10_p90_range: [640, 810],
    isOverridden: false,
    expertNote: null,
    manualConfidenceAdjustment: 0,
    drivers: [
      { name: 'Soil Moisture', weightImpact: +0.07, currentValue: '55%' },
      { name: 'Canopy Health', weightImpact: -0.12, currentValue: '85%' },
      { name: 'Temperature', weightImpact: -0.03, currentValue: '26°C' },
      { name: 'Rainfall', weightImpact: +0.09, currentValue: '32mm' }
    ]
  },
  {
    id: 'block-c',
    name: 'East Orchard C',
    areaHectares: 52.1,
    estimatedYield: 880,
    confidenceScore: 0.88,
    p10_p90_range: [790, 980],
    isOverridden: false,
    expertNote: null,
    manualConfidenceAdjustment: 0,
    drivers: [
      { name: 'Soil Moisture', weightImpact: +0.15, currentValue: '72%' },
      { name: 'Canopy Health', weightImpact: -0.04, currentValue: '94%' },
      { name: 'Temperature', weightImpact: +0.10, currentValue: '23°C' },
      { name: 'Rainfall', weightImpact: +0.18, currentValue: '55mm' }
    ]
  }
];
