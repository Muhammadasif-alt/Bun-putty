import Link from 'next/link';
import { notFound } from 'next/navigation';
import { menu } from '../../menu-data';
import { additionalMenu, itemPhoto, itemSlug } from '../catalog';
import CategoryItems from './CategoryItems';
import '../../restaurant/tailwind.css';

const categories = {
  'smash-burgers': ['Smash Burgers', '07_37_18', 0],
  'chicken-veggie': ['Chicken & Veggie', '07_37_10', 1],
  'tenders-bowls': ['Tenders & Loaded Bowls', '07_37_24', 3],
};

export default async function CategoryPage({ params, searchParams }) {
  const { category } = await params;
  const { item, from } = await searchParams;
  if (!Object.hasOwn(categories, category)) notFound();

  const [title, photo, menuIndex] = categories[category];
  const categoryImage = `/images/ChatGPT Image Dec 9, 2026, ${photo} PM.png`;
  const combo = menuIndex !== 3;
  const items = menu[menuIndex][1].map(([name, price]) => {
    const label = name === 'Classic' ? 'Classic Burger' : name;
    return [label, price, itemPhoto(label)];
  });
  const initialItem = Math.max(0, menu[menuIndex][1].findIndex(([name]) => itemSlug(name) === item));

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-6 text-white sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1440px]">
        <header className="relative grid gap-3 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <Link href={from === 'page2' ? '/page2#deals' : `/menu#${category}`} className="inline-flex min-h-11 items-center gap-3 justify-self-start text-lg font-bold hover:text-[#c6f500]">
            <span aria-hidden="true" className="text-3xl text-[#c6f500]">←</span> {from === 'page2' ? 'Back to Deals' : 'Back to Full Menu'}
          </Link>
          <div className="text-center">
            <h1 className="text-4xl leading-none font-black tracking-tight italic sm:text-6xl">
              {combo ? <>Build Your <span className="text-[#c6f500]">Deal</span></> : title}
            </h1>
            <div aria-hidden="true" className="mx-auto mt-3 h-1.5 w-24 rounded-full bg-[#c6f500]" />
          </div>
        </header>
        <CategoryItems key={initialItem} items={items} initialItem={initialItem} categoryImage={categoryImage} combo={combo} sides={menu[2][1]} />
        {!combo && (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {additionalMenu.map(([label, entries]) => (
              <details key={label} className="rounded-2xl border border-neutral-700 bg-[#151515]">
                <summary className="cursor-pointer px-4 py-3 text-lg font-bold text-[#c6f500]">{label}</summary>
                <dl className="grid gap-2 border-t border-neutral-700 px-4 py-3">
                  {entries.map(([name, price]) => <div key={name} className="flex justify-between gap-2"><dt>{name}</dt><dd className="font-bold text-[#c6f500]">{price}</dd></div>)}
                </dl>
              </details>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
