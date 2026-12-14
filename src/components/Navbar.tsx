import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/services", label: t.nav.services, end: false },
    { to: "/pricing", label: t.nav.pricing, end: false },
    { to: "/contact", label: t.nav.contact, end: false },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-hairline)] bg-[color-mix(in_srgb,var(--bg-ground)_86%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-[1360px] items-center justify-between px-4 sm:px-6 md:h-[72px] lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-beige-text)]"
        >
          <img
            src="/assets/brand-mark.png"
            alt=""
            width={34}
            height={34}
            className="h-[34px] w-[34px] object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-[0.14em] text-[var(--ink-primary)] uppercase">
              KVARTER BYGG
            </span>
            <span className="font-mono-tech mt-1 text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
              {t.meta.cityRegion}
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  "relative py-2 text-[14px] font-medium tracking-[0.02em] transition-colors",
                  isActive
                    ? "text-[var(--ink-primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--accent-beige-text)] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <div
            role="group"
            aria-label={t.nav.switchLangAria}
            className="flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLocale("no")}
              aria-pressed={locale === "no"}
              className={`font-mono-tech cursor-pointer px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] transition-colors ${
                locale === "no"
                  ? "bg-[var(--accent-beige)] text-[var(--accent-beige-ink)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              NO
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`font-mono-tech cursor-pointer px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] transition-colors ${
                locale === "en"
                  ? "bg-[var(--accent-beige)] text-[var(--accent-beige-ink)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            to="/contact"
            className="group relative inline-flex items-center gap-2 border border-[var(--accent-beige-text)] bg-[var(--bg-elevated)] px-4 py-2 text-[13px] font-semibold tracking-[0.02em] text-[var(--ink-primary)] transition-all duration-150 hover:border-[var(--accent-beige)] hover:bg-[var(--accent-beige)] hover:text-[var(--accent-beige-ink)] active:scale-[0.98]"
          >
            <span>{t.nav.primaryCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <div
            role="group"
            aria-label={t.nav.switchLangAria}
            className="flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLocale("no")}
              aria-pressed={locale === "no"}
              className={`font-mono-tech cursor-pointer px-2 py-1 text-[11px] font-medium ${
                locale === "no"
                  ? "bg-[var(--accent-beige)] text-[var(--accent-beige-ink)]"
                  : "text-[var(--ink-muted)]"
              }`}
            >
              NO
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`font-mono-tech cursor-pointer px-2 py-1 text-[11px] font-medium ${
                locale === "en"
                  ? "bg-[var(--accent-beige)] text-[var(--accent-beige-ink)]"
                  : "text-[var(--ink-muted)]"
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-ground)] px-4 pt-3 pb-6 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[var(--border-hairline)]">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-3.5 text-base font-medium ${
                    isActive ? "text-[var(--accent-beige-text)]" : "text-[var(--ink-primary)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 bg-[var(--accent-beige)] px-4 py-3 text-sm font-semibold text-[var(--accent-beige-ink)]"
          >
            <span>{t.nav.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}
    </header>
  );
}
