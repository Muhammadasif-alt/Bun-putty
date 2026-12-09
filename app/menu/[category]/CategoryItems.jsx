'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

const addons = [['Extra Cheese', 100], ['Grilled Onions', 70]];
const cents = price => Math.round(Number(price.slice(1)) * 100);
const money = amount => '$' + (amount / 100).toFixed(2);

export default function CategoryItems({ items, image, combo, sides }) {
  const customizer = useRef(null);
  const [selected, setSelected] = useState(null);
  const [style, setStyle] = useState('Regular');
  const [side, setSide] = useState('');
  const [extras, setExtras] = useState([]);
  const [cart, setCart] = useState([]);
  const sidePrice = sides.find(([name]) => name === side)?.[1];
  const total = (selected ? cents(selected[1]) : 0) + (sidePrice ? cents(sidePrice) : 0)
    + addons.reduce((sum, [name, price]) => sum + (extras.includes(name) ? price : 0), 0);

  function customize(item) {
    setSelected(item);
    setStyle('Regular');
    setSide(combo ? sides[0][0] : '');
    setExtras([]);
    requestAnimationFrame(() => customizer.current?.focus());
  }

  function addToCart(event) {
    event.preventDefault();
    setCart(current => [...current, { name: selected[0], options: [combo && style, side, ...extras].filter(Boolean), total }]);
    setSelected(null);
  }

  return (
    <div>
      <ul className={`grid list-none ${combo ? 'gap-3' : 'gap-2.5'}`}>
        {items.map(([name, price], index) => (
          <li key={name} className={`grid grid-cols-[1fr_auto] items-center gap-3 rounded-2xl border border-neutral-700 bg-[#101010] p-3 ${combo ? 'sm:grid-cols-[84px_1fr_auto_auto]' : 'sm:grid-cols-[108px_1fr_auto_auto] xl:grid-cols-[132px_1fr_auto_auto]'}`}>
            <div className={`relative hidden sm:block ${combo ? 'h-14' : 'h-[76px]'}`}><Image src={image} alt="" fill sizes={combo ? '84px' : '(min-width: 1280px) 132px, 108px'} className="object-contain" /></div>
            <h2 className="text-lg leading-tight font-black sm:text-xl">
              {name === 'Veggie burger (Beyond Meat)' ? <>Veggie Burger <span className="block text-sm font-medium text-neutral-300">Beyond Meat</span></> : name.endsWith(' (kids)') ? <>{name.replace(' (kids)', '')}<span className="block text-sm font-medium text-neutral-300">Kids Menu</span></> : name}
            </h2>
            <span className="font-black text-[#b1f000] sm:border-l sm:border-[#b1f000] sm:px-3 sm:text-xl">{price}</span>
            {combo || index === 0 ? (
              <Button type="button" variant="orange" aria-expanded={selected?.[0] === name} aria-controls={selected ? 'customize-panel' : undefined} onClick={() => customize([name, price])}>Customize +</Button>
            ) : (
              <Button type="button" variant="orange" aria-label={`Add ${name} to cart`} onClick={() => setCart(current => [...current, { name, options: [], total: cents(price) }])}>Add +</Button>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-5" aria-live="polite">
        {cart.length > 0 && (
          <section className="rounded-2xl border border-neutral-700 bg-[#101010] p-4" aria-label="Cart">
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
      {selected && (
        <section id="customize-panel" ref={customizer} tabIndex={-1} aria-labelledby="customize-title" className="mt-5 scroll-mt-4 rounded-3xl border border-neutral-500 bg-[#111] p-4 text-white sm:p-6">
          <form onSubmit={addToCart}>
            <div className="flex items-start justify-between gap-3">
              <h2 id="customize-title" className="text-3xl font-black italic sm:text-5xl">Customize <span className="text-[#b1f000]">{selected[0]}</span></h2>
              <button type="button" aria-label="Close customization" onClick={() => setSelected(null)} className="px-2 text-3xl">×</button>
            </div>
            <div className="mt-5 grid gap-5 xl:grid-cols-[.72fr_1.28fr]">
              <div className="flex flex-col justify-center rounded-2xl bg-black p-3">
                <div className="relative aspect-[3/2]"><Image src={image} alt="" fill sizes="(max-width: 767px) 85vw, 380px" className="object-contain" /></div>
                <p className="flex flex-wrap justify-center gap-2 text-center text-xl font-black">{selected[0]} <span className="rounded-full bg-[#b1f000] px-3 text-black">{selected[1]}</span></p>
              </div>
              <div className="grid gap-4 sm:grid-cols-[1.1fr_.9fr]">
                <div className="grid content-start gap-3">
                {combo && (
                  <fieldset className="min-w-0 rounded-xl border border-neutral-600 p-3">
                    <legend className="px-2 font-bold">Choose your style</legend>
                    <div className="flex gap-5">
                      {['Regular', 'Spicy'].map(option => <label key={option} className="flex items-center gap-2"><input type="radio" name="style" checked={style === option} onChange={() => setStyle(option)} className="accent-[#b1f000]" />{option}</label>)}
                    </div>
                  </fieldset>
                )}
                <fieldset className="min-w-0 rounded-xl border border-neutral-600 p-3">
                  <legend className="px-2 font-bold">Choose your side</legend>
                  {[['', 'No side'], ...sides].map(([name, price]) => <label key={name} className="flex items-center gap-2 py-1.5"><input type="radio" name="side" checked={side === name} onChange={() => setSide(name)} className="accent-[#b1f000]" /><span>{name || price}</span>{name && <span className="ml-auto">{price}</span>}</label>)}
                </fieldset>
                </div>
                <div className="grid content-start gap-3">
                <fieldset className="min-w-0 rounded-xl border border-neutral-600 p-3">
                  <legend className="px-2 font-bold">Add-ons (optional)</legend>
                  {addons.map(([name, price]) => <label key={name} className="flex items-center gap-2 py-1.5"><input type="checkbox" checked={extras.includes(name)} onChange={event => setExtras(event.target.checked ? [...extras, name] : extras.filter(extra => extra !== name))} className="accent-[#b1f000]" />{name}<span className="ml-auto">{money(price)}</span></label>)}
                </fieldset>
                {combo && side && <p className="rounded-xl border-2 border-[#b1f000] p-3 text-center font-bold text-[#b1f000]">FREE drink included</p>}
                </div>
                <div className="grid sm:col-span-2">
                <Button type="submit" variant="orange">Add to Cart · {money(total)} before tax</Button>
                </div>
              </div>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
