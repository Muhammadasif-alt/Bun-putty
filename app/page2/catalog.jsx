import Image from 'next/image';
import Link from 'next/link';
import { menu } from '../menu-data';
import { additionalMenu, itemPhoto } from '../menu/catalog';

export const previewCategories = [
  ['Smash Burgers', 'smash-burgers', menu[0][1]],
  ['Chicken & Veggie', 'chicken-veggie', menu[1][1]],
  ['Tenders & Bowls', 'tenders-bowls', menu[3][1]],
  ['Sides', 'sides', menu[2][1]],
  ['Desserts', 'desserts', additionalMenu[1][1]],
  ['Drinks', 'drinks', additionalMenu[0][1]],
];

export function PreviewCard({ name, price, category, children }) {
  const label = name === 'Classic' ? 'Classic Burger' : name;
  const photo = itemPhoto(label);
  return (
    <article className="preview-card">
      {photo && (
        <div className={`preview-card-image ${category === 'drinks' ? 'preview-card-drink' : ''}`}>
          <Image src={photo} alt="" fill sizes="(max-width: 540px) 46vw, (max-width: 900px) 30vw, 290px" />
        </div>
      )}
      <div className="preview-card-body">
        <h3>{label}</h3>
        <p>{price}</p>
        {children}
      </div>
    </article>
  );
}

export function CategoryLinks({ className, local = false, categories = previewCategories }) {
  return (
    <nav className={className} aria-label="Menu categories">
      {categories.map(([name, slug]) => (
        <Link key={slug} href={`${local ? '' : '/page2/menu'}#${slug}`}>{name}</Link>
      ))}
    </nav>
  );
}
