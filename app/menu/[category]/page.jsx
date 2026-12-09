import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { menu } from '../../menu-data';
import CategoryItems from './CategoryItems';
import '../../restaurant/tailwind.css';

const categories = {
  'smash-burgers': ['Smash', 'Burgers', '07_37_18', 0, 'Smash Burgers'],
  'chicken-veggie': ['Chicken &', 'Veggie', '07_37_10', 1, 'Chicken/Veggie Burgers'],
  'tenders-bowls': ['Tenders &', 'Loaded Bowls', '07_37_24', 3, 'Tenders & Bowls'],
};

export default async function CategoryPage({ params }) {
  const { category } = await params;
  if (!Object.hasOwn(categories, category)) notFound();

  const [title, accent, photo, menuIndex, subtitle] = categories[category];
  const image = `/images/ChatGPT Image Dec 9, 2026, ${photo} PM.png`;
  const combo = menuIndex !== 3;
  const featuredLayout = category === 'chicken-veggie';
  const items = menu[menuIndex][1].map(([name, price]) => [name === 'Classic' ? 'Classic Burger' : name, price]);

  return (
    <main className="mx-auto min-h-screen max-w-[1440px] bg-black px-4 pb-10 text-white sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 py-5">
        <Link href="/" className="flex items-center gap-3 text-center uppercase before:hidden before:h-0.5 before:w-12 before:bg-[#b1f000] after:hidden after:h-0.5 after:w-12 after:bg-[#b1f000] sm:before:block sm:after:block">
          <span><span className="block text-3xl leading-none font-black sm:text-4xl">Bun<span className="text-[#b1f000]">&amp;</span>Patty</span><span className="mt-1 block text-xs font-semibold tracking-[.18em]">{subtitle}</span></span>
        </Link>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-5 font-semibold">
          <Link href="/">Home</Link>
          <Link href="/#menu" className="rounded-full bg-[#b1f000] px-5 py-2 text-black">Menu</Link>
          <Link href="/#favorites">About</Link>
          <Link href="/locations">Locations</Link>
          <Link href="/locations#visit">Contact</Link>
        </nav>
      </header>
      <div className="mb-5 grid items-center gap-3 lg:grid-cols-[auto_1fr_auto_1fr] lg:gap-5">
        <Link href="/#menu" className="py-2 font-bold"><span className="mr-2 text-[#b1f000]">←</span>Back to Menu</Link>
        <span aria-hidden="true" className="hidden h-0.5 bg-[#b1f000] lg:block" />
        <h1 className="text-center text-4xl font-black italic sm:text-6xl xl:text-7xl">{title} <span className="text-[#b1f000]">{accent}</span></h1>
        <span aria-hidden="true" className="hidden h-0.5 bg-[#b1f000] lg:block" />
      </div>
      <div className={`grid items-start gap-3 ${featuredLayout ? '' : combo ? 'lg:grid-cols-[0.8fr_1.2fr]' : 'lg:grid-cols-[minmax(0,.86fr)_minmax(0,1.14fr)]'}`}>
        {!featuredLayout && (
          <div className={`relative mx-auto aspect-[3/2] w-full ${combo ? 'max-w-[600px]' : 'max-w-[690px] lg:scale-[1.06]'}`}>
            <Image src={image} alt="" fill priority sizes="(max-width: 1023px) 90vw, 42vw" className="object-contain" />
          </div>
        )}
        <CategoryItems items={items} image={image} combo={combo} sides={menu[2][1]} featuredLayout={featuredLayout} />
      </div>
      {combo && <p className="mt-8 rounded-2xl bg-[#b1f000] p-5 text-center text-xl font-black text-black sm:text-3xl">Buy any burger + side and get a FREE drink.</p>}
      {!combo && (
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {[
            ['Drinks', [['Canned Drink', '$1.99'], ['Bottled Drink', '$5.90'], ['Bottled Water', '$1.99']]],
            ['Desserts', [['Cheesecake', '$5.90']]],
          ].map(([label, entries]) => (
            <details key={label} className="rounded-3xl border-2 border-[#b1f000] bg-[#101010]">
              <summary className="cursor-pointer rounded-[20px] bg-[#b1f000] px-5 py-3 text-center text-2xl font-black text-black">{label}</summary>
              <dl className="grid gap-2 p-4">
                {entries.map(([name, price]) => <div key={name} className="flex justify-between gap-2"><dt>{name}</dt><dd className="font-bold text-[#b1f000]">{price}</dd></div>)}
              </dl>
            </details>
          ))}
        </div>
      )}
    </main>
  );
}
