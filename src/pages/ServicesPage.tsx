import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import type { ProjectScopeId } from "../i18n/types";
import {
  SCOPE_AREA_BOUNDS,
  calculateRenovationEstimate,
} from "../lib/estimator";
import { saveEstimateDraft } from "../lib/leads";

export function ServicesPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleEstimateScope = (scopeId: ProjectScopeId) => {
    const areaSqm = SCOPE_AREA_BOUNDS[scopeId].defaultArea;
    const est = calculateRenovationEstimate({
      scope: scopeId,
      areaSqm,
      tier: "architect",
      addons: [],
    });
    saveEstimateDraft({
      scope: scopeId,
      areaSqm,
      tier: "architect",
      addons: [],
      ...est,
    });
    navigate("/pricing#calculator");
  };

  const handleBookScope = (scopeId: ProjectScopeId) => {
    const areaSqm = SCOPE_AREA_BOUNDS[scopeId].defaultArea;
    const est = calculateRenovationEstimate({
      scope: scopeId,
      areaSqm,
      tier: "architect",
      addons: [],
    });
    saveEstimateDraft({
      scope: scopeId,
      areaSqm,
      tier: "architect",
      addons: [],
      ...est,
    });
    navigate("/contact");
  };

  return (
    <div className="pt-[64px] md:pt-[72px]">
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent-beige-text)] uppercase">
            {t.servicesPage.eyebrow}
          </p>
          <h1 className="mt-3 max-w-[18ch] text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-5xl lg:text-6xl">
            {t.servicesPage.heading}
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.servicesPage.subtext}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] divide-y divide-[var(--border-hairline)] px-4 sm:px-6 lg:px-8">
        {t.servicesPage.items.map((service, index) => {
          const reversed = index % 2 === 1;
          return (
            <article
              key={service.id}
              id={service.id}
              className="grid scroll-mt-[84px] gap-10 py-14 lg:grid-cols-12 lg:items-center lg:py-24"
            >
              <div
                className={`min-w-0 lg:col-span-6 ${
                  reversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>

              <div
                className={`min-w-0 lg:col-span-6 ${
                  reversed ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-tech border border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)] px-2.5 py-1 text-[11px] tracking-[0.08em] text-[var(--accent-beige-text)] uppercase">
                    {service.complianceTag}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {service.startingPriceLabel} · {service.typicalDuration}
                  </span>
                </div>

                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {service.fullDesc}
                </p>

                <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
                  <h3 className="font-mono-tech text-xs font-medium tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                    {t.servicesPage.deliverablesHeading}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-beige-text)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookScope(service.id)}
                    className="inline-flex cursor-pointer items-center gap-2 bg-[var(--accent-beige)] px-5 py-3 text-xs font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
                  >
                    <span>{t.servicesPage.bookInspectionCta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEstimateScope(service.id)}
                    className="cursor-pointer border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-beige-text)] hover:text-[var(--accent-beige-text)]"
                  >
                    {t.servicesPage.estimateThisCta}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-[var(--accent-beige-text)]">
                <ShieldCheck className="h-5 w-5" />
                <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                  {t.servicesPage.standardsHeading}
                </h2>
              </div>
              <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t.servicesPage.standardsBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              {t.servicesPage.standardsBadges.map((badge) => (
                <span
                  key={badge}
                  className="font-mono-tech border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
