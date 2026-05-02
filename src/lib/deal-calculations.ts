import { LandProperty, RiskLevel } from "@/lib/types";

const riskToPoints: Record<RiskLevel, number> = {
  Low: 1,
  Medium: 0.55,
  High: 0.15,
};

const demandToPoints: Record<LandProperty["resaleDemand"], number> = {
  Low: 0.35,
  Medium: 0.65,
  High: 1,
};

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

export const calculateNetProfit = (property: Pick<LandProperty, "estimatedResaleValue" | "askingPrice" | "estimatedClosingCosts" | "estimatedHoldingCosts">) =>
  property.estimatedResaleValue - property.askingPrice - property.estimatedClosingCosts - property.estimatedHoldingCosts;

export const calculateMaxOffer = (property: Pick<LandProperty, "estimatedResaleValue" | "estimatedClosingCosts" | "estimatedHoldingCosts">, desiredProfit = 10000) =>
  Math.max(0, property.estimatedResaleValue - property.estimatedClosingCosts - property.estimatedHoldingCosts - desiredProfit);

export const calculateDealScore = (property: Pick<LandProperty, "estimatedNetProfit" | "titleRisk" | "buildabilityRisk" | "roadAccess" | "resaleDemand">) => {
  const profitPts = Math.min(40, Math.max(0, (property.estimatedNetProfit / 30000) * 40));
  const titlePts = riskToPoints[property.titleRisk] * 25;
  const buildabilityBase = riskToPoints[property.buildabilityRisk] * 14;
  const accessPts = property.roadAccess.toLowerCase().includes("paved") ? 6 : property.roadAccess.toLowerCase().includes("dirt") ? 3 : 1;
  const buildabilityPts = Math.min(20, buildabilityBase + accessPts);
  const demandPts = demandToPoints[property.resaleDemand] * 15;

  return Math.round(profitPts + titlePts + buildabilityPts + demandPts);
};
