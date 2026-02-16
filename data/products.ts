export interface Product {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  image: string;
  description?: string;
  rating?: number;
  discount?: string;
  badge?: string;
  category: string;
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export const products: Product[] = [
  {
    id: '1',
    name: 'آيفون 15 برو ماكس',
    price: '4,999 ر.س',
    priceValue: 4999,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80',
    badge: 'الأكثر مبيعاً',
    description: 'شاشة 6.7 بوصة، كاميرا 48 ميجابكسل، معالج A17 Pro.',
    rating: 5,
    category: 'هواتف',
  },
  {
    id: '2',
    name: 'سامسونج جالاكسي S24',
    price: '3,499 ر.س',
    priceValue: 3499,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80',
    discount: '-15%',
    description: 'شاشة Dynamic AMOLED 2X، كاميرا 200 ميجابكسل.',
    rating: 5,
    category: 'هواتف',
  },
  {
    id: '3',
    name: 'ماك بوك برو M3',
    price: '7,999 ر.س',
    priceValue: 7999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
    badge: 'جديد',
    description: 'معالج M3 Pro، شاشة Liquid Retina XDR.',
    rating: 5,
    category: 'لابتوبات',
  },
  {
    id: '4',
    name: 'سوني WH-1000XM5',
    price: '1,299 ر.س',
    priceValue: 1299,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    description: 'أفضل سماعات إلغاء ضوضاء.',
    rating: 5,
    category: 'سماعات',
  },
  {
    id: '5',
    name: 'ساعة أبل الترا 2',
    price: '2,999 ر.س',
    priceValue: 2999,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80',
    description: 'شاشة 49mm، GPS مزدوج التردد.',
    rating: 5,
    category: 'ساعات',
  },
  {
    id: '6',
    name: 'آيباد برو M2',
    price: '3,299 ر.س',
    priceValue: 3299,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80',
    discount: '-10%',
    description: 'شاشة 12.9 بوصة، معالج M2.',
    rating: 5,
    category: 'أجهزة لوحية',
  },
  {
    id: '7',
    name: 'هواوي P60 برو',
    price: '2,799 ر.س',
    priceValue: 2799,
    image: 'https://images.unsplash.com/photo-1592286927505-d0f0f14c2c61?w=600&q=80',
    description: 'كاميرا متطورة، شاشة 120Hz.',
    rating: 4,
    category: 'هواتف',
  },
  {
    id: '8',
    name: 'ديل XPS 15',
    price: '6,999 ر.س',
    priceValue: 6999,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80',
    description: 'لابتوب للمحترفين، شاشة 4K.',
    rating: 5,
    category: 'لابتوبات',
  },
  {
    id: '9',
    name: 'آير بودز برو 2',
    price: '999 ر.س',
    priceValue: 999,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80',
    badge: 'الأكثر مبيعاً',
    description: 'إلغاء ضوضاء فعال، صوت غامر.',
    rating: 5,
    category: 'سماعات',
  },
];
