import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { AdminGuard } from '../../shared/guards/admin.guard';
import { AuthenticatedGuard } from '../../shared/guards/authenticated.guard';
import { CreateProductDto } from '../products/dto/create-product.dto';
import { UpdateProductDto } from '../products/dto/update-product.dto';
import { ProductsService } from '../products/products.service';

@Controller('admin')
@UseGuards(AuthenticatedGuard, AdminGuard)
export class AdminController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getDashboard(@Req() req: Request) {
    return {
      message: `Chào quản trị viên ${req.session.user?.username}.`,
      summary: this.productsService.getAdminSummary(),
      availableRoutes: {
        list: 'GET /admin/products',
        create: 'POST /admin/products',
        update: 'PATCH /admin/products/:id',
        delete: 'DELETE /admin/products/:id',
      },
    };
  }

  @Get('products')
  getProducts() {
    return {
      items: this.productsService.getAllProducts(),
    };
  }

  @Get('products/:id')
  getProductById(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findById(id);
  }

  @Post('products')
  createProduct(@Body() body: CreateProductDto) {
    return {
      message: 'Tạo sản phẩm thành công.',
      product: this.productsService.create(body),
    };
  }

  @Patch('products/:id')
  updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateProductDto,
  ) {
    return {
      message: 'Cập nhật sản phẩm thành công.',
      product: this.productsService.update(id, body),
    };
  }

  @Delete('products/:id')
  removeProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.remove(id);
  }
}
