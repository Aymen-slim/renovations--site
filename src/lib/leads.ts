import type { AddonId, FinishTierId, ProjectScopeId, TimelineId } from "../i18n/types";

export interface EstimateDraft {
  scope: ProjectScopeId;
  areaSqm: number;
  tier: FinishTierId;
  timeline?: TimelineId;
  addons: AddonId[];
  minNok: number;
  maxNok: number;
  minWeeks: number;
  maxWeeks: number;
}

export interface LeadSubmission {
  reference: string;
  createdAt: string;
  source: "hero_funnel" | "contact_page";
  name: string;
  email?: string;
  phone?: string;
  contactRaw?: string;
  municipality?: string;
  visitWindow?: string;
  notes?: string;
  estimate?: EstimateDraft;
}

const DRAFT_KEY = "kvarter_bygg_estimate_draft";
const LEADS_KEY = "kvarter_bygg_lead_submissions";

export function generateLeadReference(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `KB-2026-${suffix}`;
}

export function saveEstimateDraft(draft: EstimateDraft): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

export function loadEstimateDraft(): EstimateDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as EstimateDraft) : null;
  } catch {
    return null;
  }
}

export function clearEstimateDraft(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(DRAFT_KEY);
}

export function storeLeadSubmission(lead: LeadSubmission): void {
  if (typeof window === "undefined") return;
  try {
    const existingRaw = window.localStorage.getItem(LEADS_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as LeadSubmission[]) : [];
    existing.unshift(lead);
    window.localStorage.setItem(LEADS_KEY, JSON.stringify(existing.slice(0, 20)));
  } catch {
    // Ignore storage quota issues on private browsing modes.
  }
}
