import Image from 'next/image';
import './restaurant/tailwind.css';

const favorites = [
  ['Smashed Beef Patties', 'd13b04db-7b3d-414e-b9e8-05e6717724b6', 'At Bun & Patty, we use 100% AAA beef, ground fresh every day with no additives or fillers. On order, we smash your patty on the griddle and season it with our house seasoning for crispy edges and a juicy center.'],
  ['Crispy Chicken Patties', '967b89b8-89b2-4c0d-9229-da5fbe30f9a0', 'Our crispy chicken and spicy crispy chicken patties are cooked fresh on order in refined peanut oil until golden and crispy. Spicy chicken is made spicy with a blend of spices before frying.'],
  ['House-Cut Fries & Dedicated Fryers', 'fries-clean', 'We cut our fries in-house and cook them until golden and crisp in highly refined, cholesterol-free peanut oil. Our house-cut fries are gluten-free and have their own dedicated fryers. We cook our chicken patties in separate fryers using the same type of peanut oil.'],
  ['Loaded Chicken/Smashed Beef Bowls', 'ChatGPT Image Dec 9, 2026, 07_37_24 PM', 'It starts with fresh-cut fries, plenty of cheese and a generous pour of savory sauce. Top with freshly prepared crispy chicken or a smashed beef patty. Make it your own with your choice of extra toppings.'],
];

export default function Favorites() {
  return (
    <section id="favorites" className="bg-black px-4 py-14 lg:px-5" aria-labelledby="favorites-title">
      <div className="mx-auto max-w-[1440px]">
        <h2 id="favorites-title" className="mb-8 text-4xl font-black text-white sm:text-5xl">Our Signature Favorites</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map(([title, photo, description]) => (
            <article key={title} className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#101010]">
              <div className="relative aspect-[3/2] bg-black">
                <Image src={`/images/${photo}.png`} alt="" fill sizes="(max-width: 639px) 95vw, (max-width: 1023px) 47vw, 24vw" className="object-contain" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-neutral-300">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
