import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AdminModule } from './modules/admin/admin.module';
import { AuthModule } from './modules/auth/auth.module';
import { CartModule } from './modules/cart/cart.module';
import { ProductsModule } from './modules/products/products.module';
import { ProfileModule } from './modules/profile/profile.module';
import { ThemeModule } from './modules/theme/theme.module';

@Module({
  imports: [
    ThemeModule,
    AuthModule,
    ProfileModule,
    ProductsModule,
    CartModule,
    AdminModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
