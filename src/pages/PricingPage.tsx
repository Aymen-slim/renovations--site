import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import type { AddonId, FinishTierId, ProjectScopeId } from "../i18n/types";
import {
  SCOPE_AREA_BOUNDS,
  calculateRenovationEstimate,
  formatNokRange,
} from "../lib/estimator";
import { loadEstimateDraft, saveEstimateDraft } from "../lib/leads";

const SCOPES: ProjectScopeId[] = ["bathroom", "kitchen", "full_home", "surfaces"];
const TIERS: FinishTierId[] = ["basis", "architect", "bespoke"];
const ADDONS: AddonId[] = ["electrical", "wetroom_bvn", "custom_joinery", "structural"];

export function PricingPage() {
  const { locale, t } = useLanguage();
  const navigate = useNavigate();

  const [scope, setScope] = useState<ProjectScopeId>("full_home");
  const [tier, setTier] = useState<FinishTierId>("architect");
  const [areaSqm, setAreaSqm] = useState<number>(SCOPE_AREA_BOUNDS.full_home.defaultArea);
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    const existing = loadEstimateDraft();
    if (existing) {
      setScope(existing.scope);
      setTier(existing.tier);
      setAreaSqm(existing.areaSqm);
      setAddons(existing.addons ?? []);
    }
  }, []);

  const bounds = SCOPE_AREA_BOUNDS[scope];

  const handleScopeChange = (nextScope: ProjectScopeId) => {
    setScope(nextScope);
    setAreaSqm(SCOPE_AREA_BOUNDS[nextScope].defaultArea);
  };

  const toggleAddon = (id: AddonId) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(
    () => calculateRenovationEstimate({ scope, areaSqm, tier, addons }),
    [scope, areaSqm, tier, addons]
  );

  const handleLockEstimate = () => {
    saveEstimateDraft({
      scope,
      areaSqm,
      tier,
      addons,
      ...estimate,
    });
    navigate("/contact");
  };

  return (
    <div className="pt-[64px] md:pt-[72px]">
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent-beige-text)] uppercase">
            {t.pricingPage.eyebrow}
          </p>
          <h1 className="mt-3 max-w-[18ch] text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-5xl lg:text-6xl">
            {t.pricingPage.heading}
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.pricingPage.subtext}
          </p>
        </div>
      </section>

      {/* Specification Tiers */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {t.pricingPage.tiers.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between border p-7 ${
                item.highlighted
                  ? "border-[var(--accent-beige-text)] bg-[var(--bg-elevated)] shadow-[0_12px_32px_rgba(24,22,20,0.06)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-2xl font-semibold text-[var(--ink-primary)]">
                    {item.name}
                  </h2>
                  {item.highlighted ? (
                    <span className="font-mono-tech bg-[var(--accent-beige)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[var(--accent-beige-ink)] uppercase">
                      {locale === "no" ? "Mest valgt" : "Most chosen"}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm text-[var(--ink-secondary)]">{item.tagline}</p>
                <p className="font-mono-tech mt-5 border-y border-[var(--border-hairline)] py-3.5 text-lg font-semibold text-[var(--accent-beige-text)]">
                  {item.pricePerSqm}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {item.bestFor}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {item.included.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-beige-text)]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setTier(item.id);
                  document
                    .getElementById("calculator")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`mt-8 w-full cursor-pointer py-3 text-xs font-semibold tracking-[0.04em] transition-colors active:scale-[0.98] ${
                  item.highlighted
                    ? "bg-[var(--accent-beige)] text-[var(--accent-beige-ink)] hover:bg-[var(--accent-beige-hover)]"
                    : "border border-[var(--border-strong)] bg-[var(--bg-ground)] text-[var(--ink-primary)] hover:border-[var(--accent-beige-text)] hover:text-[var(--accent-beige-text)]"
                }`}
              >
                {locale === "no" ? `Velg ${item.name} i kalkulator` : `Configure with ${item.name}`}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Calculator */}
      <section
        id="calculator"
        className="scroll-mt-[80px] border-y border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-4xl">
              {t.pricingPage.calculator.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.pricingPage.calculator.subtext}
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-8 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-8 lg:col-span-7">
              <div>
                <p className="font-mono-tech text-xs font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase">
                  {t.pricingPage.calculator.scopeLabel}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {SCOPES.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleScopeChange(id)}
                      className={`cursor-pointer border p-3.5 text-left transition-colors ${
                        scope === id
                          ? "border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-ground)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-[var(--ink-primary)]">
                        {t.funnel.scopes[id].label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[var(--ink-muted)]">
                        {t.funnel.scopes[id].hint}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono-tech text-xs font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase">
                  {t.pricingPage.calculator.tierLabel}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {TIERS.map((tierId) => {
                    const tierMeta = t.pricingPage.tiers.find((x) => x.id === tierId);
                    return (
                      <button
                        key={tierId}
                        type="button"
                        onClick={() => setTier(tierId)}
                        className={`cursor-pointer border px-3.5 py-3 text-left transition-colors ${
                          tier === tierId
                            ? "border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-ground)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        <span className="block text-sm font-semibold text-[var(--ink-primary)]">
                          {tierMeta?.name}
                        </span>
                        <span className="font-mono-tech mt-1 block text-[11px] text-[var(--accent-beige-text)]">
                          {tierMeta?.pricePerSqm}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="calc-area"
                    className="font-mono-tech text-xs font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase"
                  >
                    {t.pricingPage.calculator.areaLabel}
                  </label>
                  <span className="font-mono-tech text-xl font-semibold text-[var(--accent-beige-text)]">
                    {areaSqm} m²
                  </span>
                </div>
                <input
                  id="calc-area"
                  type="range"
                  min={bounds.min}
                  max={bounds.max}
                  step={bounds.step}
                  value={areaSqm}
                  onChange={(e) => setAreaSqm(Number(e.target.value))}
                  className="kb-slider mt-4"
                />
                <div className="font-mono-tech mt-1.5 flex justify-between text-xs text-[var(--ink-muted)]">
                  <span>{bounds.min} m²</span>
                  <span>{bounds.max} m²</span>
                </div>
              </div>

              <div>
                <p className="font-mono-tech text-xs font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase">
                  {t.pricingPage.calculator.addonsLabel}
                </p>
                <div className="mt-3 space-y-2">
                  {ADDONS.map((addonId) => {
                    const checked = addons.includes(addonId);
                    const info = t.pricingPage.calculator.addons[addonId];
                    return (
                      <label
                        key={addonId}
                        className={`flex cursor-pointer items-center justify-between gap-3 border p-3.5 transition-colors ${
                          checked
                            ? "border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-ground)]"
                        }`}
                      >
                        <span className="flex items-center gap-3 text-sm text-[var(--ink-primary)]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addonId)}
                            className="h-4 w-4 accent-[var(--accent-beige-text)]"
                          />
                          <span>{info.label}</span>
                        </span>
                        <span className="font-mono-tech shrink-0 text-xs font-medium text-[var(--accent-beige-text)]">
                          {info.costHint}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="border border-[var(--accent-beige-text)] bg-[var(--bg-elevated)] p-6 shadow-[0_12px_32px_rgba(24,22,20,0.06)] sm:p-8 lg:sticky lg:top-[96px]">
                <p className="font-mono-tech text-xs tracking-[0.12em] text-[var(--accent-beige-text)] uppercase">
                  {t.pricingPage.calculator.resultHeading}
                </p>

                <div className="mt-5 border-b border-[var(--border-hairline)] pb-5">
                  <p className="text-xs text-[var(--ink-muted)]">
                    {t.pricingPage.calculator.rangeLabel}
                  </p>
                  <p className="font-mono-tech mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                    {formatNokRange(estimate.minNok, estimate.maxNok, locale)}
                  </p>
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-[var(--ink-muted)]">{t.pricingPage.calculator.timelineLabel}</dt>
                    <dd className="font-mono-tech font-medium text-[var(--ink-primary)]">
                      {estimate.minWeeks} - {estimate.maxWeeks} {t.funnel.weeksUnit}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[var(--ink-muted)]">
                      {locale === "no" ? "Prosjekt" : "Scope"}
                    </dt>
                    <dd className="font-medium text-[var(--ink-primary)]">
                      {t.funnel.scopes[scope].label} ({areaSqm} m²)
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[var(--ink-muted)]">
                      {locale === "no" ? "Standardnivå" : "Specification"}
                    </dt>
                    <dd className="font-medium text-[var(--ink-primary)]">
                      {t.pricingPage.tiers.find((x) => x.id === tier)?.name}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {t.pricingPage.calculator.vatNote}
                </p>

                <button
                  type="button"
                  onClick={handleLockEstimate}
                  className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 bg-[var(--accent-beige)] px-5 py-3.5 text-sm font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
                >
                  <span>{t.pricingPage.calculator.lockEstimateCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-[960px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="text-3xl font-semibold tracking-tighter text-[var(--ink-primary)]">
          {t.pricingPage.faqHeading}
        </h2>
        <div className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {t.pricingPage.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-base font-medium text-[var(--ink-primary)]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--accent-beige-text)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <p className="pb-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {faq.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
