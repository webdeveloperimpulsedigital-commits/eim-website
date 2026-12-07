import React, { useState } from 'react';

export default function FaqV2() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqList = [
    {
      q: 'Who owns the battery?',
      a: 'EIM does. Under Maitryi you buy the e-tractor without the pack. EIM provides the battery on a per-use or fixed-cost basis and carries its warranty, functionality and ageing risk.',
    },
    {
      q: 'How long does a swap take?',
      a: 'Under 7 minutes from rolling in to driving out. A single swap station can serve up to 100 e-tractors a day.',
    },
    {
      q: 'Can I finance the truck?',
      a: 'Yes. Lenders are already financing EIM tractors without the battery, on terms on par with diesel vehicle financing.',
    },
    {
      q: "What if there's no swap station on my route?",
      a: 'Tell us the route. EIM stations also carry CCS2 DC fast chargers that work with any brand, and the network is expanding corridor by corridor.',
    },
    {
      q: 'Who services the trucks?',
      a: 'Our after-sales team runs 24x7 across India, with mobile service vans and equipped workshops.',
    },
  ];

  return (
    <section className="faq sec" id="faq" aria-labelledby="faq-h">
      <div className="wrap faq__grid">
        <h2 className="h2" id="faq-h">
          Frequently Asked <em>Questions.</em>
        </h2>
        <div className="faq__list v2-faq-list">
          {faqList.map((item, i) => {
            const isOpen = openIdx === i;
            const panelId = `v2-faq-panel-${i}`;
            return (
              <div
                key={i}
                className={`v2-faq-item${isOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="v2-faq-q"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <i className="v2-faq-ico" aria-hidden="true" />
                </button>
                <div className="v2-faq-body" id={panelId} role="region">
                  <div className="v2-faq-body__in">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
