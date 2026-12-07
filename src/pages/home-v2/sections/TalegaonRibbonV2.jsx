import React, { useEffect, useRef, useState } from 'react';
import { url } from '../../../paths';

const PHOTOS = [
  ['Energy In Motion Electric Heavy-Duty Commercial Vehicle Complex, Talegaon', 'assets/img/pune-event/DSC_2872.webp'],
  ['Lineup of EIM Electric Heavy Commercial Vehicles at Talegaon', 'assets/img/pune-event/DSC_2880.webp'],
  ['VIP Guided Tour Inside the Talegaon Manufacturing Facility', 'assets/img/pune-event/DSC04758.webp'],
  ['Lithium-Ion Battery Pack Assembly Plant Inauguration', 'assets/img/pune-event/DSC03863.webp'],
  ['Official Inauguration — CM Shri Devendra Fadnavis, Shri Sharadchandra Pawar & Dy CM Smt. Sunetra Ajit Pawar', 'assets/img/pune-event/DSC04680.webp'],
  ['Grand Inauguration Stage — Energy In Motion Talegaon Plant, Pune', 'assets/img/pune-event/DSC05568.webp'],
  ['Energy In Motion Talegaon Complex with ASHWA E-Tractor', 'assets/img/news/n-talegaon.webp'],
];

const TOP_ROW_INDICES = [0, 1, 2, 3];
const BOT_ROW_INDICES = [4, 5, 6, 0];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const out = (t) => 1 - (1 - t) ** 3;
const span = (p, a, b) => clamp((p - a) / (b - a));

