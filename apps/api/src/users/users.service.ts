import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getSellerProfile() {
    return {
      id: 'seller-001',
      companyName: 'گروه بازرگانی آفتاب',
      city: 'کرمان',
      verificationLevel: 'verified-business',
      responseRate: '۹۲٪',
      activeProducts: 8
    };
  }
}
