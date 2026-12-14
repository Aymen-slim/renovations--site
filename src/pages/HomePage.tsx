import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { ScrollScrubHero } from "../components/ScrollScrubHero";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";

export function HomePage() {
  const { locale, t } = useLanguage();
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);

  const activeBeforeAfter =
    t.beforeAfter.projects[selectedProjectIdx] ?? t.beforeAfter.projects[0];

  const specLabels =
    locale === "no"
      ? { area: "Areal", duration: "Byggetid", budget: "Fastpris" }
      : { area: "Area", duration: "Duration", budget: "Fixed Price" };

  return (
    <div>
      {/* 1. Scroll-scrubbed Happy Wan Hero + Embedded 3-Step Quick Funnel */}
      <ScrollScrubHero />

      {/* 2. Norwegian Standards Spec Rail */}
      <section className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--border-hairline)]">
            {t.trustStrip.items.map((item) => (
              <div key={item.label} className="flex items-start gap-3 lg:px-6 lg:first:pl-0">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-beige-text)]" />
                <div>
                  <h2 className="font-mono-tech text-xs font-semibold tracking-[0.08em] text-[var(--ink-primary)] uppercase">
                    {item.label}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Before / After Transformation Showcase */}
      <section className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent-beige-text)] uppercase">
            {t.beforeAfter.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
            {t.beforeAfter.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.beforeAfter.subtext}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {t.beforeAfter.projects.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setSelectedProjectIdx(idx)}
              aria-pressed={selectedProjectIdx === idx}
              className={`cursor-pointer border px-4 py-2 text-xs font-medium transition-colors ${
                selectedProjectIdx === idx
                  ? "border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)] text-[var(--ink-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {proj.location} · {proj.title}
            </button>
          ))}
        </div>

        <div className="mt-8">
          <BeforeAfterSlider
            key={activeBeforeAfter.id}
            project={activeBeforeAfter}
            beforeLabel={t.beforeAfter.beforeLabel}
            afterLabel={t.beforeAfter.afterLabel}
            dragHint={t.beforeAfter.dragHint}
            specLabels={specLabels}
          />
        </div>
      </section>

      {/* 4. Asymmetric Services Architectural Grid */}
      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
              {t.homeServices.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.homeServices.subtext}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {t.servicesPage.items.map((service, idx) => {
              const wide = idx === 0 || idx === 3;
              return (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className={`group flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)] transition-colors hover:border-[var(--accent-beige-text)] ${
                    wide ? "md:col-span-7" : "md:col-span-5"
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface)]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[var(--accent-beige-text)] uppercase">
                          {service.complianceTag}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {service.startingPriceLabel}
                        </span>
                      </div>
                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {service.shortDesc}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                      <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                        {service.typicalDuration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-beige-text)]">
                        <span>{t.homeServices.exploreLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-beige-text)] hover:text-[var(--ink-primary)]"
            >
              <span>{t.homeServices.viewAllLink}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 4-Phase Turnkey Process Rail */}
      <section className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent-beige-text)] uppercase">
            {t.process.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
            {t.process.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.process.subtext}
          </p>
        </div>

        <ol className="mt-12 grid gap-6 border-t border-[var(--border-hairline)] pt-8 md:grid-cols-4">
          {t.process.steps.map((step) => (
            <li key={step.code} className="flex flex-col">
              <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-3">
                <span className="font-mono-tech text-2xl font-semibold text-[var(--accent-beige-text)]">
                  {step.code}
                </span>
                <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  {step.duration}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--ink-primary)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. Transparent NOK Benchmark Table + Testimonials */}
      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-4xl">
                {t.homePricing.heading}
              </h2>
              <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.homePricing.subtext}
              </p>

              {/* Mobile stacked spec cards — zero horizontal table scrolling on phones */}
              <div className="mt-8 space-y-3 sm:hidden">
                {t.homePricing.rows.map((row) => (
                  <div
                    key={row.scope}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4"
                  >
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {row.scope}
                    </p>
                    <p className="font-mono-tech mt-1.5 text-sm font-semibold text-[var(--accent-beige-text)]">
                      {row.priceBand}
                    </p>
                    <div className="font-mono-tech mt-2 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-xs text-[var(--ink-muted)]">
                      <span>{row.typicalSize}</span>
                      <span>{row.timeline}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tablet & desktop table */}
              <div className="mt-8 hidden overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-elevated)] sm:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] text-[11px] text-[var(--ink-muted)] uppercase">
                      <th className="font-mono-tech px-4 py-3 font-medium">
                        {locale === "no" ? "Prosjekttype" : "Scope"}
                      </th>
                      <th className="font-mono-tech px-4 py-3 font-medium">
                        {locale === "no" ? "Typisk størrelse" : "Typical size"}
                      </th>
                      <th className="font-mono-tech px-4 py-3 font-medium">
                        {locale === "no" ? "Fastprisintervall" : "Fixed-price range"}
                      </th>
                      <th className="font-mono-tech px-4 py-3 font-medium">
                        {locale === "no" ? "Tid" : "Timeline"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {t.homePricing.rows.map((row) => (
                      <tr
                        key={row.scope}
                        className="transition-colors hover:bg-[var(--bg-ground)]"
                      >
                        <td className="px-4 py-3.5 font-medium text-[var(--ink-primary)]">
                          {row.scope}
                        </td>
                        <td className="font-mono-tech px-4 py-3.5 text-xs text-[var(--ink-muted)]">
                          {row.typicalSize}
                        </td>
                        <td className="font-mono-tech px-4 py-3.5 text-xs font-semibold text-[var(--accent-beige-text)]">
                          {row.priceBand}
                        </td>
                        <td className="font-mono-tech px-4 py-3.5 text-xs text-[var(--ink-secondary)]">
                          {row.timeline}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6">
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-xs font-semibold tracking-[0.04em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-beige-text)] hover:text-[var(--accent-beige-text)] active:scale-[0.98]"
                >
                  <span>{t.homePricing.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:pl-10">
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
                {t.testimonials.heading}
              </h2>
              <div className="mt-6 space-y-6">
                {t.testimonials.items.map((item) => (
                  <blockquote
                    key={item.author}
                    className="border-l-2 border-[var(--accent-beige)] pl-5"
                  >
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      “{item.quote}”
                    </p>
                    <footer className="mt-3">
                      <p className="text-sm font-semibold text-[var(--ink-primary)]">
                        {item.author}
                      </p>
                      <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                        {item.project}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final Conversion Band */}
      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-ground)]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-8 border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-4xl">
                {t.finalCta.heading}
              </h2>
              <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.finalCta.body}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[var(--accent-beige)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
              >
                <span>{t.finalCta.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/pricing#calculator"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-5 py-3.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-beige-text)] hover:text-[var(--accent-beige-text)]"
              >
                <span>{t.finalCta.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
