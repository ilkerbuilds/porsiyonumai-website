import foodsData from './foods.json';

export type FoodCategory = 'turk' | 'dunya';

export interface FoodRecord {
  slug: string;
  ad: string;
  kategori: FoodCategory;
  porsiyon_etiketi: string;
  porsiyon_g: number | null;
  kcal: number | null;
  protein_g: number | null;
  karbonhidrat_g: number | null;
  yag_g: number | null;
  kaynak: string;
  guncelleme_tarihi: string;
}

export const ALL_FOOD_RECORDS: FoodRecord[] = foodsData as FoodRecord[];

/**
 * Bir yemeğin sayısal besin değerleri eksiksiz girilmeden
 * sayfası yayınlanmaz ve sitemap.xml'e eklenmez.
 */
export function isFoodPublished(food: FoodRecord): boolean {
  return (
    typeof food.porsiyon_g === 'number' &&
    food.porsiyon_g > 0 &&
    typeof food.kcal === 'number' &&
    food.kcal >= 0 &&
    typeof food.protein_g === 'number' &&
    food.protein_g >= 0 &&
    typeof food.karbonhidrat_g === 'number' &&
    food.karbonhidrat_g >= 0 &&
    typeof food.yag_g === 'number' &&
    food.yag_g >= 0
  );
}

export const PUBLISHED_FOODS: FoodRecord[] =
  ALL_FOOD_RECORDS.filter(isFoodPublished);

export function getFoodBySlug(slug: string): FoodRecord | undefined {
  return ALL_FOOD_RECORDS.find((item) => item.slug === slug);
}

export function getPublishedFoodBySlug(slug: string): FoodRecord | undefined {
  return PUBLISHED_FOODS.find((item) => item.slug === slug);
}

export function getPer100g(value: number, portionG: number): number {
  if (!portionG || portionG <= 0) return 0;
  return Math.round(((value * 100) / portionG) * 10) / 10;
}

export interface ShowcaseDish {
  slug: string;
  ad: string;
  porsiyon: string;
  kategori: FoodCategory;
  image: string;
  alt: string;
}

export const PHOTO_SHOWCASE_DISHES: ShowcaseDish[] = [
  {
    slug: 'mercimek-corbasi',
    ad: 'Mercimek çorbası',
    porsiyon: '1 kase',
    kategori: 'turk',
    image: '/images/mercimek-corbasi.webp',
    alt: 'Üzerinde nane ve tereyağlı sos gezdirilmiş bir kase mercimek çorbası',
  },
  {
    slug: 'lahmacun',
    ad: 'Lahmacun',
    porsiyon: '1 adet',
    kategori: 'turk',
    image: '/images/lahmacun.webp',
    alt: 'Maydanoz, sumaklı soğan ve limonla servis edilmiş bir tabak lahmacun',
  },
  {
    slug: 'manti',
    ad: 'Mantı',
    porsiyon: '1 porsiyon',
    kategori: 'turk',
    image: '/images/manti.webp',
    alt: 'Sarımsaklı yoğurt ve baharatlı tereyağı soslu bir tabak mantı',
  },
  {
    slug: 'menemen',
    ad: 'Menemen',
    porsiyon: '1 porsiyon',
    kategori: 'turk',
    image: '/images/menemen.webp',
    alt: 'Bakır tavada domates ve biberle pişirilmiş bir porsiyon menemen',
  },
  {
    slug: 'dallas-steak',
    ad: 'Dallas steak',
    porsiyon: '300 g',
    kategori: 'dunya',
    image: '/images/dallas-steak.webp',
    alt: 'Ahşap tahtada dilimlenmiş biberiyeli kemikli dallas steak',
  },
  {
    slug: 'sushi',
    ad: 'Sushi',
    porsiyon: '6 parça',
    kategori: 'dunya',
    image: '/images/sushi.webp',
    alt: 'Seramik tabakta somonlu ve avokadolu taze sushi çeşitleri',
  },
];

export const ADDITIONAL_TURKISH_DISHES = [
  'Kuru fasulye-pilav',
  'Börek',
  'Simit',
  'İmam bayıldı',
  'Köfte-piyaz',
  'Pide',
] as const;

export const ADDITIONAL_WORLD_DISHES = [
  'Burger',
  'Pizza',
  'Makarna',
  'Tavuklu sezar salata',
  'Pancake',
  'Ramen',
] as const;

export const FOOD_IMAGES_BY_SLUG: Record<string, { src: string; alt: string }> = {
  'mercimek-corbasi': {
    src: '/images/mercimek-corbasi.webp',
    alt: 'Üzerinde nane ve tereyağlı sos gezdirilmiş bir kase mercimek çorbası',
  },
  lahmacun: {
    src: '/images/lahmacun.webp',
    alt: 'Maydanoz, sumaklı soğan ve limonla servis edilmiş bir tabak lahmacun',
  },
  manti: {
    src: '/images/manti.webp',
    alt: 'Sarımsaklı yoğurt ve baharatlı tereyağı soslu bir tabak mantı',
  },
  menemen: {
    src: '/images/menemen.webp',
    alt: 'Bakır tavada domates ve biberle pişirilmiş bir porsiyon menemen',
  },
  'dallas-steak': {
    src: '/images/dallas-steak.webp',
    alt: 'Ahşap tahtada dilimlenmiş biberiyeli kemikli dallas steak',
  },
  sushi: {
    src: '/images/sushi.webp',
    alt: 'Seramik tabakta somonlu ve avokadolu taze sushi çeşitleri',
  },
};

export const TURKISH_CHAR_MAP = {
  'ı': 'i',
  'İ': 'i',
  'ğ': 'g',
  'Ğ': 'g',
  'ü': 'u',
  'Ü': 'u',
  'ş': 's',
  'Ş': 's',
  'ö': 'o',
  'Ö': 'o',
  'ç': 'c',
  'Ç': 'c',
};

export function normalizeTurkishSearch(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/[ıİğĞüÜşŞöÖçÇ]/g, (ch) => TURKISH_CHAR_MAP[ch as keyof typeof TURKISH_CHAR_MAP] || ch)
    .trim();
}
