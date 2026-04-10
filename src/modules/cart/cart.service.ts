import { BadRequestException, Injectable } from '@nestjs/common';
import { Request } from 'express';
import { CartItem } from '../../shared/interfaces/cart-item.interface';
import { saveSession } from '../../shared/utils/session.util';
import { ProductsService } from '../products/products.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Injectable()
export class CartService {
  constructor(private readonly productsService: ProductsService) {}

  getCart(req: Request) {
    const items = this.ensureCart(req);

    return this.buildCartResponse(items);
  }

  async addItem(req: Request, payload: AddCartItemDto) {
    const product = this.productsService.findPublicById(payload.productId);
    const cart = this.ensureCart(req);
    const existingItem = cart.find((item) => item.productId === product.id);
    const nextQuantity = (existingItem?.quantity ?? 0) + payload.quantity;

    this.assertStock(nextQuantity, product.stock);

    if (existingItem) {
      existingItem.quantity = nextQuantity;
      existingItem.lineTotal = existingItem.quantity * existingItem.unitPrice;
    } else {
      cart.push({
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity: payload.quantity,
        lineTotal: product.price * payload.quantity,
      });
    }

    await saveSession(req);

    return {
      message: 'Đã thêm sản phẩm vào giỏ hàng.',
      cart: this.buildCartResponse(cart),
    };
  }

  async updateItem(req: Request, productId: number, payload: UpdateCartItemDto) {
    const product = this.productsService.findPublicById(productId);
    const cart = this.ensureCart(req);
    const item = cart.find((cartItem) => cartItem.productId === product.id);

    if (!item) {
      throw new BadRequestException('Sản phẩm chưa có trong giỏ hàng.');
    }

    this.assertStock(payload.quantity, product.stock);

    item.quantity = payload.quantity;
    item.lineTotal = item.unitPrice * item.quantity;
    await saveSession(req);

    return {
      message: 'Đã cập nhật số lượng sản phẩm trong giỏ hàng.',
      cart: this.buildCartResponse(cart),
    };
  }

  async removeItem(req: Request, productId: number) {
    const cart = this.ensureCart(req);
    const nextCart = cart.filter((item) => item.productId !== productId);

    if (nextCart.length === cart.length) {
      throw new BadRequestException('Sản phẩm không tồn tại trong giỏ hàng.');
    }

    req.session.cart = nextCart;
    await saveSession(req);

    return {
      message: 'Đã xóa sản phẩm khỏi giỏ hàng.',
      cart: this.buildCartResponse(nextCart),
    };
  }

  async clear(req: Request) {
    req.session.cart = [];
    await saveSession(req);

    return {
      message: 'Đã xóa toàn bộ giỏ hàng.',
      cart: this.buildCartResponse([]),
    };
  }

  private ensureCart(req: Request): CartItem[] {
    if (!req.session.cart) {
      req.session.cart = [];
    }

    return req.session.cart;
  }

  private buildCartResponse(items: CartItem[]) {
    return {
      items,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      totalAmount: items.reduce((sum, item) => sum + item.lineTotal, 0),
    };
  }

  private assertStock(quantity: number, stock: number) {
    if (quantity > stock) {
      throw new BadRequestException(
        `Số lượng yêu cầu vượt quá tồn kho hiện tại (${stock}).`,
      );
    }
  }
}
