import Image from 'next/image';
import Link from 'next/link';
import { menu } from '../menu-data';
import { additionalMenu, itemPhoto, itemSlug } from './catalog';
import '../restaurant/tailwind.css';

const categories = [
  ['Smash Burgers', 'smash-burgers', menu[0][1], true],
  ['Chicken & Veggie', 'chicken-veggie', menu[1][1], true],
  ['Tenders & Bowls', 'tenders-bowls', menu[3][1], true],
  ['Sides', 'sides', menu[2][1]],
  ['Desserts', 'desserts', additionalMenu[1][1]],
  ['Drinks', 'drinks', additionalMenu[0][1]],
];

export const metadata = { title: 'Full Menu | Bun & Patty' };

function MenuCard({ name, price, href, drink }) {
  const label = name === 'Classic' ? 'Classic Burger' : name;
  const photo = itemPhoto(label);
  const content = (
    <>
      {photo ? (
        <div className="relative aspect-video bg-[#181818]">
          <Image src={photo} alt="" fill sizes="(max-width: 639px) 46vw, (max-width: 1023px) 31vw, 410px" className={drink ? 'object-contain py-2' : 'object-cover'} />
        </div>
      ) : (
        <div className="grid aspect-video place-items-center bg-[#1c1c18] text-sm text-neutral-400">Photo coming soon</div>
      )}
      <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-2 gap-y-1 px-3 py-3 sm:px-4">
        <h3 className="text-base leading-tight font-bold sm:text-lg">{label}</h3>
        <span className="font-black whitespace-nowrap text-[#c6f500]">{price}</span>
      </div>
    </>
  );
  const style = 'flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-neutral-700 bg-[#171717]';

  return href ? <Link href={href} className={`${style} hover:border-[#c6f500] focus-visible:border-[#c6f500]`}>{content}</Link> : <article className={style}>{content}</article>;
}

export default function FullMenuPage() {
  return (
    <main className="min-h-screen bg-[#101010] text-[#fff4e0]">
      <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside className="border-b border-neutral-700 bg-[#181818] px-4 py-4 lg:border-r lg:border-b-0 lg:border-r-[#66712a] lg:px-5">
          <div className="lg:sticky lg:top-5">
            <Link href="/#menu" className="mb-4 flex min-h-11 w-fit items-center gap-2 rounded-lg bg-[#c6f500] px-3 py-2 text-sm font-black text-black hover:bg-[#d8ff40]">
              <span aria-hidden="true">←</span> Back to Menu
            </Link>
            <Link href="/" className="inline-block text-3xl leading-none font-black tracking-tight hover:text-[#c6f500]">Bun <span className="text-[#c6f500]">&amp;</span> Patty</Link>
            <nav aria-label="Menu categories" className="mt-4 flex flex-wrap gap-2 lg:mt-8 lg:flex-col">
              {categories.map(([label, slug]) => (
                <a key={slug} href={`#${slug}`} className="rounded-lg border border-neutral-700 px-3 py-2 text-sm font-bold hover:border-[#c6f500] hover:bg-[#c6f500] hover:text-black lg:text-base">{label}</a>
              ))}
            </nav>
          </div>
        </aside>
        <div className="min-w-0 px-4 py-7 sm:px-6 lg:px-8">
          <h1 className="mb-7 flex items-center gap-3 text-center text-4xl leading-none font-black tracking-tight before:h-0.5 before:flex-1 before:bg-[#c6f500] after:h-0.5 after:flex-1 after:bg-[#c6f500] sm:text-6xl">Full Menu</h1>
          {categories.map(([label, slug, items, configurable]) => (
            <section key={slug} id={slug} className="mb-8 scroll-mt-4" aria-labelledby={`${slug}-title`}>
              <h2 id={`${slug}-title`} className="mb-3 flex items-center gap-3 text-2xl font-black tracking-tight after:h-px after:flex-1 after:bg-[#c6f500] sm:text-3xl">{label}</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {items.map(([name, price]) => <MenuCard key={name} name={name} price={price} drink={slug === 'drinks'} href={configurable ? `/menu/${slug}?item=${itemSlug(name)}` : undefined} />)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
