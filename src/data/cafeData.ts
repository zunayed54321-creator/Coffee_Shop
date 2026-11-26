export type PageRoute = 'home' | 'menu' | 'reservation';

export type MenuCategory =
  | 'All'
  | 'Coffee & Espresso'
  | 'Breakfast & Bakery'
  | 'Specialty & Cold Brew';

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
  imageSrc: string;
  imageAlt: string;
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
    description: 'Medium roast with toasted hazelnut and milk chocolate notes.',
    price: 4.0,
    category: 'Coffee & Espresso',
    imageSrc: '/src/assets/images/menu_morning_house_blend_1795603031387.jpg',
    imageAlt: 'Ceramic mug of freshly brewed Morning House Blend black coffee on an oak cafe table',
    note: 'House Roast',
  },
  {
    id: 'traditional-turkish-coffee',
    name: 'Traditional Turkish Coffee',
    description: 'Copper-pot dark roast simmered with crushed green cardamom.',
    price: 5.25,
    category: 'Coffee & Espresso',
    imageSrc: '/src/assets/images/menu_turkish_coffee_1795603032010.jpg',
    imageAlt: 'Hammered copper cezve pot beside a porcelain cup of frothy Turkish coffee with cardamom pods',
    note: 'Signature',
  },
  {
    id: 'velvet-flat-white',
    name: 'Velvet Flat White',
    description: 'Double ristretto under silky micro-foamed milk.',
    price: 4.75,
    category: 'Coffee & Espresso',
    imageSrc: '/src/assets/images/menu_velvet_flat_white_1795603032244.jpg',
    imageAlt: 'Matte cream ceramic cup of flat white with micro-foam heart art on a timber table',
  },
  {
    id: 'honey-cinnamon-latte',
    name: 'Honey Cinnamon Latte',
    description: 'Espresso steamed with wildflower honey and Ceylon cinnamon.',
    price: 5.5,
    category: 'Coffee & Espresso',
    imageSrc: '/src/assets/images/menu_honey_cinnamon_latte_1795603033028.jpg',
    imageAlt: 'Stoneware latte mug drizzled with golden honey and ground cinnamon beside a cinnamon stick',
    note: 'Guest Favorite',
  },
  {
    id: 'coffee-to-go-carafe',
    name: 'Commuter Coffee To Go',
    description: 'Fresh single-origin drip in an insulated kraft cup.',
    price: 3.75,
    category: 'Coffee & Espresso',
    imageSrc: '/src/assets/images/menu_coffee_to_go_1795603033347.jpg',
    imageAlt: 'White takeaway coffee cup with ribbed kraft-paper sleeve on a travertine cafe counter',
  },
  {
    id: 'double-espresso',
    name: 'Double Espresso',
    description: 'Rich golden crema with roasted almond and cocoa notes.',
    price: 3.5,
    category: 'Coffee & Espresso',
    imageSrc: '/src/assets/images/menu_double_espresso_1795603034182.jpg',
    imageAlt: 'Dark charcoal ceramic demitasse cup of double espresso topped with tiger-striped crema',
  },
  {
    id: 'classic-butter-croissant',
    name: 'Classic Butter Croissant',
    description: 'Laminated French pastry baked golden and flaky.',
    price: 4.5,
    category: 'Breakfast & Bakery',
    imageSrc: '/src/assets/images/menu_butter_croissant_1795603034185.jpg',
    imageAlt: 'Golden flaky laminated French butter croissant on a matte cream stoneware plate',
    note: 'Baked Fresh Daily',
  },
  {
    id: 'brioche-french-toast',
    name: 'Brioche French Toast',
    description: 'Custard brioche with fresh berries and warm maple syrup.',
    price: 12.5,
    category: 'Breakfast & Bakery',
    imageSrc: '/src/assets/images/menu_brioche_french_toast_1795603034727.jpg',
    imageAlt: 'Thick golden brioche French toast topped with fresh strawberries, blueberries, and mascarpone',
    note: 'Vegetarian',
  },
  {
    id: 'buttermilk-pancake-stack',
    name: 'Buttermilk Pancake Stack',
    description: 'Fluffy buttermilk stack with sweet butter and maple syrup.',
    price: 11.75,
    category: 'Breakfast & Bakery',
    imageSrc: '/src/assets/images/menu_pancake_stack_1795603035230.jpg',
    imageAlt: 'Stack of three golden buttermilk pancakes with melting butter and cascading maple syrup',
    note: 'Vegetarian',
  },
  {
    id: 'almond-praline-croissant',
    name: 'Almond Praline Croissant',
    description: 'Twice-baked croissant filled with toasted almond frangipane.',
    price: 5.25,
    category: 'Breakfast & Bakery',
    imageSrc: '/src/assets/images/menu_almond_croissant_1795603035725.jpg',
    imageAlt: 'Twice-baked almond praline croissant topped with toasted sliced almonds and powdered sugar',
  },
  {
    id: 'sourdough-avocado-tartine',
    name: 'Sourdough Avocado Tartine',
    description: 'Country levain with crushed avocado, Aleppo pepper, and egg.',
    price: 11.5,
    category: 'Breakfast & Bakery',
    imageSrc: '/src/assets/images/menu_avocado_tartine_1795603036398.jpg',
    imageAlt: 'Toasted country sourdough tartine with smashed avocado, poached egg, and microgreens',
    note: 'Vegetarian',
  },
  {
    id: 'cardamom-morning-bun',
    name: 'Warm Cardamom Morning Bun',
    description: 'Swirled brioche bun spiced with cardamom and raw sugar.',
    price: 4.75,
    category: 'Breakfast & Bakery',
    imageSrc: '/src/assets/images/menu_cardamom_bun_1795603036909.jpg',
    imageAlt: 'Braided swirled Swedish cardamom morning bun topped with pearl sugar on a ceramic plate',
  },
  {
    id: 'maple-cold-foam-brew',
    name: 'Maple Cold Foam Cold Brew',
    description: '18-hour cold brew topped with salted maple cream foam.',
    price: 5.75,
    category: 'Specialty & Cold Brew',
    imageSrc: '/src/assets/images/menu_maple_cold_brew_1795603036570.jpg',
    imageAlt: 'Tall glass of iced cold brew coffee crowned with velvety maple cream cold foam',
    note: 'Cold Steeped',
  },
  {
    id: 'brown-sugar-shaken-espresso',
    name: 'Brown Sugar Shaken Espresso',
    description: 'Shaken double espresso over ice with muscovado and oat milk.',
    price: 5.5,
    category: 'Specialty & Cold Brew',
    imageSrc: '/src/assets/images/menu_shaken_espresso_1795603038139.jpg',
    imageAlt: 'Tall glass of iced brown sugar shaken espresso swirling with creamy oat milk',
    note: 'Dairy-Free',
  },
  {
    id: 'ceremonial-matcha-latte',
    name: 'Ceremonial Uji Matcha Latte',
    description: 'First-harvest Uji matcha whisked with milk, hot or iced.',
    price: 5.75,
    category: 'Specialty & Cold Brew',
    imageSrc: '/src/assets/images/menu_matcha_latte_1795603038939.jpg',
    imageAlt: 'Matte cream ceramic cup of emerald green ceremonial Uji matcha latte with rosetta foam art',
  },
  {
    id: 'spiced-chai-infusion',
    name: 'House Spiced Chai Latte',
    description: 'Assam tea steeped with ginger, clove, and steamed milk.',
    price: 5.25,
    category: 'Specialty & Cold Brew',
    imageSrc: '/src/assets/images/menu_spiced_chai_1795603038794.jpg',
    imageAlt: 'Warm stoneware mug of spiced chai latte topped with cinnamon and whole star anise',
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
