'use client';

import Image from 'next/image';
import { useState } from 'react';
import { itemPhoto } from '../catalog';

const addons = [['Extra Cheese', 100], ['Grilled Onions', 70]];
const cents = price => price ? Math.round(Number(price.slice(1)) * 100) : 0;
const money = amount => '$' + (amount / 100).toFixed(2);
const panel = 'deal-options-panel min-w-0 rounded-2xl border border-neutral-700 bg-[#191a14] p-4 sm:p-5';
const row = 'deal-option flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/5 has-checked:bg-[#353e14]';

export default function CategoryItems({ items, categoryImage, combo, sides, initialItem }) {
  const [selected, setSelected] = useState(initialItem);
  const [choices, setChoices] = useState({});
  const [cart, setCart] = useState([]);
  const [name, price, image] = items[selected];
  const customizable = combo || selected === 0;
  const { style = 'Regular', side = combo ? sides[0][0] : '', extras = [] } = choices[selected] ?? {};
  const sidePrice = customizable ? sides.find(([option]) => option === side)?.[1] : '';
  const sideImage = sidePrice ? itemPhoto(side) : null;
  const freeDrink = combo && Boolean(sidePrice);
  const drinkImage = freeDrink ? itemPhoto('Canned Drink') : null;
  const total = cents(price) + cents(sidePrice) + addons.reduce((sum, [option, amount]) => sum + (extras.includes(option) ? amount : 0), 0);

  function updateChoice(change) {
    setChoices(current => ({ ...current, [selected]: { ...current[selected], ...change } }));
  }

  function addItem(event) {
    event.preventDefault();
    setCart(current => [...current, { name, options: [combo && style, customizable && side, ...extras].filter(Boolean), total }]);
  }

  return (
    <>
      <div className="deal-photo-panel my-5 grid items-center gap-4 rounded-3xl bg-[radial-gradient(ellipse_at_center,#553215_0%,transparent_70%)] px-4 py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,.48fr)]">
        <figure className="min-w-0">
          <div className={`mx-auto grid max-w-[780px] items-center gap-2 sm:gap-4 ${sideImage || drinkImage ? 'grid-cols-[minmax(0,2.45fr)_minmax(0,1fr)]' : ''}`}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#141310]">
              <Image src={image ?? categoryImage} alt={image ? name : 'Category photo'} fill sizes={sideImage ? '(max-width: 767px) 65vw, 520px' : '(max-width: 767px) 90vw, 780px'} className={image ? 'object-cover' : 'object-contain'} />
            </div>
            {(sideImage || drinkImage) && <div className="grid gap-2">
              {sideImage && (
                <div className="relative aspect-video overflow-hidden rounded-xl bg-[#181818]">
                  <Image src={sideImage} alt={side} fill sizes="(max-width: 767px) 28vw, 230px" className="object-contain" />
                </div>
              )}
              {drinkImage && (
                <div className="relative aspect-video overflow-hidden rounded-xl bg-[#181818]">
                  <Image src={drinkImage} alt="Free canned drink" fill sizes="(max-width: 767px) 28vw, 230px" className="object-contain" />
                </div>
              )}
            </div>}
          </div>
          <figcaption aria-live="polite" className="mt-3 text-center text-sm font-semibold text-neutral-200">
            {name}{!image && ' · Category photo'}{sidePrice && ` + ${side}`}
          </figcaption>
        </figure>
        {combo && <p className="mx-auto max-w-[24ch] rounded-2xl bg-[#c6f500] px-5 py-4 text-center text-xl leading-tight font-black text-black italic sm:text-3xl">Free drink with any burger + side</p>}
      </div>

      <form onSubmit={addItem}>
        <div className="grid items-start gap-4 md:grid-cols-2">
          <div className={panel}>
            <fieldset className="min-w-0 border-0">
              <legend className="mb-3 text-2xl font-black sm:text-3xl">{combo ? 'Choose your burger' : 'Choose your tenders or bowl'}</legend>
              {items.map(([option, amount], index) => (
                <label key={option} className={row}>
                  <input type="radio" name="item" checked={selected === index} onChange={() => setSelected(index)} className="size-4 shrink-0 accent-[#c6f500]" />
                  <span>{option}</span><span className="ml-auto shrink-0 tabular-nums">{amount}</span>
                </label>
              ))}
            </fieldset>
          </div>
          {customizable && (
            <div className={panel}>
              <fieldset className="min-w-0 border-0">
                <legend className="mb-3 text-2xl font-black sm:text-3xl">Choose your side</legend>
                {[['', ''], ...sides].map(([option, amount]) => (
                  <label key={option} className={row}>
                    <input type="radio" name="side" checked={side === option} onChange={() => updateChoice({ side: option })} className="size-4 shrink-0 accent-[#c6f500]" />
                    <span>{option || 'No side'}</span><span className="ml-auto tabular-nums">{amount}</span>
                  </label>
                ))}
              </fieldset>
            </div>
          )}
        </div>
        {customizable && (
          <details className="deal-extras mt-4 rounded-2xl border border-neutral-700 bg-[#151515] px-4 py-3">
            <summary className="cursor-pointer font-bold">{combo ? 'Style and extras' : 'Extras'} <span className="font-normal text-neutral-300">(optional)</span></summary>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {combo && <fieldset className="min-w-0 border-0"><legend className="font-bold">Style</legend>
                {['Regular', 'Spicy'].map(option => (
                  <label key={option} className={row}><input type="radio" name="style" checked={style === option} onChange={() => updateChoice({ style: option })} className="accent-[#c6f500]" />{option}</label>
                ))}
              </fieldset>}
              <fieldset className="min-w-0 border-0"><legend className="font-bold">Extras</legend>
                {addons.map(([option, amount]) => (
                  <label key={option} className={row}><input type="checkbox" checked={extras.includes(option)} onChange={event => updateChoice({ extras: event.target.checked ? [...extras, option] : extras.filter(extra => extra !== option) })} className="accent-[#c6f500]" />
                    <span>{option}</span><span className="ml-auto tabular-nums">{money(amount)}</span>
                  </label>
                ))}
              </fieldset>
            </div>
          </details>
        )}
        <div className="deal-total mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#c6f500] bg-[#151710] p-4 sm:px-6">
          {freeDrink && <p className="deal-green-text font-black text-[#c6f500] sm:text-2xl">Free drink included</p>}
          <div aria-live="polite">
            <p className="text-sm text-neutral-300">Total before tax</p>
            <p className="text-3xl leading-tight font-black tabular-nums sm:text-4xl">{money(total)}</p>
          </div>
          <button type="submit" className="min-h-12 w-full rounded-xl bg-[#c6f500] px-5 py-2 text-lg font-black text-black hover:bg-[#d8ff40] sm:w-auto sm:min-w-40">Add to Cart</button>
        </div>
      </form>

      <p role="status" className="sr-only">{cart.length} items in cart</p>
      {cart.length > 0 && (
        <section className="deal-cart mt-5 rounded-2xl border border-neutral-700 bg-[#151515] p-4" aria-label="Cart">
          <h2 className="text-xl font-black">Cart · {cart.length} {cart.length === 1 ? 'item' : 'items'}</h2>
          {cart.map(({ name: cartName, options, total: cartTotal }, index) => (
            <div key={index} className="mt-3 flex justify-between gap-3 border-t border-neutral-700 pt-3">
              <div><p>{cartName} · {money(cartTotal)}</p>{options.length > 0 && <p className="text-sm text-neutral-300">{options.join(' · ')}</p>}</div>
              <button type="button" className="font-semibold text-[#c6f500] hover:underline" onClick={() => setCart(current => current.filter((_, position) => position !== index))}>Remove</button>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
