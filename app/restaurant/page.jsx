import Image from 'next/image';
import { Barlow_Condensed, Inter } from 'next/font/google';
import { Button } from '@/components/ui/button';
import { menu } from '../menu-data';
import LocationMap, { directionsUrl } from '../LocationMap';
import './tailwind.css';

const inter = Inter({ subsets: ['latin'] });
const condensed = Barlow_Condensed({ subsets: ['latin'], weight: '800' });

export const metadata = {
  title: 'Bun&Patty | Smash Burgers in Byward Market, Ottawa',
};

const orderUrl = 'https://www.ubereats.com/';
const heading = `${condensed.className} font-extrabold uppercase leading-none`;
const sectionTitle = `${heading} text-5xl md:text-[64px]`;
const sectionPadding = 'px-5 py-14 sm:px-8 lg:px-12 lg:py-[88px]';

const photos = [
  '13404202-9745-4779-9b4c-476383545b9c',
  'd13b04db-7b3d-414e-b9e8-05e6717724b6',
  '2aaafd75-c5e6-4afd-bceb-fe0c8c616025',
  '58ae7fb3-013c-4252-90dc-141ac83bffe4',
  'c4664271-fa53-4746-8024-8699e04b08c2',
];

const features = [
  ['100% AAA beef', 'Ground fresh every day, no additives or fillers.'],
  ['Smashed to order', 'Pressed on the griddle for crispy edges and a juicy center.'],
  ['House-cut fries', 'Gluten-free, with their own dedicated fryers.'],
  ['Crispy chicken', 'Cooked fresh in separate fryers, refined peanut oil.'],
];



const favorites = [
  menu[0][1][2],
  menu[1][1][0],
  menu[3][1][3],
  menu[2][1][3],
];

function OrderButton({ children = 'Order on UberEats', variant }) {
  return <Button asChild variant={variant}><a href={orderUrl}>{children}</a></Button>;
}

export default function RestaurantPage() {
  return (
    <div className="bg-white text-[#111]">
      <div className={`${inter.className} mx-auto max-w-[1440px]`}>
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e5e5] px-5 py-4 sm:px-8 lg:px-12">
          <a href="/restaurant" className={`${heading} text-4xl`}>Bun<span className="text-[#6a9a1f]">&amp;</span>Patty</a>
          <nav aria-label="Restaurant" className="flex flex-wrap items-center gap-4 text-[15px] font-medium sm:gap-7">
            <a href="#menu">Menu</a>
            <a href="#fav">Favorites</a>
            <a href="#visit">Visit</a>
            <OrderButton />
          </nav>
        </header>

        <main>
          <section className="grid items-center gap-10 bg-[#8dc63f] px-5 py-12 sm:px-8 md:grid-cols-2 lg:gap-12 lg:px-12 lg:py-[72px]">
            <div className="flex flex-col items-start gap-6">
              <p className="rounded-full bg-[#111] px-3.5 py-2 text-[13px] font-semibold tracking-widest text-white">BYWARD MARKET · OTTAWA</p>
              <h1 className={`${heading} text-[clamp(3.2rem,7.8vw,7rem)]`}>Smashed fresh.<br />Served crispy.</h1>
              <p className="max-w-[520px] text-xl leading-relaxed">100% AAA beef, house-cut fries and crispy chicken, cooked to order at 293 Dalhousie Street.</p>
              <div className="flex flex-wrap gap-4">
                <OrderButton variant="dark" />
                <Button asChild variant="outline"><a href="#menu">View menu</a></Button>
              </div>
            </div>
            <div className="relative aspect-square w-full max-w-[560px] overflow-hidden rounded-3xl justify-self-center">
              <Image src={`/images/${photos[0]}.png`} alt="Sesame bun cheeseburger with tomatoes" fill priority sizes="(max-width: 767px) 90vw, 45vw" className="object-cover" />
            </div>
          </section>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-3 bg-[#111] px-5 py-[18px] text-[15px] font-semibold text-white">
            <span>Free drink with any burger + side</span>
            <span>Gluten-free fries</span>
            <span>Peanut oil, cholesterol-free</span>
          </div>

          <section aria-label="Our ingredients" className="grid gap-6 px-5 pt-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12 lg:pt-[88px]">
            {features.map(([title, description]) => (
              <article key={title} className="rounded-2xl border-2 border-[#111] p-7">
                <h2 className={`${heading} text-[30px] text-[#4d7a0f]`}>{title}</h2>
                <p className="mt-3 leading-relaxed text-[#444]">{description}</p>
              </article>
            ))}
          </section>

          <section id="menu" className={sectionPadding}>
            <h2 className={sectionTitle}>The menu</h2>
            <p className="mt-3 mb-10 text-lg text-[#444]">Choose your burger, pick Regular or Spicy, then add a side. Toppings included: burger sauce, lettuce, tomato, onion, pickle.</p>
            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
              {menu.map(([category, items]) => (
                <article key={category} id={category.toLowerCase().replace(' & ', '-').replaceAll(' ', '-')} className="scroll-mt-6 rounded-[20px] bg-[#f3f9e8] p-6 sm:p-8">
                  <h3 className={`${heading} mb-2 text-[32px]`}>{category}</h3>
                  <dl>
                    {items.map(([name, price]) => (
                      <div key={name} className="flex justify-between gap-4 border-b border-[#d9e8c0] py-3">
                        <dt className="font-semibold">{name}</dt>
                        <dd className="font-medium tabular-nums">{price}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-[20px] bg-[#111] p-6 text-white sm:px-10 sm:py-8">
              <div>
                <h3 className={`${heading} text-[44px] text-[#8dc63f]`}>Make it a combo</h3>
                <p className="mt-2 text-lg">Buy any burger + side and get a free drink.</p>
              </div>
              <OrderButton variant="accent">Order now</OrderButton>
            </div>
          </section>

          <section id="fav" className={`${sectionPadding} bg-[#8dc63f]`}>
            <h2 className={sectionTitle}>Signature favorites</h2>
            <p className="mt-3 mb-8 lg:mb-10">Burger photos are for illustration.</p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {favorites.map(([name, price], index) => (
                <article key={name} className="rounded-[20px] bg-white p-5">
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image src={`/images/${photos[index + 1]}.png`} alt={index === 0 ? 'Double cheeseburger with fries' : ''} fill sizes="(max-width: 639px) 80vw, (max-width: 1023px) 42vw, 22vw" className="object-cover" />
                  </div>
                  <h3 className={`${heading} mt-4 text-[28px]`}>{name}</h3>
                  <p className="mt-1.5 text-[#444]">{price}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="visit" className={`${sectionPadding} grid gap-8 md:grid-cols-2 lg:gap-12`}>
            <div className="flex flex-col gap-4">
              <h2 className={sectionTitle}>Visit us</h2>
              <address className="text-lg leading-relaxed not-italic">293 Dalhousie Street, Unit 101<br />Byward Market, Ottawa</address>
              <div className="mt-2 flex flex-wrap gap-4">
                <OrderButton />
                <Button asChild variant="outline"><a href={directionsUrl}>Get directions</a></Button>
              </div>
            </div>
            <LocationMap className="min-h-80 w-full rounded-[20px] border-0 bg-[#eef6dc]" />
          </section>
        </main>

        <footer className="flex flex-wrap justify-between gap-4 bg-[#111] px-5 py-8 text-[15px] text-white sm:px-8 lg:px-12">
          <span>© 2026 Bun&amp;Patty</span>
          <a href="https://www.instagram.com/bunandpattycanada/">Instagram: @bunandpattycanada</a>
        </footer>
      </div>
    </div>
  );
}