export default function TalegaonRibbonV2() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const l1Ref = useRef(null);
  const l2Ref = useRef(null);
  const capRef = useRef(null);
  const glowRef = useRef(null);
  const bgPhotoRef = useRef(null);
  const bgImgRef = useRef(null);
  const sliderWrapRef = useRef(null);
  const railRef = useRef(null);
  const mobRail1Ref = useRef(null);
  const mobRail2Ref = useRef(null);
  const progBarRef = useRef(null);

  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      else if (e.key === 'ArrowRight') setActiveIdx((idx) => (idx === null ? null : (idx + 1) % PHOTOS.length));
      else if (e.key === 'ArrowLeft') setActiveIdx((idx) => (idx === null ? null : (idx - 1 + PHOTOS.length) % PHOTOS.length));
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (window.__lenis) window.__lenis.start();
    };
  }, [activeIdx !== null]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const sliderWrap = sliderWrapRef.current;
    const rail = railRef.current;
    if (!track || !stage || !sliderWrap || !rail) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let vw = stage.clientWidth || window.innerWidth;
    let vh = stage.clientHeight || window.innerHeight;
    let lastWinW = window.innerWidth;
    let isPhone = vw <= 900;
    let railW = 6000;
    let mobW1 = 1600;
    let mobW2 = 1600;
    let trackH = Math.round(vh * 3.5);

    let p = 0;
    let lastPaintedP = -1;
    let lastTs = 0;

    const measureRails = () => {
      railW = rail.scrollWidth || 6000;
      mobW1 = mobRail1Ref.current ? mobRail1Ref.current.scrollWidth : 1600;
      mobW2 = mobRail2Ref.current ? mobRail2Ref.current.scrollWidth : 1600;
      lastPaintedP = -1;
    };

    const measure = (refreshST = true) => {
      vw = stage.clientWidth || window.innerWidth;
      vh = stage.clientHeight || window.innerHeight;
      isPhone = vw <= 900;
      measureRails();
      const activeSpan = isPhone ? Math.max(mobW1, mobW2) : railW;
      const scrollDistance = isPhone
        ? Math.max(2.0 * vh, (activeSpan - vw) * 0.72 + 1.05 * vh)
        : Math.max(3.0 * vh, (railW - vw) * 0.48 + 1.55 * vh);
      trackH = Math.round(vh + scrollDistance);
      track.style.height = `${trackH}px`;
      if (refreshST && window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    };

    measure(false);
    // Ignore mobile browser URL-bar height resizes; only re-measure when width or orientation changes
    const onResize = () => {
      const curW = window.innerWidth;
      if (Math.abs(curW - lastWinW) <= 1) return;
      lastWinW = curW;
      measure(true);
    };
    const onOrientation = () => {
      setTimeout(() => {
        lastWinW = window.innerWidth;
        measure(true);
      }, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onOrientation);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measure(true));
    }

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => measureRails());
      ro.observe(rail);
      if (mobRail1Ref.current) ro.observe(mobRail1Ref.current);
      if (mobRail2Ref.current) ro.observe(mobRail2Ref.current);
    }

    let isVisible = true;
    let needsSnap = true;
    const io = new IntersectionObserver(
      (entries) => {
        const nowVis = entries[0].isIntersecting;
        if (nowVis && !isVisible) needsSnap = true;
        isVisible = nowVis;
      },
      { rootMargin: '240px 0px' }
    );
    io.observe(track);

    const render = (now) => {
      const dt = lastTs ? clamp((now - lastTs) / 1000, 0.001, 0.05) : 0.016;
      lastTs = now;

      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, trackH - vh);
      const target = reduce ? 0.38 : clamp(-rect.top / maxScroll, 0, 1);

      if (needsSnap || reduce) {
        p = target;
        needsSnap = false;
      } else {
        // Time-delta normalized smoothing: velvety on desktop, crisp & lag-free on 60–120Hz mobile touch
        const rate = isPhone ? 15 : 7.5;
        const alpha = 1 - Math.exp(-rate * dt);
        p += (target - p) * alpha;
        if (Math.abs(target - p) < 0.0001) p = target;
      }

      if (Math.abs(p - lastPaintedP) < 0.00005) return;
      lastPaintedP = p;

      // Beat 1: Opposite-sliding TALEGAON / COMPLEX + centered title gently rises, holds, then dissolves upward
      const rise = 1 - out(span(p, 0, 0.11));
      const runPx = (mix(-42, 86, ease(span(p, 0, 0.34))) / 100) * vw;
      const risePx = rise * 0.16 * vh;
      const hlAlpha = 1 - ease(span(p, 0.19, 0.29));
      const hlVis = hlAlpha > 0.002 ? 'visible' : 'hidden';

      if (l1Ref.current) {
        l1Ref.current.style.visibility = hlVis;
        if (hlAlpha > 0.002) {
          l1Ref.current.style.transform = `translate3d(${runPx.toFixed(1)}px,${risePx.toFixed(1)}px,0)`;
          l1Ref.current.style.opacity = hlAlpha.toFixed(4);
        }
      }
      if (l2Ref.current) {
        l2Ref.current.style.visibility = hlVis;
        if (hlAlpha > 0.002) {
          l2Ref.current.style.transform = `translate3d(${(-runPx).toFixed(1)}px,${risePx.toFixed(1)}px,0)`;
          l2Ref.current.style.opacity = hlAlpha.toFixed(4);
        }
      }

      const capOut = ease(span(p, 0.16, 0.27));
      const capA = 1 - capOut;
      const capScale = 1 - capOut * 0.04;
      const capLiftPx = (rise * 0.16 - capOut * 0.045) * vh;
      if (capRef.current) {
        capRef.current.style.visibility = capA > 0.002 ? 'visible' : 'hidden';
        if (capA > 0.002) {
          capRef.current.style.opacity = capA.toFixed(4);
          capRef.current.style.transform = `translate3d(-50%,calc(-50% + ${capLiftPx.toFixed(1)}px),0) scale(${capScale.toFixed(4)})`;
        }
      }

      if (glowRef.current) {
        const gA = Math.max(0, 1 - ease(span(p, 0.18, 0.32)));
        glowRef.current.style.visibility = gA > 0.002 ? 'visible' : 'hidden';
        if (gA > 0.002) glowRef.current.style.opacity = gA.toFixed(4);
      }

      // Full-bleed Talegaon factory background gently settles and fades out smoothly as the slider rises in
      if (bgPhotoRef.current) {
        const bgFade = 1 - ease(span(p, 0.19, 0.34));
        bgPhotoRef.current.style.visibility = bgFade > 0.002 ? 'visible' : 'hidden';
        if (bgFade > 0.002) {
          bgPhotoRef.current.style.opacity = bgFade.toFixed(4);
          if (bgImgRef.current) {
            const bgScale = mix(1.07, 1.0, ease(span(p, 0, 0.34)));
            bgImgRef.current.style.transform = `scale(${bgScale.toFixed(4)})`;
          }
        }
      }

      // Beat 2: Slider rises in smoothly; avoid nested scale() on mobile GPU to prevent texture flicker
      const slideIn = ease(span(p, 0.22, 0.36));
      sliderWrap.style.visibility = slideIn > 0.002 ? 'visible' : 'hidden';
      sliderWrap.style.opacity = slideIn.toFixed(4);
      if (slideIn >= 0.999) {
        sliderWrap.style.transform = 'none';
      } else if (isPhone) {
        const slideY = (1 - slideIn) * 44;
        sliderWrap.style.transform = `translate3d(0,${slideY.toFixed(1)}px,0)`;
      } else {
        const slideY = (1 - slideIn) * 68;
        const slideScale = 0.94 + slideIn * 0.06;
        sliderWrap.style.transform = `translate3d(0,${slideY.toFixed(1)}px,0) scale(${slideScale.toFixed(4)})`;
      }
      sliderWrap.style.pointerEvents = slideIn > 0.4 ? 'auto' : 'none';

      // Beat 3: Soft ease-in / ease-out horizontal glide across all photos
      const rawSlide = span(p, 0.36, 0.97);
      const slideProgress = rawSlide < 0.08
        ? (rawSlide * rawSlide) / 0.16
        : rawSlide > 0.92
          ? 1 - ((1 - rawSlide) * (1 - rawSlide)) / 0.16
          : (rawSlide - 0.04) / 0.92;
      const sp = clamp(slideProgress, 0, 1);

      if (isPhone) {
        if (mobRail1Ref.current) {
          const s1 = Math.max(0, mobW1 - vw);
          mobRail1Ref.current.style.transform = `translate3d(${(-sp * s1).toFixed(1)}px,0,0)`;
        }
        if (mobRail2Ref.current) {
          const s2 = Math.max(0, mobW2 - vw);
          mobRail2Ref.current.style.transform = `translate3d(${(-(1 - sp) * s2).toFixed(1)}px,0,0)`;
        }
        if (progBarRef.current) {
          progBarRef.current.style.transform = `scaleX(${clamp(sp, 0.06, 1).toFixed(4)})`;
        }
      } else {
        const maxShift = Math.max(0, railW - vw);
        rail.style.transform = `translate3d(${(-sp * maxShift).toFixed(1)}px,0,0)`;
      }
    };

    let rafId = 0;
    const loop = (now) => {
      if (isVisible) render(now);
      else lastTs = 0;
      rafId = requestAnimationFrame(loop);
    };
    render(performance.now());
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientation);
    };
  }, []);

  const activePhoto = activeIdx !== null ? PHOTOS[activeIdx] : null;

  return (
    <>
      <section
        className="v2-ribbon v2-slider-sec"
        id="talegaon-complex"
        aria-labelledby="talegaon-ribbon-h"
        ref={trackRef}
      >
        <div className="v2-ribbon__stage" ref={stageRef}>
          <div className="v2-ribbon__intro">
            {/* Full-bleed Talegaon factory exterior background behind the intro title & sliding display words */}
            <div className="v2-ribbon__bg-photo" ref={bgPhotoRef} aria-hidden="true">
              <img ref={bgImgRef} src={url('assets/img/pune-event/DSC_2872.webp')} alt="" loading="eager" decoding="async" />
            </div>

            {/* Opposite-sliding background display words */}
            <div className="v2-ribbon__bg-title" aria-hidden="true">
              <div className="v2-ribbon__hl v2-ribbon__hl--1" ref={l1Ref}>
                <span>TALEGAON</span>
              </div>
              <div className="v2-ribbon__hl v2-ribbon__hl--2" ref={l2Ref}>
                <span>COMPLEX</span>
              </div>
            </div>

            {/* Clean entry title (fades out cleanly before full-width slides appear) */}
            <div className="v2-ribbon__cap" ref={capRef}>
              <span className="v2-ribbon__kicker">14 October 2026 · Talegaon, Pune</span>
              <h2 className="v2-ribbon__title" id="talegaon-ribbon-h">
                Energy in Motion Ltd Opens Electric Heavy-Duty Commercial Vehicle Complex at Talegaon, Pune
              </h2>
            </div>

            <div className="v2-ribbon__glow" ref={glowRef} aria-hidden="true" />
          </div>

          {/* Full-width horizontal photo slider (true 3:2 aspect ratio + mandatory EIM 27.5° diagonal cut) */}
          <div className="v2-slider-wrap" ref={sliderWrapRef}>
            {/* Desktop single full-width rail (100% unchanged) */}
            <div className="v2-slider-rail v2-slider-rail--desk" ref={railRef}>
              {PHOTOS.map(([caption, src], i) => (
                <button
                  key={i}
                  type="button"
                  className="v2-slide-card"
                  onClick={() => setActiveIdx(i)}
                  aria-label={`View photo: ${caption}`}
                >
                  <img className="v2-slide-fg" src={url(src)} alt={caption} loading="eager" decoding="async" />
                </button>
              ))}
            </div>

            {/* Mobile two-row opposite-gliding 3:2 filmstrip (zero cropping, zero blur bars, zero empty void) */}
            <div className="v2-mob-rows">
              <div className="v2-mob-rail" ref={mobRail1Ref}>
                {TOP_ROW_INDICES.map((photoIdx, i) => {
                  const [caption, src] = PHOTOS[photoIdx];
                  return (
                    <button
                      key={`top-${i}`}
                      type="button"
                      className="v2-mob-card"
                      onClick={() => setActiveIdx(photoIdx)}
                      aria-label={`View photo: ${caption}`}
                    >
                      <img src={url(src)} alt={caption} loading="eager" decoding="async" />
                    </button>
                  );
                })}
              </div>
              <div className="v2-mob-rail" ref={mobRail2Ref}>
                {BOT_ROW_INDICES.map((photoIdx, i) => {
                  const [caption, src] = PHOTOS[photoIdx];
                  return (
                    <button
                      key={`bot-${i}`}
                      type="button"
                      className="v2-mob-card"
                      onClick={() => setActiveIdx(photoIdx)}
                      aria-label={`View photo: ${caption}`}
                    >
                      <img src={url(src)} alt={caption} loading="eager" decoding="async" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile-only subtle scroll progress line */}
            <div className="v2-slider-mob-prog" aria-hidden="true">
              <span className="v2-slider-mob-track"><i ref={progBarRef} /></span>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Popup on Photo Click */}
      {activePhoto && (
        <div
          className="v2-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto[0]}
          onClick={() => setActiveIdx(null)}
        >
          <div className="v2-lightbox__in" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="v2-lightbox__close"
              onClick={() => setActiveIdx(null)}
              aria-label="Close photo"
            >
              ×
            </button>

            <button
              type="button"
              className="v2-lightbox__nav v2-lightbox__nav--prev"
              onClick={() => setActiveIdx((activeIdx - 1 + PHOTOS.length) % PHOTOS.length)}
              aria-label="Previous photo"
            >
              <svg style={{ transform: 'scaleX(-1)' }}><use href="#arrow" /></svg>
            </button>

            <figure className="v2-lightbox__fig">
              <img src={url(activePhoto[1])} alt={activePhoto[0]} />
              <figcaption className="v2-lightbox__cap">
                <p>{activePhoto[0]}</p>
              </figcaption>
            </figure>

            <button
              type="button"
              className="v2-lightbox__nav v2-lightbox__nav--next"
              onClick={() => setActiveIdx((activeIdx + 1) % PHOTOS.length)}
              aria-label="Next photo"
            >
              <svg><use href="#arrow" /></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
