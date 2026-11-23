export type MenuCategory = 'All' | 'Coffee & Espresso' | 'Breakfast & Bakery' | 'Specialty & Cold Brew';

export type HighlightIconId =
  | 'croissant'
  | 'french-toast'
  | 'pancakes'
  | 'turkish-coffee'
  | 'coffee-to-go'
  | 'morning-coffee';

export interface HighlightItem {
  id: HighlightIconId;
  title: string;
  description: string;
  targetCategory: Exclude<MenuCategory, 'All'>;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, 'All'>;
  note?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  slot: 'left-tall' | 'middle-tall' | 'right-top' | 'right-bottom';
}

export const HERO_IMAGE_SRC = '/src/assets/images/hero_espresso_pour_1795438116888.jpg';
export const ABOUT_BG_IMAGE_SRC = '/src/assets/images/about_roastery_moody_1795443041599.jpg';

export const LEFT_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'croissant',
    title: 'CROISSANT',
    description: 'Buttery, flaky, and freshly baked—a classic morning delight.',
    targetCategory: 'Breakfast & Bakery',
  },
  {
    id: 'french-toast',
    title: 'FRENCH TOAST',
    description: 'Golden, fluffy, and topped with berries and syrup. Sweet perfection!',
    targetCategory: 'Breakfast & Bakery',
  },
  {
    id: 'pancakes',
    title: 'PANCAKES',
    description: 'Light and fluffy with a drizzle of syrup—pure breakfast bliss.',
    targetCategory: 'Breakfast & Bakery',
  },
];

