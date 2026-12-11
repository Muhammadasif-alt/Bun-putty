import Link from 'next/link';
import { notFound } from 'next/navigation';
import { menu } from '../../../menu-data';
import { itemPhoto, itemSlug } from '../../../menu/catalog';
import CategoryItems from '../../../menu/[category]/CategoryItems';
import '../../../restaurant/tailwind.css';
import { categories, itemLabel } from '../../menu-categories';
import styles from '../../menu.module.css';

export const metadata = { title: 'Build your deal | Bun & Patty', robots: { index: false, follow: false } };

export default async function Page3Deal({ params, searchParams }) {
  const { category } = await params;
  const { item } = await searchParams;
  const match = categories.find(([, slug, , , combo]) => slug === category && combo !== undefined);
  if (!match) notFound();

  const [title, slug, entries, photo, combo] = match;
  const items = entries.map(([name, price]) => [itemLabel(name), price, itemPhoto(itemLabel(name))]);
  const initialItem = Math.max(0, entries.findIndex(([name]) => itemSlug(name) === item));

  return (
    <main className={styles.deal}>
      <Link className={styles.dealLink} href={`/page3/menu#menu-${slug}`}>Back to full menu</Link>
      <h1>{title}</h1>
      <CategoryItems key={initialItem} items={items} initialItem={initialItem} categoryImage={photo} combo={combo} sides={menu[2][1]} />
    </main>
  );
}
