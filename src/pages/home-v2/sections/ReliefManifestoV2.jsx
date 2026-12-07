import React, { useEffect, useRef } from 'react';
import { url } from '../../../paths';

const CARDS = [
  {
    num: '01',
    problem: 'The capital it takes to start',
    title: ['40% less', 'upfront'],
    body: 'Buy the ASHWA e-tractor without its battery pack — financing stays on par with diesel trucks.',
    icon: (
      <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter">
        <rect x="4" y="9" width="30" height="20" />
        <path d="M4 15h30M24 22h5" />
      </svg>
    ),
  },
  {
    num: '02',
    problem: 'An hour parked on a charger',
    title: ['Swapped in', 'under 7 min'],
    body: 'Roll into an EIM bay, swap a drained pack for a full one, and get straight back to earning.',
    icon: (
      <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M21 5L9 21h9l-2 12 13-16h-9l1-12z" />
      </svg>
    ),
  },
  {
    num: '03',
    problem: 'A battery that ages on your books',
    title: ['The pack is', 'ours, not yours'],
    body: 'Under Maitryi, EIM owns, monitors and carries every battery — zero balance-sheet ageing risk.',
    icon: (
      <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M19 5l12 5v9c0 7-5 12-12 14-7-2-12-7-12-14v-9l12-5z" />
        <path d="M14 19l3.5 3.5L25 15" />
      </svg>
    ),
  },
  {
    num: '04',
    problem: 'Paying to replace a worn-out pack',
    title: ['Replacement', 'is on us'],
    body: 'When any battery reaches end of life, EIM replaces it automatically at zero replacement capex.',
    icon: (
      <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M29 15a11 11 0 0 0-20-3M9 23a11 11 0 0 0 20 3" />
        <path d="M29 8v7h-7M9 30v-7h7" />
      </svg>
    ),
  },
  {
    num: '05',
    problem: 'Nowhere to charge on your route',
    title: ['Stations on', 'your corridors'],
    body: '55 existing, upcoming and planned swap-and-charge hubs positioned across India’s busiest freight lanes.',
    icon: (
      <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M19 33s10-9.2 10-17a10 10 0 1 0-20 0c0 7.8 10 17 10 17z" />
        <circle cx="19" cy="16" r="3.5" />
      </svg>
    ),
  },
  {
    num: '06',
    problem: 'Being stranded with no one to call',
    title: ['24×7 service', 'across India'],
    body: 'Dedicated workshops, mobile service vans and round-the-clock field engineers keeping fleets moving.',
    icon: (
      <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M26.5 7.5a7.5 7.5 0 0 0-9.6 9.6L8 26l4 4 8.9-8.9a7.5 7.5 0 0 0 9.6-9.6l-4.2 4.2-4-4 4.2-4.2z" />
      </svg>
    ),
  },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function ReliefManifestoV2() {
  const trackRef = useRef(null);
  const sceneRef = useRef(null);
  const truckRef = useRef(null);
  const rearWheelRef = useRef(null);
  const frontWheelRef = useRef(null);
  const viewportRef = useRef(null);
  const stripRef = useRef(null);
  const roadRef = useRef(null);
  const cardRefs = useRef([]);

  const bodyImg = url('assets/img/ashwa-body-notyres.png') + '?v=2';
  const wheelImg = url('assets/img/ashwa-wheel-concentric.png');

  useEffect(() => {
    const track = trackRef.current;
    const scene = sceneRef.current;
    const truck = truckRef.current;
    const viewport = viewportRef.current;
    const strip = stripRef.current;
    if (!track || !scene || !truck || !viewport || !strip) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let lastWinW = window.innerWidth;
    let vpW = viewport.clientWidth || vw * 0.65;
    let stripW = 2200;
    let totalScrollVh = 2.8;

    const measure = (refreshST = true) => {
      vw = scene.clientWidth || window.innerWidth;
      vh = scene.clientHeight || window.innerHeight;
      vpW = viewport.clientWidth || vw * 0.65;
      stripW = strip.scrollWidth || 2200;
      const isPhone = vw < 768 || vw <= vh;
      const travel = Math.max(vpW, stripW - vpW + 120);
      totalScrollVh = isPhone
        ? Math.max(1.75, Math.min(2.6, (travel / vw) * 0.95))
        : Math.max(2.2, (travel / vw) * 1.35);
      track.style.height = `${Math.round((1 + totalScrollVh) * vh)}px`;
      if (refreshST && window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    };

    measure(false);
    const onResize = () => {
      const curW = window.innerWidth;
      if (Math.abs(curW - lastWinW) <= 1) return;
      lastWinW = curW;
      measure(true);
    };
    window.addEventListener('resize', onResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measure(true));
    }

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(track);

    let curP = 0;

    const renderFrame = () => {
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - vh);
      const scrollIn = clamp(-rect.top, 0, maxScroll);
      const targetP = reduce ? 0.35 : clamp(scrollIn / maxScroll, 0, 1);

      curP += (targetP - curP) * 0.12;
      if (Math.abs(targetP - curP) < 0.00015) curP = targetP;

      const isPhone = vw < 768 || vw <= vh;

      // Balanced horizon: plenty of height for a bold truck below the slim header + zero clipping on bottom CTA/cards
      const edgeStart = isPhone ? 0.32 : 0.46;
      const edgeEnd = isPhone ? 0.31 : 0.45;
      const bandT = easeInOut(clamp(curP / 0.22, 0, 1));
      const edgePx = Math.round((edgeStart + (edgeEnd - edgeStart) * bandT) * vh);
      scene.style.setProperty('--edge-px', `${edgePx}px`);

      // Truck drives smoothly LEFT -> RIGHT across the clean white horizon
      const enterT = easeOutCubic(clamp(curP / 0.24, 0, 1));
      const cruiseT = easeInOut(clamp((curP - 0.24) / 0.76, 0, 1));
      const startX = isPhone ? -vw * 0.42 : -vw * 0.34;
      const midX = isPhone ? -vw * 0.02 : -vw * 0.06;
      const endX = isPhone ? vw * 0.06 : vw * 0.14;
      const truckX = startX + (midX - startX) * enterT + (endX - midX) * cruiseT;

      const roadTravelPx = curP * Math.max(2600, stripW * 1.18);
      const totalDistancePx = (truckX - startX) + roadTravelPx;

      // Flat, butter-smooth electric glide
      truck.style.transform = `translate3d(${truckX.toFixed(1)}px, 0, 0)`;

      // Real rolling tyres synchronized 1:1 with exact wheel circumference
      const truckWidthPx = truck.clientWidth || 480;
      const rearDiaPx = truckWidthPx * 0.151;
      const frontDiaPx = truckWidthPx * 0.151;
      const rearDeg = (totalDistancePx / (Math.PI * rearDiaPx)) * 360;
      const frontDeg = (totalDistancePx / (Math.PI * frontDiaPx)) * 360;

      if (rearWheelRef.current) {
        rearWheelRef.current.style.transform = `translate(-50%, -50%) rotate(${rearDeg.toFixed(1)}deg)`;
      }
      if (frontWheelRef.current) {
        frontWheelRef.current.style.transform = `translate(-50%, -50%) rotate(${frontDeg.toFixed(1)}deg)`;
      }

      // Highway lane dashes stream RIGHT -> LEFT under the tyres
      if (roadRef.current) {
        roadRef.current.style.backgroundPositionX = `${(-roadTravelPx).toFixed(1)}px`;
      }

      // Only the 6 points slide horizontally on the right while the left title stays pinned
      const stripStart = isPhone ? 20 : 36;
      const stripEnd = Math.min(stripStart, vpW - stripW - (isPhone ? 24 : 56));
      const stripX = stripStart + curP * (stripEnd - stripStart);
      strip.style.transform = `translate3d(${stripX.toFixed(1)}px, 0, 0)`;

      // Clean teal-to-white horizontal reveal sweep as each card enters from the right
      // On narrower mobile screens, spread the sweep across the full viewport width so the teal wave stays vividly visible
      const sweepStart = isPhone ? 0.96 : 1.02;
      const sweepSpan = isPhone ? 0.78 : 0.34;
      for (let i = 0; i < cardRefs.current.length; i++) {
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;
        const cRect = cardEl.getBoundingClientRect();
        const s = clamp((sweepStart - cRect.left / vw) / sweepSpan, -0.2, 1.6) * 100;
        cardEl.style.setProperty('--s', `${s.toFixed(1)}%`);
      }
    };

    let rafId = 0;
    const loop = () => {
      if (isVisible) {
        renderFrame();
      }
      rafId = requestAnimationFrame(loop);
    };
    renderFrame();
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="v2-kv" id="relief" aria-labelledby="relief-h" ref={trackRef}>
      <div className="v2-kv__scene" ref={sceneRef}>
        {/* Top Stage: Real right-facing EIM ASHWA e-tractor with independent rolling tyres */}
        <div className="v2-kv__truck-stage" aria-hidden="true">
          <div className="v2-kv__truck" ref={truckRef}>
            <span className="v2-kv__wheel v2-kv__wheel--rear" ref={rearWheelRef}>
              <img src={wheelImg} alt="" />
            </span>
            <span className="v2-kv__wheel v2-kv__wheel--front" ref={frontWheelRef}>
              <img src={wheelImg} alt="" />
            </span>
            <img className="v2-kv__truck-body" src={bodyImg} alt="" />
            <span className="v2-kv__truck-shadow" />
          </div>
        </div>

        {/* Bottom Dark Petrol Band: Pinned title on left + sliding 6 points on right */}
        <div className="v2-kv__band">
          <div className="v2-kv__road" ref={roadRef} aria-hidden="true" />

          {/* Stationary pinned lead headline block */}
          <div className="v2-kv__lead">
            <h2 className="v2-kv__h" id="relief-h">
              <span>Why fleets</span>
              <em>switch to EIM.</em>
            </h2>
            <div className="v2-kv__intro">
              <p>
                Every capital, charging, battery ageing and roadside worry is built out of the equation — one integrated heavy-freight partner from truck and swappable battery to stations and 24×7 service.
              </p>
              <a className="btn btn--teal btn--sm" href="#maitryi">
                <span>See who owns what</span>
                <svg><use href="#arrow" /></svg>
              </a>
            </div>
          </div>

          {/* Right sliding viewport — only the 6 points glide across */}
          <div className="v2-kv__viewport" ref={viewportRef}>
            <div className="v2-kv__strip" ref={stripRef}>
              {CARDS.map((card, i) => (
                <article
                  className="v2-kv__card"
                  key={i}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                >
                  <div className="v2-kv__icon" aria-hidden="true">
                    {card.icon}
                  </div>
                  <span className="v2-kv__old">{card.problem}</span>
                  <h3 className="v2-kv__ctitle">
                    {card.title[0]}
                    <br />
                    {card.title[1]}
                  </h3>
                  <p className="v2-kv__cbody">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
