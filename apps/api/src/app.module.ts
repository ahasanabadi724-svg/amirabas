import { Module } from '@nestjs/common';
import { CatalogModule } from './catalog/catalog.module';
import { LeadsModule } from './leads/leads.module';
import { UsersModule } from './users/users.module';
import { AppController } from './app.controller';

@Module({
  imports: [CatalogModule, LeadsModule, UsersModule],
  controllers: [AppController]
})
export class AppModule {}
