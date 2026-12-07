import React, { useState } from 'react';
import { url } from '../../../paths';

const PER_MONTH = 100789;
const MAX_INPUT = 999;

function formatINR(n) {
  const v = String(Math.round(n));
  const last = v.slice(-3);
  const rest = v.slice(0, -3);
  return rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last : last;
}

function formatScaled(n) {
  if (n >= 1e7) return { v: (n / 1e7).toFixed(2), u: 'crore' };
  if (n >= 1e5) return { v: (n / 1e5).toFixed(2), u: 'lakh' };
  return { v: formatINR(n), u: '' };
}

function DropDigits({ text }) {
  const chars = String(text).split('');
  const len = chars.length;
  return (
    <span className="v2-drop-num" aria-label={text}>
      {chars.map((ch, i) => {
        const posFromRight = len - 1 - i;
        const isDigit = /\d/.test(ch);
        if (!isDigit) {
          return (
            <span key={`sep-${posFromRight}-${ch}`} className="v2-drop-sep" aria-hidden="true">
              {ch}
            </span>
          );
        }
        return (
          <span key={`slot-${posFromRight}`} className="v2-drop-slot" aria-hidden="true">
            <span key={`d-${ch}`} className="v2-drop-digit">
              {ch}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function DieselCostCalculatorV2() {
  const [count, setCount] = useState(25);
  const [rawInput, setRawInput] = useState('25');

  const applyCount = (next) => {
    const clamped = Math.max(1, Math.min(MAX_INPUT, next));
    setCount(clamped);
    setRawInput(String(clamped));
  };

  const handleInputChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 3);
    setRawInput(digits);
    if (digits !== '') {
      const parsed = parseInt(digits, 10);
      if (parsed >= 1) {
        setCount(Math.min(MAX_INPUT, parsed));
      }
    }
  };

  const handleInputBlur = () => {
    const parsed = parseInt(rawInput, 10);
    if (!parsed || parsed < 1) {
      applyCount(1);
    } else {
      applyCount(parsed);
    }
  };

  const yearly = count * PER_MONTH * 12;
  const scaled = formatScaled(yearly);
  const truckImg = url('assets/img/ashwa-side-right.png');

  return (
    <section className="cost sec sec--ink" id="cost" aria-labelledby="cost-h">
      <div className="wrap">
        <div className="cost__top">
          <h2 className="h2" id="cost-h">Calculate Your <em>Diesel Savings.</em></h2>
          <p className="lede">
            Every truck you keep on diesel costs <mark className="cost__hl">&#8377;1,00,789</mark> more per month in finance, fuel and maintenance than an EIM tractor doing the same work.
          </p>
        </div>

        <div className="rig v2-rig" id="rig">
          <div className="rig__ctl v2-calc-left">
            <label className="rig__lab" htmlFor="v2FleetInput">Enter trucks in your fleet</label>

            <div className="v2-calc-ashwa" aria-hidden="true">
              <img src={truckImg} alt="" className="v2-calc-ashwa__main" />
            </div>

            <div className="v2-stepper">
              <button
                type="button"
                className="v2-step-btn"
                onClick={() => applyCount(count - 1)}
                disabled={count <= 1}
                aria-label="Decrease trucks"
              >
                −
              </button>
              <div className="v2-step-field">
                <input
                  id="v2FleetInput"
                  className="v2-step-input"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={rawInput}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  aria-label="Number of trucks in your fleet"
                />
                <span className="v2-step-unit">{count === 1 ? 'truck' : 'trucks'}</span>
              </div>
              <button
                type="button"
                className="v2-step-btn"
                onClick={() => applyCount(count + 1)}
                disabled={count >= MAX_INPUT}
                aria-label="Increase trucks"
              >
                +
              </button>
            </div>
          </div>

          <div className="rig__out">
            <p className="rig__big">
              <i>&#8377;</i>
              <DropDigits text={scaled.v} />
              {scaled.u ? (
                <span className="v2-drop-slot v2-drop-unit-slot">
                  <span key={scaled.u} className="v2-drop-digit">
                    {scaled.u}
                  </span>
                </span>
              ) : null}
            </p>
            <p className="rig__say">
              more a year on diesel, across {count} {count === 1 ? 'truck.' : 'trucks.'}
            </p>
            <p className="rig__exact">
              &#8377;<DropDigits text={formatINR(yearly)} />
            </p>
            <a className="btn btn--teal" href="#assess" data-intent="fleet">
              <span>See this on your routes</span>
              <svg><use href="#arrow" /></svg>
            </a>
          </div>
        </div>

        <div className="cost__proof">
          <div className="pf__head">
            <h3 className="h2" id="pf-h"><span>Fleets Already Running</span> <em>on EIM.</em></h3>
            <p className="lede">Both are running EIM tractors today. The next 500 vehicles are already signed for.</p>
          </div>
          <ul className="pf">
            <li>
              <p className="pf__who">UltraTech</p>
              <p className="pf__n"><b>45</b></p>
              <p className="pf__d">electric trucks deployed across North India</p>
            </li>
            <li>
              <p className="pf__who">Jawaharlal Nehru Port</p>
              <p className="pf__n"><b>50</b></p>
              <p className="pf__d">electric trucks flagged off at the port</p>
            </li>
            <li>
              <p className="pf__who">Oil Field Warehouse &amp; Radiance Green Mobility</p>
              <p className="pf__n"><b>500</b></p>
              <p className="pf__d">electric heavy commercial vehicles under a signed deployment MoU</p>
            </li>
          </ul>
        </div>

        <div className="cost__rule">
          <p className="cost__foot">
            Based on EIM's internal total cost of ownership model, comparing a 55-tonne diesel tractor with an EIM e-tractor over 10,000&nbsp;km a month. Actual savings vary with route, load, duty cycle and prevailing fuel and power tariffs.
          </p>
        </div>
      </div>
    </section>
  );
}
