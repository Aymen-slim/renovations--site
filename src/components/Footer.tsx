import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export function Footer() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-ground)]">
      <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/brand-mark.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="text-[15px] font-semibold tracking-[0.14em] text-[var(--ink-primary)] uppercase">
                {t.meta.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[var(--ink-muted)]">
              {t.footer.tagline}
            </p>
            <p className="font-mono-tech mt-4 text-xs text-[var(--ink-muted)]">
              {t.meta.orgNumber}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[var(--ink-secondary)] hover:text-[var(--accent-beige-text)]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[var(--ink-secondary)] hover:text-[var(--accent-beige-text)]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-[var(--ink-secondary)] hover:text-[var(--accent-beige-text)]">
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[var(--ink-secondary)] hover:text-[var(--accent-beige-text)]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ink-secondary)]">
              <li>{t.meta.address}</li>
              <li>
                <a href={`tel:${t.meta.phone.replace(/\s+/g, "")}`} className="hover:text-[var(--accent-beige-text)]">
                  {t.meta.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${t.meta.email}`} className="hover:text-[var(--accent-beige-text)]">
                  {t.meta.email}
                </a>
              </li>
              <li className="font-mono-tech text-xs text-[var(--ink-muted)]">{t.meta.hours}</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase">
              {t.footer.credentialsTitle}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ink-secondary)]">
              {t.footer.credentials.map((cred) => (
                <li key={cred} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-beige-text)]"
                  />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--ink-muted)]">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <div className="flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setLocale("no")}
              className={`font-mono-tech cursor-pointer transition-colors ${
                locale === "no" ? "text-[var(--accent-beige-text)] underline underline-offset-4" : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              Norsk (Bokmål)
            </button>
            <span className="text-[var(--border-strong)]">/</span>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`font-mono-tech cursor-pointer transition-colors ${
                locale === "en" ? "text-[var(--accent-beige-text)] underline underline-offset-4" : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
