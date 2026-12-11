import { menu } from '../menu-data';
import { additionalMenu, itemPhoto } from '../menu/catalog';

export const categories = [
  ['Smash Burgers', 'smash-burgers', menu[0][1], '/images/bg-image-3.png', true],
  ['Chicken & Veggie', 'chicken-veggie', menu[1][1], '/images/bg-image-2.png', true],
  ['Tenders & Loaded Bowls', 'tenders-bowls', menu[3][1], itemPhoto('Chicken tenders & fries'), false],
  ['Sides', 'sides', menu[2][1], itemPhoto('Poutine')],
  ['Desserts', 'desserts', additionalMenu[1][1], itemPhoto('Cheesecake')],
  ['Drinks', 'drinks', additionalMenu[0][1], itemPhoto('Canned Drink')],
];

export function itemLabel(name) {
  return name === 'Classic' ? 'Classic Burger' : name;
}
