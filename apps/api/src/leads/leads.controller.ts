import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CreateBuyingRequestDto } from './dto/create-buying-request.dto';
import { LeadsService } from './leads.service';

@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Get('requests')
  getRequests(@Query('category') category?: string) {
    return this.leadsService.findAll(category);
  }

  @Post('requests')
  createRequest(@Body() dto: CreateBuyingRequestDto) {
    return this.leadsService.create(dto);
  }
}
