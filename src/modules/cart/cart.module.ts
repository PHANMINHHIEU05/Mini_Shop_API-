import { Module } from '@nestjs/common';
import { AuthenticatedGuard } from '../../shared/guards/authenticated.guard';
import { ProductsModule } from '../products/products.module';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';

@Module({
  imports: [ProductsModule],
  controllers: [CartController],
  providers: [CartService, AuthenticatedGuard],
})
export class CartModule {}
