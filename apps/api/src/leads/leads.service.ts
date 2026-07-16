import { Injectable } from '@nestjs/common';
import { CreateBuyingRequestDto } from './dto/create-buying-request.dto';
import { BuyingRequest } from './leads.types';

@Injectable()
export class LeadsService {
  private readonly requests: BuyingRequest[] = [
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

  findAll(category?: string): BuyingRequest[] {
    return category ? this.requests.filter((request) => request.category === category) : this.requests;
  }

  create(dto: CreateBuyingRequestDto): BuyingRequest {
    const request: BuyingRequest = {
      id: `r-${Date.now()}`,
      ...dto,
      expiresIn: '۷ روز'
    };
    this.requests.unshift(request);
    return request;
  }
}
