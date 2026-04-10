import { Module } from '@nestjs/common';
import { AdminGuard } from '../../shared/guards/admin.guard';
import { AuthenticatedGuard } from '../../shared/guards/authenticated.guard';
import { ProductsModule } from '../products/products.module';
import { AdminController } from './admin.controller';

@Module({
  imports: [ProductsModule],
  controllers: [AdminController],
  providers: [AuthenticatedGuard, AdminGuard],
})
export class AdminModule {}
