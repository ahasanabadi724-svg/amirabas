import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { Product, Stat } from './catalog.types';

@Injectable()
export class CatalogService {
  private readonly stats: Stat[] = [
    { label: 'تأمین‌کننده فعال', value: '+۱۲٬۵۰۰' },
    { label: 'درخواست خرید ماهانه', value: '+۳۸٬۰۰۰' },
    { label: 'شهرهای پوشش داده شده', value: '۲۹۰' },
    { label: 'معامله موفق', value: '+۱۲۰هزار' }
  ];

  private readonly products: Product[] = [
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

  findAll(category?: string, q?: string): Product[] {
    return this.products.filter((product) => {
      const matchesCategory = category ? product.category === category : true;
      const query = q?.trim().toLowerCase();
      const matchesQuery = query
        ? [product.title, product.city, product.seller, product.category, ...product.tags]
            .join(' ')
            .toLowerCase()
            .includes(query)
        : true;
      return matchesCategory && matchesQuery;
    });
  }

  getStats(): Stat[] {
    return this.stats;
  }

  create(dto: CreateProductDto): Product {
    const product: Product = {
      id: `${Date.now()}-${dto.title.replace(/\s+/g, '-').slice(0, 32)}`,
      title: dto.title,
      category: dto.category,
      city: dto.city,
      price: dto.price,
      unit: dto.unit || 'کیلوگرم',
      seller: dto.seller,
      verified: dto.verified ?? false,
      minOrder: dto.minOrder || 'توافقی',
      image: dto.image || '📦',
      tags: dto.tags || []
    };
    this.products.unshift(product);
    return product;
  }
}
