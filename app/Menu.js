import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import './restaurant/tailwind.css';

const deals = [
  { title: 'Smash Burgers', photo: '07_37_18', anchor: 'smash-burgers', combo: true },
  { title: 'Chicken & Veggie', photo: '07_37_10', anchor: 'chicken-veggie', combo: true },
  { title: 'Tenders & Loaded Bowls', photo: '07_37_24', anchor: 'tenders-bowls' },
];

export default function Menu({ fullMenuHref = '/menu', categoryHrefPrefix = '/menu/' }) {
  return (
    <section id="menu" aria-labelledby="menu-title">
      <div className="mx-auto max-w-[1440px]">
        <h2 id="menu-title" className="mb-7 text-center text-5xl leading-none font-black tracking-tight text-[#fff2da] sm:mb-9 sm:text-7xl">
          Our <span className="text-[#c6f500]">Menu</span>
        </h2>
        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {deals.map(({ title, photo, anchor, combo }) => (
            <article key={anchor} className="mx-auto flex w-full max-w-[480px] flex-col overflow-hidden rounded-t-[50%_36%] rounded-b-[2rem] border border-[#605641] bg-[#1e1b15] shadow-[0_14px_24px_#0009]">
              <div className="relative aspect-[4/3] w-full bg-[radial-gradient(ellipse_at_50%_74%,#624112_0%,#30200c_40%,#15100a_73%)]">
                <Image src={`/images/ChatGPT Image Dec 9, 2026, ${photo} PM.png`} alt="" fill sizes="(max-width: 767px) min(480px, 94vw), (max-width: 1480px) 32vw, 467px" className="object-contain object-bottom px-[4%] pb-2" />
              </div>
              <div className="flex flex-1 flex-col items-center bg-gradient-to-b from-[#2b261d] to-[#171512] px-4 py-6 text-center lg:px-5">
                <h3 className="max-w-[15ch] text-3xl leading-[1.05] font-black tracking-tight text-balance text-[#fff2da] lg:text-[clamp(1.875rem,3vw,3rem)]">{title}</h3>
                {combo && <p className="mt-3 text-sm text-[#ede0c9]">Buy any burger + side and get a <strong className="text-[#c6f500]">free drink</strong>.</p>}
                <div className="mt-auto w-full max-w-[240px] pt-5">
                  <Button asChild variant="green">
                    <Link href={`${categoryHrefPrefix}${anchor}`} aria-label={`View ${title} menu`} className="w-full gap-3 !border-[#c6f500] !bg-[#c6f500] hover:!bg-[#d8ff40]">View Menu <span aria-hidden="true">→</span></Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7 text-center">
          <Button asChild variant="accent"><Link href={fullMenuHref}>View Full Menu</Link></Button>
        </div>
      </div>
    </section>
  );
}
