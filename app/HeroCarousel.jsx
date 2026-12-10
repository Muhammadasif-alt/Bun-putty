'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const slides = [
  {
    title: 'The Ultimate',
    accent: 'Burger',
    finish: ' Haven',
    description: 'Fresh-ground AAA beef, smashed to order and served with your choice of side.',
    image: '/images/bg-image-1.png',
    label: 'Smash burger and poutine',
  },
  {
    title: 'Golden &',
    accent: 'Crispy',
    finish: ' Chicken',
    description: 'Crispy chicken burgers fried to order. Go classic or spicy and pair yours with a side.',
    image: '/images/bg-image-2.png',
    label: 'Crispy chicken burger and onion rings',
  },
  {
    title: 'Double Up',
    accent: 'Smash',
    finish: ' Burgers',
    description: 'Stacked smash patties, melted cheese and house-cut fries. Add a side to any burger and get a free drink.',
    image: '/images/bg-image-3.png',
    label: 'Double smash burger and fries',
  },
];

export default function HeroCarousel({ children, orderUrl }) {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const slide = slides[selected];

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setSelected(current => (current + 1) % slides.length), 5000);
    return () => window.clearTimeout(timer);
  }, [selected, playing]);

  return (
    <div className="hero" aria-label="Featured menu">
      <div className="hero-picture" aria-hidden="true">
        {slides.map(({ image }, index) => (
          <Image key={image} src={image} alt="" fill priority={index === 0} sizes="100vw" className={index === selected ? 'hero-slide hero-slide-active' : 'hero-slide'} />
        ))}
      </div>
      {children}
      <section className="copy" aria-label="Featured burger">
        <p className="kicker">FRESH <i /> TASTY <i /> LOCAL <b /></p>
        <div aria-live={playing ? 'off' : 'polite'}>
          <h1><span>{slide.title}</span><span><em>{slide.accent}</em>{slide.finish}</span></h1>
          <p className="lead">{slide.description}</p>
        </div>
        <div className="cta">
          <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="btn order-now">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 3l16 16M20 3L4 19M7 3v6M5 3v4a2 2 0 0 0 4 0V3" /></svg>
            Order Now <span aria-hidden="true">→</span>
          </a>
          <Link href="#menu" className="viewmenu">
            <span className="play"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg></span>
            View Menu
          </Link>
        </div>
      </section>
      <div className="hero-controls" role="group" aria-label="Hero slides">
        {slides.map(({ image, label }, index) => (
          <button key={image} className="hero-dot" type="button" aria-label={label} aria-pressed={index === selected} onClick={() => setSelected(index)} />
        ))}
        <button type="button" className="hero-rotation" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(current => !current)}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
        </button>
      </div>
    </div>
  );
}
