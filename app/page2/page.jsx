import Image from 'next/image';
import Link from 'next/link';
import { directionsUrl } from '../LocationMap';
import Reviews from '../Reviews';
import chefPhoto from '../../public/images/about-chef.png';
import PreviewHero from './PreviewHero';
import { CategoryLinks, PreviewCard, previewCategories } from './catalog';

const favorites = [
  [0, 2],
  [1, 0],
  [2, 2],
  [3, 0],
];

const dealPhotos = ['07_37_18', '07_37_10', '07_37_24'];

export default function PreviewHome() {
  return (
    <main>
      <PreviewHero />
      <section className="preview-section preview-wrap" aria-labelledby="popular-title">
        <div className="preview-section-head">
          <h2 id="popular-title">Popular <em>picks.</em></h2>
          <Link href="/page2/menu" className="preview-text-link">View full menu →</Link>
        </div>
        <div className="preview-grid">
          {favorites.map(([category, index]) => {
            const [, slug, entries] = previewCategories[category];
            const [name, price] = entries[index];
            return <PreviewCard key={name} name={name} price={price}><Link href={`/page2/menu#${slug}`}>View category →</Link></PreviewCard>;
          })}
        </div>
      </section>
      <section id="deals" className="preview-section preview-wrap" aria-labelledby="preview-deals-title">
        <div className="preview-section-head">
          <h2 id="preview-deals-title">Build your <em>deal.</em></h2>
          <p>Free drink with any burger and side.</p>
        </div>
        <div className="preview-deal-grid">
          {previewCategories.slice(0, 3).map(([title, slug], index) => (
            <Link key={slug} href={`/menu/${slug}?from=page2`} className="preview-deal-card" aria-label={`View ${title} deal`}>
              <div className="preview-deal-photo">
                <Image src={`/images/ChatGPT Image Dec 9, 2026, ${dealPhotos[index]} PM.png`} alt="" fill sizes="(max-width: 540px) 90vw, 33vw" />
              </div>
              <div className="preview-deal-copy">
                <h3>{title}</h3>
                <span className="preview-button">View Deal <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section id="about" className="preview-about-section" aria-labelledby="preview-about-title">
        <div className="preview-section preview-wrap preview-about">
        <div className="preview-chef-photo">
          <Image src={chefPhoto} alt="Chef holding a plate of food" unoptimized />
        </div>
        <div>
          <p className="preview-eyebrow">About Bun &amp; Patty</p>
          <h2 id="preview-about-title">Fresh food.<br /><em>Made to order.</em></h2>
          <p>We grind our 100% AAA beef fresh daily and smash each patty on the griddle to order. Our crispy chicken and house-cut fries are cooked in refined peanut oil.</p>
          <ul className="preview-about-features">
            {['100% AAA beef', 'Ground fresh daily', 'Smashed to order', 'Crispy chicken', 'House-cut fries', 'Dedicated fryers for fries'].map(feature => (
              <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
            ))}
          </ul>
          <Link href="/page2/menu" className="preview-button">Explore the Menu <span aria-hidden="true">→</span></Link>
        </div>
        </div>
      </section>
      <section className="preview-section preview-wrap" aria-labelledby="preview-menu-title">
        <div className="preview-menu-banner">
          <div>
            <h2 id="preview-menu-title">Find your <em>favorite.</em></h2>
            <p>Get a free drink with any burger and side.</p>
          </div>
          <CategoryLinks className="preview-pills" />
        </div>
      </section>
      <div className="preview-section preview-wrap preview-reviews"><Reviews /></div>
      <section id="visit" className="preview-section preview-wrap preview-visit" aria-labelledby="preview-visit-title">
        <div>
          <p className="preview-eyebrow">ByWard Market</p>
          <h2 id="preview-visit-title">Come <em>hungry.</em></h2>
          <address>293 Dalhousie Street, Unit 101<br />Ottawa, ON K1N 7E5</address>
          <div className="preview-actions"><a href={directionsUrl} className="preview-button">Get Directions ↗</a></div>
        </div>
        <div className="preview-store-photo">
          <Image src="/images/ChatGPT Image Dec 10, 2026, 04_48_09 PM.png" alt="Bun & Patty order counter and dining area" fill sizes="(max-width: 760px) 90vw, 48vw" />
        </div>
      </section>
    </main>
  );
}
