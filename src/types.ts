export interface GrowthPlaybook {
  id?: string;
  vertical: string;
  audience: string;
  constraint: string;
  platformName: string;
  marketInsight: string;
  onboardingRedesign: {
    actionableUXTactic: string;
    magicMomentDescription: string;
    frictionReduction: string;
  };
  trustBuildingMechanism: {
    tactic: string;
    upiSachetStrategy: string;
  };
  retentionAndHabitLoop: {
    habitTrigger: string;
    gamificationVernacular: string;
  };
  viralSpreadLoop: {
    referralHook: string;
    socialProofTemplate: string;
  };
  keyGrowthKPIs: string[];
  createdAt?: string;
}

export interface SimulationParams {
  onboardingType: 'standard' | 'bharat';
  pricingModel: 'subscription' | 'sachet';
  retentionTrigger: boolean;
  viralReferral: boolean;
  monthlyMarketingSpend: number;
}

export interface SimulationDataPoint {
  month: number;
  monthName: string;
  users: number;
  revenue: number;
  viralUsers: number;
}
