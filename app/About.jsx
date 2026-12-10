import Image from 'next/image';
import './restaurant/tailwind.css';

const photos = [
  ['04_47_45', 'Mural & bar seating', 'object-center'],
  ['04_48_26', 'Dining room & counter', 'object-[50%_64%]'],
  ['04_48_04', 'Our lime-green wall', 'object-center'],
  ['04_48_09', 'Order counter', 'object-center'],
  ['04_48_15', 'Dining tables', 'object-[50%_62%]'],
  ['04_48_20', 'Inside the entrance', 'object-center'],
];

function RestaurantPhoto({ time, caption, position = 'object-center', featured = false }) {
  return (
    <figure className="rounded-2xl border border-[#51583b] bg-[#202217] p-2 shadow-[0_8px_0_#080906]">
      <div className={`relative overflow-hidden rounded-xl ${featured ? 'aspect-[3/2]' : 'aspect-[2/1]'}`}>
        <Image
          src={`/images/ChatGPT Image Dec 10, 2026, ${time} PM.png`}
          alt={caption}
          fill
          sizes={featured ? '(max-width: 767px) 94vw, 53vw' : '(max-width: 639px) 94vw, (max-width: 1023px) 47vw, 31vw'}
          className={`object-cover ${position}`}
        />
      </div>
      <figcaption className="px-2 pt-2 pb-1 text-left text-base font-bold sm:text-lg">{caption}</figcaption>
    </figure>
  );
}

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
          <RestaurantPhoto time="04_47_58" caption="Our storefront" position="object-[50%_34%]" featured />
        </div>
        <div className="mt-14 border-t border-[#42472d] pt-8 sm:mt-16 sm:pt-9">
          <h3 className="mb-6 text-3xl font-black tracking-tight sm:text-5xl">Inside Bun &amp; Patty</h3>
          <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map(([time, caption, position]) => <RestaurantPhoto key={time} time={time} caption={caption} position={position} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
