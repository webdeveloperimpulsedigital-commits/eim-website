import React, { useState } from 'react';
import { url } from '../../../paths';
import StaggerTestimonialsV2 from './StaggerTestimonialsV2';

const NEWS_ITEMS = [
  {
    img: 'assets/img/news-talegaon.webp',
    alt: 'Energy In Motion Opens Electric Heavy-Duty Commercial Vehicle Complex at Talegaon, Pune',
    text: 'Energy in Motion opens electric heavy-duty commercial vehicle complex at Talegaon, Pune.',
  },
  {
    img: 'assets/img/news-nsdt.webp',
    alt: 'EIM opens its second heavy-duty swapping-cum-charging station at Nhava Sheva Distribution Terminal',
    text: 'EIM opens its second heavy-duty swapping-cum-charging station at Nhava Sheva Distribution Terminal, the first step towards an EV Megaplex at JNPT.',
  },
  {
    img: 'assets/img/news-ofw.webp',
    alt: 'MoU with Oil Field Warehouse & Services and Radiance Green Mobility',
    text: 'MoU with Oil Field Warehouse & Services and Radiance Green Mobility to deploy 500 electric heavy commercial vehicles.',
  },
];

export default function TimelineProofV2() {
  const [activeNews, setActiveNews] = useState(0);

  return (
    <section className="proof sec" id="proof" aria-labelledby="proof-h">
      <div className="tl-pin" id="tlPin">
        <div className="wrap proof__head">
          <h2 className="h2" id="proof-h">Our Journey: <em>2024 to Today.</em></h2>
          <p className="lede">The milestones that got us here, on ports, highways and at the test centre.</p>
        </div>
        <div className="tl" id="tl">
          <ol className="tl__track" id="tlTrack">
            <li className="tl__item"><figure><img src={url('assets/img/tl-2024-03.webp')} alt="The EIM team" loading="lazy" /></figure><time>Mar 2024</time><h3>EIM is registered</h3><p>Set up to take heavy freight off diesel at a competitive cost.</p></li>
            <li className="tl__item"><figure><img src={url('assets/img/ev2-2024-08.webp')} alt="" loading="lazy" /></figure><time>Aug 2024</time><h3>First high-capacity EV fast charger inside JNPT</h3><p>Inaugurated by Shri Unmesh Wagh, Chairman, JNPA.</p></li>
            <li className="tl__item"><figure><img src={url('assets/img/tl-2025-07.webp')} alt="EIM receives the CMVR type approval certificate at ARAI" loading="lazy" /></figure><time>Jul 2025</time><h3>ARAI homologation in 7 months</h3><p>CMVR certification for India's first heavy-duty, battery-swappable 55-tonne e-tractor.</p></li>
            <li className="tl__item"><figure><img src={url('assets/img/tl-2025-08.webp')} alt="Keys to the first EIM e-tractor handed over to MICT" loading="lazy" /></figure><time>Aug 2025</time><h3>First commercial sale</h3><p>The first truck handed over to Mumbai International Cargo Terminal.</p></li>
            <li className="tl__item"><figure><img src={url('assets/img/ev-jnpa-flag.webp')} alt="" loading="lazy" /></figure><time>Sep 2025</time><h3>India's first swappable-battery EV truck fleet</h3><p>Flagged off at JNPA by Shri Sarbananda Sonowal, Union Minister.</p></li>
            <li className="tl__item"><figure><img src={url('assets/img/ev-dict.webp')} alt="" loading="lazy" /></figure><time>Oct 2025</time><h3>India's first public heavy-duty swap station</h3><p>Inaugurated at DICT by Shri Nitin Gadkari. ASHWA flagged off by Shri H. D. Kumaraswamy.</p></li>
            <li className="tl__item"><figure data-placeholder><img src={url('assets/img/fleet-row.webp')} alt="A row of EIM ASHWA e-tractors" loading="lazy" /></figure><time>Nov 2025</time><h3>No. 2 in India</h3><p>In electric heavy-duty truck sales.</p></li>
            <li className="tl__item"><figure><img src={url('assets/img/ev2-2026-05.webp')} alt="" loading="lazy" /></figure><time>May 2026</time><h3>India's largest battery swapping and charging station</h3><p>Opened at Jawaharlal Nehru Port by Shri Gaurav Dayal, IAS, Chairperson, JNPA.</p></li>
            <li className="tl__item"><figure data-placeholder><img src={url('assets/img/truck-hall.webp')} alt="An EIM ASHWA e-tractor indoors" loading="lazy" /></figure><time>Jun 2026</time><h3>Vehicle assembly plant, Talegaon</h3><p>Our own vehicle assembly plant opens near Pune.</p></li>
            <li className="tl__item"><figure data-placeholder><img src={url('assets/img/truck-side.webp')} alt="An EIM ASHWA e-tractor" loading="lazy" /></figure><time>Jul 2026</time><h3>350 kWh model homologated</h3><p>More range, more applications.</p></li>
          </ol>
        </div>
        <div className="wrap tl__prog" aria-hidden="true"><span className="tl__yr"><span id="tlYear">2024</span></span><i className="tl__bar"><b id="tlBar" /></i><span className="tl__end">2026</span></div>
      </div>

      <StaggerTestimonialsV2 />

      <div className="wrap news" id="news">
        <h2 className="h2">Latest News <em>&amp; Awards.</em></h2>
        <div className="news__grid">
          {NEWS_ITEMS.map((item, idx) => (
            <article
              key={item.img}
              className={`nitem${activeNews === idx ? ' is-on' : ''}`}
              onMouseEnter={() => setActiveNews(idx)}
              onFocus={() => setActiveNews(idx)}
              tabIndex={0}
            >
              <figure>
                <img src={url(item.img)} alt={item.alt} loading="lazy" />
              </figure>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <ul className="awards">
          <li><b>Viksit Bharat 'Ambassador of Change'</b><span>Jury Choice for Climate Action, #CF2026</span></li>
          <li><b>Foton 'Pioneer in New Energy Promotion'</b><span>Global Partner's Conference 2026</span></li>
          <li><b>SAEINDIA recognition</b><span>For support to mobility engineering</span></li>
        </ul>
      </div>
    </section>
  );
}
