'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const features = [
  {
    category: 'Smash Burgers',
    title: 'Smashed fresh.',
    accent: 'Stacked high.',
    description: '100% AAA beef, ground fresh daily and smashed to order for crispy edges and a juicy center.',
    photo: '07_37_18',
    alt: 'Double smash burger on a wooden board',
  },
  {
    category: 'Chicken & Veggie',
    title: 'Crispy chicken.',
    accent: 'Veggie favorites.',
    description: 'Try our crispy chicken classic or spicy, or go for the grilled chicken or Beyond Meat veggie burger.',
    photo: '07_37_10',
    alt: 'Crispy chicken burger on a wooden board',
  },
  {
    category: 'Tenders & Bowls',
    title: 'Golden tenders.',
    accent: 'Loaded bowls.',
    description: 'Dig into crispy tenders or house-cut fries loaded with cheese, savory sauce and your choice of chicken or smashed beef.',
    photo: '07_37_24',
    alt: 'Loaded fries bowl with crispy chicken tenders',
  },
];

export default function PreviewHero() {
  const [selected, setSelected] = useState(1);
  const [autoplay, setAutoplay] = useState(false);
  const feature = features[selected];

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setAutoplay(!motion.matches);
    syncPreference();
    motion.addEventListener('change', syncPreference);
    return () => motion.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setSelected(current => (current + 1) % features.length), 5000);
    return () => window.clearTimeout(timer);
  }, [autoplay, selected]);

  return (
    <section className="preview-hero-section preview-wrap" aria-labelledby="preview-title">
      <div className="preview-hero">
        <div className="preview-hero-copy">
          <p className="preview-eyebrow">ByWard Market · Ottawa</p>
          <div aria-live={autoplay ? 'off' : 'polite'}>
            <h1 id="preview-title">{feature.title}<br /><em>{feature.accent}</em></h1>
            <p className="preview-hero-description">{feature.description}</p>
          </div>
          <div className="preview-actions">
            <Link href="/page2/menu" className="preview-button">View Full Menu <span aria-hidden="true">→</span></Link>
            <a href="#visit" className="preview-button preview-outline">Find Us</a>
          </div>
        </div>
        <div className="preview-hero-visual">
          <div className="preview-hero-image">
            <Image src={`/images/ChatGPT Image Dec 9, 2026, ${feature.photo} PM.png`} alt={feature.alt} fill priority={selected === 1} sizes="(max-width: 760px) 90vw, 48vw" />
          </div>
        </div>
      </div>
      <div className="preview-hero-controls" role="group" aria-label="Featured menu category">
        {features.map(({ category }, index) => (
          <button key={category} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{category}</button>
        ))}
      </div>
    </section>
  );
}
