import Link from 'next/link';
import { notFound } from 'next/navigation';
import { menu } from '../../../menu-data';
import CategoryItems from '../../../menu/[category]/CategoryItems';
import { itemPhoto, itemSlug } from '../../../menu/catalog';
import { previewCategories } from '../../catalog';
import '../../../restaurant/tailwind.css';

const categoryPhotos = ['07_37_18', '07_37_10', '07_37_24'];

export default async function PreviewDealPage({ params, searchParams }) {
  const { category } = await params;
  const { item } = await searchParams;
  const index = previewCategories.slice(0, 3).findIndex(([, slug]) => slug === category);
  if (index < 0) notFound();

  const [title, , entries] = previewCategories[index];
  const items = entries.map(([name, price]) => {
    const label = name === 'Classic' ? 'Classic Burger' : name;
    return [label, price, itemPhoto(label)];
  });
  const initialItem = Math.max(0, entries.findIndex(([name]) => itemSlug(name) === item));
  const categoryImage = `/images/ChatGPT Image Dec 9, 2026, ${categoryPhotos[index]} PM.png`;

  return (
    <main className="preview-wrap preview-deal-page">
      <Link href="/page2#deals" className="preview-text-link">← Back to Deals</Link>
      <header className="preview-deal-heading">
        <p className="preview-eyebrow">{title}</p>
        <h1>Build your <em>deal.</em></h1>
      </header>
      <CategoryItems key={initialItem} items={items} initialItem={initialItem} categoryImage={categoryImage} combo={index < 2} sides={menu[2][1]} />
    </main>
  );
}
