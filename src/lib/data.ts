export const INFO = {
  address: 'Street 240, Phnom Penh, Cambodia',
  email: 'hello@cafeculture.example',
  phone: '+855 12 345 678',
  whatsapp: 'https://wa.me/85512345678',
  map: 'https://www.google.com/maps/search/?api=1&query=Street+240+Phnom+Penh+Cambodia',
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
}
export const NAV = [
  { id: 'home', label: 'Home' }, { id: 'menu', label: 'Menu' }, { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' }, { id: 'contact', label: 'Contact' },
]
// [from, to, cup, rim] colours for the placeholder "photos"
export const PAL = [
  ['#b5651d', '#3b2314', '#4a2c17', '#c28a5a'], ['#e3a857', '#8a4b21', '#6b3a1e', '#d9a066'],
  ['#8a9a5b', '#3f4a2a', '#6b8e3a', '#b7c78a'], ['#c9a27e', '#5a3a24', '#2b1a10', '#e8d3b8'],
  ['#e8b86b', '#a8572b', '#7a3b1b', '#f0cf94'], ['#d8b48a', '#5c3b27', '#3a2417', '#e7cfae'],
]
export const CATS = ['All', 'Hot Coffee', 'Cold Drinks', 'Tea', 'Bakery'] as const
export type Cat = (typeof CATS)[number]
export const MENU: { name: string; desc: string; price: string; cat: Exclude<Cat, 'All'>; p: number }[] = [
  { name: 'Signature Latte', desc: 'Espresso, steamed milk, silky foam.', price: '3.50', cat: 'Hot Coffee', p: 1 },
  { name: 'Iced Americano', desc: 'Double espresso, cold water, ice.', price: '3.00', cat: 'Cold Drinks', p: 3 },
  { name: 'Caramel Macchiato', desc: 'Espresso, milk, caramel drizzle.', price: '4.00', cat: 'Hot Coffee', p: 0 },
  { name: 'Matcha Latte', desc: 'Premium matcha, fresh milk.', price: '4.50', cat: 'Tea', p: 2 },
  { name: 'Cold Brew', desc: 'Slow-steeped coffee, smooth finish.', price: '3.75', cat: 'Cold Drinks', p: 3 },
  { name: 'Chocolate Croissant', desc: 'Buttery pastry with rich chocolate.', price: '3.25', cat: 'Bakery', p: 4 },
]
export const GALLERY = [
  { label: 'Latte art close-up', p: 1, ar: '4/5' }, { label: 'Espresso machine', p: 0, ar: '1/1' },
  { label: 'Cozy seating', p: 5, ar: '4/3' }, { label: 'Fresh croissants', p: 4, ar: '3/4' },
  { label: 'Coffee beans', p: 3, ar: '1/1' }, { label: 'Barista at work', p: 0, ar: '4/5' },
  { label: 'Friends over coffee', p: 1, ar: '3/2' }, { label: 'The café counter', p: 5, ar: '3/4' },
]
export const REVIEWS = [
  { text: 'Beautiful atmosphere, amazing coffee, and friendly staff. Definitely one of my favorite places.', by: 'Alex M.' },
  { text: 'The latte is incredible, and the interior is so cozy. Perfect place to work or catch up with friends.', by: 'Sarah L.' },
  { text: 'Great coffee, delicious pastries, and a lovely experience every time.', by: 'Daniel K.' },
]
