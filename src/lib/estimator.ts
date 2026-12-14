import type { AddonId, FinishTierId, Locale, ProjectScopeId } from "../i18n/types";

export interface EstimateInput {
  scope: ProjectScopeId;
  areaSqm: number;
  tier: FinishTierId;
  addons: AddonId[];
}

export interface EstimateOutput {
  minNok: number;
  maxNok: number;
  minWeeks: number;
  maxWeeks: number;
}

export const SCOPE_AREA_BOUNDS: Record<
  ProjectScopeId,
  { min: number; max: number; defaultArea: number; step: number }
> = {
  bathroom: { min: 4, max: 22, defaultArea: 8, step: 1 },
  kitchen: { min: 8, max: 45, defaultArea: 18, step: 1 },
  full_home: { min: 35, max: 240, defaultArea: 85, step: 5 },
  surfaces: { min: 20, max: 200, defaultArea: 65, step: 5 },
};

const TIER_MULTIPLIER: Record<FinishTierId, number> = {
  basis: 0.88,
  architect: 1.0,
  bespoke: 1.32,
};

const ADDON_COSTS_NOK: Record<AddonId, number> = {
  electrical: 48000,
  wetroom_bvn: 72000,
  custom_joinery: 65000,
  structural: 58000,
};

function roundToFiveThousand(value: number): number {
  return Math.round(value / 5000) * 5000;
}

export function calculateRenovationEstimate(input: EstimateInput): EstimateOutput {
  const { scope, areaSqm, tier, addons } = input;
  const tierFactor = TIER_MULTIPLIER[tier];

  let baseCost = 0;
  let baseWeeks = 4;

  switch (scope) {
    case "bathroom":
      baseCost = 215000 + areaSqm * 16500;
      baseWeeks = areaSqm > 12 ? 5 : 4;
      break;
    case "kitchen":
      baseCost = 145000 + areaSqm * 9800;
      baseWeeks = areaSqm > 24 ? 5 : 4;
      break;
    case "full_home":
      baseCost = 220000 + areaSqm * 17200;
      baseWeeks = Math.max(7, Math.round(areaSqm / 11));
      break;
    case "surfaces":
      baseCost = 65000 + areaSqm * 3900;
      baseWeeks = Math.max(2, Math.round(areaSqm / 25));
      break;
  }

  const addonTotal = addons.reduce((sum, id) => sum + ADDON_COSTS_NOK[id], 0);
  const adjustedCenter = baseCost * tierFactor + addonTotal;

  const minNok = roundToFiveThousand(adjustedCenter * 0.9);
  const maxNok = roundToFiveThousand(adjustedCenter * 1.12);
  const extraWeeks = addons.includes("structural") || addons.includes("wetroom_bvn") ? 1 : 0;

  return {
    minNok,
    maxNok,
    minWeeks: Math.max(2, baseWeeks),
    maxWeeks: Math.max(3, baseWeeks + 2 + extraWeeks),
  };
}

export function formatNok(amount: number, locale: Locale): string {
  const grouped = amount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return locale === "no" ? `${grouped} kr` : `NOK ${grouped}`;
}

export function formatNokRange(min: number, max: number, locale: Locale): string {
  const minGrouped = min.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const maxGrouped = max.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return locale === "no"
    ? `${minGrouped} til ${maxGrouped} kr`
    : `NOK ${minGrouped} to ${maxGrouped}`;
}
