import React, { useState } from 'react';
import { url } from '../../../paths';

const LOGOS = [
  { src: 'assets/brands/ultratech.webp', h: '81px', alt: 'UltraTech Cement' },
  { src: 'assets/brands/jmbaxi.webp', h: '58px', alt: 'J M Baxi' },
  { src: 'assets/brands/adani.webp', h: '48px', alt: 'Adani' },
  { src: 'assets/brands/jsw.webp', h: '57px', alt: 'JSW' },
  { src: 'assets/brands/dalmia.webp', h: '57px', alt: 'Dalmia Bharat Cement' },
  { src: 'assets/brands/jklakshmi.webp', h: '73px', alt: 'JK Lakshmi Cement' },
  { src: 'assets/brands/dpa.webp', h: '72px', alt: 'Deendayal Port Authority, Kandla' },
  { src: 'assets/brands/vocpa.webp', h: '74px', alt: 'V.O. Chidambaranar Port Authority, Tuticorin' },
  { src: 'assets/brands/vpa.webp', h: '98px', alt: 'Visakhapatnam Port Authority' },
];

export default function ProofStripV2() {
  const [activeStat, setActiveStat] = useState(0);

  return (
    <section className="motion sec" id="in-motion" aria-labelledby="motion-h">
      <div className="wrap motion__grid">
        <h2 className="h2" id="motion-h">Already on the road. <em>Already in motion.</em></h2>
        <ul className="stats" onMouseLeave={() => setActiveStat(0)}>
          <li className={`stat${activeStat === 0 ? ' is-on' : ''}`} onMouseEnter={() => setActiveStat(0)}><b>No.<span className="count" data-to="2">2</span></b><span>in India for electric heavy-duty truck sales, November 2025</span></li>
          <li className={`stat${activeStat === 1 ? ' is-on' : ''}`} onMouseEnter={() => setActiveStat(1)}><b>&lt;<span className="count" data-to="7">7</span><small>min</small></b><span>to swap a drained battery for a charged one</span></li>
          <li className={`stat${activeStat === 2 ? ' is-on' : ''}`} onMouseEnter={() => setActiveStat(2)}><b><span className="count" data-to="55">55</span></b><span>swap station sites existing, upcoming and planned across India</span></li>
          <li className={`stat${activeStat === 3 ? ' is-on' : ''}`} onMouseEnter={() => setActiveStat(3)}><b><span className="count" data-to="500">500</span></b><span>electric heavy commercial vehicles under a deployment MoU with Oil Field Warehouse and Radiance Green Mobility</span></li>
        </ul>
      </div>
      <div className="wrap">
        <div className="v2-marquee" aria-label="Some of EIM's customers">
          <div className="v2-marquee__track">
            <ul className="v2-marquee__list">
              {LOGOS.map((logo, i) => (
                <li key={`a-${i}`}>
                  <img src={url(logo.src)} style={{ '--h': logo.h }} alt={logo.alt} />
                </li>
              ))}
            </ul>
            <ul className="v2-marquee__list" aria-hidden="true">
              {LOGOS.map((logo, i) => (
                <li key={`b-${i}`}>
                  <img src={url(logo.src)} style={{ '--h': logo.h }} alt="" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
