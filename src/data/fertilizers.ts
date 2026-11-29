export type StoreFertilizerCategory =
  | 'Organic Fertilizers'
  | 'Liquid Fertilizers'
  | 'Granular Fertilizers'
  | 'Plant Boosters';

export interface StoreProduct {
  id: number;
  catalogId: string;
  image: string;
  brandName: string;
  manufacturer: string;
  price: number;
  category?: StoreFertilizerCategory;
  isBestSeller?: boolean;
  description: string;
}

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 1,
    catalogId: 'store-1',
    image: '/images/fertilizer1.png',
    brandName: 'Plant Power',
    manufacturer: 'GreenGrow Industries',
    price: 399,
    category: 'Organic Fertilizers',
    description:
      'A balanced fertilizer designed for healthy roots, greener leaves, and stronger plant growth. It provides essential nutrients to support overall plant health and improve everyday garden performance.',
  },
  {
    id: 2,
    catalogId: 'store-2',
    image: '/images/fertilizer2.png',
    brandName: 'GrowMax',
    manufacturer: 'NatureCare Pvt. Ltd.',
    price: 499,
    category: 'Liquid Fertilizers',
    description:
      'A plant nutrition formula that helps improve growth and supports healthy foliage. Its balanced nutrients help plants develop stronger roots, maintain vibrant leaves, and grow consistently.',
  },
  {
    id: 3,
    catalogId: 'store-3',
    image: '/images/fertilizer6.png',
    brandName: 'Organic Bloom',
    manufacturer: 'Green Earth Organics',
    price: 349,
    category: 'Organic Fertilizers',
    description:
      'An organic fertilizer formulated to support flowering plants and healthier blooms. It helps provide essential nutrients for steady growth, stronger plants, and vibrant-looking flowers.',
  },
  {
    id: 4,
    catalogId: 'store-4',
    image: '/images/fertilizer4.png',
    brandName: 'PlantCare Plus',
    manufacturer: 'NatureGrow Labs',
    price: 449,
    category: 'Granular Fertilizers',
    description:
      'A complete plant-care fertilizer suitable for everyday garden nutrition. It supports healthy roots, greener foliage, and balanced plant development for a wide variety of garden plants.',
  },
  {
    id: 5,
    catalogId: 'store-5',
    image: '/images/fertilizer9.png',
    brandName: 'Nature Rich',
    manufacturer: 'Organic Earth',
    price: 429,
    category: 'Organic Fertilizers',
    description:
      'A natural plant fertilizer enriched with organic nutrients to support healthy roots and steady growth. It helps improve soil quality while providing gentle and balanced nutrition for plants.',
  },
  {
    id: 6,
    catalogId: 'store-6',
    image: '/images/fertilizer10.png',
    brandName: 'Pure Grow',
    manufacturer: 'Green Valley Organics',
    price: 379,
    category: 'Organic Fertilizers',
    description:
      'An organic plant nutrition formula designed to improve soil health and encourage stronger plant development. It provides natural nutrients that support greener foliage and healthier growth.',
  },
  {
    id: 7,
    catalogId: 'store-7',
    image: '/images/fertilizer11.png',
    brandName: 'Aqua Feed',
    manufacturer: 'NatureCare Pvt. Ltd.',
    price: 459,
    category: 'Liquid Fertilizers',
    description:
      'A fast-acting liquid fertilizer designed for easy application and quick nutrient absorption. It supports healthy foliage, stronger roots, and consistent plant growth throughout the growing season.',
  },
  {
    id: 8,
    catalogId: 'store-8',
    image: '/images/fertilizer12.png',
    brandName: 'Liquid Green',
    manufacturer: 'GreenGrow Industries',
    price: 529,
    category: 'Liquid Fertilizers',
    description:
      'A concentrated liquid plant food formulated to provide balanced nutrition for everyday plant care. It helps maintain vibrant leaves, healthy roots, and strong overall plant development.',
  },
  {
    id: 9,
    catalogId: 'store-9',
    image: '/images/fertilizer13.png',
    brandName: 'Green Drops',
    manufacturer: 'PlantLife Organics',
    price: 399,
    category: 'Liquid Fertilizers',
    description:
      'A nutrient-rich liquid fertilizer that helps plants receive essential nutrients efficiently. It is suitable for regular plant care and supports healthy foliage, root development, and steady growth.',
  },
  {
    id: 10,
    catalogId: 'store-10',
    image: '/images/fertilizer14.png',
    brandName: 'Granule Grow',
    manufacturer: 'NatureGrow Labs',
    price: 479,
    category: 'Granular Fertilizers',
    description:
      'A slow-release granular fertilizer designed to provide plants with steady nutrition over time. It supports stronger roots, greener leaves, and balanced growth with easy soil application.',
  },
  {
    id: 11,
    catalogId: 'store-11',
    image: '/images/fertilizer15.png',
    brandName: 'Soil Boost',
    manufacturer: 'Green Earth Organics',
    price: 549,
    category: 'Granular Fertilizers',
    description:
      'A high-quality granular fertilizer formulated to improve plant nutrition and support healthy soil. Its balanced nutrients help encourage strong roots and consistent growth across the garden.',
  },
  {
    id: 12,
    catalogId: 'store-12',
    image: '/images/fertilizer16.png',
    brandName: 'Garden Granules',
    manufacturer: 'GreenGrow Industries',
    price: 499,
    category: 'Granular Fertilizers',
    description:
      'A versatile granular fertilizer suitable for a variety of garden plants. It delivers essential nutrients gradually to support healthy roots, vibrant foliage, and stronger plant development.',
  },
  {
    id: 13,
    catalogId: 'store-13',
    image: '/images/fertilizer17.png',
    brandName: 'Plant Boost',
    manufacturer: 'NatureCare Pvt. Ltd.',
    price: 449,
    category: 'Plant Boosters',
    description:
      'A specialized plant booster designed to support vigorous growth and overall plant strength. It provides additional nutrition to help plants develop healthier roots and greener foliage.',
  },
  {
    id: 14,
    catalogId: 'store-14',
    image: '/images/fertilizer18.png',
    brandName: 'Growth Plus',
    manufacturer: 'Organic Earth',
    price: 579,
    category: 'Plant Boosters',
    description:
      'A powerful plant booster formulated to support stronger and more active plant growth. It helps improve overall plant vitality and provides additional nutrients during important growth stages.',
  },
  {
    id: 15,
    catalogId: 'store-15',
    image: '/images/fertilizer19.png',
    brandName: 'Green Vital',
    manufacturer: 'Green Valley Organics',
    price: 519,
    category: 'Plant Boosters',
    description:
      'A complete plant booster that supports healthy foliage, stronger roots, and balanced development. It is ideal for giving plants an additional nutritional boost when they need extra support.',
  },
  {
    id: 16,
    catalogId: 'store-16',
    image: '/images/fertilizer20.png',
    brandName: 'Bloom Boost',
    manufacturer: 'PlantLife Organics',
    price: 629,
    category: 'Plant Boosters',
    description:
      'A specialized booster designed to support flowering and overall plant vitality. It provides additional nutrients to encourage healthy development and help plants produce vibrant, healthy blooms.',
  },
];

