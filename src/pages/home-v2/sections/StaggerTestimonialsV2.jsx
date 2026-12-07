import React, { useEffect, useRef } from 'react';
import { url } from '../../../paths';

const EIM_TESTIMONIALS = [
  {
    id: 0,
    testimonial:
      'By deploying EIM vehicles in NCR region, not only do I feel proud to be contributing to a Greener Environment, but I also feel richer each time my vehicle enters into Delhi, as my EV trucks are exempted from paying Rs 4000/- NGT Tax per trip imposed by Delhi Govt for Diesel trucks.',
    name: 'Gurjeet Singh Bhatia',
    role: 'AVP - Transport Operations, Delhi International Cargo Terminal Pvt. Ltd. (J M Baxi Ports & Logistics)',
    imgSrc: 'assets/img/t-gurjeet.webp',
  },
  {
    id: 1,
    testimonial:
      "As one of the early users of EIM vehicles at JNPT Port at Navi Mumbai, I'm amazed at the way EIM has created the charging infra in the JNPT eco-system comprising of multiple Swapping-cum-Charging stations - in terms of speed & scale. Looking at current oil prices, I feel lucky I switched to EV early.",
    name: 'Vitthal Wable',
    role: 'Director, Radiance Green Mobility Pvt. Ltd. & Jyothi Transport & Freight Services Pvt. Ltd.',
    imgSrc: 'assets/img/t-vitthal.webp',
  },
  {
    id: 2,
    testimonial:
      'Our transition from ICE to EIM EVs has been a well-calculated strategic move, executed with remarkable efficiency. What truly differentiates EIM is not just the product, but the strength of their aftersales ecosystem — consistently ensuring high fleet uptime and proactive maintenance.',
    name: 'Mr. Janardhan Matre',
    role: 'Managing Director, JIVI ENTERPRISES',
    imgSrc: 'assets/img/t-janardhan.webp',
  },
  {
    id: 3,
    testimonial:
      "Choosing Energy In Motion Ltd. for our transition from ICE to EV has proven to be the right decision. Beyond delivering reliable electric vehicles, EIM's Aftersales team has demonstrated exceptional ownership, timely field support, fast issue resolution, and continuous technical assistance.",
    name: 'Mr. Ajit Kumar Singh',
    role: 'CFS Head, Mumbai Container Freight Station, J M Baxi Container Holdings Pvt. Ltd.',
    imgSrc: 'assets/img/t-ajit.webp',
  },
];

// Two identical sets side-by-side for a seamless, continuous infinite marquee glide
const LOOP_ITEMS = [
  ...EIM_TESTIMONIALS.map((t, i) => ({ ...t, key: `a-${i}`, tilt: i % 2 === 0 ? -1.8 : 1.8, yOff: i % 2 === 0 ? -10 : 12 })),
  ...EIM_TESTIMONIALS.map((t, i) => ({ ...t, key: `b-${i}`, tilt: i % 2 === 0 ? -1.8 : 1.8, yOff: i % 2 === 0 ? -10 : 12 })),
];

export default function StaggerTestimonialsV2() {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const setARef = useRef(null);
  const cardRefs = useRef([]);
  const pausedRef = useRef(false);
  const hoveredCardRef = useRef(-1);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    const setA = setARef.current;
    if (!stage || !track || !setA) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(stage);

    let offset = 0;
    let curSpeed = reduce ? 0 : 48; // px per second
    const baseSpeed = reduce ? 0 : 48;
    let lastTime = performance.now();
    let lastActiveIdx = -1;
    let rafId = 0;

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (isVisible) {
        // Smoothly glide to a stop on hover, smoothly accelerate on leave
        const targetSpeed = pausedRef.current ? 0 : baseSpeed;
        curSpeed += (targetSpeed - curSpeed) * 0.09;
        if (Math.abs(curSpeed) < 0.15 && targetSpeed === 0) curSpeed = 0;

        const loopW = setA.offsetWidth || 1800;
        offset = (offset + curSpeed * dt) % loopW;
        track.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`;

        // Highlight hovered card if hovering, otherwise whichever card is passing through viewport center
        let activeIdx = hoveredCardRef.current;
        if (activeIdx === -1) {
          const sRect = stage.getBoundingClientRect();
          const stageCenter = sRect.left + sRect.width * 0.5;
          let bestDist = Infinity;
          for (let i = 0; i < cardRefs.current.length; i++) {
            const el = cardRefs.current[i];
            if (!el) continue;
            const r = el.getBoundingClientRect();
            const d = Math.abs(r.left + r.width * 0.5 - stageCenter);
            if (d < bestDist) {
              bestDist = d;
              activeIdx = i;
            }
          }
        }

        if (activeIdx !== lastActiveIdx) {
          lastActiveIdx = activeIdx;
          for (let i = 0; i < cardRefs.current.length; i++) {
            const el = cardRefs.current[i];
            if (el) el.classList.toggle('is-center', i === activeIdx);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  const renderCard = (item, globalIdx) => (
    <article
      key={item.key}
      ref={(el) => {
        cardRefs.current[globalIdx] = el;
      }}
      className="v2-stcard"
      style={{
        '--tilt': `${item.tilt}deg`,
        '--yoff': `${item.yOff}px`,
      }}
      onMouseEnter={() => {
        hoveredCardRef.current = globalIdx;
      }}
      onMouseLeave={() => {
        if (hoveredCardRef.current === globalIdx) hoveredCardRef.current = -1;
      }}
    >
      <div className="v2-stcard__top">
        <img
          src={url(item.imgSrc)}
          alt={item.name}
          className="v2-stcard__avatar"
          loading="lazy"
        />
      </div>
      <blockquote className="v2-stcard__quote">“{item.testimonial}”</blockquote>
      <footer className="v2-stcard__meta">
        <b>{item.name}</b>
        <span>{item.role}</span>
      </footer>
    </article>
  );

  return (
    <div className="v2-voices-sec" id="voicesSec" aria-label="Customer testimonials">
      <div className="wrap v2-voices__head">
        <h3 className="h2">
          What Our <em>Customers Say.</em>
        </h3>
        <p className="lede">
          Direct feedback from port and corridor operators running EIM ASHWA e-tractors every day.
        </p>
      </div>

      <div
        className="v2-stagger-stage"
        ref={stageRef}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
          hoveredCardRef.current = -1;
        }}
      >
        <div className="v2-stagger-track" ref={trackRef}>
          <div className="v2-stagger-set" ref={setARef}>
            {LOOP_ITEMS.slice(0, 4).map((item, i) => renderCard(item, i))}
          </div>
          <div className="v2-stagger-set" aria-hidden="true">
            {LOOP_ITEMS.slice(4, 8).map((item, i) => renderCard(item, i + 4))}
          </div>
        </div>
      </div>
    </div>
  );
}
