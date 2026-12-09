'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const addons = [['Extra Cheese', 100], ['Grilled Onions', 70]];
const cents = price => Math.round(Number(price.slice(1)) * 100);
const money = amount => '$' + (amount / 100).toFixed(2);

function DealOptions({ name, price, combo, sides, onAdd }) {
  const [style, setStyle] = useState('Regular');
  const [side, setSide] = useState(combo ? sides[0][0] : '');
  const [extras, setExtras] = useState([]);
  const sidePrice = sides.find(([option]) => option === side)?.[1];
  const total = cents(price) + (sidePrice ? cents(sidePrice) : 0)
    + addons.reduce((sum, [option, amount]) => sum + (extras.includes(option) ? amount : 0), 0);

  function submit(event) {
    event.preventDefault();
    onAdd({ name, options: [combo && style, side, ...extras].filter(Boolean), total });
  }

  return (
    <form aria-label={`Options for ${name}`} onSubmit={submit} className="border-t border-neutral-800 p-4 sm:p-5">
      <div className="grid gap-5 @md:grid-cols-2">
        <div className="grid content-start gap-4">
          {combo && (
            <fieldset className="min-w-0 border-0 p-0">
              <legend className="mb-2 font-bold">Style</legend>
              <div className="grid grid-cols-2 gap-2">
                {['Regular', 'Spicy'].map(option => (
                  <label key={option} className="flex cursor-pointer items-center justify-center rounded-lg bg-neutral-800 px-2 py-2 text-sm font-semibold has-checked:bg-[#b1f000] has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-[#b1f000]">
                    <input type="radio" name="style" checked={style === option} onChange={() => setStyle(option)} className="sr-only" />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <fieldset className="min-w-0 border-0 p-0">
            <legend className="mb-1 font-bold">Choose a side</legend>
            {[['', ''], ...sides].map(([option, amount]) => (
              <label key={option} className="flex cursor-pointer items-center gap-2 border-b border-neutral-800 py-2 text-sm last:border-0">
                <input type="radio" name="side" checked={side === option} onChange={() => setSide(option)} className="accent-[#b1f000]" />
                <span>{option || 'No side'}</span><span className="ml-auto tabular-nums text-neutral-300">{amount}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <fieldset className="min-w-0 border-0 p-0">
          <legend className="mb-1 font-bold">Extras <span className="text-sm font-normal text-neutral-400">· Optional</span></legend>
          {addons.map(([option, amount]) => (
            <label key={option} className="flex cursor-pointer items-center gap-2 border-b border-neutral-800 py-2 text-sm">
              <input type="checkbox" checked={extras.includes(option)} onChange={event => setExtras(event.target.checked ? [...extras, option] : extras.filter(extra => extra !== option))} className="accent-[#b1f000]" />
              <span>{option}</span><span className="ml-auto tabular-nums text-neutral-300">{money(amount)}</span>
            </label>
          ))}
          {combo && side && <p className="mt-3 text-sm font-semibold text-[#b1f000]">Free drink included</p>}
        </fieldset>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-4">
        <div aria-live="polite">
          <p className="text-xs text-neutral-400">Total before tax</p>
          <p className="text-xl font-black tabular-nums">{money(total)}</p>
        </div>
        <Button type="submit" variant="orange">Add to Cart</Button>
      </div>
    </form>
  );
}

export default function CategoryItems({ items, image, combo, sides, featuredLayout }) {
  const [cart, setCart] = useState([]);

  function addItem(item) {
    setCart(current => [...current, item]);
  }

  return (
    <div>
      <p role="status" className="sr-only">{cart.length} items in cart</p>
      <ul className={`grid list-none gap-4 ${featuredLayout ? 'lg:grid-cols-3' : ''}`}>
        {featuredLayout && (
          <li role="presentation" className="flex items-center justify-center">
            <div className="relative aspect-[3/2] w-full max-w-[560px]">
              <Image src={image} alt="" fill priority sizes="(max-width: 1023px) min(90vw, 560px), 33vw" className="object-contain" />
            </div>
          </li>
        )}
        {items.map(([name, price], index) => (
          <li key={name} className={`@container flex min-w-0 flex-col rounded-2xl border border-neutral-700 bg-[#101010] ${featuredLayout && index === 0 ? 'lg:col-span-2' : ''}`}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 p-3 sm:px-4">
              <div className="relative hidden h-14 w-20 shrink-0 sm:block"><Image src={image} alt="" fill sizes="80px" className="object-contain" /></div>
              <h2 className="min-w-0 flex-1 text-lg leading-tight font-black sm:text-xl">
                {name === 'Veggie burger (Beyond Meat)' ? <>Veggie Burger <span className="block text-sm font-medium text-neutral-300">Beyond Meat</span></> : name.endsWith(' (kids)') ? <>{name.replace(' (kids)', '')}<span className="block text-sm font-medium text-neutral-300">Kids Menu</span></> : name}
              </h2>
              <span className="font-black text-[#b1f000] sm:text-xl">{price}</span>
              {!combo && index > 0 && (
                <Button type="button" variant="orange" aria-label={`Add ${name} to cart`} onClick={() => addItem({ name, options: [], total: cents(price) })}>Add +</Button>
              )}
            </div>
            {(combo || index === 0) && <DealOptions name={name} price={price} combo={combo} sides={sides} onAdd={addItem} />}
          </li>
        ))}
      </ul>

      {cart.length > 0 && (
        <section className="mt-5 rounded-2xl border border-neutral-700 bg-[#101010] p-4" aria-label="Cart">
          <h2 className="text-lg font-bold">Cart · {cart.length} {cart.length === 1 ? 'item' : 'items'}</h2>
          {cart.map(({ name, options, total }, index) => (
            <div key={index} className="mt-3 flex justify-between gap-3 border-t border-neutral-700 pt-3">
              <div><p>{name} · {money(total)}</p>{options.length > 0 && <p className="text-sm text-neutral-300">{options.join(' · ')}</p>}</div>
              <button type="button" onClick={() => setCart(current => current.filter((_, position) => position !== index))}>Remove</button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
