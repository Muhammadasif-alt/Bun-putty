import Link from 'next/link';
import { itemSlug } from '../../menu/catalog';
import { CategoryLinks, PreviewCard, previewCategories } from '../catalog';

export const metadata = { title: 'Page 2 Menu' };

export default function PreviewMenu() {
  return (
    <main className="preview-wrap preview-menu-page">
      <Link href="/page2" className="preview-text-link">← Back to Page 2</Link>
      <header className="preview-menu-title">
        <p className="preview-eyebrow">Bun &amp; Patty · Ottawa</p>
        <h1>Our <em>Menu.</em></h1>
        <p>Get a free drink with any burger and side.</p>
      </header>
      <CategoryLinks className="preview-pills" local />
      {previewCategories.map(([label, slug, items], index) => (
        <section key={slug} id={slug} className="preview-catalog-section" aria-labelledby={`preview-${slug}-title`}>
          <h2 id={`preview-${slug}-title`}>{label}</h2>
          <div className="preview-grid">
            {items.map(([name, price]) => <PreviewCard key={name} name={name} price={price} category={slug}>{index < 3 && <Link href={`/page2/deals/${slug}?item=${itemSlug(name)}`}>View Deal →</Link>}</PreviewCard>)}
          </div>
        </section>
      ))}
    </main>
  );
}
