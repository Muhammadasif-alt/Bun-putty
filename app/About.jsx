import Image from 'next/image';
import './restaurant/tailwind.css';

export default function About() {
  return (
    <section id="about" className="text-[#f6f3e8]" aria-labelledby="about-title">
      <div className="mx-auto max-w-[1376px]">
        <div className="grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <div aria-hidden="true" className="mb-7 h-1 w-16 bg-[#c6f500]" />
            <h2 id="about-title" className="text-5xl leading-[0.98] font-black tracking-tight sm:text-6xl lg:text-[clamp(4rem,6.5vw,6.75rem)]">
              About <span className="block text-[#c6f500]">Bun &amp; Patty</span>
            </h2>
            <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-[#e7e5d8] sm:text-2xl">Smash burgers, crispy chicken burgers, and house-cut fries.</p>
          </div>
          <figure className="rounded-2xl border border-[#51583b] bg-[#202217] p-2 shadow-[0_8px_0_#080906]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
              <Image
                src="/images/ChatGPT Image Dec 10, 2026, 04_47_58 PM.png"
                alt="Our storefront"
                fill
                sizes="(max-width: 767px) 94vw, 53vw"
                className="object-cover object-[50%_34%]"
              />
            </div>
            <figcaption className="px-2 pt-2 pb-1 text-left text-base font-bold sm:text-lg">Our storefront</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
