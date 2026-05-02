import properties from "@/data/properties.json";
import { calculateDealScore, calculateMaxOffer, calculateNetProfit } from "@/lib/deal-calculations";
import { LandProperty, RiskLevel } from "@/lib/types";

export type DealFilters = {
  county?: string;
  minAcreage?: number;
  maxAskingPrice?: number;
  titleRisk?: RiskLevel | "Any";
  sortBy?: "score" | "profit" | "acreage" | "price";
};

const allDeals = (properties as LandProperty[]).map((deal) => {
  const estimatedNetProfit = calculateNetProfit(deal);
  const maxOffer = calculateMaxOffer(deal);
  const score = calculateDealScore({ ...deal, estimatedNetProfit });
  return { ...deal, estimatedNetProfit, maxOffer, score };
});

export const getAllDeals = () => allDeals.filter((d) => d.propertyType === "Vacant Land");

export const getDealByParcelId = (parcelId: string) => getAllDeals().find((d) => d.parcelId === parcelId);

export const filterAndSortDeals = (filters: DealFilters) => {
  const filtered = getAllDeals().filter((deal) => {
    if (filters.county && deal.county !== filters.county) return false;
    if (filters.minAcreage && deal.acreage < filters.minAcreage) return false;
    if (filters.maxAskingPrice && deal.askingPrice > filters.maxAskingPrice) return false;
    if (filters.titleRisk && filters.titleRisk !== "Any" && deal.titleRisk !== filters.titleRisk) return false;
    return true;
  });

  const sortBy = filters.sortBy ?? "score";
  return filtered.sort((a, b) => {
    if (sortBy === "profit") return b.estimatedNetProfit - a.estimatedNetProfit;
    if (sortBy === "acreage") return b.acreage - a.acreage;
    if (sortBy === "price") return a.askingPrice - b.askingPrice;
    return b.score - a.score;
  });
};

export const counties = [...new Set(getAllDeals().map((d) => d.county))].sort();
