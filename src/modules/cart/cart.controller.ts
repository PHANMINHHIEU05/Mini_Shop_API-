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
import { AuthenticatedGuard } from '../../shared/guards/authenticated.guard';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { CartService } from './cart.service';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Controller('cart')
@UseGuards(AuthenticatedGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Req() req: Request) {
    return this.cartService.getCart(req);
  }

  @Post('items')
  addItem(@Req() req: Request, @Body() body: AddCartItemDto) {
    return this.cartService.addItem(req, body);
  }

  @Patch('items/:productId')
  updateItem(
    @Req() req: Request,
    @Param('productId', ParseIntPipe) productId: number,
    @Body() body: UpdateCartItemDto,
  ) {
    return this.cartService.updateItem(req, productId, body);
  }

  @Delete('items/:productId')
  removeItem(
    @Req() req: Request,
    @Param('productId', ParseIntPipe) productId: number,
  ) {
    return this.cartService.removeItem(req, productId);
  }

  @Delete('clear')
  clearCart(@Req() req: Request) {
    return this.cartService.clear(req);
  }
}
