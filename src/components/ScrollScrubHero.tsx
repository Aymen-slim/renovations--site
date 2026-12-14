import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { HeaderQuickFunnel } from "./HeaderQuickFunnel";
import "./ScrollScrubHero.css";

const DESKTOP_CLIP = "/media/hero-scrub-desktop.mp4";
const MOBILE_CLIP = "/media/hero-scrub-mobile.mp4";
const DESKTOP_POSTER = "/media/hero-poster-desktop.jpg";
const MOBILE_POSTER = "/media/hero-poster-mobile.jpg";
const REDUCED_MOTION_POSTER = "/media/hero-final-desktop.jpg";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function ScrollScrubHero() {
  const { locale, t } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const beats = t.hero.beats;
  const currentBeat = beats[activeBeat] ?? beats[0];

  const scrollToMobileFunnel = () => {
    document
      .getElementById("mobile-quick-funnel")
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const jumpToBeat = (index: number) => {
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const pageY = window.scrollY || window.pageYOffset;
    const top = rect.top + pageY;
    const scrollable = Math.max(root.offsetHeight - window.innerHeight, 1);
    const targetProgress = beats.length > 1 ? index / (beats.length - 1) : 0;
    window.scrollTo({
      top: top + scrollable * targetProgress,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;
    if (!root || !media) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReducedMotion(reduceMotion);
    if (reduceMotion) {
      return;
    }

    const coarsePointer = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const smallViewport = window.matchMedia("(max-width: 1023px)");
    const isMobile = () => coarsePointer || smallViewport.matches;
    const sourceFor = () => (isMobile() ? MOBILE_CLIP : DESKTOP_CLIP);

    let destroyed = false;
    let dirty = true;
    let frame = 0;
    let rootTop = 0;
    let scrollable = 1;
    let layoutWidth = window.innerWidth;
    let current = 0;
    let target = 0;
    let userReady = false;
    let loadedSource: string | undefined;
    let videoEl: HTMLVideoElement | undefined;
    let objectUrl: string | undefined;
    let abortCtrl: AbortController | undefined;
    let ready = false;
    let loading = false;
    let failed = false;
    let lastBeatIndex = 0;

    const unloadVideo = () => {
      abortCtrl?.abort();
      videoEl?.remove();
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
      abortCtrl = undefined;
      videoEl = undefined;
      objectUrl = undefined;
      loadedSource = undefined;
      ready = false;
      loading = false;
      failed = false;
      delete media.dataset.videoPainted;
    };

    const primeVideo = async (video?: HTMLVideoElement) => {
      if (!video || !isMobile()) return;
      try {
        await video.play();
        video.pause();
      } catch {
        // Poster remains visible until gesture or seek completes.
      }
    };

    const loadVideo = async () => {
      const source = sourceFor();
      if (destroyed || loading || ready || failed) return;

      loading = true;
      loadedSource = source;
      abortCtrl = new AbortController();
      const ctrl = abortCtrl;

      try {
        const response = await fetch(source, { signal: ctrl.signal });
        if (!response.ok) {
          throw new Error(`Hero clip failed: ${response.status}`);
        }
        const blob = await response.blob();
        if (destroyed || ctrl.signal.aborted || loadedSource !== source) {
          return;
        }

        const url = URL.createObjectURL(blob);
        const video = document.createElement("video");
        video.className = "scrub-hero__video";
        video.muted = true;
        video.playsInline = true;
        video.preload = "auto";
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.src = url;

        video.addEventListener(
          "loadedmetadata",
          () => {
            if (videoEl !== video || loadedSource !== source) return;
            ready = true;
            loading = false;
            dirty = true;
          },
          { once: true }
        );

        video.addEventListener(
          "loadeddata",
          () => {
            if (videoEl === video && loadedSource === source) {
              if (userReady) {
                void primeVideo(video);
              }
              if (video.currentTime === 0 && target === 0) {
                try {
                  video.currentTime = 0.001;
                } catch {
                  // Ignore if browser delays initial seek before gesture.
                }
              }
            }
          },
          { once: true }
        );

        video.addEventListener(
          "seeked",
          () => {
            if (videoEl === video && loadedSource === source) {
              media.dataset.videoPainted = "true";
            }
          },
          { once: true }
        );

        video.addEventListener(
          "error",
          () => {
            if (videoEl !== video) return;
            unloadVideo();
            failed = true;
          },
          { once: true }
        );

        media.append(video);
        objectUrl = url;
        videoEl = video;
      } catch (err) {
        if (
          ctrl.signal.aborted ||
          (err instanceof Error && err.name === "AbortError")
        ) {
          return;
        }
        loading = false;
        failed = true;
      }
    };

    const layout = () => {
      const pageY = window.scrollY || window.pageYOffset;
      rootTop = root.getBoundingClientRect().top + pageY;
      scrollable = Math.max(root.offsetHeight - window.innerHeight, 1);
      layoutWidth = window.innerWidth;

      if (loadedSource && loadedSource !== sourceFor()) {
        unloadVideo();
        void loadVideo();
      }
      dirty = true;
    };

    const readScroll = () => {
      const pageY = window.scrollY || window.pageYOffset;
      const progress = clamp((pageY - rootTop) / scrollable, 0, 1);
      target = progress;
      root.style.setProperty("--hero-progress", String(progress));

      const beatIdx = Math.min(
        beats.length - 1,
        Math.floor(progress * beats.length)
      );
      if (beatIdx !== lastBeatIndex) {
        lastBeatIndex = beatIdx;
        setActiveBeat(beatIdx);
      }
    };

    const updateVideo = () => {
      if (!videoEl || !ready || videoEl.seeking) {
        return;
      }
      const mobile = isMobile();
      const smoothing = mobile ? 0.26 : 0.2;
      current += (target - current) * smoothing;
      const duration = videoEl.duration || 1;
      const targetTime = clamp(current, 0, 0.996) * duration;
      const epsilon = mobile ? 0.032 : 0.01;
      if (Math.abs(videoEl.currentTime - targetTime) > epsilon) {
        try {
          videoEl.currentTime = targetTime;
        } catch {
          // Keep last painted frame while decoder catches up.
        }
      }
    };

    const tick = () => {
      if (destroyed) return;
      if (dirty) {
        dirty = false;
        readScroll();
      }
      updateVideo();
      frame = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      dirty = true;
    };

    const onResize = () => {
      if (coarsePointer && window.innerWidth === layoutWidth) {
        return;
      }
      layout();
    };

    const onFirstGesture = () => {
      if (userReady) return;
      userReady = true;
      void primeVideo(videoEl);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", layout);
    window.addEventListener("pointerdown", onFirstGesture, {
      once: true,
      passive: true,
    });
    window.addEventListener("touchstart", onFirstGesture, {
      once: true,
      passive: true,
    });

    layout();
    void loadVideo();
    frame = window.requestAnimationFrame(tick);

    return () => {
      destroyed = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", layout);
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("touchstart", onFirstGesture);
      root.style.removeProperty("--hero-progress");
      unloadVideo();
    };
  }, [beats.length]);

  return (
    <>
      <section
        ref={rootRef}
        aria-label={t.hero.scrollProgressLabel}
        className="scrub-hero"
      >
        <div className="scrub-hero__stage">
          <div ref={mediaRef} aria-hidden="true" className="scrub-hero__media">
            <picture className="scrub-hero__picture">
              {!prefersReducedMotion ? (
                <source
                  media="(hover: none) and (pointer: coarse), (max-width: 1023px)"
                  srcSet={MOBILE_POSTER}
                />
              ) : null}
              <img
                src={prefersReducedMotion ? REDUCED_MOTION_POSTER : DESKTOP_POSTER}
                alt=""
                className="scrub-hero__poster"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>

          <div aria-hidden="true" className="scrub-hero__scrim" />

          <div aria-hidden="true" className="scrub-hero__progress-rail">
            <span className="scrub-hero__progress-bar" />
          </div>

          <div className="scrub-hero__content mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            {/* Mobile & tablet compact top chapter bar — fits 3-across with zero horizontal scroll */}
            <div className="w-full lg:hidden">
              <nav
                aria-label={t.hero.scrollProgressLabel}
                className="grid w-full grid-cols-3 gap-1.5"
              >
                {beats.map((beat, index) => (
                  <button
                    key={beat.id}
                    type="button"
                    onClick={() => jumpToBeat(index)}
                    aria-current={activeBeat === index ? "step" : undefined}
                    className={`font-mono-tech min-w-0 truncate cursor-pointer border px-2 py-1.5 text-center text-[10px] tracking-[0.06em] uppercase backdrop-blur-xs transition-colors ${
                      activeBeat === index
                        ? "border-[var(--accent-beige)] bg-[var(--accent-beige)] font-semibold text-[var(--accent-beige-ink)]"
                        : "border-[rgba(247,244,239,0.28)] bg-[rgba(16,15,14,0.42)] text-[#F7F4EF]"
                    }`}
                  >
                    {beat.navLabel}
                  </button>
                ))}
              </nav>
            </div>

            {/* Desktop layout: unboxed text left, open center gap, embedded funnel right */}
            <div className="hidden flex-1 items-center gap-6 lg:grid lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#DFCBB0] uppercase [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]">
                  {t.hero.eyebrow}
                </p>

                <h1 className="mt-3 max-w-[15ch] text-4xl font-semibold tracking-tighter text-[#F7F4EF] leading-[1.03] sm:text-5xl xl:text-[54px] [text-shadow:0_2px_18px_rgba(0,0,0,0.45)]">
                  {currentBeat.title}
                </h1>

                <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#EBE6DE] [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]">
                  {currentBeat.body}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {currentBeat.specs.map((spec) => (
                    <li
                      key={spec}
                      className="font-mono-tech border border-[rgba(247,244,239,0.28)] bg-[rgba(24,22,20,0.34)] px-3 py-1.5 text-[11px] text-[#F7F4EF] backdrop-blur-xs"
                    >
                      {spec}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to="/services"
                    className="group inline-flex items-center gap-2 bg-[var(--accent-beige)] px-5 py-3 text-sm font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
                  >
                    <span>{t.hero.secondaryLink}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center border border-[rgba(247,244,239,0.45)] bg-[rgba(24,22,20,0.3)] px-5 py-3 text-sm font-medium text-[#F7F4EF] backdrop-blur-xs transition-colors hover:border-[var(--accent-beige)] hover:text-[var(--accent-beige)]"
                  >
                    <span>{t.nav.primaryCta}</span>
                  </Link>
                </div>
              </div>

              <div className="hidden lg:col-span-1 lg:block" aria-hidden="true" />

              <div className="lg:col-span-5">
                <HeaderQuickFunnel />
              </div>
            </div>

            {/* Mobile & tablet bottom overlay dock — fixed min-height prevents jumps between beats */}
            <div className="mt-auto flex flex-col justify-end lg:hidden">
              <div className="min-h-[132px] sm:min-h-[144px]">
                <p className="font-mono-tech text-[10px] font-medium tracking-[0.14em] text-[#DFCBB0] uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]">
                  {t.hero.eyebrow}
                </p>

                <h1 className="mt-2 max-w-[18ch] text-[26px] font-semibold tracking-tighter text-[#F7F4EF] leading-[1.08] sm:text-4xl [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]">
                  {currentBeat.title}
                </h1>

                <p className="mt-2 line-clamp-2 max-w-[44ch] text-[13px] leading-relaxed text-[#EBE6DE] sm:text-sm [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]">
                  {currentBeat.body}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={scrollToMobileFunnel}
                  className="inline-flex cursor-pointer items-center gap-1.5 bg-[var(--accent-beige)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-beige-ink)] transition-colors hover:bg-[var(--accent-beige-hover)] active:scale-[0.98]"
                >
                  <span>{locale === "no" ? "Prisestimat på 60 sek" : "60-sec Estimate"}</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 border border-[rgba(247,244,239,0.45)] bg-[rgba(16,15,14,0.38)] px-4 py-2.5 text-xs font-medium text-[#F7F4EF] backdrop-blur-xs"
                >
                  <span>{t.hero.secondaryLink}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Desktop bottom chapter rail */}
            <div className="mt-6 hidden items-center justify-between border-t border-[rgba(247,244,239,0.2)] pt-4 lg:flex">
              <nav aria-label={t.hero.scrollProgressLabel} className="flex items-center gap-6">
                {beats.map((beat, index) => (
                  <button
                    key={beat.id}
                    type="button"
                    onClick={() => jumpToBeat(index)}
                    aria-current={activeBeat === index ? "step" : undefined}
                    className={`font-mono-tech cursor-pointer text-xs tracking-[0.08em] uppercase transition-colors ${
                      activeBeat === index
                        ? "text-[#DFCBB0] underline decoration-2 underline-offset-8"
                        : "text-[rgba(247,244,239,0.72)] hover:text-[#F7F4EF]"
                    }`}
                  >
                    {beat.navLabel}
                  </button>
                ))}
              </nav>

              <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[rgba(247,244,239,0.75)] uppercase">
                {t.meta.phone} · {t.meta.cityRegion}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile & tablet Quick Estimate Funnel placed cleanly right below the sticky video stage */}
      <div
        id="mobile-quick-funnel"
        className="scroll-mt-[72px] border-t border-[var(--border-hairline)] bg-[var(--bg-ground)] px-4 py-8 sm:px-6 lg:hidden"
      >
        <div className="mx-auto max-w-xl">
          <HeaderQuickFunnel />
        </div>
      </div>
    </>
  );
}
