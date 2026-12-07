import React, { useState } from 'react';
import { url } from '../../../paths';

const HOTSPOTS = [
  {
    id: 'v2-hot-0',
    x: '55%',
    y: '38%',
    align: 'top',
    tag: 'BATTERY PACK',
    text: 'Swappable CATL battery pack, 282 or 350 kWh — ARAI homologated',
  },
  {
    id: 'v2-hot-1',
    x: '79%',
    y: '40%',
    align: 'left',
    tag: 'DRIVER CAB',
    text: 'AC cab, 4-point suspension, air-suspended seat, ADAS & 360° camera',
  },
  {
    id: 'v2-hot-2',
    x: '71%',
    y: '80%',
    align: 'top-left',
    tag: 'POWERTRAIN',
    text: '400 kW peak motor (536 HP), 2,500 Nm torque, AMT gearbox',
  },
  {
    id: 'v2-hot-3',
    x: '13%',
    y: '80%',
    align: 'top-right',
    tag: 'HEAVY CHASSIS',
    text: '55t GCW platform, 295/80 R22.5 tyres, dual-circuit air brakes',
  },
];

const SPECS = [
  { val: '55', unit: 't', label: 'Gross combination weight', hotIdx: 3 },
  { val: '536', unit: 'HP', label: 'Peak power', hotIdx: 2 },
  { val: '2,500', unit: 'Nm', label: 'Peak torque', hotIdx: 2 },
  { val: '282/350', unit: 'kWh', label: 'Battery options, both ARAI homologated', hotIdx: 0 },
  { val: '<7', unit: 'min', label: 'Battery swap at EIM bays', hotIdx: 0 },
  { val: '60', unit: 'min', label: 'DC fast charge, 20 to 100%', hotIdx: 0 },
];

export default function EcosystemV2() {
  const [activeSpec, setActiveSpec] = useState(0);
  const [activeHot, setActiveHot] = useState(null);

  const currentHot = activeHot !== null ? activeHot : activeSpec !== null ? SPECS[activeSpec].hotIdx : null;

  return (
    <section className="v2-ashwa-sec" id="ecosystem" aria-labelledby="v2-ashwa-h">
      <div className="wrap v2-ashwa-wrap">
        <div className="v2-ashwa__head">
          <div>
            <span className="v2-ashwa__eyebrow">Flagship e-Tractor</span>
            <h2 className="h2" id="v2-ashwa-h">
              Meet ASHWA: <em>55-Tonne Electric Tractor.</em>
            </h2>
          </div>
          <p className="lede">
            Hover any specification or click a point on the e-tractor to inspect the powertrain, CATL swappable battery, cab and chassis.
          </p>
        </div>

        <div className="v2-ashwa__grid" id="ashwa">
          {/* Left: ASHWA side-view photo with chamfered teal offset accent & interactive hotspots */}
          <div className="v2-ashwa__stage">
            <div className="v2-ashwa__frame">
              <img
                src={url('assets/img/truck-side.webp')}
                alt="EIM ASHWA 4x2 e-tractor side view showing the battery pack behind the cab"
                loading="lazy"
              />
              {HOTSPOTS.map((h, i) => {
                const isOn = currentHot === i;
                return (
                  <button
                    key={h.id}
                    type="button"
                    className={`v2-hot v2-hot--${h.align}${isOn ? ' is-on' : ''}`}
                    style={{ '--x': h.x, '--y': h.y }}
                    aria-describedby={h.id}
                    aria-pressed={isOn}
                    onMouseEnter={() => {
                      setActiveHot(i);
                      const matched = SPECS.findIndex((s) => s.hotIdx === i);
                      if (matched !== -1) setActiveSpec(matched);
                    }}
                    onClick={() => {
                      setActiveHot((prev) => (prev === i ? null : i));
                      const matched = SPECS.findIndex((s) => s.hotIdx === i);
                      if (matched !== -1) setActiveSpec(matched);
                    }}
                    onMouseLeave={() => setActiveHot(null)}
                  >
                    <i aria-hidden="true" />
                    <span id={h.id} role="tooltip">
                      <b>{h.tag}</b>
                      {h.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 6 bold Deep Petrol 27.5°-cut spec cards that wipe-fill #38E0CF on hover & sync with hotspots */}
          <dl className="v2-spec" onMouseLeave={() => setActiveHot(null)}>
            {SPECS.map((s, i) => {
              const isActive =
                activeHot !== null ? s.hotIdx === activeHot : activeSpec === i;
              return (
                <div
                  key={s.label}
                  className={`v2-spec__card${isActive ? ' is-on' : ''}`}
                  onMouseEnter={() => {
                    setActiveHot(null);
                    setActiveSpec(i);
                  }}
                >
                  <dt>
                    {s.val}
                    <small>{s.unit}</small>
                  </dt>
                  <dd>{s.label}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
