import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CatalogService } from './catalog.service';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get('products')
  getProducts(@Query('category') category?: string, @Query('q') q?: string) {
    return this.catalogService.findAll(category, q);
  }

  @Post('products')
  createProduct(@Body() dto: CreateProductDto) {
    return this.catalogService.create(dto);
  }

  @Get('stats')
  getStats() {
    return this.catalogService.getStats();
  }
}
