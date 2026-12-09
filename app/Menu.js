import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import './restaurant/tailwind.css';

const deals = [
  { title: 'Smash Burgers', photo: '07_37_18', anchor: 'smash-burgers', combo: true },
  { title: 'Chicken & Veggie', photo: '07_37_10', anchor: 'chicken-veggie', combo: true },
  { title: 'Tenders & Loaded Bowls', photo: '07_37_24', anchor: 'tenders-bowls' },
];

export default function Menu() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-black px-4 py-14 sm:py-20 lg:px-5">
      <div className="mx-auto max-w-[1440px]">
        <h2 id="menu-title" className="mb-3 text-center text-5xl font-black italic text-white sm:mb-6 sm:text-7xl">
          Our <span className="text-[#a8ed00]">Menu</span>
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {deals.map(({ title, photo, anchor, combo }) => (
            <article key={anchor} className="mx-auto flex w-full max-w-[480px] flex-col">
              <div className="relative aspect-[3/2] w-full">
                <Image src={`/images/ChatGPT Image Dec 9, 2026, ${photo} PM.png`} alt="" fill sizes="(max-width: 767px) min(480px, 96vw), (max-width: 1480px) 32vw, 467px" className="object-contain" />
              </div>
              <div className="flex flex-1 flex-col items-center rounded-3xl border border-neutral-700 bg-[#111] px-3 py-5 text-center lg:px-4">
                <h3 className="text-2xl leading-tight font-black text-[#a8ed00] lg:text-[clamp(1.5rem,2.55vw,2.65rem)]">{title}</h3>
                {combo && <p className="mt-3 rounded-xl bg-[#a8ed00] px-3 py-2 text-sm font-bold text-black lg:text-base">Buy any burger + side and get a <strong>FREE</strong> drink.</p>}
                <div className="mt-auto pt-5">
                  <Button asChild variant="orange">
                    <Link href={`/menu/${anchor}`} aria-label={`View ${title} menu`}>View Menu</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
