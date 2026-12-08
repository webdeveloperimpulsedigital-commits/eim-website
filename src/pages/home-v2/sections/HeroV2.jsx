import React, { useEffect, useRef, useState } from 'react';
import { url } from '../../../paths';

export default function HeroV2() {
  const pinRef = useRef(null);
  const svgRef = useRef(null);
  const maskRef = useRef(null);
  const maskBgRef = useRef(null);
  const maskCoverRef = useRef(null);
  const glyphRef = useRef(null);
  const videoRef = useRef(null);
  const scrollBtnRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.load();
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [isMobile]);

  useEffect(() => {
    document.documentElement.classList.remove('is-pre');

    const pin = pinRef.current;
    const svg = svgRef.current;
    const mask = maskRef.current;
    const maskBg = maskBgRef.current;
    const cover = maskCoverRef.current;
    const glyph = glyphRef.current;
    if (!pin || !svg || !glyph) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const map = (v, a, b, c, e) => c + (e - c) * clamp((v - a) / (b - a), 0, 1);

    const G = { p: 0, vw: 0, vh: 0, k: 1, gx: 0, gy: 0, ox: 0, oy: 0, K: 10 };

    const set = (p) => {
      G.p = p;
      const z = map(p, 0, 0.72, 0, 1);
      const s = 1 + (G.K - 1) * Math.pow(z, 2.4);
      glyph.setAttribute(
        'transform',
        `translate(${G.ox} ${G.oy}) scale(${s}) translate(${-G.ox} ${-G.oy}) translate(${G.gx} ${G.gy}) scale(${G.k})`
      );
      svg.style.opacity = p > 0.76 ? '0' : '1';
      if (scrollBtnRef.current) {
        scrollBtnRef.current.classList.toggle('is-hidden', p > 0.04);
      }
    };

    const layout = () => {
      const vw = pin.clientWidth || window.innerWidth;
      const vh = pin.clientHeight || window.innerHeight;
      const mob = vw < 760;
      const top = mob ? 80 : 100;
      const gut = mob ? 16 : Math.max(24, Math.min(56, vw * 0.04));

      svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
      [mask, maskBg, cover].forEach((el) => {
        if (!el) return;
        el.setAttribute('x', '0');
        el.setAttribute('y', '0');
        el.setAttribute('width', String(vw));
        el.setAttribute('height', String(vh));
      });

      const gw = Math.min(vw - gut * 2, ((vh - top - 60) * 141) / 48, 1180);
      const gh = (gw * 48) / 141;
      G.vw = vw;
      G.vh = vh;
      G.k = gw / 141;
      G.gx = (vw - gw) / 2;
      G.gy = top + (vh - top - gh) / 2 - (mob ? 0 : 10);
      G.ox = G.gx + 72.5 * G.k;
      G.oy = G.gy + 24 * G.k;
      G.K = (3.4 * Math.max(vw, vh)) / (15 * G.k);

      glyph.style.visibility = 'visible';
      set(G.p);
    };

    layout();
    window.addEventListener('resize', layout);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(layout);
    }

    let st = null;
    const initScroll = () => {
      if (st) return;
      if (reduce) {
        set(1);
        return;
      }
      if (!window.gsap || !window.ScrollTrigger) return;
      window.gsap.registerPlugin(window.ScrollTrigger);
      st = window.ScrollTrigger.create({
        trigger: pin,
        start: 'top top',
        end: () => (window.innerWidth < 760 ? '+=90%' : '+=135%'),
        pin: true,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => set(self.progress),
        onRefresh: (self) => {
          layout();
          set(self.progress);
        },
      });
      window.ScrollTrigger.refresh();
    };

    initScroll();
    window.addEventListener('eim-vendor-ready', initScroll);

    return () => {
      window.removeEventListener('resize', layout);
      window.removeEventListener('eim-vendor-ready', initScroll);
      if (st) {
        st.kill();
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }
    };
  }, []);

  const handleScrollDown = () => {
    const next = document.getElementById('motion');
    if (!next) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(next, { offset: -64, duration: 1.4 });
    } else {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero v2-hero" id="top" aria-label="Energy In Motion Hero Video">
      <div className="hero__pin" id="heroPinV2" ref={pinRef}>
        <video
          ref={videoRef}
          className="v2-hero__video"
          id="heroVideo"
          src={url(isMobile ? 'assets/video/mobile.mp4' : 'assets/video/desktop.mp4')}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <svg className="hero__svg v2-hero__svg" id="heroSvgV2" ref={svgRef} role="img" aria-label="EIM">
          <defs>
            <mask id="heroCutoutV2" ref={maskRef} maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
              <rect ref={maskBgRef} x="0" y="0" width="1440" height="900" fill="#FFFFFF" />
              <g id="heroGlyphV2" ref={glyphRef} fill="#000000" style={{ visibility: 'hidden' }}>
                <path className="v2-hg" d="M40.6733 31.3168L38.7339 35.0313H26.1498L26.1538 35.0293L44.744 25.2593L46.9802 20.9749L30.0681 12.1448H50.6848L48.0291 17.2287H64.1139L73.1102 0H24.6359V0.00198088L24.6339 0L15.5189 17.4543L27.264 23.5871L6.71457 34.3189L0 47.1761L0.00198088 47.1741L0 47.1761L48.4466 47.2295L56.6058 31.6058L40.6733 31.3168Z" />
                <path className="v2-hg" d="M76.9367 0L52.3008 47.1761H68.3837L93.0196 0H76.9367Z" />
                <path className="v2-hg" d="M124.915 0L112.425 23.9176V0H96.9777L72.3418 47.1761H87.1562L100.281 23.2586V47.1761H112.425H113.189L125.68 23.2586V47.1761H140.999V0H124.915Z" />
              </g>
            </mask>
          </defs>
          <rect ref={maskCoverRef} x="0" y="0" width="1440" height="900" fill="#FFFFFF" mask="url(#heroCutoutV2)" />
        </svg>

        <button
          ref={scrollBtnRef}
          type="button"
          className="v2-hero__scroll"
          onClick={handleScrollDown}
          aria-label="Scroll down"
        >
          <span>Scroll down</span>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M10 3.5v12M4.5 10.5L10 16l5.5-5.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter" />
          </svg>
        </button>
      </div>
    </section>
  );
}
