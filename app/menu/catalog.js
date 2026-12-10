export const itemPhotos = {
  'Classic Burger': '2aaafd75-c5e6-4afd-bceb-fe0c8c616025',
  Cheeseburger: '58ae7fb3-013c-4252-90dc-141ac83bffe4',
  'Double cheeseburger': '01-double-cheeseburger',
  'Triple cheeseburger': '02-triple-cheeseburger',
  'Spicy double patty': '13404202-9745-4779-9b4c-476383545b9c',
  'Crispy chicken': 'ChatGPT Image Dec 9, 2026, 07_37_10 PM',
  'Spicy crispy chicken': '03-spicy-crispy-chicken',
  'Grilled chicken': 'ChatGPT Image Dec 10, 2026, 05_33_17 PM',
  'Veggie burger (Beyond Meat)': '04-veggie-burger',
  'Chicken tenders & fries': '05-chicken-tenders-and-fries',
  'Chicken nuggets & fries (kids)': '06-chicken-nuggets-and-fries',
  'Loaded chicken bowl': 'ChatGPT Image Dec 10, 2026, 05_32_53 PM',
  'Loaded smashed beef bowl': 'ChatGPT Image Dec 10, 2026, 05_33_04 PM',
  'Regular fries': '08-regular-fries',
  'Large fries': '08-regular-fries',
  'Onion rings': '09-onion-rings',
  Poutine: '10-poutine',
  Cheesecake: '11-classic-cheesecake',
  'Canned Drink': 'ChatGPT Image Dec 10, 2026, 05_33_08 PM',
  'Bottled Drink': 'ChatGPT Image Dec 10, 2026, 05_33_12 PM',
  'Bottled Water': 'ChatGPT Image Dec 10, 2026, 05_33_00 PM',
};
export const itemSlug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
export const itemPhoto = name => itemPhotos[name] ? '/images/' + itemPhotos[name] + '.png' : null;
export const additionalMenu = [
  ['Drinks', [['Canned Drink', '$1.99'], ['Bottled Drink', '$5.90'], ['Bottled Water', '$1.99']]],
  ['Desserts', [['Cheesecake', '$5.90']]],
];
