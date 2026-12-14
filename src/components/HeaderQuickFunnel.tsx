import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Calculator } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import type { ProjectScopeId, TimelineId } from "../i18n/types";
import {
  SCOPE_AREA_BOUNDS,
  calculateRenovationEstimate,
  formatNokRange,
} from "../lib/estimator";
import {
  generateLeadReference,
  saveEstimateDraft,
  storeLeadSubmission,
} from "../lib/leads";

const SCOPES: ProjectScopeId[] = ["bathroom", "kitchen", "full_home", "surfaces"];
const TIMELINES: TimelineId[] = ["asap", "two_months", "flexible"];

export function HeaderQuickFunnel() {
  const { locale, t } = useLanguage();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [scope, setScope] = useState<ProjectScopeId>("full_home");
  const [areaSqm, setAreaSqm] = useState<number>(SCOPE_AREA_BOUNDS.full_home.defaultArea);
  const [timeline, setTimeline] = useState<TimelineId>("two_months");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const bounds = SCOPE_AREA_BOUNDS[scope];

  const estimate = useMemo(
    () =>
      calculateRenovationEstimate({
        scope,
        areaSqm,
        tier: "architect",
        addons: [],
      }),
    [scope, areaSqm]
  );

  const handleSelectScope = (nextScope: ProjectScopeId) => {
    setScope(nextScope);
    setAreaSqm(SCOPE_AREA_BOUNDS[nextScope].defaultArea);
    setStep(2);
  };

  const buildDraft = () => ({
    scope,
    areaSqm,
    tier: "architect" as const,
    timeline,
    addons: [],
    minNok: estimate.minNok,
    maxNok: estimate.maxNok,
    minWeeks: estimate.minWeeks,
    maxWeeks: estimate.maxWeeks,
  });

  const handleOpenCalculator = () => {
    saveEstimateDraft(buildDraft());
    navigate("/pricing#calculator");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();

    if (cleanName.length < 2) {
      setError(t.funnel.validationName);
      return;
    }
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const digitsCount = cleanContact.replace(/\D/g, "").length;
    if (!looksLikeEmail && digitsCount < 8) {
      setError(t.funnel.validationContact);
      return;
    }

    setError(null);
    const draft = buildDraft();
    const ref = generateLeadReference();
    saveEstimateDraft(draft);
    storeLeadSubmission({
      reference: ref,
      createdAt: new Date().toISOString(),
      source: "hero_funnel",
      name: cleanName,
      contactRaw: cleanContact,
      email: looksLikeEmail ? cleanContact : undefined,
      phone: !looksLikeEmail ? cleanContact : undefined,
      estimate: draft,
    });
    setSubmittedRef(ref);
  };

  const handleContinueToContact = () => {
    saveEstimateDraft(buildDraft());
    navigate("/contact");
  };

  return (
    <aside
      aria-label={t.funnel.title}
      className="pointer-events-auto w-full border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg-elevated)_95%,transparent)] p-5 shadow-[0_20px_50px_rgba(24,22,20,0.10)] backdrop-blur-md sm:p-6"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
        <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--accent-beige-text)] uppercase">
          {t.funnel.headerBadge}
        </span>
        {!submittedRef ? (
          <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
            {t.funnel.stepOf} {step} / 3
          </span>
        ) : null}
      </div>

      {submittedRef ? (
        <div className="pt-4">
          <div className="flex items-center gap-2.5 text-[var(--accent-beige-text)]">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
              {t.funnel.successTitle}
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {t.funnel.successBody}
          </p>
          <div className="mt-4 border border-[var(--border-hairline)] bg-[var(--bg-ground)] p-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono-tech text-[var(--ink-muted)] uppercase">
                {t.funnel.referenceLabel}
              </span>
              <span className="font-mono-tech font-semibold text-[var(--accent-beige-text)]">
                {submittedRef}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-[var(--ink-secondary)]">
              <span>
                {t.funnel.scopes[scope].label} ({areaSqm} m²)
              </span>
              <span className="font-mono-tech">
                {formatNokRange(estimate.minNok, estimate.maxNok, locale)}
              </span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleContinueToContact}
              className="inline-flex cursor-pointer items-center gap-1.5 bg-[var(--accent-beige)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
            >
              <span>{t.funnel.bookDetailedLink}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmittedRef(null);
                setStep(1);
              }}
              className="cursor-pointer px-2 py-2 text-xs text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
            >
              {t.funnel.startOver}
            </button>
          </div>
        </div>
      ) : (
        <div className="pt-4">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
            {t.funnel.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
            {t.funnel.subtitle}
          </p>

          <div className="mt-4 flex gap-1.5" aria-hidden="true">
            {[1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={`h-[2px] flex-1 transition-colors ${
                  idx <= step ? "bg-[var(--accent-beige-text)]" : "bg-[var(--border-hairline)]"
                }`}
              />
            ))}
          </div>

          {step === 1 ? (
            <div className="mt-4">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                {t.funnel.step1Label}
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {SCOPES.map((scopeId) => {
                  const active = scope === scopeId;
                  return (
                    <button
                      key={scopeId}
                      type="button"
                      onClick={() => handleSelectScope(scopeId)}
                      className={`group flex cursor-pointer flex-col items-start border p-3 text-left transition-all active:scale-[0.98] ${
                        active
                          ? "border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-ground)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span className="text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                        {t.funnel.scopes[scopeId].label}
                      </span>
                      <span className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)]">
                        {t.funnel.scopes[scopeId].hint}
                      </span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleOpenCalculator}
                className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-beige-text)]"
              >
                <Calculator className="h-3.5 w-3.5" />
                <span>{t.funnel.openFullCalculator}</span>
              </button>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="funnel-area-slider"
                    className="text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    {t.funnel.areaLabel} ({t.funnel.scopes[scope].label})
                  </label>
                  <span className="font-mono-tech text-base font-semibold text-[var(--accent-beige-text)]">
                    {areaSqm} m²
                  </span>
                </div>
                <input
                  id="funnel-area-slider"
                  type="range"
                  min={bounds.min}
                  max={bounds.max}
                  step={bounds.step}
                  value={areaSqm}
                  onChange={(e) => setAreaSqm(Number(e.target.value))}
                  className="kb-slider mt-3"
                />
                <div className="font-mono-tech mt-1 flex justify-between text-[10px] text-[var(--ink-muted)]">
                  <span>{bounds.min} m²</span>
                  <span>{bounds.max} m²</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[var(--ink-secondary)]">
                  {t.funnel.timelineLabel}
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {TIMELINES.map((tl) => (
                    <button
                      key={tl}
                      type="button"
                      onClick={() => setTimeline(tl)}
                      className={`cursor-pointer border px-2 py-2 text-center text-[11px] font-medium transition-colors ${
                        timeline === tl
                          ? "border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)] text-[var(--ink-primary)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-ground)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {t.funnel.timelines[tl]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{t.funnel.backStep}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[var(--accent-beige)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
                >
                  <span>{t.funnel.nextStep}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-ground)] p-3.5">
                <p className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                  {t.funnel.estimateHeading}
                </p>
                <p className="font-mono-tech mt-1 text-lg font-semibold text-[var(--accent-beige-text)]">
                  {formatNokRange(estimate.minNok, estimate.maxNok, locale)}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  {t.funnel.durationHeading}:{" "}
                  <span className="font-mono-tech text-[var(--ink-primary)]">
                    {estimate.minWeeks} - {estimate.maxWeeks} {t.funnel.weeksUnit}
                  </span>
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="funnel-name"
                    className="block text-[11px] font-medium text-[var(--ink-secondary)]"
                  >
                    {t.funnel.nameLabel}
                  </label>
                  <input
                    id="funnel-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.funnel.namePlaceholder}
                    className="mt-1 w-full border border-[var(--border-strong)] bg-[var(--bg-ground)] px-3 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-beige-text)] focus:outline-none sm:text-xs"
                  />
                </div>
                <div>
                  <label
                    htmlFor="funnel-contact"
                    className="block text-[11px] font-medium text-[var(--ink-secondary)]"
                  >
                    {t.funnel.contactLabel}
                  </label>
                  <input
                    id="funnel-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={t.funnel.contactPlaceholder}
                    className="mt-1 w-full border border-[var(--border-strong)] bg-[var(--bg-ground)] px-3 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-beige-text)] focus:outline-none sm:text-xs"
                  />
                </div>
              </div>

              {error ? (
                <p role="alert" className="text-xs text-[var(--danger-rose)]">
                  {error}
                </p>
              ) : null}

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{t.funnel.backStep}</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 bg-[var(--accent-beige)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
                >
                  <span>{t.funnel.submitCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="text-[10px] leading-normal text-[var(--ink-muted)]">
                {t.funnel.disclaimer}
              </p>
            </form>
          ) : null}
        </div>
      )}
    </aside>
  );
}