export const BEST_SELLER_PRODUCTS: StoreProduct[] = [
  {
    id: 5,
    catalogId: 'best-seller-1',
    image: '/images/fertilizer5.png',
    brandName: 'Green Boost',
    manufacturer: 'GreenGrow Industries',
    price: 599,
    isBestSeller: true,
    description:
      'A powerful plant fertilizer that provides essential nutrients for stronger roots, greener leaves, and healthy overall growth. It is designed to support vigorous plant development and improve everyday plant nutrition.',
  },
  {
    id: 6,
    catalogId: 'best-seller-2',
    image: '/images/fertilizer3.png',
    brandName: 'Root Power',
    manufacturer: 'Organic Earth',
    price: 449,
    isBestSeller: true,
    description:
      'A root-focused fertilizer designed to encourage stronger root development and improve nutrient absorption. It helps plants establish a healthy foundation while supporting steady and balanced growth.',
  },
  {
    id: 7,
    catalogId: 'best-seller-3',
    image: '/images/fertilizer7.png',
    brandName: 'Plant Vital',
    manufacturer: 'NatureCare Pvt. Ltd.',
    price: 529,
    isBestSeller: true,
    description:
      'A complete plant nutrition formula that supports healthy foliage, balanced growth, and stronger plants. It provides essential nutrients to help maintain vibrant leaves and overall plant vitality.',
  },
  {
    id: 8,
    catalogId: 'best-seller-4',
    image: '/images/fertilizer8.png',
    brandName: 'Bloom Pro',
    manufacturer: 'Green Earth Organics',
    price: 699,
    isBestSeller: true,
    description:
      'A specialized fertilizer formulated to support flowering plants and promote healthy, vibrant blooms. It provides balanced nutrition to encourage strong plant development and beautiful flowering.',
  },
];
