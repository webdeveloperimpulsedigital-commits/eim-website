import React, { useEffect } from 'react';
import { url } from '../../paths';

import HeaderV2 from './sections/HeaderV2';
import HeroV2 from './sections/HeroV2';
import ProofStripV2 from './sections/ProofStripV2';
import TalegaonRibbonV2 from './sections/TalegaonRibbonV2';
import DieselCostCalculatorV2 from './sections/DieselCostCalculatorV2';
import ReliefManifestoV2 from './sections/ReliefManifestoV2';
import SwapSequenceV2 from './sections/SwapSequenceV2';
import MaitryiModelV2 from './sections/MaitryiModelV2';
import EcosystemV2 from './sections/EcosystemV2';
import IndustriesV2 from './sections/IndustriesV2';
import NetworkExplorerV2 from './sections/NetworkExplorerV2';
import TimelineProofV2 from './sections/TimelineProofV2';
import BackersV2 from './sections/BackersV2';
import FaqV2 from './sections/FaqV2';
import CareersV2 from './sections/CareersV2';
import FleetAssessmentFormV2 from './sections/FleetAssessmentFormV2';
import FooterV2 from './sections/FooterV2';

export default function HomeV2Page() {
  useEffect(() => {
    if (window.location.hash) {
      const hash = window.location.hash;
      const timer = setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          if (window.__lenis) {
            window.__lenis.scrollTo(el, { offset: -70, duration: 1.4 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const vendorScripts = [
      'assets/vendor/gsap.min.js',
      'assets/vendor/ScrollTrigger.min.js',
      'assets/vendor/SplitText.min.js',
      'assets/vendor/Flip.min.js',
      'assets/vendor/DrawSVGPlugin.min.js',
      'assets/vendor/CustomEase.min.js',
      'assets/vendor/motion.js',
      'assets/vendor/lenis.min.js',
    ];

    let isCancelled = false;

    const loadParallel = (scripts) =>
      Promise.all(
        scripts.map(
          (p) =>
            new Promise((resolve) => {
              const src = url(p);
              const existing = document.querySelector(`script[src="${src}"]`);
              if (existing) {
                if (existing.dataset.loaded === '1') return resolve();
                existing.addEventListener('load', resolve, { once: true });
                existing.addEventListener('error', resolve, { once: true });
                return;
              }
              const script = document.createElement('script');
              script.src = src;
              script.async = false;
              script.onload = () => {
                script.dataset.loaded = '1';
                resolve();
              };
              script.onerror = resolve;
              document.head.appendChild(script);
            })
        )
      );

    const loadScripts = async () => {
      await loadParallel(vendorScripts);
      if (isCancelled) return;
      window.dispatchEvent(new Event('eim-vendor-ready'));
      const mainSrc = `${url('assets/js/home-v2.js')}?v=2`;
      if (!document.querySelector(`script[src="${mainSrc}"]`)) {
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = mainSrc;
          script.async = false;
          script.onload = resolve;
          script.onerror = resolve;
          document.body.appendChild(script);
        });
      }
    };

    loadScripts();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <HeaderV2 />
      <main id="main">
        <HeroV2 />
        <ProofStripV2 />
        <DieselCostCalculatorV2 />
        <ReliefManifestoV2 />
        <SwapSequenceV2 />
        <MaitryiModelV2 />
        <EcosystemV2 />
        <IndustriesV2 />
        {/* <NetworkExplorerV2 /> — hidden from Home 2 for now (kept for internal page later) */}
        <TimelineProofV2 />
        <TalegaonRibbonV2 />
        <BackersV2 />
        <FaqV2 />
        <CareersV2 />
        <FleetAssessmentFormV2 />
      </main>
      <FooterV2 />
    </>
  );
}
