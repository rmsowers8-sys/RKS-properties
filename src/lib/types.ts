export type RiskLevel = "Low" | "Medium" | "High";

export type LandProperty = {
  parcelId: string;
  county: string;
  location: string;
  acreage: number;
  askingPrice: number;
  assessedValue: number;
  estimatedResaleValue: number;
  estimatedClosingCosts: number;
  estimatedHoldingCosts: number;
  estimatedNetProfit: number;
  maxOffer: number;
  zoning: string;
  floodZone: string;
  roadAccess: string;
  titleRisk: RiskLevel;
  buildabilityRisk: RiskLevel;
  ownerType: string;
  notes: string;
  score: number;
  propertyType: "Vacant Land";
  resaleDemand: "Low" | "Medium" | "High";
};
