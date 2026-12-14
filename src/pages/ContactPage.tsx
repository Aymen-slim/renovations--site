import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Clock, Copy, Mail, MapPin, Phone, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import type { ProjectScopeId } from "../i18n/types";
import { formatNokRange } from "../lib/estimator";
import {
  clearEstimateDraft,
  generateLeadReference,
  loadEstimateDraft,
  storeLeadSubmission,
} from "../lib/leads";
import type { EstimateDraft } from "../lib/leads";

const SCOPES: ProjectScopeId[] = ["bathroom", "kitchen", "full_home", "surfaces"];

export function ContactPage() {
  const { locale, t } = useLanguage();

  const [draft, setDraft] = useState<EstimateDraft | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [scope, setScope] = useState<ProjectScopeId>("full_home");
  const [visitWindow, setVisitWindow] = useState(0);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = loadEstimateDraft();
    if (saved) {
      setDraft(saved);
      setScope(saved.scope);
    }
  }, []);

  const handleRemoveDraft = () => {
    clearEstimateDraft();
    setDraft(null);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanArea = municipality.trim();

    if (cleanName.length < 2 || cleanArea.length < 2) {
      setError(t.contactPage.form.requiredError);
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    const phoneValid = cleanPhone.replace(/\D/g, "").length >= 8;

    if (!emailValid && !phoneValid) {
      setError(t.contactPage.form.emailOrPhoneError);
      return;
    }

    setError(null);
    const ref = generateLeadReference();
    storeLeadSubmission({
      reference: ref,
      createdAt: new Date().toISOString(),
      source: "contact_page",
      name: cleanName,
      email: emailValid ? cleanEmail : undefined,
      phone: phoneValid ? cleanPhone : undefined,
      municipality: cleanArea,
      visitWindow: t.contactPage.form.visitWindows[visitWindow],
      notes: notes.trim() || undefined,
      estimate: draft ?? undefined,
    });
    setSubmittedRef(ref);
  };

  const handleCopySummary = async () => {
    if (!submittedRef) return;
    const summaryLines = [
      `Kvarter Bygg AS | ${submittedRef}`,
      `Name: ${name}`,
      `Area: ${municipality}`,
      `Scope: ${t.funnel.scopes[scope].label}`,
      `Preferred window: ${t.contactPage.form.visitWindows[visitWindow]}`,
      draft
        ? `Estimate: ${formatNokRange(draft.minNok, draft.maxNok, locale)} (${draft.areaSqm} m²)`
        : "",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(summaryLines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted context.
    }
  };

  return (
    <div className="pt-[64px] md:pt-[72px]">
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent-beige-text)] uppercase">
            {t.contactPage.eyebrow}
          </p>
          <h1 className="mt-3 max-w-[18ch] text-3xl font-semibold tracking-tighter text-[var(--ink-primary)] sm:text-5xl lg:text-6xl">
            {t.contactPage.heading}
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.contactPage.subtext}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left column: Direct contact + service area */}
          <div className="min-w-0 space-y-8 lg:col-span-5">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <h2 className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[var(--accent-beige-text)] uppercase">
                {t.contactPage.directTitle}
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-[var(--ink-secondary)]">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-beige-text)]" />
                  <a
                    href={`tel:${t.meta.phone.replace(/\s+/g, "")}`}
                    className="font-mono-tech text-[var(--ink-primary)] hover:text-[var(--accent-beige-text)]"
                  >
                    {t.meta.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-beige-text)]" />
                  <a
                    href={`mailto:${t.meta.email}`}
                    className="text-[var(--ink-primary)] hover:text-[var(--accent-beige-text)]"
                  >
                    {t.meta.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-beige-text)]" />
                  <span>{t.meta.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-beige-text)]" />
                  <div>
                    <p className="text-[var(--ink-primary)]">{t.contactPage.responseSla}</p>
                    <p className="font-mono-tech mt-0.5 text-xs text-[var(--ink-muted)]">
                      {t.meta.hours}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <h2 className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                {t.contactPage.serviceAreaTitle}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.contactPage.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="font-mono-tech border border-[var(--border-strong)] bg-[var(--bg-ground)] px-3 py-1.5 text-xs text-[var(--ink-primary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Site visit booking form */}
          <div className="min-w-0 lg:col-span-7">
            {draft ? (
              <div className="mb-6 flex items-start justify-between gap-4 border border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)] p-4">
                <div>
                  <p className="font-mono-tech text-[11px] font-medium tracking-[0.08em] text-[var(--accent-beige-text)] uppercase">
                    {t.contactPage.attachedEstimateTitle}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                    {t.funnel.scopes[draft.scope].label} ({draft.areaSqm} m²) ·{" "}
                    <span className="font-mono-tech text-[var(--accent-beige-text)]">
                      {formatNokRange(draft.minNok, draft.maxNok, locale)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveDraft}
                  aria-label={t.contactPage.clearEstimate}
                  className="cursor-pointer p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : null}

            {submittedRef ? (
              <div className="border border-[var(--accent-beige-text)] bg-[var(--bg-elevated)] p-8">
                <div className="flex items-center gap-3 text-[var(--accent-beige-text)]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <h2 className="text-2xl font-semibold text-[var(--ink-primary)]">
                    {t.contactPage.form.successTitle}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t.contactPage.form.successBody}
                </p>

                <div className="mt-6 border border-[var(--border-hairline)] bg-[var(--bg-ground)] p-4">
                  <p className="font-mono-tech text-xs text-[var(--ink-muted)] uppercase">
                    {t.contactPage.form.referenceLabel}
                  </p>
                  <p className="font-mono-tech mt-1 text-lg font-semibold text-[var(--accent-beige-text)]">
                    {submittedRef}
                  </p>
                  <p className="mt-2 text-xs text-[var(--ink-secondary)]">
                    {name} · {municipality} · {t.funnel.scopes[scope].label}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex cursor-pointer items-center gap-2 border border-[var(--border-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-beige-text)] hover:text-[var(--accent-beige-text)]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>
                      {copied
                        ? t.contactPage.form.copiedSummary
                        : t.contactPage.form.copySummary}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setNotes("");
                    }}
                    className="cursor-pointer px-3 py-2.5 text-xs text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                  >
                    {t.contactPage.form.newRequest}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {t.contactPage.form.nameLabel} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contactPage.form.namePlaceholder}
                      className="mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-ground)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-beige-text)] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-municipality"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {t.contactPage.form.municipalityLabel} *
                    </label>
                    <input
                      id="contact-municipality"
                      type="text"
                      value={municipality}
                      onChange={(e) => setMunicipality(e.target.value)}
                      placeholder={t.contactPage.form.municipalityPlaceholder}
                      className="mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-ground)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-beige-text)] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {t.contactPage.form.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.contactPage.form.phonePlaceholder}
                      className="mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-ground)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-beige-text)] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {t.contactPage.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contactPage.form.emailPlaceholder}
                      className="mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-ground)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-beige-text)] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                    {t.contactPage.form.scopeLabel}
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {SCOPES.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setScope(id)}
                        className={`cursor-pointer border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                          scope === id
                            ? "border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-ground)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {t.funnel.scopes[id].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                    {t.contactPage.form.visitWindowLabel}
                  </span>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    {t.contactPage.form.visitWindows.map((win, idx) => (
                      <button
                        key={win}
                        type="button"
                        onClick={() => setVisitWindow(idx)}
                        className={`cursor-pointer border px-3 py-2 text-center text-xs font-medium transition-colors ${
                          visitWindow === idx
                            ? "border-[var(--accent-beige-text)] bg-[var(--accent-beige-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-ground)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {win}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    {t.contactPage.form.notesLabel}
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.contactPage.form.notesPlaceholder}
                    className="mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-ground)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-beige-text)] focus:outline-none sm:text-sm"
                  />
                </div>

                {error ? (
                  <p role="alert" className="text-xs text-[var(--danger-rose)]">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="w-full cursor-pointer bg-[var(--accent-beige)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
                >
                  {t.contactPage.form.submitCta}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
