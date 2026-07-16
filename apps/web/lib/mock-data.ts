import type { BuyingRequest, Product, Stat } from './types';

export const stats: Stat[] = [
  { label: 'تأمین‌کننده فعال', value: '+۱۲٬۵۰۰' },
  { label: 'درخواست خرید ماهانه', value: '+۳۸٬۰۰۰' },
  { label: 'شهرهای پوشش داده شده', value: '۲۹۰' },
  { label: 'معامله موفق', value: '+۱۲۰هزار' }
];

export const categories = [
  'خشکبار و آجیل',
  'غلات و حبوبات',
  'میوه و تره‌بار',
  'مواد غذایی',
  'دام و طیور',
  'بسته‌بندی',
  'صنایع و مواد اولیه',
  'صادراتی'
];

export const products: Product[] = [
  {
    id: 'pistachio-kerman',
    title: 'پسته اکبری صادراتی امسال',
    category: 'خشکبار و آجیل',
    city: 'کرمان',
    price: 'توافقی',
    unit: 'کیلوگرم',
    seller: 'گروه بازرگانی آفتاب',
    verified: true,
    minOrder: '۵۰۰ کیلو',
    image: '🌰',
    tags: ['صادراتی', 'درجه یک', 'آماده بارگیری']
  },
  {
    id: 'date-bam',
    title: 'خرمای مضافتی بم کارتنی',
    category: 'مواد غذایی',
    city: 'بم',
    price: '۶۸٬۰۰۰ تومان',
    unit: 'کیلوگرم',
    seller: 'نخلستان سبز',
    verified: true,
    minOrder: '۲ تن',
    image: '🟤',
    tags: ['مستقیم از تولیدکننده', 'بسته‌بندی ۷ کیلویی']
  },
  {
    id: 'rice-gilan',
    title: 'برنج هاشمی گیلان عمده',
    category: 'غلات و حبوبات',
    city: 'رشت',
    price: '۱۱۵٬۰۰۰ تومان',
    unit: 'کیلوگرم',
    seller: 'شالیکوبی شمال',
    verified: false,
    minOrder: '۱۰۰ کیسه',
    image: '🍚',
    tags: ['خوش‌پخت', 'کیسه ۱۰ کیلویی']
  },
  {
    id: 'tomato-paste',
    title: 'رب گوجه اسپتیک برای کارخانه‌ها',
    category: 'مواد غذایی',
    city: 'مشهد',
    price: 'توافقی',
    unit: 'بشکه',
    seller: 'صنایع غذایی اطلس',
    verified: true,
    minOrder: '۲۰ بشکه',
    image: '🍅',
    tags: ['Brix 36-38', 'گواهی سلامت']
  },
  {
    id: 'raisin-malayer',
    title: 'کشمش سبز قلمی ملایر',
    category: 'خشکبار و آجیل',
    city: 'ملایر',
    price: '۹۲٬۰۰۰ تومان',
    unit: 'کیلوگرم',
    seller: 'تعاونی تاکستان',
    verified: true,
    minOrder: '۱ تن',
    image: '🍇',
    tags: ['سورت شده', 'بدون دم']
  },
  {
    id: 'packaging-carton',
    title: 'کارتن مادر پنج لایه میوه',
    category: 'بسته‌بندی',
    city: 'تهران',
    price: '۱۲٬۵۰۰ تومان',
    unit: 'عدد',
    seller: 'کارتن‌سازی سپهر',
    verified: false,
    minOrder: '۳۰۰۰ عدد',
    image: '📦',
    tags: ['چاپ اختصاصی', 'تحویل سریع']
  }
];

export const requests: BuyingRequest[] = [
  {
    id: 'r-001',
    title: 'خرید ۱۰ تن نخود درشت کرمانشاه',
    category: 'غلات و حبوبات',
    city: 'اصفهان',
    quantity: '۱۰ تن',
    budget: 'قیمت رقابتی',
    buyer: 'پخش مواد غذایی نقش جهان',
    expiresIn: '۲ روز'
  },
  {
    id: 'r-002',
    title: 'استعلام قیمت زعفران نگین برای صادرات',
    category: 'صادراتی',
    city: 'تهران',
    quantity: '۵۰ کیلو',
    budget: 'پرداخت نقدی',
    buyer: 'شرکت بازرگانی شرق',
    expiresIn: '۵ روز'
  },
  {
    id: 'r-003',
    title: 'نیاز به سیب زمینی صنعتی تازه',
    category: 'میوه و تره‌بار',
    city: 'شیراز',
    quantity: '۲۵ تن',
    budget: 'تحویل درب کارخانه',
    buyer: 'کارخانه چیپس پارس',
    expiresIn: '۱ روز'
  }
];