export const RIGHT_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'turkish-coffee',
    title: 'TURKISH COFFEE',
    description: 'Bold and spiced, this traditional brew offers rich, authentic flavor.',
    targetCategory: 'Coffee & Espresso',
  },
  {
    id: 'coffee-to-go',
    title: 'COFFEE TO GO',
    description: 'Freshly brewed and ready to fuel your day on the move.',
    targetCategory: 'Coffee & Espresso',
  },
  {
    id: 'morning-coffee',
    title: 'MORNING COFFEE',
    description: 'Our smooth house blend, crafted to start your day right.',
    targetCategory: 'Coffee & Espresso',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'latte-art',
    src: '/src/assets/images/gallery_latte_plants_1795438118133.jpg',
    alt: 'Three charcoal ceramic cups of velvety latte art on a rustic wood table surrounded by potted greenery',
    caption: 'Hand-poured latte art served alongside our sunlit botanical table.',
    slot: 'left-tall',
  },
  {
    id: 'bean-scoop',
    src: '/src/assets/images/gallery_bean_scoop_1795438117592.jpg',
    alt: 'Barista hand pouring freshly roasted coffee beans from a stainless steel scoop into a roaster hopper',
    caption: 'Small-batch Arabica beans roasted in-house every morning.',
    slot: 'middle-tall',
  },
  {
    id: 'coffee-sign',
    src: '/src/assets/images/gallery_coffee_sign_1795438116659.jpg',
    alt: 'Warm glowing COFFEE marquee sign hanging beneath timber beams and skylights in the cafe interior',
    caption: 'Warm golden light beneath our signature timber rafters.',
    slot: 'right-top',
  },
  {
    id: 'cafe-seating',
    src: '/src/assets/images/gallery_cafe_interior_1795438118652.jpg',
    alt: 'Guests conversing over coffee beneath brass pendant lamps by the sunlit espresso bar and chalkboard menu',
    caption: 'Unrushed conversations at our neighborhood espresso counter.',
    slot: 'right-bottom',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Coffee & Espresso',
  'Breakfast & Bakery',
  'Specialty & Cold Brew',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'morning-house-blend',
    name: 'Morning House Blend',
    description: 'Smooth medium roast with toasted hazelnut, milk chocolate, and a clean sweet finish.',
    price: 4.0,
    category: 'Coffee & Espresso',
    note: 'House Roast',
  },
  {
    id: 'traditional-turkish-coffee',
    name: 'Traditional Turkish Coffee',
    description: 'Finely ground dark roast simmered slowly in a copper cezve with crushed green cardamom.',
    price: 5.25,
    category: 'Coffee & Espresso',
    note: 'Signature',
  },
  {
    id: 'velvet-flat-white',
    name: 'Velvet Flat White',
    description: 'Double ristretto pulled over silky micro-foamed whole milk or barista oat milk.',
    price: 4.75,
    category: 'Coffee & Espresso',
  },
  {
    id: 'honey-cinnamon-latte',
    name: 'Honey Cinnamon Latte',
    description: 'Espresso steamed with wildflower honey, Ceylon cinnamon, and velvety milk.',
    price: 5.5,
    category: 'Coffee & Espresso',
    note: 'Guest Favorite',
  },
  {
    id: 'coffee-to-go-carafe',
    name: 'Commuter Coffee To Go',
    description: 'Freshly brewed single-origin drip served in our insulated ribbed kraft-sleeve cup.',
    price: 3.75,
    category: 'Coffee & Espresso',
  },
  {
    id: 'double-espresso',
    name: 'Double Espresso',
    description: 'Rich golden crema with notes of roasted almond, dark cocoa, and dried fig.',
    price: 3.5,
    category: 'Coffee & Espresso',
  },
  {
    id: 'classic-butter-croissant',
    name: 'Classic Butter Croissant',
    description: 'Three-day laminated French pastry baked each dawn until golden, airy, and flaky.',
    price: 4.5,
    category: 'Breakfast & Bakery',
    note: 'Baked Fresh Daily',
  },
  {
    id: 'brioche-french-toast',
    name: 'Brioche French Toast',
    description: 'Thick-cut vanilla custard brioche topped with seasonal berries, whipped mascarpone, and warm maple syrup.',
    price: 12.5,
    category: 'Breakfast & Bakery',
    note: 'Vegetarian',
  },
  {
    id: 'buttermilk-pancake-stack',
    name: 'Buttermilk Pancake Stack',
    description: 'Three light, cloud-soft buttermilk pancakes finished with salted sweet cream butter and amber maple syrup.',
    price: 11.75,
    category: 'Breakfast & Bakery',
    note: 'Vegetarian',
  },
  {
    id: 'almond-praline-croissant',
    name: 'Almond Praline Croissant',
    description: 'Twice-baked butter croissant filled with toasted almond frangipane and flaked almonds.',
    price: 5.25,
    category: 'Breakfast & Bakery',
  },
  {
    id: 'sourdough-avocado-tartine',
    name: 'Sourdough Avocado Tartine',
    description: 'Country levain topped with crushed avocado, lemon zest, Aleppo pepper, and poached egg.',
    price: 11.5,
    category: 'Breakfast & Bakery',
    note: 'Vegetarian',
  },
  {
    id: 'cardamom-morning-bun',
    name: 'Warm Cardamom Morning Bun',
    description: 'Swirled brioche dough dusted with freshly ground cardamom and raw demerara sugar.',
    price: 4.75,
    category: 'Breakfast & Bakery',
  },
  {
    id: 'maple-cold-foam-brew',
    name: 'Maple Cold Foam Cold Brew',
    description: '18-hour slow-steeped cold brew crowned with lightly salted Vermont maple cream foam.',
    price: 5.75,
    category: 'Specialty & Cold Brew',
    note: 'Cold Steeped',
  },
  {
    id: 'brown-sugar-shaken-espresso',
    name: 'Brown Sugar Shaken Espresso',
    description: 'Double espresso shaken briskly over ice with dark muscovado syrup and oat milk.',
    price: 5.5,
    category: 'Specialty & Cold Brew',
    note: 'Dairy-Free',
  },
  {
    id: 'ceremonial-matcha-latte',
    name: 'Ceremonial Uji Matcha Latte',
    description: 'Stone-ground first-harvest matcha whisked to order, served hot or over crystal ice.',
    price: 5.75,
    category: 'Specialty & Cold Brew',
  },
  {
    id: 'spiced-chai-infusion',
    name: 'House Spiced Chai Latte',
    description: 'Assam black tea steeped with ginger root, clove, star anise, and steamed milk.',
    price: 5.25,
    category: 'Specialty & Cold Brew',
  },
];

export const RESERVATION_TIME_SLOTS = [
  '08:00 AM',
  '09:30 AM',
  '11:00 AM',
  '12:30 PM',
  '02:00 PM',
  '04:00 PM',
];

export const SEATING_PREFERENCES = [
  'Window Table',
  'Roastery Counter',
  'Garden Patio',
] as const;

export type SeatingPreference = (typeof SEATING_PREFERENCES)[number];
