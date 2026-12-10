import Image from 'next/image';
import './restaurant/tailwind.css';

const favorites = [
  {
    title: 'Smashed Beef Patties',
    photo: '07_37_18',
    description: '100% AAA beef, ground fresh daily and smashed to order.',
  },
  {
    title: 'Crispy Chicken Patties',
    photo: '07_37_10',
    description: 'Fried to order in refined peanut oil. Try it classic or spicy.',
  },
  {
    title: 'Loaded Bowls',
    photo: '07_37_24',
    description: 'House-cut fries, cheese and savory sauce, topped with crispy chicken or smashed beef.',
  },
];

export default function Favorites({ light = false }) {
  return (
    <section id="favorites" className={light ? 'preview-section preview-wrap preview-favorites' : undefined} aria-labelledby="favorites-title">
      <div className="mx-auto max-w-[1440px]">
        <h2 id="favorites-title" className="mb-7 text-4xl leading-none font-black tracking-tight text-[#fff4e0] sm:text-5xl lg:mb-9 lg:text-6xl">
          Our <span className="text-[#c6f500]">Signature Favorites</span>
        </h2>
        <div className="grid gap-4 md:gap-5 lg:grid-cols-[1.06fr_1fr] lg:grid-rows-2">
          {favorites.map(({ title, photo, description }, index) => {
            const featured = index === 0;

            return (
              <article key={title} className={`grid overflow-hidden rounded-3xl border border-[#766c4b] bg-[#15130f] shadow-[0_14px_26px_#0008] ${featured ? 'lg:row-span-2 lg:grid-rows-[1fr_auto]' : 'sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]'}`}>
                <div className={`favorites-photo relative bg-[radial-gradient(ellipse_at_50%_65%,#593810_0%,#21190f_52%,#15130f_77%)] ${featured ? 'aspect-[5/3] lg:aspect-auto lg:min-h-[360px]' : 'aspect-[3/2] sm:col-start-2 sm:row-start-1 sm:aspect-auto sm:min-h-[225px]'}`}>
                  <Image
                    src={`/images/ChatGPT Image Dec 9, 2026, ${photo} PM.png`}
                    alt=""
                    fill
                    sizes={featured ? '(max-width: 1023px) 94vw, 50vw' : '(max-width: 639px) 94vw, (max-width: 1023px) 52vw, 28vw'}
                    className="object-contain p-2 sm:p-3"
                  />
                </div>
                <div className={`favorites-copy relative self-center px-5 pb-6 text-[#fff4e0] sm:px-7 ${featured ? 'lg:px-9 lg:pb-8' : 'sm:col-start-1 sm:row-start-1 sm:py-6'}`}>
                  <h3 className={`leading-tight font-black tracking-tight text-balance ${featured ? 'text-3xl lg:text-4xl' : 'text-2xl lg:text-3xl'}`}>{title}</h3>
                  <p className="mt-2 max-w-[36ch] text-base leading-snug text-[#f0e5d1] sm:text-lg">{description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
