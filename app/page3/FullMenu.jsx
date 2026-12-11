'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { itemPhoto, itemSlug } from '../menu/catalog';
import { categories, itemLabel } from './menu-categories';
import styles from './menu.module.css';

function MenuCategory({ category }) {
  const [title, slug, entries, photo, combo] = category;
  const [selection, setSelection] = useState(null);
  const selectedPhoto = selection && itemPhoto(selection);

  return (
    <section id={`menu-${slug}`} className={styles.category} aria-labelledby={`title-${slug}`}>
      <div>
        <h3 id={`title-${slug}`}>{title}</h3>
        {combo ? <p className={styles.note}>Get a free drink with any burger and side.</p> : null}
        <ul className={styles.rows}>
          {entries.map(([name, price]) => {
            const label = itemLabel(name);

            return (
              <li key={name} className={styles.row}>
                <button type="button" aria-pressed={selection === label} onClick={() => setSelection(label)}>
                  <span>{label}</span><span className={styles.price}>{price}</span>
                </button>
                {combo !== undefined ? (
                  <Link className={styles.dealLink} href={`/page3/deals/${slug}?item=${itemSlug(name)}`}>View deal <span className="sr-only">for {label}</span></Link>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
      <figure className={styles.photo}>
        <Image key={selectedPhoto || photo} src={selectedPhoto || photo} alt={selectedPhoto ? selection : ''} fill sizes="(max-width: 720px) 100vw, 41vw" />
      </figure>
    </section>
  );
}

export default function FullMenu() {
  return (
    <section id="menu" className={styles.menu} aria-labelledby="page3-menu-title">
      <h2 id="page3-menu-title">Our <span>Menu</span></h2>
      <nav className={styles.categoryLinks} aria-label="Menu categories">
        {categories.map(([title, slug]) => <Link key={slug} href={`#menu-${slug}`}>{title}</Link>)}
      </nav>
      {categories.map(category => <MenuCategory key={category[1]} category={category} />)}
    </section>
  );
}
